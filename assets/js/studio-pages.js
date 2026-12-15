const C = (lang, ar, en) => lang === `ar` ? ar : en;
const loc = (value, lang) => typeof value === `string` ? value : value?.[lang] || value?.ar || ``;
const icon = (name) => `<img class="studio-icon" src="./assets/icons/${name}.svg" alt="" aria-hidden="true">`;
export function studioOverview({course,cohort,lang,meta,hours,fee,available,compact=false}) {
  const t = (ar,en) => C(lang,ar,en);
  const ai = course.id === `building-systems-with-ai`;
  return `<div class="studio-hero ${compact ? `hero-compact` : ``}">
    <div class="studio-copy">
      <div class="studio-eyebrow">${ai ? `SYSTEMS STUDIO` : `ANALYTICS STUDIO`} <span> / X ACADEMY</span></div>
      <div class="studio-course"><img src="${course.logo}" alt="">${loc(course.title,lang)}</div>
      <h1>${ai ? t(`حول إجراءات العمل<br>الى <em>نظام.</em>`,`Turn work processes<br>into <em>a system.</em>`) : t(`حول بياناتك<br>الى <em>قرارات.</em>`,`Turn your data<br>into <em>decisions.</em>`)}</h1>
      <p>${loc(course.intro,lang)}</p>
      ${cohort ? `<div class="studio-facts"><div>${icon(`clock`)}<b>${hours ?? `-`} ${t(`ساعة`,`hours`)}</b><small>${t(`تدريب عملي`,`Hands-on training`)}</small></div><div>${icon(`calendar3`)}<b>${cohort.sessions?.length || 0} ${t(`جلسات`,`sessions`)}</b><small>${t(`خطوة بخطوة`,`Step by step`)}</small></div><div>${icon(`wallet2`)}${fee}</div></div><div class="studio-cohort">${icon(`calendar-event`)}<span><b>${loc(cohort.name,lang)}</b><small>${meta.start || ``} - ${meta.end || ``}</small></span></div>` : `<p class="studio-unavailable">${t(`سيعلن عن الموعد القادم عند فتح التسجيل.`,`The next schedule will be announced when registration opens.`)}</p>`}
    </div>
    ${compact ? `` : studioReport({course,lang})}
  </div>`;
}
function studioWorkflow(lang) {
  const t = (ar,en) => C(lang,ar,en);
  const stages = [
    [t(`01 | إنشاء الطلب`,`01 | Create a request`), t(`يعبئ موظف المشتريات نموذج طلب يتضمن الصنف والكمية وسبب الطلب. يفحص النظام الحقول المطلوبة قبل الارسال.`,`A requester adds an item, quantity and reason. The system checks required fields before submission.`)],
    [t(`02 | المراجعة والموافقة`,`02 | Review and approval`), t(`يطلع المسؤول المخول على الطلب ويوافق عليه أو يرجعه مع ملاحظة. يسجل النظام القرار ووقته.`,`An authorized reviewer approves the request or returns it with a note. The system records the decision and its timestamp.`)],
    [t(`03 | متابعة الحالة`,`03 | Track the status`), t(`يتابع صاحب الطلب نتيجته من شاشة واحدة، ويقدر الفريق يشوف الطلبات اللي بعدها بانتظار قرار.`,`The requester sees the outcome in one view, and the team can identify requests still awaiting a decision.`)]
  ];
  return `<div class="studio-showcase"><section class="studio-dashboard" aria-label="${t(`معاينة نظام الطلبات والموافقات`,`Request and approval system preview`)}"><div class="demo-top"><div><b>Building Systems with AI</b><span>${t(`مشروع الدورة`,`Course project`)}</span></div></div><div class="demo-charts" style="display:block">${stages.map(([title,body],i)=>`<details class="demo-chart"${i===0?` open`:``}><summary>${title}</summary><p>${body}</p></details>`).join(``)}</div><p class="demo-hint">${t(`مثال توضيحي بالبيانات التدريبية. افتح كل مرحلة لتشوف شو بصير فيها.`,`Illustrative workflow with sample data. Open each stage to see how it works.`)}</p></section></div>`;
}

