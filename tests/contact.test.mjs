import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
const require=createRequire(import.meta.url);const ts=require('typescript');
function loadTs(filename,overrides={}){const fullPath=path.resolve(filename);const module=new Module(fullPath);module.filename=fullPath;module.require=id=>Object.hasOwn(overrides,id)?overrides[id]:require(id);module._compile(ts.transpileModule(fs.readFileSync(fullPath,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,fullPath);return module.exports;}
const booking=loadTs('src/lib/booking.ts');
const contact=loadTs('src/lib/contact.ts',{'./booking':booking});
const {POST}=loadTs('src/lib/contact-handler.ts',{'./booking':booking,'./contact':contact});
const keys=['RESEND_API_KEY','CONSULTATION_TO_EMAIL','CONSULTATION_FROM_EMAIL','CONTACT_TO_EMAIL','NEXT_PUBLIC_RECAPTCHA_SITE_KEY','RECAPTCHA_SECRET_KEY'];
const previous=Object.fromEntries(keys.map(key=>[key,process.env[key]]));const originalFetch=globalThis.fetch;const originalError=console.error;
const payload={name:'Test Applicant',phone:'+4915778426688',whatsapp:'',email:'applicant@example.invalid',education:'BS',studyCompleted:'yes',degreeTitle:'BS Computer Science',cgpaTotal:'4.0',cgpaObtained:'3.5',message:'I would like to discuss studying in Germany.',website:'',submissionId:randomUUID(),captchaToken:''};
function request(body,headers={}){return new Request('https://gofastgermany.com/api/contact/',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://gofastgermany.com',...headers},body:typeof body==='string'?body:JSON.stringify(body)});}
try{
  console.error=()=>{};keys.forEach(key=>delete process.env[key]);let calls=[];
  globalThis.fetch=async(url,options)=>{calls.push([url,options]);return Response.json({id:'mock-contact-email'});};
  assert(contact.validateContact(payload).data);
  assert(contact.validateContact({...payload,degreeTitle:'',cgpaTotal:'',cgpaObtained:'',studyCompleted:'no'}).data);
  assert(contact.validateContact({...payload,cgpaObtained:'0'}).data);
  for(const education of ['MS','BS','FSC','Intermediate'])assert(contact.validateContact({...payload,education}).data);
  for(const patch of [{name:'N'},{phone:'123'},{phone:'+49\r\n15778426688'},{whatsapp:'invalid'},{email:'bad\n@example.com'},{education:'arbitrary'},{studyCompleted:'maybe'},{cgpaTotal:'0'},{cgpaObtained:'5'},{cgpaTotal:'',cgpaObtained:'3'},{cgpaObtained:''},{cgpaTotal:'Infinity'},{message:'Hi'},{website:'spam'},{submissionId:'bad'}])assert(!contact.validateContact({...payload,...patch}).data,JSON.stringify(patch));
  assert.equal((await POST(request(payload,{Origin:'https://unrelated.example'}))).status,403);
  assert.equal((await POST(request(payload,{'Content-Type':'text/plain'}))).status,415);
  assert.equal((await POST(request('{broken'))).status,400);
  assert.equal((await POST(request('x'.repeat(30000)))).status,413);
  assert.equal((await POST(request({...payload,website:'spam'}))).status,400);
  assert.equal((await POST(request(payload))).status,503);assert.equal(calls.length,0);
  process.env.RESEND_API_KEY='test-only-not-a-real-credential';process.env.CONSULTATION_TO_EMAIL='shared@example.invalid';process.env.CONSULTATION_FROM_EMAIL='GOFASTGERMANY <forms@example.invalid>';
  let response=await POST(request({...payload,to:'attacker@example.invalid'}));assert.equal(response.status,200);assert.equal((await response.json()).reference,payload.submissionId);
  let outbound=JSON.parse(calls[0][1].body);assert.deepEqual(outbound.to,['shared@example.invalid']);assert.equal(outbound.reply_to,payload.email);assert(outbound.text.includes('Education level: BS'));assert(outbound.text.includes('CGPA obtained: 3.5'));assert(outbound.text.includes(payload.message));assert(!outbound.html);assert.equal(calls[0][1].headers['Idempotency-Key'],'contact/'+payload.submissionId);
  process.env.CONTACT_TO_EMAIL='contact-owner@example.invalid';await POST(request(payload));outbound=JSON.parse(calls.at(-1)[1].body);assert.deepEqual(outbound.to,['contact-owner@example.invalid']);
  process.env.CONTACT_TO_EMAIL='not-an-email';assert.equal((await POST(request(payload))).status,503);delete process.env.CONTACT_TO_EMAIL;
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY='test-site-key';assert.equal((await POST(request(payload))).status,503);
  process.env.RECAPTCHA_SECRET_KEY='test-secret';assert.equal((await POST(request(payload))).status,400);
  const captchaPayload={...payload,captchaToken:'mock-token'};
  let verification={success:false,hostname:'gofastgermany.com'};calls=[];
  globalThis.fetch=async(url,options)=>{calls.push([url,options]);return url.includes('siteverify')?Response.json(verification):Response.json({id:'mock-email'});};
  assert.equal((await POST(request(captchaPayload))).status,400);assert.equal(calls.filter(([url])=>url.includes('resend')).length,0);
  verification={success:true,hostname:'wrong.example'};assert.equal((await POST(request(captchaPayload))).status,400);
  verification={success:true,hostname:'gofastgermany.com'};assert.equal((await POST(request(captchaPayload))).status,200);assert(calls.at(-2)[0].includes('google.com/recaptcha/api/siteverify'));assert(calls.at(-2)[1].body instanceof URLSearchParams);
  globalThis.fetch=async()=>{throw new DOMException('Timeout','TimeoutError');};assert.equal((await POST(request(captchaPayload))).status,502);
  delete process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;delete process.env.RECAPTCHA_SECRET_KEY;
  globalThis.fetch=async()=>Response.json({private:'not for visitors'},{status:429});response=await POST(request(payload));assert.equal(response.status,502);assert(!(await response.text()).includes('not for visitors'));
  globalThis.fetch=async()=>Response.json({unexpected:true});assert.equal((await POST(request(payload))).status,502);
  console.log('Passed: contact fields, education choices, study status, CGPA validation, JSON/origin/size checks, honeypot, email configuration and inbox override, fixed recipient, reply-to, reCAPTCHA configuration/token/hostname checks, provider failures. No real email sent.');
}finally{globalThis.fetch=originalFetch;console.error=originalError;for(const key of keys){if(previous[key]===undefined)delete process.env[key];else process.env[key]=previous[key];}}
