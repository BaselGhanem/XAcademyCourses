const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').resolve(__dirname,'../assets/js/studio-pages-app.js'),'utf8');
const from=src.indexOf('// Normalize Arabic-Indic'),to=src.indexOf('async function init()');
assert(from>0&&to>from);
const inputHandler=src.match(/document\.getElementById\('reg-mobile'\)\?\.addEventListener\('input', \(event\) => \{[\s\S]*?\n  \}\);/)[0];
const reviewExpression=src.match(/\$\{state\.country\.code\} \$\{escapeHtml\(nationalMobile\(state\.form\.mobile, state\.country\.code\)\)\}/)[0];
async function run(raw, code, expected, status='new',cohort=true) {
  const values={'reg-name':{value:'Synthetic Fixture'},'reg-email':{value:'fixture@example.invalid'},'reg-title':{value:'test'},'reg-mobile':{value:'',addEventListener(event,fn){this.handler=fn;}},'field-error':{textContent:''}};
  const writes=[],trackEvents=[],state={country:{code},form:{},step:0,course:{id:'excel'},cohort:cohort?{id:'synthetic-run'}:null,submitting:false,error:''};
  const ctx=vm.createContext({state,document:{getElementById:key=>values[key]},saveDraft(){},buildSteps(){return ['register',status==='new'?'review':'waiting','confirmation']},txt:x=>x,track:async(x)=>trackEvents.push(x),render(){},escapeHtml:String,db:{},collection:()=>({}),doc:(db,col,id)=>({col,id}),getDoc:async ref=>({exists:()=>true,id:ref.id,data:()=>ref.col==='courses'?{visibility:'open'}:{status:status==='new'?'open':'full'}}),effectiveRunStatus:r=>r.status,isPublicRun:()=>true,addDoc:async(_col,data)=>writes.push(data),serverTimestamp:()=>null,trackingBase:()=>({}),localStorage:{removeItem(){}}});
  vm.runInContext(src.slice(from,to)+'\n'+inputHandler,ctx);
  const el=values['reg-mobile'];el.value=raw;el.handler({target:el});
  await vm.runInContext('nextStep()',ctx);
  if(!expected) {assert.equal(state.step,0,raw);assert.equal(writes.length,0);return}
  assert.equal(state.step,1,raw);assert.equal(state.form.mobile,expected,raw);
  assert.equal(vm.runInContext('`'+reviewExpression+'`',ctx),code+' '+expected);
  await vm.runInContext('nextStep()',ctx);
  assert.equal(writes.length,1,raw);assert.equal(writes[0].phone,code+expected,raw);
  assert.equal(writes[0].registrationStatus,status);
}
(async()=>{
for(const [raw,code,expected] of [
 ['791234567','+962','791234567'],['0791234567','+962','791234567'],['٠٧٩١٢٣٤٥٦٧','+962','791234567'],['۰۷۹۱۲۳۴۵۶۷','+962','791234567'],['+962 79 123 4567','+962','791234567'],['00962 79 123 4567','+962','791234567'],['079-123-4567','+962','791234567'],['07','+962',null],['0123456789','+962',null],['501234567','+966','501234567'],['٠٥٠١٢٣٤٥٦٧','+966','0501234567'],['123456','+966',null]
]) await run(raw,code,expected);
await run('0791234567','+962','791234567','waiting-list');
console.log('13 synthetic input -> review -> mocked submission checks passed; no production writes');
})().catch(e=>{console.error(e);process.exitCode=1});
