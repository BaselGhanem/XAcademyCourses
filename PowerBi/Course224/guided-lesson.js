const configs = {
  1: {
    label: 'مسار اليوم الأول',
    start: 'ابدأ الدرس',
    stages: [
      ['start', 'تعرّف على Nova', 'قصة الشركة وهدف الدرس', 'قبل ما تفتح Power BI، افهم السؤال اللي بدنا نجاوب عليه من بيانات Nova.', ['.day-intro-grid']],
      ['setup', 'جهّز جهازك وملفاتك', 'Power BI وملفات Nova', 'افتح Power BI Desktop وحمّل حزمة Nova. كل روابط اليوم موجودة هون.', ['#installPanel', '#filesPanel', '#liveSessionPanel']],
      ['understand', 'افهم رحلة البيانات', 'المصادر وETL', 'شوف كيف بننتقل من مصادر متفرقة لبيانات جاهزة للتحليل.', ['#topicsPanel', '#visualGuidePanel', '#recordingHeroWrap']],
      ['build', 'وصّل البيانات وابنِ التقرير', 'خطوات التطبيق', 'وصل المصادر، واعمل أول بطاقة إيراد ورسم وسلايسر.', ['#buildPanel']],
      ['check', 'جرّب التحدي', 'المخرج وتسجيل الإتمام', 'استخدم التقرير لتختار الفرع أو المنطقة اللي تستحق متابعة.', ['#challengePanel', '#completeBox']]
    ]
  },
  2: {
    label: 'مسار اليوم الثاني',
    start: 'ابدأ التنظيف',
    stages: [
      ['start', 'شخّص مشكلة البيانات', 'حالة Nova وهدف الدرس', 'قبل ما تغيّر أي قيمة، حدّد شو بيمثّل كل صف: فرع واحد في يوم واحد.', ['.day-intro-grid']],
      ['setup', 'جهّز مختبر التنظيف', 'حزمة Nova وملفات التمرين', 'نزّل حزمة التمرين وافتح ملف الفروع. بعد التنظيف، جرّب التحديث وتأكد من عدد الصفوف.', ['#filesPanel', '#installPanel', '#liveSessionPanel']],
      ['understand', 'افهم أدوات Power Query', 'أنواع البيانات والأخطاء والتكرارات', 'راجع دليل التنظيف المصوّر، وشوف كيف تميّز الخطأ والقيمة الناقصة والتكرار.', ['#topicsPanel', '#visualGuidePanel', '#recordingHeroWrap']],
      ['build', 'نظّف وجرّب التحديث', 'من فحص المصدر إلى Applied Steps', 'نظّف التواريخ والنصوص، ووثّق الاستثناءات. بالنهاية اعمل Refresh للتأكد إن الخطوات قابلة للتكرار.', ['#buildPanel']],
      ['check', 'طبّق على بيانات العملاء', 'التحدي والتحقق من النتيجة', 'نظّف Customer Master باستخدام قائمة التحقق، وبعدين سجّل إتمام الدرس.', ['#challengePanel', '#completeBox']]
    ]
  },
  3: {
    label: 'مسار اليوم الثالث',
    start: 'ابدأ مختبر الأتمتة',
    stages: [
      ['start', 'ليش نوقف النسخ واللصق؟', 'مشكلة Nova وهدف اليوم', 'Nova بتستلم ملف مبيعات كل شهر. اليوم رح تبني طريقة تتحدث بمجرد إضافة الملف الجديد للمجلد.', ['.day-intro-grid']],
      ['setup', 'جهّز ملفات المختبر', 'ملفات الشهور والجداول المرجعية', 'نزّل حزمة Nova وجهّز ملفات يناير إلى مارس وجداول الفروع والعملاء والمنتجات. خلي ملف أبريل خارج المجلد لمرحلة الاختبار.', ['#filesPanel', '#liveSessionPanel']],
      ['understand', 'اختَر الأداة المناسبة', 'Append وFrom Folder وMerge', 'شوف الفرق بالرسومات: متى تجمع الصفوف، ومتى تجمع ملفات مجلد كامل، ومتى تضيف أعمدة بالربط على مفتاح مشترك.', ['#topicsPanel', '#visualGuidePanel', '#pqComparePanel', '#recordingHeroWrap']],
      ['build', 'اجمع الملفات واربط الجداول', 'Combine Files وMerge', 'اجمع ملفات يناير إلى مارس، واحتفظ باسم الملف المصدر. اربط الجداول المرجعية وتأكد إن الربط ما ضاعف الصفوف.', ['#buildPanel']],
      ['check', 'اختبر أبريل بضغطة Refresh', 'من 120,000 إلى 160,000 صف', 'ضيف ملف أبريل للمجلد واعمل Refresh. تأكد إن العدد وصل 160,000 صف من غير نسخ ولصق أو تعديل أي خطوة.', ['#challengePanel', '#completeBox']]
    ]
  },
  4: {
    label: 'مسار اليوم الرابع',
    start: 'ابدأ بناء النموذج',
    stages: [
      ['start', 'ليش Nova بحاجة لنموذج؟', 'من جداول جاهزة لنموذج مبيعات', 'بيانات Nova صارت جاهزة للتحديث، بس لسه بدنا نربطها بطريقة تخلي كل فلتر يعطي النتيجة الصح.', ['.day-intro-grid']],
      ['setup', 'جهّز مختبر النموذج', 'ملفات Excel وبيانات Nova', 'نزّل حزمة اليوم. جهّز ملفات يناير إلى أبريل وجداول المنتجات والعملاء والفروع والتاريخ قبل التطبيق.', ['#filesPanel', '#liveSessionPanel']],
      ['understand', 'افهم الفرق بين الدمج والعلاقة', 'Merge وAppend وStar Schema', 'راجع متى تجمع صفوف أو تضيف أعمدة في Power Query، ومتى تترك الجداول منفصلة وتربطها داخل نموذج Power BI.', ['#topicsPanel', '#day4ComparisonSection', '#visualGuidePanel', '#recordingHeroWrap']],
      ['build', 'ابنِ النموذج النجمي', 'FactSales و4 جداول أبعاد', 'حدد شو بيمثل الصف بكل جدول، وافحص المفاتيح. راجع العلاقات اللي اقترحها Auto Detect، وبعدين أضف الناقص وتحقق من اتجاه الفلترة.', ['#buildPanel']],
      ['check', 'اختبر علاقات النموذج', 'من المفاتيح لنتائج الفلاتر', 'تأكد إن علاقات العملاء والتاريخ بتفلتر FactSales صح، وقارن إيراد المعاملات قبل وبعد استخدام فلاتر الأبعاد.', ['#challengePanel', '#completeBox']]
    ]
  },
  5: {
    label: 'مسار اليوم الخامس',
    start: 'ابدأ بناء التقرير',
    stages: [
      ['start', 'شوف التقرير اللي رح تبنيه', 'أول لوحة مبيعات لـ Nova', 'ابدأ من النتيجة: أربع بطاقات مؤشرات، واتجاه المبيعات، ومقارنات بين الفئات والفروع. الصورة مرجع للتصميم، مش لأرقام النموذج.', ['.day-intro-grid', '#day5ExpectedOutcome']],
      ['setup', 'جهّز مشروع Nova', 'حزمة PBIP وبيانات المبيعات', 'نزّل ملفات اليوم، وافتح مشروع Power BI واعمل Refresh للنموذج اللي فيه 160 ألف معاملة.', ['#filesPanel', '#liveSessionPanel']],
      ['understand', 'متى تستخدم عمود ومتى Measure؟', 'حسابات الصف وDAX', 'فرّق بين قيمة بتحسبها لكل صف داخل Power Query ومؤشر بتحسبه حسب الفلاتر في التقرير. الشرح المصوّر والتسجيل هون.', ['#topicsPanel', '#visualGuidePanel', '#recordingHeroWrap']],
      ['build', 'احسب واعرض المبيعات', 'من الأعمدة للبطاقات والرسوم', 'ضيف أعمدة المبيعات والخصم، وابنِ المقاييس. بعدها وزّع المؤشرات والرسوم، واضبط ترتيب الشهور وفلاتر الشهر والفرع والفئة.', ['#buildPanel']],
      ['check', 'جرّب الفلاتر واشرح النتيجة', 'تحدي لوحة المبيعات', 'غيّر اختيار الفلاتر وراقب المؤشرات. اشرح كيف تغير الرقم مع إن معادلة DAX نفسها ما تغيرت.', ['#challengePanel', '#completeBox']]
    ]
  },
  6: {
    label: "مسار اليوم السادس",
    start: "ابدأ مختبر السياق",
    stages: [
      ["start","ليش الرقم بتغيّر؟","نفس المقياس، فلاتر مختلفة","ابدأ من تقرير اليوم الخامس: غيّر الشهر أو المنطقة أو الفئة ولاحظ كيف تتغير النتيجة بدون تعديل المعادلة.",[".day-intro-grid"]],
      ["setup","جهّز ملف المختبر","ملف Nova ومخطط التطبيق","افتح ملف Nova الجاهز من نهاية اليوم الخامس، وراجع مخطط الدرس قبل ما تضيف أي مقياس.",["#filesPanel","#liveSessionPanel"]],
      ["understand","افهم الفلتر داخل DAX","CALCULATE وREMOVEFILTERS","راجع كيف تضيف فلتر أو تستبدله أو تزيله، وشوف الصيغ الجاهزة للنسخ مع شرح كل مقياس.",["#topicsPanel","#day6MeasuresPanel","#recordingHeroWrap"]],
      ["build","ابنِ صفحة تحليل السياق","المقاييس والرسوم والسلايسرات","طبّق المقاييس على بطاقات ورسوم، وبيّن حصة كل فئة من الإجمالي قبل ما تختبر تفاعل الرسوم.",["#buildPanel"]],
      ["check","غيّر تفاعل رسم واحد","اختبار Edit Interactions","عطّل تأثير رسم واحد عمدا، ثم وضّح ليش بعض الأرقام تغيرت وليش الرسم اللي اخترته ضل ثابت.",["#challengePanel","#completeBox"]]
    ]
  },
  8: {
    label: "مسار اليوم الثامن",
    start: "ابدأ مراجعة التقرير",
    stages: [
      ["start","حدّد شو المستخدم لازم يشوف أول","القرار قبل الزينة","راجع صفحة التقرير من منظور المدير: شو أهم رقم؟ وشو الرسم اللي ما بيساعده يقرر؟",[".day-intro-grid","#visualGuidePanel"]],
      ["setup","جهّز نسخة قبل التعديل","مشروع البداية وبطاقات الرسوم","افتح Nova.pbix عند توفره، أو مشروع البداية البديل، وحدد رسمين للمراجعة قبل ما تغيّر شكلهم.",["#filesPanel","#liveSessionPanel"]],
      ["understand","خطّط للتفاصيل والتنقل","Tooltip وDrillthrough وNavigation","قرّر شو لازم يكون ظاهر مباشرة، وشو يكفي يظهر عند المرور، وشو يستاهل صفحة تفاصيل كاملة.",["#topicsPanel","#recordingHeroWrap"]],
      ["build","ابنِ تجربة التقرير","ترتيب المؤشرات وصفحة تفاصيل","رتّب بطاقات المؤشرات، واعمل Tooltip وصفحة Drillthrough وزر رجوع. بعدها جرّب انتقال الفلاتر بين الصفحات.",["#buildPanel"]],
      ["check","اعرض الفرق قبل وبعد","تصميم أوضح، نفس الأرقام","اعرض الرسمين قبل وبعد التعديل، وتأكّد إن القيم نفسها، وبيّن القرار اللي صار أسهل.",["#challengePanel","#completeBox"]]
    ]
  },
  9: {
    label: "مسار اليوم التاسع",
    start: "ابدأ مختبر التفاعل",
    stages: [
      ["start","حدد وين المستخدم بضيع","فلاتر واضحة واختيارات محفوظة","تخيّل مدير مبيعات فلتر الشهر وبعدين تنقل بين صفحات الفروع والفئات: شو لازم يظل محفوظ، وشو لازم يتغير؟",[".day-intro-grid"]],
      ["setup","جهّز مشروع التفاعل","مشروع Nova وقائمة الاختبار","افتح ملف البداية وخلي قائمة الاختبار جنبك عشان ترجع إلها قبل التسليم.",["#filesPanel","#liveSessionPanel"]],
      ["understand","افهم نطاق كل فلتر","من الرسم للصفحة للتقرير","فرّق بين نطاقات الفلاتر، وشوف ليش الـBookmark اللي هدفه إظهار لوحة الفلاتر ما لازم يغيّر البيانات.",["#topicsPanel","#visualGuidePanel","#recordingHeroWrap"]],
      ["build","ابنِ أدوات التحكم","المزامنة والـBookmarks والعنوان","زامن سلايسر التاريخ، واعمل لوحة فلاتر تنفتح وتنسكر بدون إعادة ضبط الاختيارات. بعدها جرّب Field Parameter وعنوان يتغير مع الاختيار.",["#buildPanel"]],
      ["check","اختبر الاختيار قبل وبعد","نفس الفلاتر، نتيجة يمكن إثباتها","غيّر طريقة العرض والتنقل وافتح لوحة الفلاتر وسكّرها. تأكد إن اختياراتك ظلت محفوظة وقارن قيمة واحدة بالأرقام.",["#challengePanel","#completeBox"]]
    ]
  },
  10: {
    label: "مسار اليوم العاشر",
    start: "ابدأ المشروع النهائي",
    stages: [
      ["start","اختَر القرار اللي بدك تدعمه","سؤال واحد وحدود واضحة","ابدأ بسؤال مبيعات من Nova. حدّد مين رح يستخدم التقرير وأي فئة أو فرع القرار رح يؤثر عليه.",[".day-intro-grid"]],
      ["setup","جهّز ملفات المشروع","نموذج البداية ومعايير الـ100 نقطة","نزّل الحزمة واقرأ معايير التقييم وقائمة التحقق قبل ما تبني التقرير، عشان تعرف شو رح تسلّم بالنهاية.",["#filesPanel","#liveSessionPanel"]],
      ["understand","خطّط لإثبات صحة التقرير","مصدر موثّق ومقاييس قابلة للتحقق","حدّد شو بيمثل الصف، وكيف رح تقارن المقاييس مع المصدر، وكيف رح تختبر إن الفلاتر بتأثر على الرسوم بالطريقة المقصودة.",["#topicsPanel","#recordingHeroWrap"]],
      ["build","ابنِ التقرير واختبره","من النموذج للتفاعل والقرار","ابنِ المؤشرات والرسوم، وجرّب الفلاتر وصفحة التفاصيل أو التلميح. احفظ ملف PBIX وافتحه من جديد قبل التسليم.",["#buildPanel"]],
      ["check","سلّم نتيجة وتوصية وحدّ من حدودها","التسليم النهائي والتمرين الاختياري","سلّم التقرير والأدلة والتوصية. بعد ما تخلص المتطلبات الأساسية، جرّب مسار تصميم AI إذا بتحب؛ مش جزء إلزامي.",["#challengePanel","#completeBox","#visualGuidePanel"]]
    ]
  }
};
const one = (s, parent=document) => parent.querySelector(s);

