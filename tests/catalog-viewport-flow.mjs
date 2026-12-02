import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const read = path => readFileSync(new URL(`../${path}`,import.meta.url),`utf8`);
const storage = () => {const values=new Map();return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)}};
const source = [
  read(`assets/js/default-data.js`).replaceAll(`export const `,`const `),
  read(`assets/js/studio-pages.js`).replaceAll(`export function `,`function `).replaceAll(`export async function `,`async function `),
  read(`assets/js/studio-pages-app.js`).replace(/^import .*;\n/gm,``).replace(/\ninit\(\);\s*$/,``),
  `globalThis.catalogTest={state,buildSteps,journeyView,stageContent,mapStudioStep,setCompact:value=>{compactLayout=value}};`
].join(`\n`);
const scope={
  console, localStorage:storage(),sessionStorage:storage(),
  crypto:{randomUUID:()=>`test-id`},matchMedia:query=>({matches:query.includes(`prefers-reduced-motion`)}),
  document:{getElementById:()=>null,fonts:null},window:{addEventListener:()=>{}},
  location:{pathname:`/XAcademyCourses/catalog.html`},
  initializeApp:()=>({}),getFirestore:()=>({}),firebaseConfig:{},brand:{whatsapp:``}
};
runInNewContext(source,scope);
const {state,buildSteps,journeyView,setCompact}=scope.catalogTest;
state.view=`journey`;
state.course=state.courses.find(course=>course.id===`powerbi`);
const nextYear=new Date().getFullYear()+1;
state.cohort={id:`test-cohort`,courseId:`powerbi`,status:`open`,price:100,currency:`JOD`,sessions:[{day:`Sunday`,date:`13-12-${nextYear}`,time:`19:00 - 21:00`}]};
for(const compact of [false,true]) {
setCompact(compact);
for(const lang of [`ar`,`en`]) {
 state.lang=lang;
 const steps=Array.from(buildSteps());
 assert.deepEqual(steps,[`overview`,...(compact?[`demo`]:[]),`project`,`trainer`,...(compact?[`outcomes-0`,`outcomes-1`,`outcomes-2`]:[`outcomes`]),`curriculum`,`schedule`,`sessions-0`,`certificate`,...(compact?[`certificate-details`]:[]),`register`,`review`,`confirmation`]);
 for(let step=0;step<steps.length;step++) {
   state.step=step;
   const html=journeyView();
   assert(!html.includes(`data-jump`),`No skip links on ${steps[step]}`);
   assert(!html.includes(`studio-nav`),`No section navigation on ${steps[step]}`);
   assert(!html.includes(`studio-demo`),`No duplicate demo CTA on ${steps[step]}`);
   assert.equal((html.match(/data-action="next"/g)||[]).length,step===steps.length-1?0:1);
   assert.equal((html.match(/data-action="back"/g)||[]).length,step>0&&step<steps.length-1?1:0);
   assert(html.includes(`guided-progress`),`Progress always visible on ${steps[step]}`);
 }
 state.step=0;
 const first=journeyView();
 assert(!first.includes(`احجز مقعدك`)&&!first.includes(`Request your seat`));
 assert(compact ? buildSteps().includes(`demo`) : first.includes(`studio-region`),`Interactive report remains available on a fitting page`);
 assert(!first.includes(`studio-project`)&&!first.includes(`studio-trainer`),`Separate pages replace stacked overview sections`);
 assert(buildSteps().includes(`project`)&&buildSteps().includes(`trainer`),`Project and trainer retained as dedicated pages`);
 state.cohort.status=`full`;
 assert(Array.from(buildSteps()).includes(`waiting`),`Full cohorts preserve waiting-list flow`);
 state.cohort.status=`open`;
}
}
state.lang=`en`;
setCompact(true);
state.cohort.sessions=Array.from({length:12},(_,index)=>({day:`Sunday`,date:`${String(index+1).padStart(2,`0`)}-12-${nextYear}`,time:`19:00 - 21:00`}));
assert.deepEqual(Array.from(buildSteps()).filter(key=>key.startsWith(`sessions-`)),[`sessions-0`,`sessions-1`,`sessions-2`]);
for(let page=0;page<3;page++){
 const html=scope.catalogTest.stageContent(`sessions-${page}`);
 for(let i=0;i<12;i++) assert.equal(html.includes(state.cohort.sessions[i].date),Math.floor(i/5)===page,`Session ${i+1} appears on exactly its assigned screen`);
}
state.cohort=null;
assert(!Array.from(buildSteps()).includes(`register`));
assert(Array.from(buildSteps()).includes(`availability`));
const map=scope.catalogTest.mapStudioStep;
assert.equal(map(`outcomes-1`,[`overview`,`outcomes`,`curriculum`,`certificate`]),`outcomes`,`Rotate to desktop stays on outcomes, without skipping ahead`);
assert.equal(map(`outcomes`,[`overview`,`demo`,`outcomes-0`,`outcomes-1`,`curriculum`,`certificate`]),`outcomes-0`,`Rotate to compact stays on the first outcome`);
assert.equal(map(`demo`,[`overview`,`project`,`trainer`]),`overview`);
assert.equal(map(`certificate-details`,[`overview`,`certificate`,`register`]),`certificate`);
assert.equal(map(`register`,[`overview`,`certificate`,`register`,`review`]),`register`);
console.log(`Viewport-flow checks passed in Arabic and English: sequential steps, one forward action, no shortcuts, preserved report/content/waiting list.`);