export function studioReport({course,lang}) {
  const t=(ar,en)=>C(lang,ar,en);
  if (course.id === `building-systems-with-ai`) return studioWorkflow(lang);
  const powerbi=course.id === `powerbi`;
  return `    <div class="studio-showcase">
      <section class="studio-dashboard" aria-label="${t(`تقرير مبيعات تجريبي تفاعلي`,`Interactive sample sales report`)}">
        <div class="demo-top"><div><img src="${course.logo}" alt=""><b>${powerbi ? `Power BI` : `Excel`}</b><span>Sales Analytics</span></div><label>${t(`المنطقة`,`Region`)}<select id="studio-region"><option value="all">${t(`كل المناطق`,`All regions`)}</option><option value="amman">${t(`عمان`,`Amman`)}</option><option value="irbid">${t(`اربد`,`Irbid`)}</option><option value="zarqa">${t(`الزرقاء`,`Zarqa`)}</option></select></label></div>
        <div class="demo-kpis" aria-live="polite"><div><small>${t(`اجمالي المبيعات`,`Total sales`)}</small><b id="demo-sales"></b><span>JOD</span></div><div><small>${t(`عدد الطلبات`,`Orders`)}</small><b id="demo-orders"></b><span>${t(`طلب`,`orders`)}</span></div></div>
        <div class="demo-charts"><div class="demo-chart"><h3>${t(`اتجاه المبيعات الشهري`,`Monthly sales trend`)}</h3><div class="canvas-wrap"><canvas id="studio-line" role="img" aria-label="${t(`اتجاه المبيعات الشهرية بالاعتماد على المنطقة المختارة`,`Monthly sales trend for the selected region`)}"></canvas></div></div><div class="demo-chart"><h3>${t(`المبيعات حسب المنطقة`,`Sales by region`)}</h3><div class="canvas-wrap"><canvas id="studio-bar" role="img" aria-label="${t(`مقارنة مبيعات المناطق`,`Regional sales comparison`)}"></canvas></div></div></div>
        <p class="demo-hint" id="demo-hint">${icon(`cursor`)}${t(`اختار منطقة وشاهد كيف تتغير النتائج.`,`Choose a region and watch the report respond.`)}</p>
      </section>
      <div class="studio-caption"><img src="${course.logo}" alt=""><b>${t(`مشروع تطبيقي نموذجي`,`Sample practical project`)}</b><span>${t(`بيانات توضيحية - تقرير تفاعلي`,`Illustrative data - interactive report`)}</span></div>
    </div>`;
}
export function studioProject({course,lang}) {
  const t=(ar,en)=>C(lang,ar,en);
  if (course.id === `building-systems-with-ai`) return studioWorkflow(lang);
  return `  <section class="studio-project"><img src="./assets/img/hero-workspace.webp" alt="${t(`مساحة عمل توضيحية تعرض تقرير تحليل بيانات`,`Illustrative workspace showing an analytics report`)}" loading="lazy"><div><span class="studio-eyebrow">${t(`من التعلم الى التطبيق`,`FROM LEARNING TO DOING`)}</span><h2>${t(`شوف النتيجة.<br>وافهم كيف تبنيها.`,`See the result.<br>Learn how to build it.`)}</h2><p>${loc(course.promise,lang)}</p></div></section>`;
}
export function studioTrainer({lang,whatsapp}) {
  const t=(ar,en)=>C(lang,ar,en);
  const social=[
    {name:'LinkedIn',url:'https://www.linkedin.com/in/baselghanem/',icon:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7m0-10v.1m4 10v-7m0 3a3 3 0 0 1 6 0v4"/>'},
    {name:'Instagram',url:'https://www.instagram.com/xacademy.jo/',icon:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'},
    {name:'WhatsApp',url:whatsapp,icon:'<path d="M4 19l1-3a8 8 0 1 1 3 3z"/><path d="M9 8c-.6 3 1.7 5.8 4.8 6.4l1.6-1.3-2-1.1-1 .9c-1.1-.5-1.8-1.2-2.2-2.2l.7-.9-1-1.9z"/>'}
  ];
  return `<section class="xa-trainer-profile" aria-label="${t('عن المدرب','About the trainer')}">
    <div class="xa-trainer-name"><span class="studio-eyebrow">${t('مدربك في الدورة','YOUR TRAINER')}</span><h2>${t('باسل غانم','Basel Ghanem')}</h2><p>Senior Sales Analyst <b>·</b> X Academy</p></div>
    <figure class="xa-trainer-photo"><img src="./assets/img/basel-ghanem-trainer.webp" alt="${t('باسل غانم','Basel Ghanem')}" width="500" height="685"></figure>
    <div class="xa-trainer-story"><p>${t('محلل مبيعات اول في دار الدواء ومدرب في X Academy. التدريب مبني على اسئلة من الشغل اليومي، من متابعة التارجت لتحويل تقرير المبيعات لخطة واضحة.','Senior Sales Analyst at Dar Al Dawa and X Academy trainer. The training starts with questions from day-to-day work, from tracking targets to turning a sales report into an action plan.')}</p>
    <div class="xa-trainer-stat"><div><strong dir="ltr" aria-hidden="true">4,000+</strong> <span aria-hidden="true">${t('متدرب','learners')}</span><span class="xa-trainer-sr">${t('اكثر من 4000 متدرب','More than 4,000 learners')}</span></div><small>${t('تدريب عملي على حالات من الشغل','Hands-on training with real work scenarios')}</small></div></div>
    <nav class="xa-trainer-social" aria-label="${t('روابط التواصل مع المدرب والاكاديمية','Trainer and academy links')}">${social.filter(x=>x.url).map(x=>`<a href="${x.url}" target="_blank" rel="noopener noreferrer"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${x.icon}</svg><span>${x.name}</span></a>`).join('')}</nav>
  </section>`;
}

let charts = [];
const demoData = {
  amman: [7800,9100,8700,10800,9900,12600,11900,14000,13200,14900,16300,18100],
  irbid: [4100,5200,4700,6000,5500,7100,6600,7900,7300,8900,9500,10600],
  zarqa: [3000,3800,3400,4200,3900,4800,4400,5300,5000,6200,6800,7400]
};
export async function bindStudio(lang) {
  charts.forEach((chart) => chart.destroy()); charts=[];
  const line = document.getElementById(`studio-line`);
  if(!line) return;
  const t=(ar,en)=>C(lang,ar,en);
  const Chart = window.Chart;
  if (!Chart) return;
  if(!line.isConnected) return;
  const totals=Object.values(demoData).map(values=>values.reduce((a,b)=>a+b,0));
  const regions=[t(`عمان`,`Amman`),t(`اربد`,`Irbid`),t(`الزرقاء`,`Zarqa`)];
  const base={responsive:true, maintainAspectRatio:false,animation:matchMedia(`(prefers-reduced-motion: reduce)`).matches ? false : {duration:450},plugins:{legend:{display:false},tooltip:{backgroundColor:`#162438`,titleColor:`#fff`,bodyColor:`#e0ecef`,padding:12}},scales:{x:{grid:{display:false},ticks:{color:`#a8b9ca`,font:{size:10},maxRotation:0}},y:{beginAtZero:true,grid:{color:`#ffffff10`},border:{display:false},ticks:{color:`#a8b9ca`,font:{size:10},callback:v=>`${v/1000}k`}}}};
  const months=lang===`ar` ? [`يناير`,`فبراير`,`مارس`,`ابريل`,`مايو`,`يونيو`,`يوليو`,`اغسطس`,`سبتمبر`,`اكتوبر`,`نوفمبر`,`ديسمبر`] : [`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];
  const trend=new Chart(line,{type:`line`,data:{labels:months,datasets:[{label:`JOD`,data:[],borderColor:`#36cdca`,backgroundColor:`#09999922`,fill:true,tension:.28,pointRadius:3,pointBackgroundColor:`#63dedb`,borderWidth:2}]},options:base});
  const bars=new Chart(document.getElementById(`studio-bar`),{type:`bar`,data:{labels:regions,datasets:[{label:`JOD`,data:totals,backgroundColor:[`#099999`,`#099999`,`#099999`],borderRadius:4,maxBarThickness:40}]},options:base});
  charts=[trend,bars];
  const update=()=>{
    const key=document.getElementById(`studio-region`).value;
    const values=key===`all` ? demoData.amman.map((_,i)=>Object.values(demoData).reduce((total,row)=>total+row[i],0)) : demoData[key];
    const total=values.reduce((a,b)=>a+b,0);
    document.getElementById(`demo-sales`).textContent=total.toLocaleString(`en-US`);
    document.getElementById(`demo-orders`).textContent=Math.round(total/65).toLocaleString(`en-US`);
    trend.data.datasets[0].data=values; trend.update();
    bars.data.datasets[0].backgroundColor=Object.keys(demoData).map(k=>key===`all`||k===key ? `#16aaa7` : `#263c50`);bars.update();
  };
  document.getElementById(`studio-region`).addEventListener(`change`,update);
  update();
}
