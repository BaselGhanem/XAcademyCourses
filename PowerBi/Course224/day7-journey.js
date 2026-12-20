const lesson = [
  { id:'day7-start', name:'نظرة عامة', sub:'شوف شو رح نبني' },
  { id:'day7-setup', name:'جهّز المشروع', sub:'ملف البداية والمراجع' },
  { id:'day7-understand', name:'افهم الفكرة', sub:'مفاهيم ومعادلات' },
  { id:'day7-build', name:'طبّق في Power BI', sub:'خطوات بناء التقرير' },
  { id:'day7-check', name:'تحقّق من النتيجة', sub:'التحدي والإتمام' }
];
const node = id => document.getElementById(id);

export function mountDay7Journey() {
  const root = node('day7Journey');
  const oldQuick = node('dayQuickNav');
  const legacy = document.querySelector('.day-content-section');
  const intro = document.querySelector('.day-intro-grid');
  if (!root || !oldQuick || !legacy || !intro) return;
  const panels = lesson.map(({id})=>node(id));
  if (panels.some(panel=>!panel)) return;

  // Move the original components, preserving their state and event handlers.
  panels[0].append(node('day7DashboardPreview'),intro);
  panels[1].append(node('filesPanel'),node('liveSessionPanel'),node('installPanel'));
  panels[2].append(node('topicsPanel'),node('day7MeasuresPanel'),node('visualGuidePanel'));
  panels[3].append(node('buildPanel'));
  panels[4].append(node('challengePanel'),node('completeBox'));
  node('day7CourseNavigation').append(node('dayNav'));
  const concepts = node('dayConceptLink');
  concepts.textContent = 'افتح الشرح المصوّر للمفاهيم ←';
  concepts.classList.add('d7-lesson-concepts');
  node('topicsPanel').append(concepts);

  // Notes stay visible. Expand a formula in place without losing its real copy button.
  const formulas = [...node('day7MeasuresPanel').querySelectorAll('.day6-dax-card')];
  for (const [i, card] of formulas.entries()) {
    const details = document.createElement('details');
    details.className = 'd7-formula';
    details.name = 'day7-formulas';
    const summary = document.createElement('summary');
    const name = document.createElement('span');
    name.dir = 'ltr';
    name.textContent = card.querySelector('h3').textContent;
    const index = document.createElement('span');
    index.className = 'd7-formula-index';
    index.textContent = String(i+1).padStart(2,'0');
    summary.append(index,name);
    card.before(details);
    details.append(summary,card);
    details.open = i === 0;
  }

  const controls = [...root.querySelectorAll('[data-journey-step]')];
  const mobileMenu = node('day7StepMenu');
  const reviewButtons = [node('day7ReviewToggle'),node('day7MobileReview')];
  const back = node('day7PreviousStage');
  const next = node('day7NextStage');
  const foot = node('day7JourneyFoot');
  const quick = node('day7OldShortcuts');
  quick.append(oldQuick);
  node('day7LegacyNav').hidden = true;
  legacy.hidden = true;
  document.body.classList.add('day7-journey-active');
  root.hidden = false;
  let index = 0, all = false;

  function stateFromHash() {
    let id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch {}
    if (id === `recordingHeroWrap`) return {all:false,index,target:node(id)};
    if (id === 'day7-review') return {all:true,index};
    const direct = lesson.findIndex(step=>step.id===id);
    if (direct>=0) return {all:false,index:direct};
    const target = node(id);
    const at = target ? panels.findIndex(panel=>panel.contains(target)) : -1;
    return {all:false,index:at>=0?at:0,target:at>=0?target:null};
  }
  function render(state, announce) {
    ({ index, all } = state);
    for (const [i,panel] of panels.entries()) panel.hidden = !all && i!==index;
    for (const control of controls) {
      const selected = !all && Number(control.dataset.journeyStep)===index;
      if(selected) control.setAttribute('aria-current','step');
      else control.removeAttribute('aria-current');
    }
    node('day7MobileCurrent').textContent = all ? 'كل أقسام الدرس' : `المرحلة ${index+1} من ${lesson.length} · ${lesson[index].name}`;
    node('day7DesktopCurrent').textContent = all ? 'وضع المراجعة' : `المرحلة ${index+1} من ${lesson.length}`;
    node('day7Meter').style.setProperty('--stage',all?100:(index+1)*20);
    for (const button of reviewButtons) {
      button.setAttribute('aria-pressed',String(all));
      button.textContent = all ? 'ارجع للمسار الموجّه' : 'اعرض الدرس كاملا';
    }
    back.hidden = all || index===0;
    next.hidden = all || index===lesson.length-1;
    if (!next.hidden) next.textContent = index===0 ? 'ابدأ التطبيق ←' : `التالي: ${lesson[index+1].name} ←`;
    foot.hidden = all || index===0 || index===lesson.length-1;
    if (state.target) {
      const details = state.target.closest('details');
      if (details) details.open = true;
      requestAnimationFrame(()=>state.target.scrollIntoView({block:'start'}));
    } else if (announce && !all) {
      const h = panels[index].querySelector('h2');
      h.focus({preventScroll:true});
      panels[index].scrollIntoView({block:'start',behavior:'instant'});
    } else if (announce) {
      node('day7JourneyContent').scrollIntoView({block:'start',behavior:'instant'});
    }
  }
  function go(id) {
    if(location.hash!==`#${id}`) history.pushState(null,'',`#${id}`);
    render(stateFromHash(),true);
  }
  controls.forEach(control=>control.addEventListener('click',()=>{
    mobileMenu.open=false;
    go(lesson[Number(control.dataset.journeyStep)].id);
  }));
  next.addEventListener('click',()=>go(lesson[index+1].id));
  back.addEventListener('click',()=>go(lesson[index-1].id));
  node('day7StartJourney').addEventListener('click',()=>go(lesson[1].id));
  for (const button of reviewButtons) button.addEventListener('click',()=>go(all?lesson[index].id:'day7-review'));
  oldQuick.addEventListener('click',event=>{
    const anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    event.preventDefault();
    go(anchor.hash.slice(1));
    node('day7ShortcutMenu').open=false;
  });
  window.addEventListener('hashchange',()=>render(stateFromHash(),true));
  render(stateFromHash(),Boolean(location.hash));
}