export function mountGuidedLesson(day) {
  const cfg = configs[day];
  const quickWrap = one('.day-quick-nav-wrap');
  const quick = one('#dayQuickNav');
  const previousLayout = one('.day-content-section');
  const courseNav = one('#dayNav');
  const conceptLink = one('#dayConceptLink');
  if (!cfg || !quickWrap || !quick || !previousLayout || !courseNav || !conceptLink) return;
  const groups = cfg.stages.map(item => item[4].map(sel => one(sel)));
  if (groups.some(group => group.some(el => !el))) return;
  const prefix = `day${day}`;
  const idFor = stage => `${prefix}-${stage}`;
  const railButtons = cfg.stages.map(([key,title,sub],i)=>`
    <button type="button" data-step="${i}" aria-controls="${idFor(key)}">
      <span>${String(i+1).padStart(2,'0')}</span><span><strong>${title}</strong><small>${sub}</small></span>
    </button>`).join('');
  const sections = cfg.stages.map(([key,title,,desc],i)=>`
    <section class="d7-stage" id="${idFor(key)}" aria-labelledby="${idFor(key)}-title" hidden>
      <header class="d7-stage-heading${i===0?' d-guided-start':''}">
        <span class="d7-label">المرحلة ${String(i+1).padStart(2,'0')}</span>
        <h2 id="${idFor(key)}-title" tabindex="-1">${title}</h2><p>${desc}</p>
        ${i===0?`<button type="button" class="d7-action d7-primary" data-start>${cfg.start} ←</button>`:''}
      </header>
    </section>`).join('');
  const root=document.createElement('section');
  root.className='shell d7-journey d-guided-lesson';
  root.id=`${prefix}Journey`;
  root.dir='rtl';
  root.hidden=true;
  root.setAttribute('aria-label',cfg.label);
  root.innerHTML=`
    <aside class="d7-journey-rail">
      <nav class="d7-rail-card" aria-label="مراحل الدرس">
        <span class="d7-label">${cfg.label}</span>
        <p class="d7-rail-title" data-count></p>
        <div class="d7-meter" data-meter aria-hidden="true"></div>
        <div class="d7-step-list">${railButtons}</div>
        <button class="d7-review" data-review type="button" aria-pressed="false">اعرض الدرس كاملا</button>
      </nav>
    </aside>
    <div class="d7-lesson-content">
      <div class="d7-mobile">
        <details data-menu>
          <summary data-mobile-current>مراحل الدرس</summary>
          <nav class="d7-step-list" aria-label="اختر مرحلة">${railButtons}</nav>
        </details>
      </div>
      ${sections}
      <nav class="d7-foot" data-foot aria-label="متابعة المسار">
        <button class="d7-action" data-previous type="button">→ السابق</button>
        <button class="d7-action d7-primary" data-next type="button">التالي ←</button>
      </nav>
      <details class="d7-extra" data-shortcuts>
        <summary>اختصارات وطرق عرض الدرس</summary>
        <button class="d7-review d7-mobile d7-mobile-review" data-review type="button" aria-pressed="false">اعرض الدرس كاملا</button>
      </details>
      <div class="d7-course-nav" data-course-nav></div>
    </div>`;

  const parts = [...root.querySelectorAll('.d7-stage')];
  const shortcuts = one('[data-shortcuts]',root);
  const updatedConceptLink=conceptLink;
  updatedConceptLink.href=`concepts/index.html?day=${day}`;
  updatedConceptLink.textContent='افتح الشرح المصوّر للمفاهيم ←';
  updatedConceptLink.classList.add('d7-lesson-concepts');
  one('#topicsPanel').append(updatedConceptLink);
  one('[data-course-nav]',root).append(courseNav);
  shortcuts.append(quick);
  for (const [i, group] of groups.entries()) parts[i].append(...group);
  const recording=one('#recordingHeroWrap',root);
  if (recording && !recording.hidden) {
    const wrapper=document.createElement('details');
    wrapper.className='d7-extra d-guided-recording';
    const summary=document.createElement('summary');
    summary.textContent='شاهد تسجيل اليوم';
    const video=one('iframe',recording);
    if (video) video.loading='lazy';
    recording.before(wrapper);
    wrapper.append(summary,recording);
  }
  quickWrap.before(root);
  quickWrap.hidden=true;
  previousLayout.hidden=true;
  document.body.classList.add('day7-journey-active');
  root.hidden=false;

  const controls=[...root.querySelectorAll('[data-step]')];
  const reviews=[...root.querySelectorAll('[data-review]')];
  const menu=one('[data-menu]',root);
  const foot=one('[data-foot]',root);
  const start=one('[data-start]',root);
  const back=one('[data-previous]',root);
  const next=one('[data-next]',root);
  let active=0,all=false;
  function readHash() {
    let hash=location.hash.slice(1);
    try { hash=decodeURIComponent(hash); } catch {}
    if (hash===idFor('review')) return {all:true,index:active};
    const direct=cfg.stages.findIndex(stage=>idFor(stage[0])===hash);
    if (direct>=0) return {all:false,index:direct};
    const target=document.getElementById(hash);
    const i=target?parts.findIndex(panel=>panel.contains(target)):-1;
    return i<0?{all:false,index:0}:{all:false,index:i,target};
  }
  function render({index,all:review,target}, move=false) {
    active=index;all=review;
    for(const [i,part] of parts.entries()) part.hidden=!all&&i!==active;
    for(const control of controls) {
      if(!all&&Number(control.dataset.step)===active) control.setAttribute('aria-current','step');
      else control.removeAttribute('aria-current');
    }
    const count=`المرحلة ${active+1} من ${parts.length}`;
    one('[data-count]',root).textContent=all?'وضع المراجعة':count;
    one('[data-mobile-current]',root).textContent=all?'كل أقسام الدرس':`${count} · ${cfg.stages[active][1]}`;
    one('[data-meter]',root).style.setProperty('--stage',all?100:(active+1)*100/parts.length);
    for(const button of reviews) {
      button.textContent=all?'ارجع للمسار الموجّه':'اعرض الدرس كاملا';
      button.setAttribute('aria-pressed',String(all));
    }
    foot.hidden=all||active===0||active===parts.length-1;
    if(!foot.hidden) next.textContent=`التالي: ${cfg.stages[active+1][1]} ←`;
    if (target) {
      const details=target.closest('details');
      if(details) details.open=true;
      requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
    } else if(move) {
      if(!all) {
        one('h2',parts[active]).focus({preventScroll:true});
        parts[active].scrollIntoView({block:'start',behavior:'instant'});
      } else one('.d7-lesson-content',root).scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function open(key) {
    if(location.hash!==`#${key}`) history.pushState(null,'',`#${key}`);
    render(readHash(),true);
  }
  function step(i) { if(cfg.stages[i]) open(idFor(cfg.stages[i][0])); }
  controls.forEach(button=>button.addEventListener('click',()=>{menu.open=false;step(Number(button.dataset.step));}));
  start.addEventListener('click',()=>step(1));
  back.addEventListener('click',()=>step(active-1));
  next.addEventListener('click',()=>step(active+1));
  reviews.forEach(button=>button.addEventListener('click',()=>open(all?idFor(cfg.stages[active][0]):idFor('review'))));
  quick.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!link) return;
    event.preventDefault();
    shortcuts.open=false;
    open(link.hash.slice(1));
  });
  window.addEventListener('hashchange',()=>render(readHash(),true));
  render(readHash(),Boolean(location.hash));
}
