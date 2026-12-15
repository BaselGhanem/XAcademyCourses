// Fictional sales data used only in the course preview.
export const SALES_CASES = {
  all:   { label: ['كل المناطق','All regions'], target: 50000, sales: 36400, series: [0,3900,8800,14300,19200,25200,30700,36400], opportunity: ['عملاء تراجعت مبيعاتهم','Accounts with declining sales'] },
  amman: { label: ['عمان','Amman'], target: 25000, sales: 18350, series: [0,2300,4500,7100,9600,12900,15300,18350], opportunity: ['فرص نمو بين العملاء الحاليين','Growth opportunities at existing accounts'] },
  irbid: { label: ['اربد','Irbid'], target: 15000, sales: 12000, series: [0,1300,2900,4600,6200,8100,10000,12000], opportunity: ['اصناف تستحق متابعة','Products worth following up'] },
  zarqa: { label: ['الزرقاء','Zarqa'], target: 10000, sales: 6050, series: [0,300,1400,2600,3400,4200,5400,6050], opportunity: ['حسابات تحتاج زيارة ثانية','Accounts that need another visit'] }
};
const day=20, remaining=10;
export function salesPreviewMetrics(k) {
  const sample=SALES_CASES[k] || SALES_CASES.all;
  const forecast=Math.round(sample.sales/day*(day+remaining));
  return { ...sample, forecast, achievement: Math.round(sample.sales/sample.target*100), forecastAchievement: Math.round(forecast/sample.target*100), daily: Math.ceil((sample.target-sample.sales)/remaining) };
}
const localized=(p,lang)=>p?.[lang] || p?.ar || '';
const esc=(s)=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const number=n=>n.toLocaleString('en-US');
function snapshot(k,lang){
  const m=salesPreviewMetrics(k),t=(a,e)=>lang==='ar'?a:e;
  const y=(value)=>142-Math.round(value/m.target*115);
  const pts=m.series.map((value,i)=>[18+i*32,y(value)]);
  const actual=pts.map(([x,v],i)=>`${i?'L':'M'}${x},${v}`).join('');
  const last=pts.at(-1);
  const onTrack=m.forecast>=m.target;
  const rep=k==='amman'||k==='zarqa'?onTrack?'rep-ontrack':'rep-review':onTrack?'rep-win':'rep-focus';
  return `<div class="xs-metrics"><div><span>${t('المحقق لليوم','Actual to date')}</span><strong dir="ltr">${m.achievement}%</strong><small dir="ltr">${number(m.sales)} JOD</small></div><div><span>${t('المتوقع نهاية الشهر','Forecast attainment')}</span><strong dir="ltr">${m.forecastAchievement}%</strong><small dir="ltr">${number(m.forecast)} JOD</small></div><div><span>${t('المطلوب يوميا','Daily sales needed')}</span><strong dir="ltr">${number(m.daily)}</strong><small>JOD / ${t('يوم','day')}</small></div></div>
  <div class="xs-chart" dir="ltr"><svg viewBox="0 0 360 162" aria-hidden="true" preserveAspectRatio="none">
  <defs><linearGradient id="xs-fill" x2="0" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#8de8be" stop-opacity=".27"/><stop offset="1" stop-color="#8de8be" stop-opacity=".015"/></linearGradient></defs>
  <path d="M18 36h324M18 73h324M18 107h324M18 142h324" stroke="#bdf0d439" stroke-width=".65"/>
  <path d="${actual}L${last[0]},142L18,142Z" fill="url(#xs-fill)"/><path d="${actual}" stroke="#9df0c7" fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M${last.join(',')}L342,${y(m.forecast)}" stroke="#f4cb87" fill="none" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${last[0]}" cy="${last[1]}" r="4" fill="#e2ffee"/>
  </svg><div><span>1</span><span>20</span><span>30</span></div></div>
  <div class="xs-figure-footer"><span><i></i>${t('فعلي','Actual')}</span><span><i></i>${t('متوقع','Forecast')}</span></div>
  <div class="xs-coach" data-xs-state="${onTrack?'on-track':'behind'}"><div class="xs-portrait"><img src="./assets/img/excel-sales/${rep}.webp" width="184" height="206" alt="" decoding="async"></div><div><strong>${onTrack?t('على مسار تحقيق التارجت','On pace to hit target'):t('في فجوة قبل نهاية الشهر','Projected to miss target')}</strong><small>${t(...m.opportunity)}</small></div></div>`;
}
export function excelSalesPreview(lang){
  const t=(a,e)=>lang==='ar'?a:e;
  return `<section class="xs-report" data-xs-report aria-label="${t('معاينة تقرير اداء المبيعات','Sales performance report preview')}">
    <div class="xs-report-top"><div><span class="xs-overline">SALES COMMAND / 01</span><h2>${t('وين واقف من التارجت؟','Where are you against target?')}</h2></div><label><span>${t('المنطقة','Region')}</span><select data-xs-region>${Object.entries(SALES_CASES).map(([k,m])=>`<option value="${k}">${t(...m.label)}</option>`).join('')}</select></label></div>
    <div data-xs-result aria-live="polite">${snapshot('all',lang)}</div>
    <p class="xs-preview-note">${t('بيانات تدريبية. التوقع على اساس معدل اول ٢٠ يوم، وليس نتيجة مضمونة.','Training data. The forecast projects the first 20 days at their current pace.')}</p>
  </section>`;
}
export function bindExcelSales(lang){
  document.querySelectorAll('[data-xs-report]').forEach(report=>{
    const filter=report.querySelector('[data-xs-region]');
    filter?.addEventListener('change',()=>{report.querySelector('[data-xs-result]').innerHTML=snapshot(filter.value,lang)});
  });
}
export function excelSalesOverview({course,cohort,lang,meta,hours,compact}){
  const t=(a,e)=>lang==='ar'?a:e;
  if(compact) return `<section class="xs-hero xs-compact xs-mobile-opening" aria-labelledby="xs-mobile-opening-title">
    <div class="xs-opening-art" aria-hidden="true"><svg viewBox="0 0 70 48" fill="none"><path d="M4 42h62M6 33l13-8 12 4 13-13 8 4 14-14" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="66" cy="6" r="3.5" fill="currentColor"/></svg></div>
    <h1 id="xs-mobile-opening-title">${t('لا تستنى آخر الشهر.<br><em>اقرا مبيعاتك اليوم.</em>','Don’t wait for month-end.<br><em>Read your sales today.</em>')}</h1>
    <p class="xs-opening-intro">${t('تعلم كيف تكتشف وين عم تخسر مبيعات، وتتوقع تحقيق التارجت من ارقامك الفعلية.','Find where sales are slipping and forecast target attainment from your actual numbers.')}</p>
    ${cohort?`<p class="xs-opening-facts">${cohort.sessions?.length || 0} ${t('جلسات اونلاين','online sessions')}${hours?` <i aria-hidden="true"></i> ${hours} ${t('ساعة','hours')}`:''}</p>`:''}
  </section>`;
  return `<div class="xs-hero"><div class="xs-copy">
    <div class="xs-overline"><span></span> X ACADEMY / SALES SERIES</div>
    <p class="xs-name">${esc(localized(course.title,lang))}</p>
    <h1>${t('لا تستنى آخر الشهر.<br><em>اقرا مبيعاتك اليوم.</em>','Don’t wait for month-end.<br><em>Read your sales today.</em>')}</h1>
    <p class="xs-intro">${esc(localized(course.intro,lang))}</p>
    <div class="xs-skills"><span>01 ${t('فرص البيع','Opportunities')}</span><span>02 ${t('التارجت','Targets')}</span><span>03 Forecast</span></div>
    ${cohort?`<div class="xs-facts"><div><b>${cohort.sessions?.length || 0} ${t('جلسات','sessions')}</b><small>${hours || 0} ${t('ساعة اونلاين','online hours')}</small></div><div><b dir="ltr">${esc(meta.start)} – ${esc(meta.end)}</b><small>${t('المجموعة القادمة','Next cohort')}</small></div></div>`:''}
  </div>${excelSalesPreview(lang)}</div>`;
}
export function excelSalesProject(lang){
 const t=(a,e)=>lang==='ar'?a:e;
 return `<section class="xs-case">
  <span class="xs-overline">X ACADEMY / THE FIELD CASE</span>
  <h2>${t('من الحيرة لخطة بيع','From a sales gap to a plan')}</h2>
  <p>${t('نفس المندوب، نفس السوق. اللي تغير هو كيف قرأ ارقامه.','Same rep, same market. What changed was how she read the numbers.')}</p>
  <div class="xs-case-scenes">
   <article><img src="./assets/img/excel-sales/rep-focus.webp" width="184" height="206" alt=""><div><span>01 / ${t('قبل التحليل','BEFORE ANALYSIS')}</span><h3>${t('بزور وببيع. بس وين الخلل؟','I’m making calls. What am I missing?')}</h3><p>${t('المبيعات متراجعة، بس التقرير ما بيحكي مين من العملاء تراجع ولا اي صنف لازم تركز عليه.','Sales are down, but the report doesn’t show which accounts slipped or which product needs attention.')}</p></div></article>
   <article><img src="./assets/img/excel-sales/rep-win.webp" width="184" height="206" alt=""><div><span>02 / ${t('بعد التحليل','AFTER ANALYSIS')}</span><h3>${t('هلأ بعرف مين اراجع وشو اعمل.','Now I know who to call and why.')}</h3><p>${t('بتطلع من لوحة Excel بقائمة عملاء للمتابعة، وفرص حسب الصنف، ورقم واضح للبيع المطلوب كل يوم.','The Excel dashboard gives you accounts to follow up, product opportunities, and a daily sales figure to aim for.')}</p></div></article>
  </div>
 </section>`;
}
