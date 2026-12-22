const COURSE_CONFIG = {
  title: 'Power BI Specialist',
  subtitle: 'From Data to Decision',
  academy: 'X Academy',
  trainer: 'Basel Ghanem',
  trainerTitle: 'Senior Sales Analyst • Power BI & Excel Trainer',
  totalDays: 10,
  totalHours: 20,
  sessionHours: 2,
  courseId: 'Course224',
  deliveryMode: 'scheduled',
  showLegacyRecordings: false,
  portalPassword: 'PowerBI',
  powerBiDownloadUrl: 'https://www.microsoft.com/en-us/power-platform/products/power-bi/downloads',
  liveUrl: '',
  dashboardPreviewUrl: 'https://app.powerbi.com/view?r=eyJrIjoiMWUwODU5MjEtMjQ2OS00OTM0LWJmNWMtY2Q0MjY5ZDg1NGVmIiwidCI6IjhiNjAyNDRiLTFiZGQtNDk4YS04ODY3LTljNzJhNGQ5NzFhMCIsImMiOjl9',
  instructorImage: 'https://raw.githubusercontent.com/BaselGhanem/Portfolio/refs/heads/main/BaselGhanem.jpg',
  contact: {
    email: 'Xacademy2@outlook.com',
    phone: '+962 78 45 87 87',
    location: 'عمّان - الأردن'
  }
};

