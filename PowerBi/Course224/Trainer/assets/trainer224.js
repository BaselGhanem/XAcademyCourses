(function course224TrainerApp(){
  `use strict`;
  const plans={
    1:{
      phase:`CONNECT`,
      intro:`نبدأ بقصة Nova، ثم نصل مصادر متعددة ونبني أول تقرير تفاعلي يجيب عن سؤال عمل. المهم فهم مصدر البيانات ومستواها، وليس مجرد رسم Chart.`,
      question:`أي Region أو Branch يحتاج انتباه الإدارة أولاً؟`,
      case:`NOVA · DATA TO REPORT`,
      steps:[
        {time:`00–10`,title:`افتتاح القضية التجارية`,say:`عرّف شركة Nova والتحدي: البيانات موزعة بين مبيعات وموظفين وموازنة ومصادر Web. المطلوب قرار إداري واضح.`,show:`افتح Nova Company Profile، واستعرض Business Performance 360 والبيانات المتاحة.`,practice:`اطلب من المتدربين صياغة سؤال تحليلي واحد قبل فتح أي Chart.`,check:`كل متدرب يحدد سؤالاً قابلاً للإجابة، مثل Revenue by Region.`},
        {time:`10–25`,title:`التثبيت وجولة Power BI`,say:`اشرح دورة العمل: Get Data ثم Transform ثم Model ثم Report، والفرق بين Report وData وModel Views.`,show:`افتح Power BI Desktop وورّهم الواجهة والـRibbon واللوحات الأساسية.`,practice:`يفتح كل متدرب ملف PBIX جديداً ويتنقل بين الواجهات.`,check:`يستطيع المتدرب تحديد مكان Get Data وTransform Data وReport View.`},
        {time:`25–45`,title:`ربط مصادر الملفات`,say:`فرّق بين المصدر والجدول المحمّل. لا تفترض أن جميع الملفات لها نفس الأعمدة أو نفس مستوى التفاصيل.`,show:`Get Data من Excel وCSV وTXT من Day01 Source Pack، مع معاينة Headers وأنواع البيانات.`,practice:`يربط المتدرب المصادر ويفحص أسماء الجداول والحقول قبل Load.`,check:`لا أعمدة مفقودة بسبب Header غير صحيح، وأنواع الحقول المهمة واضحة.`},
        {time:`45–70`,title:`Web وPDF ومفهوم ETL`,say:`اشرح Extract → Transform → Load على مصادر حقيقية، وأن بيانات Web Targets ليست بالضرورة على مستوى صف مبيعات.`,show:`افتح Budget PDF وNova Branch Performance من Web Connector، ثم Transform Data.`,practice:`يحدد المتدرب اختلاف مستوى التفاصيل بين مصدر المبيعات وأهداف Web الأسبوعية.`,check:`يشرح المتدرب لماذا لا نجمع جداول مختلفة الـGrain دون تحقق.`},
        {time:`70–95`,title:`أول لوحة وتحكم تفاعلي`,say:`ابدأ بالمؤشر، ثم المقارنة، ثم أداة الفلترة؛ لا تجعل تنسيق الشكل يسبق صحة الرقم.`,show:`أنشئ Total Revenue Card وRevenue by Region Bar Chart وChannel Slicer من بيانات المبيعات المناسبة.`,practice:`يعيد المتدرب بناء الثلاثة Visuals ويختبر تغيرها مع Slicer.`,check:`الـCard والـBar متسقان، والـSlicer يؤثر على Visuals المطلوبة.`},
        {time:`95–120`,title:`اختبار القرار وحفظ الناتج`,say:`اسأل: ما المنطقة التي تستحق المتابعة؟ وما الدليل؟ وضّح أن الـInsight أهم من ألوان الرسم.`,show:`اختبر Filters وInteractions، وراجع أسماء الصفحات والحقول، ثم Save As.`,practice:`يحفظ Nova_Business_Performance_360 باسمه ويذكر Insight واحداً مدعوماً برقم.`,check:`ملف PBIX محفوظ؛ السؤال الإداري واضح؛ وجميع الـVisuals تتفاعل كما ينبغي.`}
      ],
      output:`نسخة أولى من Nova Business Performance 360 تضم Revenue Card وRegion Bar وChannel Slicer، مع اتصال فعلي بالمصادر وفهم لمسار ETL.`,
      criteria:`التحقق: الاتصال بالمصادر، تمييز اختلاف الـGrain، تفاعل الفلاتر، وحفظ ملف PBIX.`,
      challenge:`لا تكتفِ بعرض Revenue: حدد Region أو Branch يحتاج متابعة، واشرح لماذا باستخدام الرسم والفلتر.`,
      resources:[
        {title:`Nova Company Profile`,type:`WEB`,url:`../week1/day1/web/Nova_Company_Profile.html`},
        {title:`Day 01 Source Pack`,type:`ZIP`,url:`../week1/day1/downloads/Day01_CONNECT_EVERYTHING.zip`},
        {title:`Branch Performance Web`,type:`WEB`,url:`../week1/day1/web/Branch_Performance.html`}
      ]
    },
    2:{
      phase:`CLEAN`,
      intro:`نحوّل Nova Branch Daily Performance من مصدر غير موثوق إلى Power Query pipeline قابلة لإعادة التشغيل، مع الحفاظ على المعنى الصحيح للقيم الناقصة والتواريخ والأخطاء.`,
      question:`كيف نضمن أن رقم Revenue صحيح قبل عرضه على الإدارة؟`,
      case:`NOVA · POWER QUERY`,
      steps:[
        {time:`00–10`,title:`مراجعة وتحديد Grain`,say:`راجع ETL من اليوم الأول ثم أكد أن السجل المنطقي هو Branch ID + Date، وليس Branch وحده.`,show:`افتح ملف Nova Branch Daily Performance غير المنظف، وعرّف مفاتيح الصف.`,practice:`يكتب المتدرب تعريف Grain ويحدد الأعمدة التي يجب تدقيقها.`,check:`يفهم الجميع لماذا يمكن للفرع نفسه الظهور في أكثر من تاريخ.`},
        {time:`10–30`,title:`فحص الأنواع والتواريخ`,say:`Data Type ليس مجرد تنسيق؛ اختلاف Locale قد يغيّر معنى اليوم والشهر. لا تحول التاريخ المعطوب إلى تاريخ افتراضي صامت.`,show:`Power Query Editor، Column Profile، Change Type with Locale، ومراجعة الصفوف التي تنتج Errors.`,practice:`يعالج المتدرب التواريخ الصحيحة ويضع الحالات غير الصالحة في قائمة استثناءات.`,check:`تم توثيق القيم المعطوبة ولم تُستبدل بتاريخ مخترع.`},
        {time:`30–50`,title:`تنظيف النصوص والتصنيفات`,say:`Trim يزيل المسافات الزائدة من الأطراف، وClean يعالج المحارف غير القابلة للطباعة. وحّد Region وChannel حسب قاموس واضح.`,show:`Transform → Format → Trim / Clean ثم Replace Values لتوحيد التسميات.`,practice:`يطبق المتدرب التنظيف على حقول التصنيف وأسماء المديرين.`,check:`Region وChannel لا يحتويان اختلافات غير مبررة للمسمى نفسه.`},
        {time:`50–75`,title:`Nulls وErrors بقرار تحليلي`,say:`Revenue أو Cost أو Headcount المفقود ليس صفراً تلقائياً؛ اتخذ قرار معالجة موثقاً حسب القاعدة التجارية.`,show:`افحص Nulls وErrors في الأعمدة الرقمية وشرح Replace Errors مقابل Remove Errors.`,practice:`يصنف المتدرب القيم الناقصة إلى قابلة للتصحيح وحالات تحتاج مراجعة.`,check:`لا توجد معالجة صامتة تغيّر الأرقام، والاستثناءات قابلة للتفسير.`},
        {time:`75–100`,title:`Duplicates وApplied Steps`,say:`فرّق بين صف مكرر فعلياً وبين سجلين صالحين للفرع في تاريخين مختلفين. ترتيب الخطوات يؤثر على النتيجة.`,show:`حالات Duplicate، Remove Duplicates بعد تحديد Grain، ثم Applied Steps وRefresh Preview.`,practice:`يزيل المتدرب التكرار الحقيقي ويعيد تشغيل الخطوات دون تدخل يدوي.`,check:`Grain سليم، عدد الصفوف مفهوم، ولا توجد خطوة تنشئ أخطاء جديدة.`},
        {time:`100–120`,title:`تحدي Customer Master المستقل`,say:`انتقل من التوجيه المباشر إلى الاستقلال: نفس مبادئ التنظيف لكن بدون وصفة خطوة بخطوة.`,show:`افتح Customer Master والـCleaning Checklist وحدد نقطة التسليم.`,practice:`ينظّف المتدرب Customer Master بنفسه، ويراجع الـKeys والقيم الناقصة.`,check:`الجدولان نظيفان ويقبلان Refresh، مع سجل واضح للاستثناءات.`}
      ],
      output:`Nova Branch Daily Performance وCustomer Master بنسختين نظيفتين، بخطوات Applied Steps مفهومة وقابلة للـRefresh.`,
      criteria:`التحقق: Branch ID + Date Grain، أنواع بيانات صحيحة، تصنيفات موحّدة، إزالة التكرار الحقيقي فقط، وعدم تحويل Nulls إلى صفر بلا مبرر.`,
      challenge:`نظّف Customer Master باستخدام قائمة التدقيق فقط؛ قدم ما تغير، وما بقي استثناءً، ولماذا.`,
      resources:[
        {title:`Day 02 Cleaning Lab`,type:`ZIP`,url:`../week1/day2/downloads/Day02_CLEAN_DATA.zip`},
      ]
    },
    3:{
      phase:`AUTOMATE`,
      intro:`نستخدم ملفات Sales الشهرية من Nova لبناء Pipeline واحدة. ثم نضيف Masters ونجرب وصول ملف April عبر Refresh فقط، دون Copy/Paste أو تعديل الاستعلام يدوياً.`,
      question:`هل نستطيع إضافة شهر مبيعات جديد دون إعادة البناء؟`,
      case:`NOVA · FOLDER PIPELINE`,
      steps:[
        {time:`00–10`,title:`تحديد مشكلة العمل والـBaseline`,say:`كل شهر يصل ملف Sales جديد. الحل ليس دمجاً يدوياً جديداً بل استعلام Folder يعتمد على بنية موحدة.`,show:`اعرض ملفات January وFebruary وMarch وهدف الوصول إلى April.`,practice:`يشرح المتدرب لماذا تعتمد الاستمرارية على شكل الملفات ومفاتيحها.`,check:`Baseline واضح: Jan–Mar = 120,000 معاملة في ملفات التدريب.`},
        {time:`10–35`,title:`Folder Connector وCombine`,say:`اجمع الملفات لاستخراج الصفوف، واحتفظ باسم الملف المصدر لتتبع المعاملات.`,show:`Get Data → Folder → Combine & Transform Data وربط مجلد Monthly_Sales.`,practice:`يبني المتدرب استعلام Combine لـJanuary–March ويراجع تحويل نموذج الملف.`,check:`النتيجة 120,000 صف، واسم الملف المصدر موجود، ولا يوجد Header مكرر كبيانات.`},
        {time:`35–55`,title:`Append مقابل Merge وإدارة Queries`,say:`Append يزيد الصفوف، بينما Merge يضيف حقولاً عبر Keys. اشرح Reference مقابل Duplicate، وEnable Load للاستعلام النهائي.`,show:`لوحة Queries وQuery Dependencies واستعلامات التحضير الناتجة من Combine.`,practice:`يميّز المتدرب نوع العملية المناسب للمبيعات الشهرية أو للجداول المرجعية.`,check:`يفهم لماذا لا نحمّل كل استعلام تحضيري إلى الـModel.`},
        {time:`55–80`,title:`Merge مع Master Tables`,say:`كل Merge يحتاج مفتاحاً سليماً وMaster غير مكرر على المفتاح؛ تكرار المفتاح في Master قد يضاعف الصفوف.`,show:`Merge مع Branch Master ثم Customer Master ثم Product Master، مع Expand للحقول المطلوبة.`,practice:`ينفذ المتدرب الـMerges بالتتابع ويختار الأعمدة الضرورية فقط.`,check:`عدد الصفوف لا يتضخم بعد أي Merge، والمفاتيح غير المطابقة ظاهرة للمراجعة.`},
        {time:`80–100`,title:`تدقيق الجودة وتحضير التحميل`,say:`قارن الأعداد والإيراد بالمراجع المعتمدة، ثم حمّل Analytical Query النهائية فقط.`,show:`Count Rows، الأعمدة المضافة، Missing Keys، Enable Load وClose & Apply.`,practice:`يتحقق المتدرب من ثبات 120,000 صف ومن سلامة التوسيع والتحميل.`,check:`لا تضاعف للمعاملات، والأعمدة الجديدة صحيحة، واستعلامات Staging غير محمّلة بلا حاجة.`},
        {time:`100–120`,title:`اختبار April وRefresh`,say:`نجاح الأتمتة ليس أن April يظهر بعد خطوات جديدة، بل أنه يظهر دون تعديل الاستعلام.`,show:`أضف ملف April إلى نفس المجلد ثم نفّذ Refresh وقارن الأعداد.`,practice:`يكرر المتدرب الاختبار بنفسه ويتحقق من بيانات April الجديدة.`,check:`Jan–Apr = 160,000 صف، دون Copy/Paste أو خطوات يدوية أو تغيير مفاتيح.`}
      ],
      output:`Power Query Folder pipeline تجمع المبيعات الشهرية وتضيف بيانات Branch وCustomer وProduct، وتستوعب April من خلال Refresh فقط.`,
      criteria:`التحقق: 120,000 معاملة قبل April ثم 160,000 بعدها، دون تضاعف في الـMerge، مع بقاء Source File Name.`,
      challenge:`أعد العملية من مجلد المصدر حتى الجدول النهائي، ثم برهن دخول April بالـRefresh وحده.`,
      resources:[
        {title:`Day 03 Automation Pack`,type:`ZIP`,url:`../week1/day3/downloads/Day03_STOP_COPYING_FILES_LEARNER.zip`},
        {title:`Data Lineage`,type:`MD`,url:`../datasets/DATA_LINEAGE.md`},
      ]
    }
  };
  Object.assign(plans,additionalTrainerPlans());
  const ready=new Set([1,2,3,4,5,6,7,8,9,10]);
  const sourceDays=typeof DAYS!==`undefined`?DAYS:[];
  const view=document.body.dataset.view;
  const id=Number(new URLSearchParams(location.search).get(`id`)||`1`);
  const titleMap=new Map(sourceDays.map(day=>[day.id,day]));
  const escapeHtml=value=>String(value).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`);
  function getSaved(key,fallback){
    try{const saved=localStorage.getItem(key);return saved===null?fallback:JSON.parse(saved)}catch{return fallback}
  }
  function setSaved(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
  function createNav(){
    const parent=document.getElementById(`xp-days`);
    if(!parent)return;
    sourceDays.forEach(day=>{
      const linked=ready.has(day.id);
      const a=document.createElement(linked?`a`:`div`);
      a.className=`xp-day-link${view===`day`&&day.id===id?` is-active`:``}${linked?``:` is-planned`}`;
      if(linked)a.href=`day.html?id=${day.id}`;
      if(view===`day`&&day.id===id)a.setAttribute(`aria-current`,`page`);
      a.innerHTML=`<span class="xp-day-numeral">${String(day.id).padStart(2,`0`)}</span><span class="xp-day-text"><strong>${escapeHtml(day.titleAr)}</strong><small>${linked?`خطة المدرب جاهزة`:`قيد التجهيز`}</small></span>`;
      parent.append(a);
    });
    const toggle=document.getElementById(`xp-toggle`);
    const back=document.getElementById(`xp-backdrop`);
    const close=()=>{document.body.classList.remove(`xp-open`);toggle?.setAttribute(`aria-expanded`,`false`);if(back)back.hidden=true};
    toggle?.addEventListener(`click`,()=>{const open=document.body.classList.toggle(`xp-open`);toggle.setAttribute(`aria-expanded`,String(open));if(back)back.hidden=!open});
    back?.addEventListener(`click`,close);
    document.addEventListener(`keydown`,event=>{if(event.key===`Escape`)close()});
  }
  function renderOverview(){
    const cards=document.getElementById(`xp-daycards`);
    if(cards){
      sourceDays.forEach(day=>{
        const linked=ready.has(day.id);
        const el=document.createElement(linked?`a`:`article`);
        el.className=`xp-daycard${linked?``:` is-planned`}${day.id===6?` is-featured`:``}`;
        if(linked)el.href=`day.html?id=${day.id}`;
        const date=courseDayMeetings(day).map(slot=>new Date(`${slot.date}T12:00:00`).toLocaleDateString(`en-GB`,{day:`2-digit`,month:`short`}).toUpperCase()).join(` + `);
        el.innerHTML=`<div class="xp-daycard-head"><span class="xp-card-num">DAY ${String(day.id).padStart(2,`0`)}</span><span class="xp-card-date">${escapeHtml(date)}</span></div><h3>${escapeHtml(day.titleAr)}</h3><div class="xp-daycard-foot"><span>${linked?`خطة المدرب · 120 دقيقة`:`قيد التجهيز`}</span><span>${linked?`↖`:`-`}</span></div>`;
        cards.append(el);
      });
    }
    document.querySelectorAll(`[data-prep]`).forEach(box=>{
      const key=`xa224_preflight_${box.dataset.prep}`;
      box.checked=getSaved(key,false);
      box.addEventListener(`change`,()=>setSaved(key,box.checked));
    });
  }
  function renderDay(){
    const plan=plans[id];
    const day=titleMap.get(id);
    if(!plan||!day){location.replace(`index.html`);return;}
    document.title=`Day ${String(id).padStart(2,`0`)} | Trainer Studio · Course224`;
    const assign=(selector,value)=>{const element=document.querySelector(selector);if(element)element.textContent=value};
    assign(`#xp-crumb-day`,`DAY ${String(id).padStart(2,`0`)}`);
    assign(`#session-phase`,`DAY ${String(id).padStart(2,`0`)} · ${plan.phase}`);
    assign(`#session-title`,day.titleAr);
    assign(`#session-intro`,plan.intro);
    assign(`#session-case`,plan.case);
    assign(`#session-stage-count`,`${plan.steps.length} TRAINER STAGES`);
    assign(`#session-question`,plan.question);
    assign(`#session-output`,plan.output);
    assign(`#session-criteria`,plan.criteria);
    assign(`#session-challenge`,plan.challenge);
    const stepsRoot=document.getElementById(`trainer-steps`);
    const key=`xa224_steps_day${id}`;
    const completed=new Set(getSaved(key,[]));
    function updateProgress(){
      assign(`#progress-label`,`${completed.size} / ${plan.steps.length}`);
      document.getElementById(`progress-bar`).style.width=`${completed.size/plan.steps.length*100}%`;
    }
    plan.steps.forEach((step,index)=>{
      const number=index+1;
      const article=document.createElement(`article`);
      article.className=`trainer-step${completed.has(number)?` is-done`:``}`;
      const fields=[
        [`شو أحكي؟`,step.say,``],
        [`شو أعرض؟`,step.show,``],
        [`تطبيق المتدرب`,step.practice,``],
        [`نقطة تحقق`,step.check,` check`]
      ];
      article.innerHTML=`<div class="step-head"><div class="step-head-main"><span class="step-number">${String(number).padStart(2,`0`)}</span><div><h3>${escapeHtml(step.title)}</h3><small>${escapeHtml(step.time)} MIN</small></div></div><label class="step-complete"><input type="checkbox" aria-label="إنجاز المرحلة ${number}"${completed.has(number)?` checked`:``}>تم الإنجاز</label></div><div class="step-fields">${fields.map(([label,value,extra])=>`<div class="step-field${extra}"><b>${escapeHtml(label)}</b><p>${escapeHtml(value)}</p></div>`).join(``)}</div>`;
      const checkbox=article.querySelector(`input`);
      checkbox.addEventListener(`change`,()=>{
        if(checkbox.checked)completed.add(number);else completed.delete(number);
        article.classList.toggle(`is-done`,checkbox.checked);
        setSaved(key,[...completed]);
        updateProgress();
      });
      stepsRoot.append(article);
    });
    updateProgress();
    const links=document.getElementById(`session-links`);
    plan.resources.forEach(resource=>{
      const a=document.createElement(`a`);
      a.href=resource.url;a.target=`_blank`;a.rel=`noopener`;
      a.innerHTML=`<span class="resource-icon">${escapeHtml(resource.type)}</span><span><strong>${escapeHtml(resource.title)}</strong><small>OPEN RESOURCE ↖</small></span>`;
      if(resource.pending){
        a.removeAttribute(`href`);a.setAttribute(`aria-disabled`,`true`);
        a.querySelector(`small`).textContent=`بانتظار رفع الملف`;
        fetch(resource.url,{method:`HEAD`,cache:`no-store`}).then(response=>{
          if(!response.ok||(response.headers.get(`content-type`)||``).includes(`text/html`))return;
          a.href=resource.url;a.download=`Nova.pbix`;a.removeAttribute(`aria-disabled`);a.querySelector(`small`).textContent=`DOWNLOAD PBIX`;
        }).catch(()=>{});
      }
      links.append(a);
    });
    const note=document.getElementById(`trainer-notes`);
    const noteKey=`xa224_trainer_notes_day${id}`;
    note.value=getSaved(noteKey,``);
    note.addEventListener(`input`,()=>setSaved(noteKey,note.value));
    const prev=document.getElementById(`day-prev`);
    const next=document.getElementById(`day-next`);
    if(id>1){prev.href=`day.html?id=${id-1}`;prev.textContent=`السابق · DAY ${String(id-1).padStart(2,`0`)}`;}
    else{prev.classList.add(`disabled`);prev.removeAttribute(`href`);prev.textContent=`لا يوجد يوم سابق`;}
    if(ready.has(id+1)){next.href=`day.html?id=${id+1}`;next.textContent=`التالي · DAY ${String(id+1).padStart(2,`0`)}`;}
    else{next.classList.add(`disabled`);next.removeAttribute(`href`);next.textContent=`اليوم التالي قيد التجهيز`;}
  }
  createNav();
  if(view===`overview`)renderOverview();
  if(view===`day`)renderDay();
})();
function additionalTrainerPlans(){
  return {
    4:{
      phase:`MODEL`,
      intro:`ننقل بيانات Nova من جداول قابلة للتحديث إلى Star Schema موثوق. نراجع Merge وAppend وملفات Excel الشهرية، ثم نحدد FactSales وDimensions ونبني علاقات صحيحة قبل أي DAX.`,
      question:`كيف نجعل كل Dimension تفلتر كامل المبيعات دون ازدواجية أو أرقام مضللة؟`,
      case:`NOVA · STAR SCHEMA`,
      steps:[
        {time:`00–15`,title:`تثبيت Merge وAppend وGrain`,
          say:`راجع اليوم الثالث: Append يضيف صفوفاً متجانسة، وMerge يضيف أعمدة اعتماداً على مفتاح. فرّق بين عينات المراجعة وبيانات المبيعات الكاملة.`,
          show:`افتح تمارين Merge وAppend داخل Day04 Lab، ثم حدد Grain في FactSales: معاملة واحدة لكل Transaction ID.`,
          practice:`يطبق المتدرب مراجعة صغيرة لكل من Merge وAppend ويشرح متى يستخدم كل عملية.`,
          check:`لا يخلط بين إضافة الصفوف وإضافة الأعمدة؛ ويحدد Transaction ID مفتاحاً لسجل البيع.`},
        {time:`15–35`,title:`Excel Folder والعدّ المرجعي`,
          say:`فكرة الـFolder تشمل Excel أيضاً، لكن نموذج اليوم الأساسي يحتاج جميع معاملات January–April دون اقتطاع.`,
          show:`Combine لملفات Excel الشهرية January–April: 160,000 معاملة. اختبر إضافة May في نسخة Folder Review منفصلة لتصبح 200,000 بعد Refresh.`,
          practice:`يوثق المتدرب عدد المعاملات قبل May وبعدها، ويحافظ على نموذج Jan–Apr الأساسي لإكمال اليوم.`,
          check:`Jan–Apr = 160,000؛ Folder Review بعد May = 200,000؛ دون احتساب May ضمن نموذج الـ160K المرجعي.`},
        {time:`35–55`,title:`تمييز Fact وDimensions`,
          say:`FactSales يسجّل الحدث القابل للجمع، وDimensions تعطيه وصفاً. مفتاح الـDimension يجب أن يكون فريداً؛ لا تفترض أن List Price يساوي سعر المعاملة.`,
          show:`حمّل FactSales وDimProduct وDimCustomer وDimBranch وDimDate، وعرّف مفاتيح كل جدول. راجع 240 Product و8,000 Customer و100 Branch و730 Date.`,
          practice:`يرسم المتدرب مخطط Star صغيراً ويصنف الأعمدة إلى Fact أو Dimension.`,
          check:`خمسة جداول أساسية؛ Keys فريدة في Dimensions؛ التاريخ Date حقيقي وليس نصاً.`},
        {time:`55–80`,title:`العلاقات: Auto Detect ثم مراجعة`,
          say:`استخدم Auto Detect كنقطة بداية لا كحكم نهائي. العلاقات المطلوبة 1:* من الـDimension إلى FactSales باتجاه فلترة واحد.`,
          show:`راجع علاقات Product وBranch، ثم أنشئ عند الحاجة DimCustomer[Customer Code] → FactSales[Customer ID] وDimDate[Date] → FactSales[Order Date].`,
          practice:`يصل المتدرب الجداول الأربعة، ويفحص Cardinality وCross-filter direction وحالة Active.`,
          check:`أربع علاقات أساسية نشطة، كل منها One-to-Many وSingle direction من Dimension إلى Fact.`},
        {time:`80–105`,title:`تنسيق Star Schema والتحقق الرقمي`,
          say:`النموذج الجيد ليس خطوطاً جميلة فقط؛ يجب أن يفلتر ويعيد أرقاماً صحيحة. افحص Count وRevenue قبل بناء مؤشرات متقدمة.`,
          show:`رتّب FactSales في الوسط حوله Dimensions، واختبر فلترة Region وProduct وCustomer وDate. قارن الإيراد المرجعي Jan–Apr: 12,534,018.65 JOD.`,
          practice:`يعيد المتدرب اختبار الفلاتر ويقارن جمع Revenue مع المرجع دون مضاعفة للصفوف.`,
          check:`160,000 صف في FactSales، إيراد مطابق للمرجع، والفلاتر من جميع Dimensions تعمل.`},
        {time:`105–120`,title:`تحدي الاستقلال والتسليم`,
          say:`اطلب تفسير كل علاقة في النموذج، ولا تقبل نتيجة Auto Detect دون تدقيق. هذا هو الأساس الذي ستبنى عليه Measures غداً.`,
          show:`اعرض القائمة النهائية للفحص: Keys، 1:*، Single، Active، Rows، Revenue، ولقطة Model View.`,
          practice:`ينشئ المتدرب العلاقات الناقصة يدوياً، يختبرها، ويحفظ نسخة العمل الجاهزة لليوم الخامس.`,
          check:`ملف العمل محفوظ، أربع علاقات سليمة، Screenshot للموديل، ونتائج تحقق موثقة.`}
      ],
      output:`Nova Star Schema: جدول FactSales يحوي كامل 160,000 معاملة Jan–Apr، محاطاً بأربعة Dimensions وعلاقات 1:* سليمة، وجاهز لبناء DAX.`,
      criteria:`التحقق: 240 Product · 8,000 Customer · 100 Branch · 730 Date، إيراد Jan–Apr = 12,534,018.65 JOD. اختبار May (200K) على نسخة Folder Review منفصلة.`,
      challenge:`شغّل Auto Detect ثم صحح العلاقات بنفسك. أثبت أن DimCustomer وDimDate وDimBranch وDimProduct تفلتر FactSales، وأن عدد المعاملات والإيراد لم يتغيرا.`,
      resources:[
        {title:`Day 04 Model Lab`,type:`ZIP`,url:`../week2/day4/downloads/Day04_MODEL_THE_BUSINESS.zip`},
        {title:`Day 04 Process Flow`,type:`SVG`,url:`../concepts/assets/day4-process-flow.svg`},
        {title:`Concept Studio`,type:`WEB`,url:`../concepts/index.html`},
        {title:`Data Lineage`,type:`MD`,url:`../datasets/DATA_LINEAGE.md`}
      ]
    },
    5:{
      phase:`MEASURE`,
      intro:`نحوّل نموذج Nova إلى Sales Overview: نحسب أعمدة صفية في Power Query، وننشئ DAX Measures أساسية، ثم نبني KPIs وVisuals وSlicers تشرح أداء المبيعات.`,
      question:`كيف يتحوّل جدول FactSales إلى KPIs وتقرير يجيب عن أسئلة الإدارة؟`,
      case:`NOVA · SALES OVERVIEW`,
      steps:[
        {time:`00–10`,title:`افتتاح وتحقيق نموذج اليوم الرابع`,
          say:`راجع لماذا تبدأ الحسابات من Model صحيح. اشرح الفرق القادم بين Column تُحسب لكل صف وMeasure تتغير حسب الفلترة.`,
          show:`افتح Day05 PBIP في Power BI Desktop، ثم Refresh، وافحص FactSales = 160,000 والإيراد Jan–Apr = 12,534,018.65 JOD.`,
          practice:`يفتح المتدرب مشروع البداية ويتحقق من وجود FactSales والعلاقات والبيانات المطلوبة.`,
          check:`ملف PBIP يفتح بنجاح في Desktop، والنموذج يحوي بيانات Jan–Apr الكاملة قبل التعديل.`},
        {time:`10–30`,title:`ثلاثة أعمدة داخل Power Query`,
          say:`أعمدة Power Query هنا حسابات على مستوى المعاملة، ولا تعتبر Measures. Gross Sales يسبق الخصم، وRevenue صافي بعد الخصم.`,
          show:`Custom Column: Gross Sales = Quantity × Unit Price؛ Discount Amount = Gross Sales − Revenue؛ Discount Status باستخدام if [Discount %] > 0 then "Discounted" else "Full Price".`,
          practice:`ينشئ المتدرب الأعمدة الثلاثة ثم يطبق Close & Apply ويفحص الأنواع والنتائج.`,
          check:`Discount Amount غير سالب للحالات الصحيحة، والتصنيف محصور في Discounted وFull Price؛ مع مراعاة التقريب النقدي.`},
        {time:`30–50`,title:`بناء Measures الأساسية`,
          say:`ابدأ بسؤالين: كم قيمة كل عملية بيع؟ وكم إجمالي المبيعات للفرع المختار؟ الـCalculated Column تُحسب لكل صف عند تحديث النموذج، والـMeasure تُقيّم حسب سياق الفلاتر الحالي. اشرح SUM وCOUNTROWS وDISTINCTCOUNT وDIVIDE.`,
          show:`اعرض مثالاً تعليمياً لثلاث معاملات قيمها 100 و200 و300 دينار: العمود يحفظ قيمة كل صف، والـMeasure تجمعها إلى 600. اختر فرعاً لتتغير نتيجة Measure دون تغيير قيم العمود. ثم أنشئ Total Revenue وTotal Quantity وTransactions وCustomers وAverage Transaction Value باستخدام DIVIDE للمتوسط.`,
          practice:`يكتب المتدرب المقاييس الخمسة، ويقارن عموداً محسوباً مع Measure داخل Table وCard، ثم يختبر Slicer ويضبط تنسيق JOD.`,
          check:`Total Revenue يطابق 12,534,018.65 JOD دون فلاتر، وTransactions = 160,000؛ المتوسط = Revenue ÷ Transactions.`},
        {time:`50–70`,title:`أربعة KPI Cards`,
          say:`ابدأ بمؤشرات تجيب عن أسئلة واضحة، لا تملأ الصفحة بأرقام دون تفسير. اختر عدد معاملات ومبيعات وعملاء ومتوسط قيمة معاملة.`,
          show:`ضع Cards لكل من Total Revenue وTransactions وCustomers وAverage Transaction Value، مع تنسيق Units وDecimal Places.`,
          practice:`يبني المتدرب صف KPIs متّسقاً بصرياً ويتحقق من مواءمة القيم مع Measures.`,
          check:`أربع Cards واضحة، Revenue بصيغة JOD، ومتوسط المعاملة يعتمد على DIVIDE.`},
        {time:`70–95`,title:`تحليل الاتجاه والفئة والفرع والخصم`,
          say:`اقترح Visual مناسباً للسؤال: Line للتغيّر عبر الزمن وBar للمقارنة بين الفئات والفروع. تجنّب ترتيب الأشهر أبجدياً.`,
          show:`Revenue Trend حسب Year Month بترتيب زمني، Revenue by Category، Top 10 Branches by Revenue، وتحليل Discount Status أو Discount Amount.`,
          practice:`يبني المتدرب الرسوم الأربعة ويضبط Sort وTop N وTitles.`,
          check:`Month مرتّب زمنياً، Top 10 مطبّق فعلاً، ورسوم الخصومات لا تخلط Gross Sales مع صافي Revenue.`},
        {time:`95–120`,title:`Slicers والتنسيق وتحدي التسليم`,
          say:`غيّر Month وBranch وCategory لتوضح أن نفس Measure تتغير نتيجتها دون تعديل DAX. اسأل لماذا تغير الرقم دون تغيير المعادلة. مهّد لليوم السادس: CALCULATE يغيّر سياق الفلترة، KEEPFILTERS يطبق تقاطع الشرط الجديد مع الفلتر الموجود، وALL يمكنه إزالة فلتر العمود المحدد. لا تدخل في تطبيق هذه الدوال اليوم.`,
          show:`أضف ثلاثة Slicers، اختبر Visual Interactions، ثم اصطفاف العناصر والعناوين واحفظ نسخة PBIX بعد التحقق داخل Desktop.`,
          practice:`يبني المتدرب Sales Overview النهائي، يختبر حالتي فلترة على الأقل ويشرح تغير Total Revenue.`,
          check:`4 KPIs + 4 تحليلات بصرية + 3 Slicers، تفاعلات صحيحة، ملف PBIX محفوظ ونتيجة واحدة مفسّرة.`}
      ],
      output:`صفحة Nova Sales Overview كاملة: 3 أعمدة Power Query، و5 Measures أساسية، و4 KPI Cards، وTrend/Category/Top 10 Branches/Discount Analysis، و3 Slicers.`,
      criteria:`التحقق: FactSales = 160,000، إجمالي Revenue = 12,534,018.65 JOD بدون فلاتر، Months مرتبة، ومقاييس تتغير مع Slicers دون تعديل صيغ DAX.`,
      challenge:`ابنِ Sales Overview مستقلاً؛ أثبت تغير نفس Measure عند تغيير Month وBranch وCategory، واشرح السبب كمقدمة إلى Filter Context في اليوم السادس.`,
      resources:[
        {title:`Day 05 Calculate & Visualize PBIP`,type:`ZIP`,url:`../week2/day5/downloads/Day05_CALCULATE_VISUALIZE.zip`},
        {title:`Nova Day 05 Start PBIP`,type:`ZIP`,url:`../week2/day5/downloads/Nova_Day05_Start_PBIP.zip`},
        {title:`Measure vs Column`,type:`SVG`,url:`../concepts/assets/day5-measure-vs-column.svg`},
        {title:`Basic Aggregations`,type:`SVG`,url:`../concepts/assets/day5-basic-aggregations.svg`},
        {title:`DIVIDE`,type:`SVG`,url:`../concepts/assets/day5-divide.svg`},
        {title:`Power Query Custom Column`,type:`SVG`,url:`../concepts/assets/day5-power-query-custom-column.svg`},
        {title:`Day 05 Concept Studio`,type:`WEB`,url:`../concepts/index.html`},
        {title:`Day 05 Learner Visual Guide`,type:`SVG`,url:`../concepts/assets/day5-learner-overview.svg`},
      ]
    },
    6:{
      phase:`THINK`,
      intro:`ننتقل من إنشاء المقاييس إلى فهم سبب تغيّرها. نستخدم Nova.pbix من نهاية اليوم الخامس، ثم نبني Context Lab يوضح CALCULATE وREMOVEFILTERS والتفاعلات.`,
      question:`لماذا يتغير نفس Total Revenue مع كل فلتر، وكيف نتحكم بالسياق دون إعادة كتابة المقياس؟`,
      case:`NOVA · CONTEXT LAB`,
      steps:[
        {time:`00-10`,title:`افتتاح ومراجعة اليوم الخامس`,say:`نفس المقياس ليس رقماً ثابتاً. سنعرف اليوم لماذا يتغير وكيف نتحكم به.`,show:`افتح Nova.pbix. راجع العلاقات وTotal Revenue وSlicers. احفظ نسخة عمل باسم Nova_Day06.pbix دون تغيير الأصل.`,practice:`افتح الملف وامسح الفلاتر؛ تحقق من وجود Total Revenue وFactSales وDimBranch وDimProduct وDimDate.`,check:`الملف يفتح، المقياس موجود، وتحقق من إجمالي الإيراد قبل إضافة أي Measure. مرجع Jan-Apr 2026 من اليوم الخامس: 12,534,018.65 JOD.`},
        {time:`10-25`,title:`Filter Context: نفس المقياس، إجابات مختلفة`,say:`كل Visual وصف في Matrix وSlicer يحدد سياق التقييم. نفس صيغة SUM تتغير نتيجتها لأن الصفوف المتاحة لها تتغير.`,show:`افتح بوستر Filter Context. ضع [Total Revenue] في Card وMatrix حسب Category. جرّب Month وRegion وCategory، ثم امسحها.`,practice:`غيّر كل Slicer منفرداً وسجل النتيجة، ثم اجمع فلترين. توقع النتيجة قبل الاختبار.`,check:`يفسر المتدرب اختلاف Card عن صف Matrix، ويعرف أن الفلاتر المتعددة تتقاطع دون تعديل DAX.`},
        {time:`25-45`,title:`CALCULATE: Discounted وFull Price`,say:`CALCULATE تعيد تقييم المقياس ضمن سياق معدل. شرط على نفس العمود يستبدل فلتره المعتاد؛ أما الفلاتر الأخرى فتبقى.`,show:`افتح بوستر CALCULATE وصفحة DAX Measures. افحص اسم عمود Discount Type وقيمه أولاً. أنشئ Discounted Revenue وFull Price Revenue من [Total Revenue]، ثم اختبر Month وDiscount Type.`,practice:`أنشئ المقياسين من المرجع وضعهما في Cards. اختر Discount Type ثم امسحه وجرّب Month.`,check:`عند غياب فلتر Discount Type، مجموع المقياسين يساوي Total Revenue إذا كانت التصنيفات كاملة ومتبادلة الاستبعاد. لا تفترض أسماء القيم دون فحص الملف.`},
        {time:`45-60`,title:`CALCULATE باستخدام Dimension`,say:`ليس مطلوباً أن يكون شرط CALCULATE داخل FactSales. الفلتر على DimBranch ينتقل إلى FactSales عبر العلاقة النشطة.`,show:`افحص قيم DimBranch[Channel]. أنشئ Retail Revenue باستخدام CALCULATE([Total Revenue], DimBranch[Channel] = "Retail"). اعرض المقياس بجانب Total Revenue.`,practice:`اختبر Retail Revenue مع Month وRegion وCategory، وقارن بإيراد Retail في Matrix حسب Channel.`,check:`الرقم يطابق Retail ضمن نفس السياق؛ يستطيع المتدرب شرح مسار الفلتر من DimBranch إلى FactSales.`},
        {time:`60-75`,title:`REMOVEFILTERS: إجمالي كل الفئات`,say:`نحتاج مقاماً يتجاهل Category فقط، ولا يتجاهل الشهر أو المنطقة. REMOVEFILTERS ليست إعادة ضبط كاملة للتقرير.`,show:`افتح بوستر REMOVEFILTERS. أنشئ Revenue All Categories باستخدام CALCULATE([Total Revenue], REMOVEFILTERS(DimProduct[Category])). ضع المقياسين في Matrix حسب Category.`,practice:`اختبر المقام في كل صف، ثم غيّر Month وRegion ولاحظ تغير الإجمالي. اختر Category وراقب الفرق بين البسط والمقام.`,check:`المقام ثابت عبر صفوف Category في السياق نفسه، ويتغير مع Month وRegion. فلاتر أعمدة المنتج الأخرى قد تبقى.`},
        {time:`75-90`,title:`Category Contribution %`,say:`النسبة هي إيراد الفئة مقسوماً على إيراد كل الفئات ضمن نفس السياق. أعد استخدام المقاييس، ولا تكرر SUM.`,show:`أنشئ Category Contribution % = DIVIDE([Total Revenue], [Revenue All Categories]). اضبط Percentage وعشريتين. اعرض Category وTotal Revenue وRevenue All Categories وContribution % في Matrix.`,practice:`تحقق من النسبة يدوياً لفئة واحدة، ثم اختر شهراً ومنطقة. جرّب اختيار فئة واحدة في Slicer.`,check:`الإجمالي 100% عند عرض جميع الفئات في نفس السياق ومقام غير صفري؛ قد يقل عند تحديد بعض الفئات. عند مقام صفر أو فارغ تعيد DIVIDE قيمة فارغة افتراضياً.`},
        {time:`90-105`,title:`بناء Context Lab`,say:`نجعل الصفحة مختبراً للسياق: المقاييس الأربع في الأعلى، والتحليلات في الأسفل، والفلاتر واضحة.`,show:`أنشئ صفحة Context Lab: Cards لـTotal Revenue وDiscounted Revenue وFull Price Revenue وRetail Revenue؛ Trend حسب Month؛ Bar حسب Region؛ Category Matrix؛ وثلاثة Slicers لـMonth وRegion وCategory.`,practice:`رتّب العناصر، نسّق العملة والنسب، ورتّب الأشهر زمنياً. اختبر حالتي فلترة مختلفتين.`,check:`4 Cards + Trend + Region Bar + Category Matrix + 3 Slicers؛ كل نتيجة قابلة للتفسير من السياق.`},
        {time:`105-120`,title:`Visual Interactions وتحدي التسليم`,say:`اختيار Chart يمكن أن يفلتر أو يبرز أو لا يؤثر على الرسم الهدف. None قرار تصميمي، وليس إصلاحاً لصيغة DAX.`,show:`افتح بوستر Visual Interactions. اختر Region Bar ثم Format > Edit interactions. جرّب Filter وHighlight حيث يتاح، ثم None لعنصر واحد، وقارن قبل وبعد.`,practice:`ابن Context Analysis مستقلاً، واضبط Interaction واحدة على None عمداً، واشرح السبب. احفظ PBIX باسمك.`,check:`خمسة Measures جديدة، صفحة Context Lab كاملة، Interaction مقصودة، وشرح أثر فلترين مختلفين. تمهيد لليوم السابع: Filter Context على التواريخ.`}
      ],
      output:`Nova Context Lab: خمسة Measures جديدة، 4 Cards، Revenue Trend، Revenue by Region، Category Contribution Matrix، و3 Slicers، مع تفاعل مقصود.`,
      criteria:`راجع أسماء الأعمدة وقيم Discount Type وChannel داخل Nova.pbix. اختبر تصنيفات الخصم، مقام Contribution، واتجاه الفلترة. تحقق من نسب الفئات دون فرض أرقام غير مؤكدة.`,
      challenge:`ابن Context Analysis من Nova.pbix، واختبر Month وRegion وCategory، ثم عطّل Interaction واحدة عن قصد وفسّر تغير النتائج قبل حفظ PBIX.`,
      resources:[
        {title:`Nova.pbix - Day 06 Start`,type:`PBIX`,url:`../week2/day6/downloads/Nova.pbix`},
        {title:`Day 06 - DAX Measures`,type:`DAX`,url:`../day.html?id=6#day6MeasuresPanel`},
        {title:`Day 06 - Concept Studio`,type:`WEB`,url:`../concepts/index.html?day=6`},
        {title:`Filter Context`,type:`SVG`,url:`../concepts/assets/day6-filter-context.svg`},
        {title:`CALCULATE`,type:`SVG`,url:`../concepts/assets/day6-calculate.svg`},
        {title:`REMOVEFILTERS & Contribution`,type:`SVG`,url:`../concepts/assets/day6-removefilters-contribution.svg`},
        {title:`Visual Interactions`,type:`SVG`,url:`../concepts/assets/day6-visual-interactions.svg`},
        {title:`Day 06 - Process Flow`,type:`FLOW`,url:`../concepts/assets/day6-process-flow.svg`},
        {title:`Day 06 - Learner Page`,type:`WEB`,url:`../day.html?id=6`}
      ]
    },
    7:{
      phase:"APPLY",
      intro:"نبني صفحة Nova لمقارنة مبيعات أبريل 2026 بمارس 2026 وبأبريل 2025. كل التطبيق على المبيعات، وبيانات 2025 تدريبية.",
      question:"ليش ممكن إيراد أبريل يرتفع مقارنة بمارس ويتراجع مقارنة بأبريل من السنة الماضية؟",
      case:"NOVA · SALES TIME INTELLIGENCE",
      steps:[
        {time:"00-10",title:"ربط اليوم السادس بالسياق الزمني",say:"نفس معادلة Total Revenue؛ اللي يتغير هو سياق الفلترة.",show:"اعرض بطاقة الإيراد وغيّر الفئة ثم الشهر.",practice:"توقع أثر تغيير الشهر قبل ما تختاره.",check:"يفرّق المتدرب بين تعديل المعادلة وتعديل سياقها."},
        {time:"10-25",title:"تجهيز جدول التاريخ",say:"استخدم DimDate كمصدر للتواريخ، ولا تخلط أشهر سنوات مختلفة.",show:"افتح مشروع Nova، حدّد Date كجدول تاريخ، وافحص علاقة DimDate[Date] مع FactSales[Order Date] وفرز Year Month.",practice:"جهّز اختيار Year Month وحدد أبريل 2026.",check:"جدول تاريخ معتمد وشهور مرتبة زمنيا؛ 160 ألف معاملة لعام 2026 و160 ألف سجل تدريبي لعام 2025."},
        {time:"25-45",title:"الشهر السابق والنمو الشهري",say:"DATEADD بترجع الفترة لشهر سابق، وDIVIDE بتحسب نمو الإيراد مقابل مارس.",show:"راجع Revenue PM وRevenue MoM %، وجرّب اختيار أكثر من شهر.",practice:"اختبر المقياسين مع أبريل 2026 ثم مع شهرين.",check:"يناير إلى أبريل هي حدود البيانات، وMoM يرجع فارغ في الحزمة عند تعدد الشهور أو عدم وجود فترة مقارنة."},
        {time:"45-65",title:"نفس الشهر من السنة السابقة",say:"YoY يقارن أبريل بأبريل، مش بمجموع السنة الماضية.",show:"اعرض Revenue PY وRevenue YoY % مع SAMEPERIODLASTYEAR.",practice:"اختبر الفئة أو الفرع نفسه ضمن الفترتين.",check:"يبقى سياق الفئة والفرع ثابتًا عند مقارنة السنتين."},
        {time:"65-80",title:"الإيراد التراكمي من بداية السنة",say:"YTD هو الإيراد من أول السنة لآخر تاريخ محدد.",show:"راجع Revenue YTD وRevenue PY YTD وRevenue YTD Growth %.",practice:"قارن يناير إلى أبريل 2026 مع نفس طول الفترة في 2025.",check:"لا يُقارن تراكمي أبريل بإيراد أبريل وحده أو بسنة كاملة."},
        {time:"80-105",title:"بناء صفحة مبيعات Nova",say:"البطاقات للأجوبة السريعة، والتفاصيل بالاتجاه والفئات والفروع.",show:"اعرض 4 بطاقات، اتجاه شهري، رسم فئات ومصفوفة فروع. اضبط تفاعل سلايسر الشهر مع الاتجاه حسب الحاجة.",practice:"ابنِ الصفحة واختبر الفلاتر على البطاقات والتفاصيل.",check:"الأشهر في الاتجاه مرتبة والفئة والفرع يغيّران المقارنات كما هو مقصود."},
        {time:"105-120",title:"التحدي والتحقق من المصدر",say:"المقارنة الشهرية والسنوية ممكن تعطوا إشارات مختلفة بدون تناقض.",show:"امسح فلتر الفئة والفرع وتحقق من أرقام أبريل من معاملات المصدر.",practice:"اختار فئة أو فرع يستحق متابعة، وقدّم إجراء مدعوم برقمين، ثم احفظ تقريرك.",check:"المتدرب يشرح الفرق بين الفترات، ويتأكد أن النتيجة تحت الفلاتر نفسها."}
      ],
      output:"صفحة مبيعات Nova فيها Revenue وMoM وYoY وYTD، اتجاه شهري، رسم الفئات ومصفوفة الفروع.",
      criteria:"نفس سياق الفترة والفئة والفرع؛ تحقق من الرقم من المصدر، وراجع التفاعل قبل الحفظ كـ PBIX.",
      challenge:"فسّر ليش نمو أبريل الشهري ممكن يكون موجب والسنوي سالب، وبعدين اختار فرع أو فئة يستحق المتابعة واشرح السبب بالأرقام.",
      resources:[
        {title:"ملف البداية للمبيعات فقط",type:"ZIP",url:"../week3/day7/downloads/Nova_Day07_SALES_PBIP.zip"},
        {title:"معادلات DAX وشرح اليوم السابع",type:"DAX",url:"../day.html?id=7#day7-understand"},
        {title:"تمرين تحليل مبيعات أبريل",type:"WEB",url:"../week3/day7/web/PERFORMANCE_SCENARIO.html"},
        {title:"مفاهيم اليوم السابع",type:"WEB",url:"../concepts/index.html?day=7"},
        {title:"صورة الداشبورد",type:"IMG",url:"../week3/day7/images/day7-nova-sales-dashboard.webp"}
      ]
    },
    "8": {
      "phase": "DESIGN",
      "intro": "نحوّل تقرير Nova للمبيعات من مجموعة رسوم إلى صفحة تساعد المدير يحدد أي فئة أو فرع يحتاج متابعة. نبني تسلسلا بصريا، ثم نضيف Tooltip للتفاصيل السريعة وDrillthrough للتفاصيل التي تحتاج صفحة مستقلة.",
      "question": "كيف يعرف مدير المبيعات أين يركّز خلال نصف دقيقة، ثم يصل للتفاصيل ويرجع بدون ما يضيع؟",
      "case": "NOVA · SALES REPORT DESIGN",
      "steps": [
        {
          "time": "00–15",
          "title": "قرار المبيعات وتدقيق رسمين",
          "say": "ابدأ بالقرار، مش بنوع الرسم: أي فرع أو فئة تستحق متابعة ولماذا؟ قيّم كل رسم: أبقيه، عدّله، أو احذفه.",
          "show": "افتح Nova.pbix عند توفره أو مشروع Day 08 PBIP البديل، واحفظ نسخة عمل. ثبت نفس شهر وفرع في التقرير، خذ لقطة قبل التعديل، وقارن رسمين حسب السؤال الذي يجيبان عنه.",
          "practice": "يكتب المتدرب سؤال مبيعات واحدا ويحدد رسمين وسبب إبقاء كل واحد أو تغييره أو حذفه.",
          "check": "في سؤال واضح ولقطة قبل؛ الاختيارات مبنية على القرار، مش على شكل الرسم."
        },
        {
          "time": "15–35",
          "title": "ترتيب بطاقات المبيعات والرسوم",
          "say": "صف المؤشرات يعطي صورة سريعة، والاتجاه يحكي متى تغير الإيراد، وتحليل الفئات والفروع يوضح وين تبحث عن السبب.",
          "show": "رتّب أربع بطاقات للإيراد والمعاملات والعملاء والكمية، ثم Trend زمني بترتيب Year Month، وBar للفئات أو الفروع. وحّد JOD والتقريب والعناوين والمسافات.",
          "practice": "يرتب المتدرب بطاقاته ورسومه حسب سؤال المبيعات، ويضبط ترتيب الشهور ويزيل التكرار البصري.",
          "check": "أربع بطاقات مقروءة، واتجاه مرتب زمنيا، ورسم تشخيصي واضح. لا تغيّر الصيغ ولا سياق الفلاتر عشان يطلع التصميم شكله أحلى."
        },
        {
          "time": "35–60",
          "title": "Report Page Tooltip للمعلومة السريعة",
          "say": "الـTooltip يضيف معلومة مش موجودة أصلا بالرسم. التفاصيل اللي لازم الكل يشوفها تظل ظاهرة، مش مخفية خلف المرور بالمؤشر.",
          "show": "أنشئ صفحة Tooltip واربطها برسم إيراد الفروع. اعرض الإيراد وعدد المعاملات ومتوسط المعاملة. مرّر على فرعين وراجع القيم مقابل جدول عادي بنفس الشهر والفلاتر.",
          "practice": "يبني المتدرب Tooltip لرسم مبيعات واحد ويختبر نقطتين على الأقل، ثم يحفظ نسخة الجلسة الأولى.",
          "check": "نهاية أول 60 دقيقة: الـTooltip يظهر للفرع الصحيح، القيم مطابقة للجدول، وما في قص أو تزاحم."
        },
        {
          "time": "60–80",
          "title": "Drillthrough إلى تفاصيل الفرع والرجوع",
          "say": "الفرق: Tooltip جواب سريع، وDrillthrough ينقلك لتفاصيل الفرع نفسه. لازم تقدر ترجع لمكانك بدون ما تخسر السياق.",
          "show": "أنشئ Branch Details وضع DimBranch[Branch Name] ضمن Drillthrough وفعّل Keep all filters إذا كان الشهر مطلوبا في التفاصيل. استخدم نفس حقل الفرع في الرسم المصدر، واختبر زر Back.",
          "practice": "يفتح المتدرب التفاصيل لفرعين مختلفين، ويفحص كيف انتقل الفرع والشهر، ثم يرجع إلى الصفحة الأصلية.",
          "check": "العنوان والقيم يتبدلان مع الفرع المقصود؛ Back يرجع إلى صفحة الانطلاق واختيارها ما زال موجودا."
        },
        {
          "time": "80–100",
          "title": "تنقل واضح بين صفحات التقرير",
          "say": "Page Navigation للانتقال المقصود بين الصفحات، وDrillthrough للانتقال بتفاصيل عنصر محدد. لا تخلط الوظيفتين بزر واحد.",
          "show": "أضف تنقلا بين Executive Overview وصفحة تحليل المبيعات. جرّب الأزرار على الصفحات الفعلية وتأكد أن كل زر مسمّى حسب وجهته.",
          "practice": "يرتب المتدرب مسار دخول وخروج واضحا، ويختبر التركيز بلوحة المفاتيح وتسلسل العناصر.",
          "check": "كل وجهة صحيحة والرجوع مفهوم، والعناوين وأزرار التنقل واضحة بدون الاعتماد على اللون لحاله."
        },
        {
          "time": "100–115",
          "title": "اختبار القيم والتفاعل قبل التسليم",
          "say": "الشكل الأفضل لا يعني رقم مختلف. قارن النتيجتين ضمن نفس الشهر والفرع والفئة، وتحقق من حالات الفلتر الفارغ.",
          "show": "ضع جدول Sales بسيط للمقارنة، وجرّب الفلاتر نفسها على الـOverview والـTooltip والـDrillthrough. افحص الوحدات، التباين، قراءة المحاور، وعدم قص المحتوى.",
          "practice": "يوثق المتدرب حالة فلترة واحدة على الأقل، وقيمة رقمية ونتيجتها في العرضين، ويصلح أي اختلاف غير مبرر.",
          "check": "القيمة الأصلية متطابقة تحت نفس السياق؛ الفلاتر تتصرف كما هو موضح؛ النصوص قابلة للقراءة."
        },
        {
          "time": "115–120",
          "title": "عرض Before / After وقرار واحد",
          "say": "اطلب من كل متدرب جملة واحدة: شو كان صعب نعرفه، وشو صار أسهل بعد التغيير؟",
          "show": "اعرض لقطة قبل ولقطة بعد وأظهر Tooltip ثم Drillthrough وBack. احفظ ملف PBIX بعد اختباره في Desktop.",
          "practice": "يسلّم المتدرب لقطتين وقرار متابعة فرع أو فئة مدعوم بالقيمة والسياق.",
          "check": "رسمان محسّنان من دون تغيير الأرقام، مع تفسير عملي واحد ومسار تفاصيل يعمل."
        }
      ],
      "output": "صفحة Nova Sales Overview واضحة، مع أربع بطاقات واتجاه وتحليل تشخيصي، وTooltip وDrillthrough مع Back وتنقل بين الصفحات، ولقطتي Before / After.",
      "criteria": "قيم المبيعات متطابقة تحت نفس سياق الفلترة؛ انتقال الفرع والفترة مقصود ومختبر؛ زر Back يعمل؛ الرسوم والأزرار مقروءة.",
      "challenge": "حسّن رسمين من تقرير مبيعات Nova، واستخدم Tooltip وDrillthrough لتدعم قرار متابعة فرع أو فئة. أثبت أن التصميم تغيّر لكن الأرقام بقيت مطابقة.",
      "resources": [
        { "title": "Nova.pbix - نسخة اليوم السابع", "type": "PBIX", "url": "../week3/day8/downloads/Nova.pbix", "pending": true },
        { "title": "Day 08 Expected Outcome", "type": "IMG", "url": "../concepts/assets/day8-expected-dashboard.svg" },
        {
          "title": "Day 08 Nova Sales PBIP Starter",
          "type": "ZIP",
          "url": "../week3/day8/downloads/Nova_Day08_Executive_360_PBIR.zip"
        },
        {
          "title": "Day 08 Report Design Lab",
          "type": "MD",
          "url": "../week3/day8/REPORT_DESIGN_LAB.md"
        },
        {
          "title": "Sales Visual Selection Cards",
          "type": "PDF",
          "url": "../week3/day8/downloads/08_Visual_Selection_Cards.pdf"
        },
        {
          "title": "Every Visual Earns Its Place",
          "type": "WEB",
          "url": "../week3/day8/web/Day08_Every_Visual_Earns_Its_Place.html"
        },
        {
          "title": "Day 08 Concept Studio",
          "type": "WEB",
          "url": "../concepts/index.html?day=8"
        }
      ]
    },
    "9": {
      "phase": "CONTROL",
      "intro": "نبني تقرير مبيعات Nova يوضح شو مفلتر، ويحافظ على اختيار الشهر أثناء التنقل، ويبدّل بُعد تحليل الإيراد بدون تعديل المقياس.",
      "question": "كيف يغيّر مدير المبيعات زاوية التحليل ويظل عارف بأي فترة وفروع يشوف الإيراد؟",
      "case": "NOVA · SALES INTERACTIVITY",
      "steps": [
        {
          "time": "00–18",
          "title": "Visual / Page / Report Filters",
          "say": "اختار نطاق الفلتر حسب السؤال: رسم واحد، صفحة واحدة، أو التقرير كله. فلتر Power Query قبل التحميل موضوع مختلف عن فلتر التقرير.",
          "show": "في Day 09 PBIP اعرض Top 5 Branches بفلتر Visual، وCategory داخل صفحة التحليل فقط، ثم Year بفلتر Report. راقب Card ورسم وصفحة ثانية بعد كل تغيير.",
          "practice": "يحدد المتدرب النطاق الصحيح لثلاثة سيناريوهات مبيعات ويوثق أثر كل نطاق.",
          "check": "Top 5 يغيّر الرسم وحده؛ فلتر الصفحة لا يعبر للثانية؛ فلتر التقرير يؤثر على الصفحات المقصودة."
        },
        {
          "time": "18–38",
          "title": "مزامنة سلايسر الشهر بين صفحتين",
          "say": "Sync وVisible قرارين مختلفين: ممكن السلايسر يفلتر صفحة حتى لو مش ظاهر فيها. لازم المستخدم يعرف الفترة المطبقة.",
          "show": "استخدم DimDate[Year Month] وافتح Sync slicers. اختر Sales Overview وSales Details، وحدد أين يظهر السلايسر وأين يظل الفلتر فعالا. اعرض الفترة ضمن عنوان أو مؤشر مقروء.",
          "practice": "يختار المتدرب شهرا وينتقل بين الصفحتين ثم يمسح الاختيار من الصفحة المتاح فيها السلايسر.",
          "check": "الشهر ينتقل فقط للصفحات المقصودة، والفلتر النشط يظل مفهوم حتى لو السلايسر مخفي."
        },
        {
          "time": "38–60",
          "title": "Selection Pane وBookmarked Filter Panel",
          "say": "الـBookmark هون مسؤول عن العرض، مش عن القيم. Data OFF يمنع رجوع الاختيارات لحالة وقت حفظ الـBookmark.",
          "show": "جمّع عناصر لوحة الفلاتر في Selection Pane، ثم أنشئ Show وHide Bookmarks مع Display ON وData OFF وSelected visuals. اربط الزرين واختبر اختيار Region وCategory قبل الإخفاء وبعده.",
          "practice": "يبني المتدرب لوحة قابلة للإظهار والإخفاء، ويختار شهرا وفئة ثم يفتحها ويسكرها مرتين.",
          "check": "نهاية أول 60 دقيقة: اللوحة تظهر وتختفي، اختيارات الفلاتر وقيمة الإيراد تبقى نفسها، ولا تتأثر عناصر ثانية بلا قصد."
        },
        {
          "time": "60–82",
          "title": "Field Parameter لتبديل بُعد الإيراد",
          "say": "الـField Parameter يبدّل الحقل على المحور. مش فلتر على قيم الحقل، ونفس [Total Revenue] يظل نفسه.",
          "show": "أنشئ Parameter من DimBranch[Region] وDimBranch[Branch Name] وDimProduct[Category]. ابني Bar واحد للإيراد واربط محور البُعد بالـParameter، ثم جرّب تبديل البُعد من السلايسر.",
          "practice": "يبدّل المتدرب بين المنطقة والفرع والفئة، ويقارن الرسم بجدول يحمل نفس البُعد والسياق.",
          "check": "المحور نفسه يتغير حسب الاختيار، وليس العنوان فقط؛ مجموع الإيراد تحت نفس الفلاتر متسق."
        },
        {
          "time": "82–100",
          "title": "عنوان ديناميكي يصف الاختيار فعلا",
          "say": "العنوان يذكر الشيء الذي تم اختياره فعلا. فرّق بين منطقة واحدة، عدة مناطق، وعدم وجود فلتر مباشر على المنطقة.",
          "show": "أنشئ Measure لعنوان الإيراد يفحص ISFILTERED وFILTERS على DimBranch[Region]، ويعرض اسم المنطقة الواحدة أو عدة مناطق أو كل المناطق. اربطه بعنوان الرسم باستخدام fx → Field value.",
          "practice": "يختبر المتدرب العنوان مع اختيار منطقة واحدة، منطقتين، ثم بعد مسح الاختيار.",
          "check": "النص يطابق الحالات الثلاث، ولا يذكر اختيار منطقة محددة عند التصفية بحقل آخر فقط."
        },
        {
          "time": "100–112",
          "title": "اختبار تفاعلات السلايسر والرسم",
          "say": "راجع أثر كل تفاعل. إذا تجاهل رسمٌ فلترًا عمدا، خلي سبب القرار مفهوم وما توحي إن الرقم مفلتر.",
          "show": "راجع Edit interactions على الرسم الرئيسي، وجرّب تبديل البُعد وفتح لوحة الفلاتر والتنقل بين الصفحات، مع مقارنة [Total Revenue] في جدول بسيط تحت اختيار مطابق.",
          "practice": "يسجل المتدرب حالة تفاعل سليمة، وحالة بدت غير متوقعة، وكيف تحقق منها وعدلها أو وثقها.",
          "check": "قيمة الإيراد مطابقة للمقياس تحت نفس السياق، وكل تغيير أو استثناء بالتفاعل مقصود ومشروح."
        },
        {
          "time": "112–120",
          "title": "اختبار تسليم سريع من البداية للنهاية",
          "say": "اطلب تجربة التقرير كمستخدم، بدون شرح مسبق: يختار فترة، ينتقل، يبدّل البُعد، ويفهم النتيجة من العنوان.",
          "show": "اختر شهرا ومنطقة، اخفِ اللوحة وافتحها، بدّل المحور للفئة، ثم ارجع للصفحة الثانية وراجع التزامن. احفظ PBIX بعد اختبار Desktop.",
          "practice": "يسلّم المتدرب تقريره ولقطة لحالة فلترة، موثقا أن إخفاء اللوحة ما مسح أي اختيار.",
          "check": "أربع وظائف تسليم تعمل: Sync Slicers وBookmarks وField Parameter وDynamic Title، مع اختبار رقمي واحد."
        }
      ],
      "output": "تقرير مبيعات Nova بصفحتين، سلايسر شهر متزامن، لوحة فلاتر ذات Show / Hide، محور إيراد قابل للتبديل، وعنوان يفهم حالات اختيار المنطقة.",
      "criteria": "فلترة في النطاق المقصود؛ Bookmarks مع Display ON وData OFF؛ اختيار محفوظ بين الصفحات؛ ومحور وعنوان يعكسان الاختيار دون تغيير المقياس.",
      "challenge": "حدد شهرا ومنطقة، أخف لوحة الفلاتر، وبدّل منظور الإيراد من الفرع إلى الفئة. أثبت أن الاختيار ظل محفوظا، وطابق قيمة الإيراد مع جدول بنفس الفلاتر.",
      "resources": [
        {
          "title": "Day 09 Nova Sales Interactivity PBIP",
          "type": "ZIP",
          "url": "../week3/day9/downloads/Day09_INTERACTIVITY_LAB.zip"
        },
        {
          "title": "Nova Sales Student Missions",
          "type": "MD",
          "url": "../week3/day9/DAY09_STUDENT_MISSIONS.md"
        },
        {
          "title": "Day 09 Acceptance Checklist",
          "type": "MD",
          "url": "../week3/day9/DAY09_CHECKLIST.md"
        },
        {
          "title": "Day 09 Plan Poster",
          "type": "SVG",
          "url": "../week3/day9/assets/Day09_Plan_Poster.svg"
        },
        {
          "title": "Day 09 Concept Studio",
          "type": "WEB",
          "url": "../concepts/index.html?day=9"
        }
      ]
    },
    "10": {
      "phase": "CREATE",
      "intro": "المشروع النهائي يجمع نموذج Nova للمبيعات وDAX والتصميم والتفاعل في تقرير يثبت قرارا واحدا بالأرقام. الأساس هو التقرير الأصلي في Power BI، والـAI Visual خيار إضافي بعد اكتماله.",
      "question": "أي فرع أو فئة تستحق متابعة بناء على المبيعات، وكيف نثبت أن التوصية صحيحة ضمن حدود البيانات؟",
      "case": "NOVA · SALES CAPSTONE",
      "steps": [
        {
          "time": "00–15",
          "title": "اختيار قرار مبيعات قابل للاختبار",
          "say": "ابدأ بقرار واحد: أي فرع نتابع لتراجع إيراده؟ أو أي فئة نفسر مساهمتها في تغير المبيعات؟ حدد المستخدم والفترة، ولا تفترض سبب التغير من الرسم وحده.",
          "show": "افتح Capstone Pack، اعرض الـRubric، واختر المقاييس والفلاتر التي تثبت السؤال. وضّح أن مقارنة Jan–Apr لسنة 2025 تدريبية.",
          "practice": "يكتب المتدرب صاحب القرار، سؤالا واحدا، فترة التحليل، وحدا واضحا للبيانات.",
          "check": "السؤال محدد وقابل للإجابة من Nova، ومقياس القرار والفترة مكتوبان قبل بدء التصميم."
        },
        {
          "time": "15–35",
          "title": "تحقق من Grain والمفاتيح والعلاقات",
          "say": "صف FactSales يمثل معاملة واحدة. الأبعاد تصف المعاملة، وعلاقاتها لازم تدعم الفلترة دون مضاعفة الإيراد.",
          "show": "افتح ملف البداية في Desktop. راجع FactSales وأبعاد التاريخ والفرع والمنتج والعميل، مفاتيحها، وأربع علاقات نشطة 1:* باتجاه واحد. افحص تكرار Transaction ID وتاريخ الطلب.",
          "practice": "يوثق المتدرب Grain والمفاتيح ومصدر البيانات ويتحقق من انتقال فلتر التاريخ والفرع إلى FactSales.",
          "check": "خمس جداول مبيعات وأربع علاقات سليمة؛ لا تعديل غير مبرر على النموذج؛ وحدود سنوات المقارنة واضحة."
        },
        {
          "time": "35–55",
          "title": "اختبار أربع Measures من المصدر",
          "say": "تطابق رقمين في Visuals تستخدم نفس الـMeasure مش إثبات مستقل. افحص بيانات المعاملات مباشرة في نفس الفترة والفلاتر.",
          "show": "اختَر شهرا وفرعا. من الصفوف المفلترة اجمع Revenue وQuantity وعدّ المعاملات والعملاء الفريدين، ثم قارنها بالمقاييس الأربعة في التقرير. وضح فرق عدد المعاملات عن عدد العملاء.",
          "practice": "يسجل المتدرب معادلة كل مقياس، طريقة حسابه من المصدر، سياق الفلترة، وقيمة التقرير ونتيجة التحقق.",
          "check": "أربع مقاييس مفحوصة بشكل مستقل؛ أي فرق بالتقريب أو تعريف العدد مفسّر قبل بناء البطاقات."
        },
        {
          "time": "55–80",
          "title": "بناء صفحة القرار والتشخيص",
          "say": "كل رسم لازم يخدم القرار. الاتجاه يحدد وقت التحول، وتحليل الفئات والفروع يحدد وين تبدأ المتابعة.",
          "show": "رتّب أربع KPI Cards وTrend حسب Year Month ورسمين تشخيصيين للفئات والفروع. اكتب العناوين بوضوح ونسق العملة والوحدات، وحافظ على مساحات مريحة.",
          "practice": "يبني المتدرب صفحة مبيعات واحدة تشرح المؤشرات والاتجاه وموقع التغير، مع عناوين ومقاييس مناسبة لسؤاله.",
          "check": "أربع بطاقات + اتجاه + رسمان تشخيصيان؛ التسلسل مفهوم؛ الرسوم تعرض نفس المقاييس التي تم اختبارها."
        },
        {
          "time": "80–97",
          "title": "فلاتر وتسليم اختبار التفاعل",
          "say": "الفلاتر جزء من القرار، مش زينة. لازم نعرف ماذا تغير، وماذا بقي ثابتا، وكيف يرجع المستخدم من التفاصيل.",
          "show": "أضف سلايسرين مثل الشهر والمنطقة، وTooltip أو Drillthrough يعمل. جرّب اختيارين مختلفين وحالة مسح الفلاتر، وقارن رقما مفلترًا مباشرة من المصدر.",
          "practice": "يوثق المتدرب حالات الاختبار، ويثبت تفاعلا واحدا مقصودا، ويأخذ لقطات توضح السياق.",
          "check": "السلايسران يعملان ضمن النطاق المقصود؛ Tooltip أو Drillthrough يعمل؛ القيمة المفلترة تتحقق من المصدر."
        },
        {
          "time": "97–110",
          "title": "نتيجة وتوصية وحدود + خيار AI",
          "say": "اكتب نتيجة رقمية، وتوصية محددة، وحدا أو قيدا واحدا. ما اكتمل التقرير الأصلي؟ خليه أولويتك ولا تبدأ الـAI.",
          "show": "صغ القرار على أساس الفرع أو الفئة والفترة المدروسة. إن خلصت المتطلبات، جرّب HTML/SVG Visual اختياري يقارن نفس المقياس مع Native Visual تحت نفس الفلاتر، وبنسخة ثابتة مقروءة.",
          "practice": "يكتب المتدرب ملخص قرار قصير؛ اختياريا يختبر مطابقة الـAI Visual للـNative عند تغيير الفلتر وعند نتيجة فارغة.",
          "check": "التوصية ليست ادعاء سببي؛ والـAI ليس شرط تسليم ولا بديل عن الأرقام أو الـNative Visual."
        },
        {
          "time": "110–120",
          "title": "إعادة فتح PBIX وعرض المشروع",
          "say": "قيّم العمل بالأدلة: البيانات والنموذج 25، الدقة والمقاييس 20، قرار المبيعات 20، التصميم 15، التفاعل 10، والتحقق والتسليم 10.",
          "show": "احفظ PBIX وافتحه من جديد داخل Desktop. اعرض سؤال القرار والفترة ولقطة التفاعل والنتيجة المقارنة، ثم راجع معايير التقييم الستة.",
          "practice": "يسلّم المتدرب PBIX ولقطات وأدلة التحقق وملخص القرار، ويشرح شفهيا لماذا يثق بتوصيته.",
          "check": "الملف يفتح، أدلة التحقق موجودة، والتقييم من 100 نقطة قابل للتتبع وفق الـRubric."
        }
      ],
      "output": "ملف PBIX قابل للفتح مع صفحة Nova Sales، أربع بطاقات واتجاه ورسمين تشخيصيين، سلايسرين وTooltip أو Drillthrough، ولقطات وأدلة رقمية وملخص قرار.",
      "criteria": "100 نقطة: النموذج والبيانات 25، DAX ودقة القياس 20، قرار المبيعات 20، التصميم والإتاحة 15، التفاعل 10، والتحقق والتسليم 10. AI Visual إضافة اختيارية.",
      "challenge": "اعرض توصية واضحة لفرع أو فئة من مبيعات Nova، وأثبتها بنتيجة مفلترة حسب الفترة والمصدر، وناقش قيدا واحدا من البيانات قبل تسليم التقرير.",
      "resources": [
        {
          "title": "Nova Sales Capstone Pack",
          "type": "ZIP",
          "url": "../week3/day10/downloads/Day10_CAPSTONE.zip"
        },
        {
          "title": "Capstone Guide",
          "type": "MD",
          "url": "../week3/day10/CAPSTONE_GUIDE.md"
        },
        {
          "title": "Capstone Rubric · 100 Points",
          "type": "CSV",
          "url": "../week3/day10/CAPSTONE_RUBRIC.csv"
        },
        {
          "title": "Power BI Desktop QA Checklist",
          "type": "MD",
          "url": "../week3/day10/CAPSTONE_QA_CHECKLIST.md"
        },
        {
          "title": "Sales Visual Missions · Optional",
          "type": "WEB",
          "url": "../week3/day10/student-missions.html"
        },
        {
          "title": "AI Visual Design Lab · Optional",
          "type": "WEB",
          "url": "../week3/day10/ai-visual-design-lab.html"
        }
      ]
    }
  };
}
