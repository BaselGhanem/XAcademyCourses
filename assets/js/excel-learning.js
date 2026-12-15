const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tx=(lang,pair)=>pair[lang==='ar'?0:1];
const nn=n=>String(n+1).padStart(2,'0');
const outcomeLabels=[
 ['العملاء','Accounts'],['الاصناف','Products'],['التارجت','Targets'],['التوقع','Forecast'],['الهدف اليومي','Daily goal']
];
const outcomeContent=[
 [['مين تراجعت مبيعاته؟','Which accounts are slipping?'],['حدد العملاء اللي تراجعوا ووين عم تخسر مبيعات.','Find declining accounts and pinpoint where sales are slipping.']],
 [['اي صنف عنده فرصة؟','Which products can grow?'],['حدد الاصناف اللي فيها مجال نمو وركز عليها.','Spot products with room to grow and prioritize them.']],
 [['كيف اوزع التارجت؟','How do I allocate targets?'],['وزع التارجت على العملاء حسب مبيعاتهم الفعلية.','Allocate targets by customer using actual sales.']],
 [['وين رح انهي الشهر؟','Where will I finish the month?'],['ابني Sales Forecast من ارقامك وتوقع نسبة تحقيق التارجت.','Use actuals to forecast sales and estimate target attainment.']],
 [['قديش لازم ابيع اليوم؟','What do I need to sell today?'],['احسب المطلوب يوميا حتى تسكر الفجوة قبل آخر الشهر.','Calculate the daily sales needed to close the gap.']]
];
const pictograms=[
 'M8 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0m-3 10v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m2-8h3m-1.5-1.5v3',
 'M3 7l9-4 9 4-9 4-9-4zm0 0v10l9 4 9-4V7m-9 4v10m-4-16l9 4',
 'M20 12a8 8 0 1 1-8-8m5 .5 2 2 3-3M12 8a4 4 0 1 0 4 4m-4 0 6-6',
 'M4 19h16M5 15l5-5 4 3 5-7m-4 0h4v4',
 'M4 7h16v13H4V7zm4-3v5m8-5v5M4 11h16m-12 5 2 2 5-5'
];
const glyph=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${pictograms[i%pictograms.length]}"/></svg>`;
const lessonPatterns=[
 [/الدوال|معادلات|formula/i,['الدوال والمعادلات','Excel formulas'],['استخدم المعادلات لحل اسئلة المبيعات.','Apply formulas to everyday sales questions.']],
 [/power\s*query|تنظيف|clean|foundation/i,['Power Query','Power Query'],['نظف ووحد البيانات من اكثر من مصدر.','Clean and combine data from multiple sources.']],
 [/pivot|تلخيص|تحليل سريع|fast analysis/i,['Pivot Tables','PivotTables'],['لخص المبيعات حسب العميل والصنف.','Summarize sales by customer and product.']],
 [/dashboard|لوح[ةا]/i,['لوحة مبيعات','Sales dashboard'],['اعرض الاداء والتارجت وفرص البيع بوضوح.','Show performance, targets and sales opportunities.']],
 [/أتمت|اتمت|automati/i,['اتمتة التقارير','Report automation'],['حدث التقرير بدون تكرار نفس الشغل يدويا.','Refresh reporting without repeating manual work.']]
];
const stripPrefix=s=>String(s??'').replace(/^(?:المحور\s+[^:：]+|(?:module|unit)\s+[^:：]+)[:：]\s*/i,'').trim();
function outcomeList(lang,items){
 return items.map((item,i)=>{
  const short=outcomeContent[i], relevant=lang==='ar'
   ? /عملا|صنف|اصناف|تارجت|مبيعات|بيع/.test(item)
   : /account|target|sales|forecast|product|customer/.test(item.toLowerCase());
  return { label:tx(lang,outcomeLabels[i]||['نتيجة','Outcome']), title:short&&relevant?tx(lang,short[0]):item, detail:short&&relevant?tx(lang,short[1]):'' };
 });
}
function moduleList(lang,items){
 return items.map(item=>{
  const full=stripPrefix(item.title);
  const match=lessonPatterns.find(([re])=>re.test(full));
  return { title:match?tx(lang,match[1]):full, detail:match?tx(lang,match[2]):item.detail, full, source:item.detail };
 });
}
const h=(lang,k,title)=>`<header class="xl-learning-head"><span class="xl-learning-kicker">${tx(lang,k)}</span><h2>${tx(lang,title)}</h2></header>`;
export function renderExcelOutcomes({lang,items,handheld}){
 const list=outcomeList(lang,items), t=(ar,en)=>tx(lang,[ar,en]);
 const header=h(lang,['من الارقام للقرار','FROM NUMBERS TO DECISIONS'],['شو رح تقدر تعمل؟','What will you be able to do?']);
 if(handheld) return `<section class="xl-learning xl-outcomes-mobile" data-xl-outcomes>
 ${header}
 <div class="xl-outcome-tabs" role="tablist" aria-label="${t('نتائج الدورة','Course outcomes')}">
  ${list.map((entry,i)=>`<button type="button" role="tab" id="xl-outcome-tab-${i}" aria-controls="xl-outcome-panel-${i}" aria-label="${esc(entry.label)}" aria-selected="${i===0}" tabindex="${i===0?'0':'-1'}" data-xl-tab="${i}"><span aria-hidden="true">${nn(i)}</span></button>`).join('')}
 </div>
 <div class="xl-outcome-deck">
  ${list.map((entry,i)=>`<article class="xl-outcome-story" role="tabpanel" id="xl-outcome-panel-${i}" aria-labelledby="xl-outcome-tab-${i}" tabindex="0"${i===0?'':' hidden'} data-xl-panel>
   <div class="xl-story-figure"><span>${glyph(i)}</span><i aria-hidden="true">${nn(i)}</i><small>${esc(entry.label)}</small></div>
   <div class="xl-story-copy"><h3>${esc(entry.title)}</h3>${entry.detail?`<p>${esc(entry.detail)}</p>`:''}</div>
  </article>`).join('')}
 </div>
 <p class="xl-mobile-hint">${t('اختار رقم او اسحب لتشوف النتيجة الجاية.','Tap a number or swipe to explore the next outcome.')}</p>
 </section>`;
 return `<section class="xl-learning xl-outcomes-desktop">${header}
 <div class="xl-outcome-grid">${list.map((entry,i)=>`<article><span class="xl-list-icon">${glyph(i)}</span><div><h3>${esc(entry.title)}</h3>${entry.detail?`<p>${esc(entry.detail)}</p>`:''}</div><span class="xl-row-index" aria-hidden="true">${nn(i)}</span></article>`).join('')}</div>
 </section>`;
}

