import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
const require = createRequire(import.meta.url);
const ts = require('typescript');
function loadTs(filename, overrides = {}) {
  const fullPath=path.resolve(filename);const module=new Module(fullPath);module.filename=fullPath;
  module.require=id=>Object.hasOwn(overrides,id)?overrides[id]:require(id);
  const js=ts.transpileModule(fs.readFileSync(fullPath,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
  module._compile(js,fullPath);return module.exports;
}
const booking=loadTs('src/lib/booking.ts');
const {POST}=loadTs('src/lib/consultation-handler.ts',{'./booking':booking});
const keys=['RESEND_API_KEY','CONSULTATION_TO_EMAIL','CONSULTATION_FROM_EMAIL'];
const previous=Object.fromEntries(keys.map(key=>[key,process.env[key]]));
const originalFetch=globalThis.fetch;
const previousError=console.error;
let providerCalls=[];
function request(body,headers={}){return new Request('https://gofastgermany.com/api/consultations/',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://gofastgermany.com',...headers},body:typeof body==='string'?body:JSON.stringify(body)});}
const payload={name:'Test Applicant',email:'applicant@example.invalid',whatsapp:'+4915778426688',qualification:'Bachelor of Computer Science',destination:'Germany',program:'Master of Data Science',message:'Please review my options.\nI am interested in next year.',date:booking.getBookingDays().find(day=>day.enabled).value,time:booking.bookingConfig.timeSlots[0],website:'',submissionId:randomUUID()};
try {
  console.error=()=>{};
  keys.forEach(key=>delete process.env[key]);
  globalThis.fetch=async(...args)=>{providerCalls.push(args);return Response.json({id:'mock-email-id'});};
  assert(booking.validateConsultation(payload).data);
  for(const patch of [{name:'Applicant\r\nInjected'},{email:'bad\r\n@example.com'},{whatsapp:'invalid number'},{date:'2020-01-01'},{time:'03:00'},{website:'spam.example'},{submissionId:'bad-id'}])assert(!booking.validateConsultation({...payload,...patch}).data,JSON.stringify(patch));
  const sunday=booking.getBookingDays().find(day=>!day.enabled);assert(!booking.validateConsultation({...payload,date:sunday.value}).data);
  assert.equal((await POST(request(payload,{Origin:'https://unrelated.example'}))).status,403);
  assert.equal((await POST(request(payload,{'Content-Type':'text/plain'}))).status,415);
  assert.equal((await POST(request('{broken'))).status,400);
  assert.equal((await POST(request('x'.repeat(20000)))).status,413);
  assert.equal((await POST(request({...payload,website:'spam'}))).status,400);
  assert.equal((await POST(request(payload))).status,503);
  assert.equal(providerCalls.length,0,'Invalid or unconfigured request reached provider');
  process.env.RESEND_API_KEY='test-key-not-a-real-credential';
  process.env.CONSULTATION_TO_EMAIL='owner@example.invalid';
  process.env.CONSULTATION_FROM_EMAIL='GOFASTGERMANY <sessions@example.invalid>';
  const response=await POST(request({...payload,to:'attacker@example.invalid',consultant:'Someone else'}));
  assert.equal(response.status,200);assert.equal((await response.json()).reference,payload.submissionId);
  assert.equal(providerCalls[0][0],'https://api.resend.com/emails');
  const outbound=JSON.parse(providerCalls[0][1].body);
  assert.deepEqual(outbound.to,['owner@example.invalid']);assert.equal(outbound.reply_to,payload.email);
  assert(outbound.subject.includes('Muhammad Tayyab'));assert(!outbound.subject.includes('Someone else'));
  assert(outbound.text.includes(payload.qualification));assert(outbound.text.includes(payload.date));assert(outbound.text.includes('Europe/Berlin'));
  assert.equal(providerCalls[0][1].headers['Idempotency-Key'],'consultation/'+payload.submissionId);
  await POST(request(payload));assert.equal(providerCalls[0][1].headers['Idempotency-Key'],providerCalls[1][1].headers['Idempotency-Key']);
  globalThis.fetch=async()=>Response.json({message:'private provider detail'},{status:429});
  const failure=await POST(request(payload));assert.equal(failure.status,502);assert(!(await failure.text()).includes('private provider detail'));
  globalThis.fetch=async()=>{throw new DOMException('Timeout','TimeoutError');};assert.equal((await POST(request(payload))).status,502);
  globalThis.fetch=async()=>Response.json({unexpected:true});assert.equal((await POST(request(payload))).status,502);
  process.env.CONSULTATION_FROM_EMAIL='bad\r\nsender@example.com';assert.equal((await POST(request(payload))).status,503);
  console.log('Passed: required fields, dates/times, phone/email validation, honeypot, origin checks, body limits, unconfigured service, email payload, fixed recipient/consultant, reply-to, idempotency keys, and provider failure/timeout handling. No real email sent.');
} finally {
  globalThis.fetch=originalFetch;console.error=previousError;
  for(const key of keys){if(previous[key]===undefined)delete process.env[key];else process.env[key]=previous[key];}
}