const DAYS = [
  {
    id: 1,
    date: '2026-11-10',
    weekday: 'الثلاثاء',
    phase: 'CONNECT',
    title: 'Connect Everything',
    titleAr: 'وصّل كل شيء',
    hook: 'أول يوم لك مع Nova: Sales، Workforce، Budget، Web وPDF... البيانات موجودة، لكن القصة موزعة في كل مكان.',
    mission: 'تعرّف على Nova أولاً، ثم ثبّت Power BI Desktop ووصل Excel وCSV وTXT وPDF وWeb لتبدأ أول نسخة من Business Performance 360.',
    topics: ['Nova Company Case', 'Power BI Desktop Installation', 'Get Data', 'Excel / CSV / Text', 'Web Connector', 'PDF Connector', 'ETL Concept', 'Report / Data / Model Views', 'Card & Bar Chart', 'Slicer & Filters'],
    build: ['Open Nova Company Profile and understand the management challenge', 'Install & launch Power BI Desktop', 'Connect Nova Excel, CSV, TXT, PDF and Web sources', 'Understand Extract → Transform → Load', 'Tour the interface only after using it', 'Build Total Revenue Card', 'Build Revenue by Region; inspect weekly Web Targets separately (different data grain)', 'Add Channel Slicer and test interactions', 'Save Nova_Business_Performance_360_[Name].pbix'],
    challenge: 'الإدارة لا تريد Chart جميل فقط. ابدأ بالسؤال: أي Region أو Branch يحتاج انتباه أولاً؟',
    deliverable: 'أول نسخة من Nova Business Performance 360 + فهم واضح لـETL وواجهات Power BI الأساسية.',
    visualGuide: { image: 'concepts/assets/day1-etl-poster.png', title: 'Day 1 - Learner Visual Guide', note: 'رحلة الاتصال بالمصادر وETL وبناء أول تقرير' },
    resources: [
      { name: 'Meet Nova - Company Profile', type: 'WEB', url: 'week1/day1/web/Nova_Company_Profile.html', note: 'ابدأ من هنا: الشركة، الشعار، المنتجات، نموذج العمل والتحدي الإداري.' },
      { name: 'Day 01 - Nova Source Pack', type: 'ZIP', url: 'week1/day1/downloads/Day01_CONNECT_EVERYTHING.zip', note: 'Nova Product Master + Excel ETL Reference + 120K Sales CSV + Workforce TXT + Budget PDF + Challenge' },
      { name: 'Nova Branch Performance - Web Source', type: 'WEB', url: 'week1/day1/web/Branch_Performance.html', note: '4,000 صف تجمع Sales + Finance + Workforce indicators. استخدم الرابط مباشرة في Get Data > Web.' },
    ]
  },
  {
    id: 2,
    date: '2026-11-15',
    weekday: 'الأحد',
    phase: 'CLEAN',
    title: 'Clean Data Like an Analyst',
    titleAr: 'نظّف البيانات كمحلل',
    hook: 'Nova عندها ملف Branch Daily Performance كبير يبدو مفيداً... لكنه مليان تواريخ مختلطة، Regions غير موحدة، Revenue ناقص، Headcount فيه أخطاء وRows مكررة.',
    mission: 'حوّل ملف Nova Branch Daily Performance غير الموثوق إلى Power Query pipeline نظيفة مع Grain واضح: Branch + Date.',
    topics: ['Power Query Editor', 'Data Types', 'Trim & Clean', 'Replace Values', 'Standardize Categories', 'Nulls', 'Duplicates', 'Errors', 'Applied Steps'],
    build: ['Confirm the intended grain: Branch ID + Date', 'Inspect Nova dirty data before touching it', 'Audit invalid-date; convert valid dates with explicit locale; document exceptions', 'Trim & clean manager and category fields', 'Standardize Region and Channel labels', 'Audit missing Revenue, Cost and Headcount; never silently fill unknown values with zero', 'Remove only true duplicate rows', 'Review Applied Steps and Refresh'],
    challenge: 'بعد تنظيف Branch Performance، نظّف Nova Customer Master باستخدام الـCleaning Checklist فقط، بدون recipe خطوة بخطوة.',
    deliverable: 'Nova Branch Daily Performance + Customer Master نظيفان، Grain واضح، وقابلان للـRefresh.',
    visualGuide: { image: 'concepts/assets/day2-learner-overview.svg', title: 'Day 2 - Learner Visual Guide', note: 'Power Query: تنظيف القيم والأنواع والأخطاء والتحقق' },
    resources: [
      { name: 'Day 02 - Nova Cleaning Lab', type: 'ZIP', url: 'week1/day2/downloads/Day02_CLEAN_DATA.zip', note: '50K logical Branch-Day rows + intentional bad duplicates + 8K Dirty Customers + Nova Cleaning Checklist' },
    ]
  },
  {
    id: 3,
    date: '2026-11-17',
    weekday: 'الثلاثاء',
    phase: 'AUTOMATE',
    title: 'Stop Copying Files',
    titleAr: 'وقف Copy / Paste الشهري',
    hook: 'Nova تستلم ملف Sales جديد كل شهر. January، February، March... وApril بالطريق. هل سنعيد نفس الشغل كل شهر؟',
    mission: 'حوّل نفس Jan–Mar الذي استخدمناه في Day 1 من ملف consolidated إلى Folder pipeline شهرية، ثم Merge مع Masters وأثبت أن April يدخل بالـRefresh فقط.',
    topics: ['Folder Connector', 'Combine Files', 'Append Thinking', 'Merge Queries', 'Expand Columns', 'Reference vs Duplicate', 'Enable Load', 'Query Dependencies', 'Refresh'],
    build: ['Connect to Nova Monthly_Sales folder', 'Combine January–March', 'Keep Source File Name', 'Merge Nova Branch Master', 'Merge Customer Master', 'Merge Product Master', 'Validate Merge does not multiply rows', 'Load only the final analytical query', 'Drop April file and Refresh (160,000 rows)'],
    challenge: 'ابنِ العملية كاملة من Folder إلى Dataset موحد. النجاح الحقيقي: إضافة April بدون Copy/Paste أو تعديل يدوي.',
    deliverable: 'Nova monthly Sales pipeline قابلة للـRefresh وجاهزة للأشهر القادمة، مع Masters موحدة.',
    visualGuide: { image: 'concepts/assets/day3-learner-overview.svg', title: 'Day 3 - Learner Visual Guide', note: 'Folder Connector وCombine وAppend وMerge وRefresh' },
    resources: [
      { name: 'Day 03 - Nova Automation Pack', type: 'ZIP', url: 'week1/day3/downloads/Day03_STOP_COPYING_FILES_LEARNER.zip', note: 'نفس 120K Rows من Day 1، الآن Jan–Mar × 40K + April refresh proof + Branch/Customer/Product Masters' },
    ]
  },
  {
    id: 4,
    date: '2026-11-22',
    weekday: 'الأحد',
    phase: 'MODEL',
    title: 'Model the Business',
    titleAr: 'ابنِ نموذج البيانات',
    hook: 'البيانات صارت نظيفة وتتحدث تلقائياً… لكن الجداول ما زالت تحتاج Model واضح حتى تتكلم مع بعضها بدون أرقام مضللة.',
    mission: 'ثبّت Merge وAppend وFolder باستخدام Excel، ثم حوّل Nova Sales إلى Star Schema واضح: FactSales في الوسط وDimensions حوله.',
    topics: ['Merge vs Append Review', 'Excel Files from Folder', 'Fact vs Dimension', 'Grain', 'Relationships', 'Primary & Foreign Keys', 'One-to-Many', 'Filter Direction', 'Star Schema'],
    build: ['Review Merge = Add Columns', 'Review Append = Add Rows', 'Combine full Jan–Apr Excel source (160,000 rows), then refresh May (200,000)', 'Load all 160,000 FactSales transactions + DimProduct + DimCustomer + DimBranch + DimDate', 'Define the grain of each table', 'Check unique keys in dimensions', 'Run Auto Detect and inspect what Power BI found', 'Manually connect DimCustomer[Customer Code] → FactSales[Customer ID]', 'Manually connect DimDate[Date] → FactSales[Order Date]', 'Confirm 1:* cardinality and single filter direction', 'Arrange the model as a Star Schema', 'Verify the full 160K model revenue and test filters from all dimensions'],
    challenge: 'شغّل Auto Detect أولا وراجع ما اكتشفه Power BI بدل قبول كل شيء مباشرة. بعد ذلك أنشئ العلاقات الناقصة يدويا، خصوصا Customer Code ↔ Customer ID وDate ↔ Order Date، ثم اثبت أن كل Dimension تفلتر FactSales بشكل صحيح.',
    deliverable: 'Nova Star Schema يحتوي على كامل 160,000 معاملة Jan–Apr مع 4 Dimensions ومفاتيح صالحة، جاهز للـDAX.',
    visualGuide: {
      image: 'concepts/assets/day4-process-flow.svg',
      title: 'Day 04 · Process Flow',
      note: 'مخطط مراحل بناء النموذج: Power Query → Fact & Dimensions → Relationships → Star Schema → Test Filters → DAX.'
    },
    resources: [
      { name: 'Day 04 - Model the Business Lab', type: 'ZIP', url: 'week2/day4/downloads/Day04_MODEL_THE_BUSINESS.zip', note: 'Merge وAppend بعينات تعليمية، وFolder كامل Jan–Apr (160K)، وMay إلى 200K، وModel Lab كامل وDimDate بتاريخ Excel فعلي' }
    ]
  },
  {
    id: 5,
    date: '2026-11-24',
    weekday: 'الثلاثاء',
    phase: 'MEASURE',
    title: 'Calculate & Visualize',
    titleAr: 'احسب وابنِ أول Report',
    hook: 'الـModel صار جاهز. اليوم سنحوّل الصفوف إلى KPIs، والـKPIs إلى أول Sales Overview حقيقي.',
    mission: 'أضف 3 Calculated Columns بسيطة داخل Power Query، ثم ابنِ Measures أساسية واستخدمها في KPIs وVisuals وSlicers.',
    topics: ['Power Query Custom Column', 'Gross Sales', 'Discount Amount', 'if...then...else', 'Measure vs Column', 'SUM', 'COUNTROWS', 'DISTINCTCOUNT', 'DIVIDE', 'KPI Cards', 'Line & Bar Charts', 'Slicers', 'Report Formatting'],
    build: ['Open the Day 05 PBIP project, Refresh the full 160K model, then create the row-level Power Query columns', 'Power Query: Gross Sales = Quantity × Unit Price', 'Power Query: Discount Amount = Gross Sales - Revenue', 'Power Query: Discount Status using if...then...else', 'Close & Apply', 'Create Total Revenue', 'Create Total Quantity', 'Create Transactions with COUNTROWS', 'Create Customers with DISTINCTCOUNT', 'Create Average Transaction Value with DIVIDE', 'Build 4 KPI Cards', 'Build Revenue Trend by Month and sort Month correctly', 'Build Revenue by Category', 'Build Top 10 Branches by Revenue', 'Build Discount Analysis', 'Add Month / Branch / Category Slicers', 'Format and align the report', 'Test filters and observe Measures changing'],
    challenge: 'ابنِ Sales Overview يحتوي 4 KPIs وTrend وCategory وBranch وDiscount Analysis و3 Slicers على الأقل، ثم اشرح لماذا نفس الـMeasures تغيرت بدون تعديل الـDAX.',
    deliverable: 'أول Nova Sales Overview فعلي: Power Query calculations + DAX Measures + KPIs + Charts + Slicers، جاهز لـFilter Context في Day 6.',
    visualGuide: { image: 'concepts/assets/day5-learner-overview.svg', title: 'Day 5 - Learner Visual Guide', note: 'Power Query Custom Column وDAX Measures وبناء التقرير' },
    resources: [
      { name: 'Day 05 - Calculate & Visualize Pack (PBIP)', type: 'ZIP', url: 'week2/day5/downloads/Day05_CALCULATE_VISUALIZE.zip', note: 'يتضمن مشروع PBIP بمبيعات Jan–Apr الكاملة (160K)، وتمارين Power Query وDAX والتقرير والتحدي؛ احفظ PBIX بعد التحقق داخل Desktop' },
    ]
  },
  {
    id: 6,
    date: '2026-11-29',
    weekday: 'الأحد',
    phase: 'THINK',
    title: 'Context Changes Everything',
    titleAr: 'افهم السياق وسيطر على DAX',
    hook: 'بالأمس تغيرت نفس الـMeasure مع كل Slicer وVisual. اليوم سنفهم لماذا، ثم نتحكم بهذا السلوك بدل أن نكتفي بملاحظته.',
    mission: 'افهم Filter Context، واستخدم CALCULATE لإضافة Filter وREMOVEFILTERS لإزالة Filter محدد، ثم ابن Context Lab وتحكم بتفاعل الـVisuals.',
    topics: ['Day 5 Review', 'Filter Context', 'CALCULATE', 'REMOVEFILTERS', 'Category Contribution %', 'Cross Filtering', 'Edit Interactions'],
    build: ['Open the completed Day 5 PBIX reference', 'Prove that [Total Revenue] changes with Month / Region / Category without editing DAX', 'Define Filter Context as Measure + current filters = result', 'Create Discounted Revenue with CALCULATE', 'Create Full Price Revenue with CALCULATE', 'Create Retail Revenue using DimBranch[Channel]', 'Create Revenue All Categories with REMOVEFILTERS', 'Create Category Contribution % with DIVIDE', 'Build a Context Lab page with Cards + Region + Category Matrix + Trend', 'Use Month / Region / Category slicers', 'Test cross-filtering by clicking charts', 'Use Edit interactions and intentionally set one interaction to None', 'Explain the final result using Filter Context'],
    challenge: 'ابن Context Analysis من الملف المرجعي: Measures المطلوبة + 4 Cards + Category Contribution + Revenue by Region + 3 Slicers، ثم غير Interaction واحدة عمدا واشرح لماذا تغيرت كل نتيجة.',
    deliverable: 'Context Lab عملي يثبت فهم Filter Context وCALCULATE وREMOVEFILTERS وVisual Interactions، جاهز للانتقال إلى Time Intelligence في Day 7.',
    visualGuide: { image: 'concepts/assets/day6-process-flow.svg', title: 'مسار التطبيق', note: 'Filter Context وCALCULATE وREMOVEFILTERS وContribution وInteractions' },
        resources: [
      { name: 'Nova.pbix', type: 'PBIX', url: 'week2/day6/downloads/Nova.pbix', note: 'ملف Power BI Desktop الأصلي من نهاية اليوم الخامس. حمّله وافتحه مباشرة لاستكمال تطبيقات اليوم السادس.' },
    ]
  },
  {
    id: 7,
    date: `2026-12-01`,
    weekday: `الثلاثاء`,
    phase: `APPLY`,
    title: 'Sales Time Intelligence',
    titleAr: 'تحليل المبيعات عبر الزمن',
    hook: 'مبيعات أبريل ارتفعت عن مارس. طيب، شو صار مقارنة بأبريل من السنة الماضية؟',
    mission: 'استخدم نفس مقياس الإيراد من اليوم السادس لفهم مبيعات الشهر السابق، ونفس الفترة من السنة السابقة، والإيراد من بداية السنة.',
    topics: ['Date Table', 'Filter Context over Dates', 'Previous Month', 'MoM Growth %', 'Previous Year', 'YoY Growth %', 'YTD', 'Sales by Category and Branch', 'Source-based Validation'],
    build: [
      'Review [Total Revenue] and Filter Context from Day 06',
      'Extract Nova_Day07_SALES_PBIP.zip, open Nova.pbip, and refresh',
      'Check 160K original Jan–Apr 2026 sales and 160K synthetic Jan–Apr 2025 comparison rows',
      'Mark DimDate[Date] as the date table',
      'Select April 2026 and compare Revenue, Previous Month, Previous Year and YTD',
      'Build a monthly trend, a sales-by-category bar chart and a branch matrix',
      'Check that a Category or Branch filter still applies to the comparison measures',
      'Clear Category and Branch filters and verify April revenue directly from the source transactions',
      'Save as PBIX in Power BI Desktop after validation'
    ],
    challenge: 'حلل مبيعات أبريل 2026: ليش ممكن الإيراد يرتفع عن مارس ويكون أقل من أبريل 2025 بنفس الوقت؟ حدد فئة أو فرعا يستحق المتابعة ووضح السبب بالأرقام.',
    deliverable: 'صفحة مبيعات واحدة فيها الإيراد وMoM وYoY وYTD، مع اتجاه شهري ومقارنة بالفئات والفروع.',
    visualGuide: null,
    resources: [
      { name: 'Nova · Day 07 Sales Starter', type: 'ZIP', url: 'week3/day7/downloads/Nova_Day07_SALES_PBIP.zip', note: 'مشروع مبيعات فقط. بيانات 2025 اصطناعية للتدريب على المقارنة.' },
    ]

  },
  {
    id: 8,
    date: '2026-12-02',
    weekday: 'الأربعاء',
    meetings: [
      { date: '2026-12-02', weekday: 'الأربعاء', hours: 1 },
      { date: '2026-12-06', weekday: 'الأحد', hours: 1 }
    ],
    phase: 'DESIGN',
    title: 'Comprehensive Review & Report Design',
    titleAr: 'مراجعة شاملة ثم تصميم التقرير',
    hook: 'ابدأ من الصفر باستخدام بيانات Cheezy الجديدة.',
    mission: 'المرحلة الأولى: مراجعة شاملة للأيام 1–7. المرحلة الثانية: تصميم التقرير باستخدام KPI Hierarchy وTooltip وDrillthrough وNavigation.',
    topics: ['Comprehensive Review (Days 1–7)', 'Power Query & Data Modeling', 'DAX & Filter Context', 'Time Intelligence', 'Visual Hierarchy', 'Chart Choice', 'White Space', 'Report Page Tooltip', 'Drillthrough', 'Page Navigation', 'Accessibility', 'Native Values QA'],
    build: ['Phase 01 — Download and extract Cheezy Sales Dataset; start with a blank Power BI report', 'Import CSV files; inspect grain, types, nulls, duplicates and keys', 'Review Merge, Append and Refresh where applicable', 'Build Star Schema and Date Table; validate relationships', 'Create sales measures; apply CALCULATE and REMOVEFILTERS', 'Build MoM, YoY and YTD measures and sales visuals', 'Phase 02 — Report Design & UX', 'Audit two visuals: Keep / Change / Remove', 'Arrange 4 KPIs, trend and diagnostic visuals', 'Build a Report Page Tooltip', 'Create Drillthrough details with a Back button', 'Add Page Navigation', 'Test filter transfer and native values in Desktop', 'Present one documented before/after'],
    challenge: 'حسّن رسمين من تقرير مبيعات Cheezy بلا تغيير الأرقام، واشرح كيف ساعد التصميم على اختيار فئة أو فرع للمتابعة.',
    deliverable: 'Executive-ready report page plus a tested Tooltip, Drillthrough and evidence of value.',
    visualGuide: { title: 'نتيجة اليوم المتوقعة', image: 'concepts/assets/day8-expected-dashboard.svg?v=1', note: 'تصميم مقترح لتقرير المبيعات مع Tooltip وDrillthrough والتنقل. الأرقام توضيحية وليست نتائج فعلية من Cheezy.' },
    resources: [
      { name: 'Cheezy Sales Dataset.zip', type: 'ZIP', url: 'week3/day8/downloads/Cheezy_Sales_Dataset%20(2).zip', note: 'حمّل بيانات المراجعة الشاملة وفك الضغط وابدأ من تقرير Power BI فارغ.' }
    ]
  },
  {
    id: 9,
    date: '2026-12-06',
    weekday: 'الأحد',
    meetings: [
      { date: '2026-12-06', weekday: 'الأحد', hours: 1 },
      { date: '2026-12-07', weekday: 'الاثنين', hours: 1 }
    ],
    phase: 'CONTROL',
    title: 'Advanced Analytics & Report Delivery',
    titleAr: 'التحليل المتقدم ونشر التقرير',
    hook: 'كيف نحوّل تقرير Nova إلى تجربة تحليل متكاملة على الكمبيوتر والهاتف وExcel؟',
    mission: "طوّر تقرير Nova المكتمل من اليوم الثامن عبر التحليل المتقدم والتفاعل وتجربة الهاتف والنشر والربط مع Excel.",
    topics: ["Decomposition Tree","Small Multiples","Custom KPI Cards","Sync Slicers","Selection Pane","Bookmarks","Reset All Filters","Dynamic Titles","Edit Interactions","Mobile Layout","Publish to Power BI Service","Export Data","Analyze in Excel"],
    build: ["Open your completed Day08 Nova PBIX","Decomposition Tree — ضع المقياس في Analyze والأبعاد في Explain by.","Small Multiples — Line chart: Year Month، Total Revenue، Region في Small multiples.","Custom KPI Cards — Card: Total Revenue وRevenue YoY % كقيمة مرجعية، مع تنسيق الوحدات.","Sync Slicers — View → Sync slicers؛ اضبط Sync وVisible.","Selection Pane — جمّع الخلفية والسلايسرات والأزرار.","Bookmarks — Show/Hide: Display ON، Data OFF، Selected visuals.","Reset All Filters — أنشئ Reset bookmark مع Data ON وحالة افتراضية محددة؛ اربط زر Reset.","Dynamic Titles — استخدم ISFILTERED وFILTERS وSELECTEDVALUE على Region واربط العنوان عبر fx.","Edit Interactions — Format → Edit interactions؛ اختبر Filter وHighlight وNone حيث تتاح.","Mobile Layout — View → Mobile layout؛ رتّب البطاقات والرسوم والفلاتر.","Publish to Power BI Service — احفظ PBIX ثم Publish واختر Workspace؛ افتح التقرير المنشور.","Export Data — من قائمة الرسم اختر Export data وحدد النوع المتاح.","Analyze in Excel — استخدم Analyze in Excel عند توفر Build permission والإعدادات اللازمة؛ أنشئ PivotTable.","Final QA — راجع الأرقام والتفاعلات والهاتف والنشر ثم احفظ."],
    challenge: "حلّل الإيراد حسب المنطقة والفئة، اختبر ثبات الفلاتر وإعادة ضبطها، ثم تحقق من رقم واحد في التقرير وExcel إن توفر الاتصال.",
    deliverable: "تقرير Nova متكامل: Decomposition Tree وSmall Multiples وKPI Cards ولوحة فلاتر وأزرار Reset وعناوين ديناميكية وMobile Layout، مع نشر وربط Excel عند توفر الصلاحيات.",
    visualGuide: null,
    resources: [
      { name: 'Day 09 Student Missions', type: 'MD', url: 'week3/day9/DAY09_STUDENT_MISSIONS.md', note: 'خطة التطبيق المعتمدة' },
      { name: 'Day 09 Acceptance Checklist', type: 'MD', url: 'week3/day9/DAY09_CHECKLIST.md', note: 'اختبارات التسليم' },
      { name: 'Nova Theme', type: 'JSON', url: 'week3/day9/Nova_Day09_Theme.json', note: 'Report Theme' }
    ]
  },
  {
    id: 10,
    date: '2026-12-08',
    weekday: 'الثلاثاء',
    phase: 'CREATE',
    title: 'HTML Visual Design & Final Exam',
    titleAr: 'تصميم HTML والامتحان النهائي',
    hook: 'كيف نطوّر تصميم Cheezy ثم نثبت مهاراتنا في امتحان مستقل؟',
    mission: '60 دقيقة ورشة HTML Visual على مشروع Cheezy، ثم 60 دقيقة امتحان عملي مستقل من ملفات CSV.',
    topics: ["HTML Visual","HTML + CSS + DAX","Animated KPI Cards","Executive Report Design","Final Practical Exam"],
    build: ["HTML Visual setup — افتح Cheezy.pbip وأضف HTML Visual المتاح.","HTML + CSS + DAX — اربط تصميم KPI بمقياس فعلي.","Animated KPI & Executive Design — طوّر صفحة Executive واختبر العرض.","Import the six Cheezy CSV tables in a new PBIX","Validate data types, keys and invoice-line grain","Build a star schema with five dimensions and a date table","Create Net Sales, Gross Profit, Profit Margin and YoY Growth measures","Build an executive dashboard with trend, diagnostic visuals and slicers","Validate values against source data and submit PBIX"],
    challenge: "الامتحان من 100 نقطة: Power Query 15 | Modeling 20 | DAX 25 | Visualization 15 | Design & Interactivity 15 | Validation 10. HTML Visual اختياري في الامتحان.",
    deliverable: 'ملف PBIX مستقل للامتحان مع نتائج التحقق.',
    visualGuide: null,
    resources: [{ name: "Cheezy — Workshop PBIX", type: "PBIX", url: "week3/day10/downloads/cheezy.pbix", note: "ملف الورشة فقط؛ لا يستخدم في الامتحان" },{"name":"Power BI Motion Studio","type":"WEB","url":"https://baselghanem.github.io/Design/experiments/powerbi-motion-studio.html","note":"مرجع تصميم الورشة"},{"name":"Cheezy Sales Dataset","type":"ZIP","url":"week3/day8/downloads/Cheezy_Sales_Dataset%20(2).zip","note":"بيانات Cheezy المتاحة من اليوم الثامن؛ نسخة الامتحان المرفقة تحتاج رفعاً وتحققاً"},{"name":"Final Exam Guide","type":"MD","url":"week3/day10/CAPSTONE_GUIDE.md","note":"تعليمات الامتحان"},{"name":"100-point Rubric","type":"CSV","url":"week3/day10/CAPSTONE_RUBRIC.csv","note":"معايير التقييم"}]
  }
];

function getDay(id) {
  return DAYS.find(day => day.id === Number(id)) || null;
}

function formatDateAr(dateString) {
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat('ar-JO', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

// Content remains 10 modules (2 hours each), delivered across 11 live meetings.
// After December 1, extra one-hour blocks on Wednesday and Monday allow
// the full 20 training hours to finish on December 8.
function courseDayMeetings(day) {
  return Array.isArray(day.meetings) && day.meetings.length
    ? day.meetings
    : [{ date: day.date, weekday: day.weekday, hours: COURSE_CONFIG.sessionHours }];
}

function formatDayScheduleAr(day) {
  return courseDayMeetings(day).map(meeting => {
    const duration = meeting.hours === 1 ? 'ساعة' : meeting.hours === 2 ? 'ساعتان' : `${meeting.hours} ساعات`;
    return `${meeting.weekday} ${formatDateAr(meeting.date)} (${duration})`;
  }).join(' + ');
}

function dayRuntimeStatus(day, now = new Date()) {
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const dates = courseDayMeetings(day).map(meeting => meeting.date);
  if (dates.includes(today)) return 'today';
  return dates.every(date => date < today) ? 'past' : 'upcoming';
}