export function renderExcelCurriculum({lang,items,handheld}){
 const t=(ar,en)=>tx(lang,[ar,en]), list=moduleList(lang,items);
 const header=h(lang,['مسار التطبيق','THE LEARNING PATH'],['من البيانات للوحة مبيعات','From data to a sales dashboard']);
 const finish=`<div class="xl-course-output">${glyph(3)}<div><span>${t('مشروعك النهائي','FINAL PROJECT')}</span><b>${t('لوحة مبيعات قابلة للتحديث','A refreshable sales dashboard')}</b></div></div>`;
 if(handheld)return `<section class="xl-learning xl-curriculum-mobile">${header}
 <div class="xl-mobile-lessons" data-xl-lessons>
 ${list.map((entry,i)=>`<details${i===0?` open`:''}><summary><span aria-hidden="true">${nn(i)}</span><b>${esc(entry.title)}</b><i aria-hidden="true"></i></summary><p>${esc(entry.source||entry.detail)}</p></details>`).join('')}
 </div>${finish}</section>`;
 return `<section class="xl-learning xl-curriculum-desktop">${header}<ol class="xl-module-grid">${list.map((entry,i)=>`<li><span>${nn(i)}</span><div><h3>${esc(entry.title)}</h3><p>${esc(entry.detail)}</p></div></li>`).join('')}</ol>${finish}</section>`;
}

export function bindExcelLearning(root,lang){
 const wrap=root.querySelector('[data-xl-outcomes]');
 if(wrap){
  const buttons=[...wrap.querySelectorAll('[data-xl-tab]')], panels=[...wrap.querySelectorAll('[data-xl-panel]')];
  let active=0, start=null;
  const show=(index,focus=false)=>{
   active=(index+buttons.length)%buttons.length;
   buttons.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===active));tab.tabIndex=i===active?0:-1;panels[i].hidden=i!==active;});
   if(focus)buttons[active].focus();
  };
  buttons.forEach((tab,i)=>tab.addEventListener('click',()=>show(i)));
  wrap.querySelector('[role=tablist]').addEventListener('keydown',event=>{
   const rtl=lang==='ar';
   const index={ArrowRight:active+(rtl?-1:1),ArrowLeft:active+(rtl?1:-1),Home:0,End:buttons.length-1}[event.key];
   if(index!==undefined){event.preventDefault();show(index,true);}
  });
  const deck=wrap.querySelector('.xl-outcome-deck');
  deck.addEventListener('touchstart',e=>{const p=e.changedTouches[0];start=[p.clientX,p.clientY];},{passive:true});
  deck.addEventListener('touchend',e=>{
    if(!start)return;
    const p=e.changedTouches[0], dx=p.clientX-start[0],dy=p.clientY-start[1];start=null;
    if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.35)show(active+(dx>0?(lang==='ar'?1:-1):(lang==='ar'?-1:1)));
  },{passive:true});
  deck.addEventListener('touchcancel',()=>{start=null;},{passive:true});
 }
 const lessons=root.querySelector('[data-xl-lessons]');
 if(lessons){
  const rows=[...lessons.querySelectorAll('details')];
  rows.forEach(row=>row.querySelector('summary').addEventListener('click',()=>{
   if(!row.open) rows.forEach(other=>{if(other!==row)other.open=false;});
  }));
 }
}
