const test=require('node:test'), assert=require('node:assert/strict');
const {createServer}=require('node:http'), {readFileSync}=require('node:fs'), path=require('node:path');
const {chromium}=require('playwright');
const base=path.resolve(__dirname,'..');
const types={'.js':'text/javascript','.html':'text/html','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2'};
test('responsive Excel journey with matched sessions and distinct sales examples',async()=>{
 const {salesPreviewMetrics:a}=await import('../assets/js/excel-sales.js');
 assert.deepEqual([a('all').forecast,a('all').daily,a('all').forecastAchievement],[54600,1360,109]);
 assert.deepEqual([a('zarqa').forecast,a('zarqa').daily,a('zarqa').forecastAchievement],[9075,395,91]);
 const {DEFAULT_COURSES,DEFAULT_COHORTS}=await import('../assets/js/default-data.js');
 const course=structuredClone(DEFAULT_COURSES.find(x=>x.id==='excel'));
 course.title={ar:'ذكاء المبيعات بـ Excel',en:'Excel Sales Intelligence'};
 course.promise={ar:'لا تستنى نهاية الشهر لتعرف اذا رح تحقق التارجت.',en:'Know where you stand against target before the month ends.'};
 course.intro={ar:'بتزور عملاءك كل يوم وبتبذل مجهود، بس التارجت بعده بعيد؟ بدورة Excel من X Academy، رح تشتغل على بيانات مبيعات وتتعلم كيف تعرف مين من عملائك تراجعت مبيعاته، واي صنف عندك فيه فرصة نمو، ووين عم تخسر مبيعاتك. بعدها بتوزع التارجت على عملائك، وبتبني Sales Forecast من ارقامك الفعلية، وبتحسب قديش لازم تبيع كل يوم حتى تلحق هدفك.',en:'Visiting customers every day but still falling short of target? Work with sales data to spot declining accounts, find product growth opportunities, and see where you are losing sales. Then allocate targets, build a forecast from actual sales, and calculate what you need to sell each day to close the gap.'};
 course.outcomes.ar=['تعرف مين من عملائك تراجعت مبيعاته ووين عم تخسر مبيعاتك','تحدد اي صنف عندك فيه فرصة نمو','توزع التارجت على عملائك حسب بياناتهم','تعمل Sales Forecast مبني على مبيعاتك الفعلية','تتوقع نسبة تحقيق التارجت وتحسب قديش لازم تبيع كل يوم'];
 course.outcomes.en=['Spot declining sales accounts','Find products with room to grow','Allocate customer targets','Build a sales forecast','Calculate the daily sales needed'];
 course.modules.ar=[
  {title:'المحور الأول: احتراف الدوال والمعادلات المتقدمة',detail:'بناء صيغ برمجية معقدة لحل مشكلات البيانات الصعبة.'},
  {title:'المحور الثاني: تنظيف وإعداد البيانات باستخدام Power Query',detail:'دمج وتحويل البيانات الضخمة من مصادر متعددة.'},
  {title:'المحور الثالث: التلخيص والتحليل عبر Pivot Tables',detail:'استخراج الأنماط والاتجاهات من البيانات.'},
  {title:'المحور الرابع: تصميم لوحات القيادة التفاعلية (Dashboards)',detail:'تحويل الأرقام إلى رسومات بيانية ديناميكية.'},
  {title:'المحور الخامس: أتمتة الأعمال وربط التقارير',detail:'تسريع العمل اليومي وتقليل الجهد التكراري.'}
 ];
 course.modules.en=[
  {title:'Advanced formulas and functions',detail:'Build robust formulas.'},
  {title:'Cleaning data with Power Query',detail:'Merge and transform different sources.'},
  {title:'Analysis with PivotTables',detail:'Find patterns in sales.'},
  {title:'Interactive dashboards',detail:'Build a useful visual report.'},
  {title:'Report automation',detail:'Refresh without repeating manual steps.'}
 ];
 const run=structuredClone(DEFAULT_COHORTS.find(x=>x.courseId==='excel'));
 run.name={ar:'مجموعة يناير 2027 - اونلاين',en:'January 2027 - Online'};
 run.sessions=[3,5,7,10,12,14,17,19,21,24].map((d,i)=>({day:['الأحد','الثلاثاء','الخميس'][i%3],date:String(d).padStart(2,'0')+'-01-2027',time:'7:00 مساءً - 9:00 مساءً'}));
 const server=createServer((req,res)=>{
  try{const f=path.resolve(base,'.'+new URL(req.url,'http://local').pathname);if(!f.startsWith(base+'/'))throw Error('outside');res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(readFileSync(f))}catch{res.end()}
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try {
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox','--disable-dev-shm-usage']});
 const variants=[{width:1440,height:900,lang:'ar'},{width:1366,height:768,lang:'en'},{width:1366,height:714,lang:'ar'},{width:1024,height:600,lang:'ar'},{width:390,height:844,lang:'ar'},{width:320,height:600,lang:'en'},{width:568,height:360,lang:'ar'}];
 for(const {width,height,lang} of variants){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});await p.clock.setFixedTime(new Date('2026-12-15T12:45:00Z'));
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://www.gstatic.com/firebasejs/**',r=>{
   const body=r.request().url().includes('firebase-app')?'export const initializeApp=()=>({})':`
   const course=${JSON.stringify(course)},run=${JSON.stringify(run)};
   export const getFirestore=()=>({}), collection=(_,name)=>name, doc=(_,name,id)=>name+'/'+id,
     getDocs=async key=>({docs:(key==='courses'?[course]:key==='cohorts'?[run]:[]).map(d=>({id:d.id,data:()=>d}))}),
     getDoc=async()=>({exists:()=>true,data:()=>({defaultsSeedVersion:2})}),
     addDoc=async()=>({id:'test'}),serverTimestamp=()=>null;`;
   return r.fulfill({contentType:'text/javascript',body,headers:{'access-control-allow-origin':'*'}});
  });
  await p.goto('http://127.0.0.1:'+server.address().port+'/catalog.html?course=excel');
  await p.locator('.xs-hero').waitFor();
  if(lang==='en'){await p.getByRole('button',{name:'EN',exact:true}).click();if(width<=800)await p.getByRole('heading',{name:/Read your sales today/}).waitFor();else await p.getByText('Excel Sales Intelligence',{exact:true}).waitFor();}
  const checkOverflow=async()=>assert(await p.locator('.stage-inner').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'no horizontal overflow at '+width);
  await checkOverflow();
  assert.equal(await p.locator('.xs-hero .fee-card').count(),0);
  const next=p.locator('[data-action=next]'); await next.waitFor();
  if(width<=800){
   assert.equal(await p.locator('.xs-mobile-opening').count(),1);
   assert.equal(await p.locator('.xs-name,.xs-skills,.xs-mobile-teaser,.xs-facts').count(),0);
   assert((await p.locator('.xs-opening-intro').innerText()).length<110);
   assert.match(await next.innerText(),/جرب تقرير المبيعات|Try the sales report/);
   assert(await p.locator('.stage-inner').evaluate(el=>el.scrollHeight<=el.clientHeight+1),'opening fits without scrolling at '+width+'x'+height);
  }else{
   assert.equal(await p.locator('.xs-mobile-opening').count(),0);
   assert.equal(await p.locator('.xs-name,.xs-facts').count(),2);
  }

  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-overview-${width}.png`,animations:'disabled'});
  if(await p.locator('[data-step=overview] .xs-compact').count()) await next.click();
  await p.locator('[data-xs-region]').waitFor();
  await p.locator('[data-xs-region]').selectOption('zarqa');
  await p.locator('.xs-coach[data-xs-state=behind] img').waitFor();
  assert.match(await p.locator('.xs-coach img').getAttribute('src'),/rep-review/);
  assert.match(await p.locator('.xs-metrics').innerText(),/395/);
  await p.locator('[data-xs-region]').selectOption('irbid');
  assert.match(await p.locator('.xs-coach img').getAttribute('src'),/rep-win/);
  await p.locator('.xs-coach img').evaluate(img=>img.decode());
  await checkOverflow();
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-report-${width}.png`,animations:'disabled'});
  const go=async key=>{
    for(let j=0;j<22&&!await p.locator(`[data-step=${key}]`).count();j++)await next.click();
    await p.locator(`[data-step=${key}]`).waitFor();
    await checkOverflow();
  };
  await go('trainer');
  assert.equal(await p.locator('.xa-trainer-social a').count(),3);
  const destinations=await p.locator('.xa-trainer-social a').evaluateAll(els=>els.map(a=>a.href));
  assert.deepEqual(destinations,['https://www.linkedin.com/in/baselghanem/','https://www.instagram.com/xacademy.jo/','https://wa.me/962797816377']);
  await p.locator('.xa-trainer-photo img').evaluate(img=>img.decode());
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-trainer-${width}.png`,animations:'disabled'});
  await go('outcomes');
  const font=await p.locator('.xl-learning h2').evaluate(async e=>{await document.fonts.ready; return {family:getComputedStyle(e).fontFamily,ready:document.fonts.check('800 24px "Almarai Excel"',e.textContent)}});
  assert.match(font.family,/Almarai Excel/);assert(font.ready);
  if(width>800){
   assert.match(await p.locator('.guided-progress').innerText(),/4/);
   assert.equal(await p.locator('.xl-outcome-grid article').count(),5);
   assert(await p.locator('.stage-inner').evaluate(e=>e.scrollHeight<=e.clientHeight+1),'desktop outcomes fit at '+width+'x'+height);
  }else{
   const tabs=p.getByRole('tab');
   assert.equal(await tabs.count(),5);assert.equal(await p.getByRole('tabpanel').count(),1);
   await tabs.nth(4).click();assert.match(await p.getByRole('tabpanel').innerText(),/اليوم|today|day/i);
   await tabs.nth(4).press('Home');assert.equal(await tabs.nth(0).getAttribute('aria-selected'),'true');
  }
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-learning-results-${width}-${height}.png`,animations:'disabled'});
  await go('curriculum');
  if(width>800){
   assert.match(await p.locator('.guided-progress').innerText(),/5/);
   assert.equal(await p.locator('.xl-module-grid li').count(),5);
   assert(await p.locator('.stage-inner').evaluate(e=>e.scrollHeight<=e.clientHeight+1),'desktop curriculum fits at '+width+'x'+height);
  }else{
   const lessons=p.locator('.xl-mobile-lessons details');
   assert.equal(await lessons.count(),5);
   await lessons.nth(2).locator('summary').click();
   assert.equal(await p.locator('.xl-mobile-lessons details[open]').count(),1);
   assert.equal(await lessons.nth(2).getAttribute('open'),'');
  }
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-learning-plan-${width}-${height}.png`,animations:'disabled'});
  await go('schedule');
  assert.equal(await p.locator('.xa-calendar time').count(),10);
  assert.equal(await p.locator('.xa-calendar .fee-card').count(),1);
  assert.equal(await p.locator('.xa-calendar time').first().innerText(),'03-01-2027');
  assert.equal(await p.locator('.xa-calendar time').last().innerText(),'24-01-2027');
  assert(await p.locator('.stage-inner').evaluate(e=>e.scrollHeight<=e.clientHeight+1),'calendar fits without scrolling at '+width+'x'+height);
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-calendar-${width}.png`,animations:'disabled'});
  await next.click();
  assert.equal(await p.locator('[data-step=certificate]').count(),1,'no separate date steps');
  const cert=p.locator('.xa-certificate-full img');
  await cert.evaluate(img=>img.decode());
  const crop=await cert.evaluate(img=>{
    const r=img.getBoundingClientRect(), frame=img.closest('.certificate-preview-v11').getBoundingClientRect(), stage=img.closest('.stage').getBoundingClientRect();
    return {fit:getComputedStyle(img).objectFit,fits:r.top>=Math.max(frame.top,stage.top)-1&&r.bottom<=Math.min(frame.bottom,stage.bottom)+1&&r.left>=frame.left-1&&r.right<=frame.right+1};
  });
  assert.deepEqual(crop,{fit:'contain',fits:true});
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-certificate-${width}.png`,animations:'disabled'});
  await go('register');
  for(const [id,value] of [['reg-name','ليان عبدالله'],['reg-mobile','791234567'],['reg-title','مندوب مبيعات']]){
    const field=p.locator('#'+id);await field.fill(value);
    assert.equal(await field.evaluate(e=>e.value),value);
    assert(await field.evaluate(e=>e.clientWidth>=95&&parseFloat(getComputedStyle(e).lineHeight)>=22));
  }
  assert.equal(await p.locator('.registration-context-v11 .fee-card').count(),0);
  if(process.env.XC_SHOTS)await p.screenshot({path:`${process.env.XC_SHOTS}/xc-register-${width}.png`,animations:'disabled'});
  assert.deepEqual(errors,[]);await p.close();
 }
 }finally{await browser?.close();server.close()}
});
