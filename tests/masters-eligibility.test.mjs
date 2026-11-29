import fs from 'node:fs';
import path from 'node:path';
import Module, { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const require=createRequire(import.meta.url);const ts=require('typescript');
const filename=path.resolve('src/lib/masters-eligibility.ts');const loaded=new Module(filename);loaded.filename=filename;
loaded._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,filename);
const {mastersPrograms,validateMastersProfile,assessMastersProfile}=loaded.exports;
const profile={country:'Germany',level:'masters',program:'Computer Science',cgpa:'3.20',ieltsOverall:'7.0'};
const assess=patch=>{const result=validateMastersProfile({...profile,...patch});assert(result.data,JSON.stringify(result.errors));return assessMastersProfile(result.data);};

test('All 63 supplied subject areas are selectable without fabricated programme cutoffs',()=>{
  assert.equal(mastersPrograms.length,63);assert.equal(new Set(mastersPrograms).size,63);
  for(const program of mastersPrograms){assert(validateMastersProfile({...profile,program}).data);assert.equal(assess({program}).zone,'green');}
  assert(mastersPrograms.includes('LLB'));assert(mastersPrograms.includes('MBBS'));assert(mastersPrograms.includes('DVM (Doctor of Veterinary Medicine)'));
});
test('Owner IELTS boundary is strictly above 6.5',()=>{
  for(const ieltsOverall of ['7','7.5','8','8.5','9'])assert.equal(assess({ieltsOverall}).zone,'green');
  for(const ieltsOverall of ['0','5','6','6.5'])assert.equal(assess({ieltsOverall}).zone,'grey');
});
test('No IELTS is grey when CGPA is at least 2.0',()=>{
  assert.equal(assess({ieltsOverall:'no'}).zone,'grey');
  assert.equal(assess({cgpa:'2.0',ieltsOverall:'no'}).zone,'grey');
});
test('CGPA strictly below 2.0 is red and overrides IELTS; 2.0 is not red',()=>{
  for(const cgpa of ['0','1','1.99'])for(const ieltsOverall of ['9','6.5','no'])assert.equal(assess({cgpa,ieltsOverall}).zone,'red');
  assert.equal(assess({cgpa:'2.0',ieltsOverall:'7'}).zone,'green');
  assert.equal(assess({cgpa:'2.0',ieltsOverall:'6.5'}).zone,'grey');
  assert.equal(assess({cgpa:'4.0',ieltsOverall:'7'}).zone,'green');
});
test('Only the five valid profile values can generate an assessment',()=>{
  for(const patch of [{country:''},{country:'France'},{level:''},{level:'bachelors'},{program:'Unsupported'},{cgpa:''},{cgpa:'Infinity'},{cgpa:'-0.01'},{cgpa:'4.01'},{ieltsOverall:''},{ieltsOverall:null},{ieltsOverall:'9.5'},{ieltsOverall:'6.25'},{ieltsOverall:'Infinity'}])assert(!validateMastersProfile({...profile,...patch}).data,JSON.stringify(patch));
  assert(validateMastersProfile({...profile,cgpa:'0'}).data);assert(validateMastersProfile({...profile,cgpa:'4'}).data);
});
