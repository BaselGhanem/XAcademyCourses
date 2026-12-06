#!/usr/bin/env python3
"""Validate Stage4 packages and byte-identical Day07 Sales model, no Desktop claims."""
import json,zipfile,hashlib,io,csv,re,subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'datasets/STAGE4_BUILD_MANIFEST.json').read_text(encoding='utf-8'))
assert set(manifest['days'])=={'8','9','10'} and manifest['desktop_tested'] is False
assert manifest['scope']=='sales-only'
sales_tables={'FactSales','DimDate','DimBranch','DimProduct','DimCustomer'}
model_path='Nova.SemanticModel/model.bim'
sha=lambda b:hashlib.sha256(b).hexdigest()
start=ROOT/'week3/day7/downloads/Nova_Day07_SALES_PBIP.zip'
assert manifest['source']==str(start.relative_to(ROOT))
assert manifest['source_sha256']==sha(start.read_bytes())
with zipfile.ZipFile(start) as z:
    source_model=z.read(model_path)
    source_pages=set(json.loads(z.read('Nova.Report/definition/pages/pages.json'))['pageOrder'])
    source_measures={
        m['name'] for t in json.loads(source_model)['model']['tables']
        if t['name']=='FactSales' for m in t['measures']
    }
    assert {'Total Revenue','Transactions','Customers','Total Quantity','Revenue MoM %',
            'Revenue YoY %','Revenue YTD'}.issubset(source_measures)
excluded_names={'source_time_reference.csv','expected_results.csv','stage3_expected_results.csv',
                'stage3_time_validation.csv','03_expected_results.csv'}
forbidden=re.compile(rb'\b(?:FactOperations|FactFinance|FactWorkforce|DimDepartment|workforce|Operations|Finance|Planned Headcount|Staffing Gap|Budget Achievement)\b',re.I)
def validate_names(archive):
    files={Path(n).name.lower() for n in archive.namelist()}
    assert files.isdisjoint(excluded_names),files&excluded_names

for day,info in manifest['days'].items():
    archive=ROOT/info['file']
    assert archive.is_file()
    assert hashlib.sha256(archive.read_bytes()).hexdigest()==info['archive_sha256']
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        validate_names(z)
        packed_model=z.read(model_path)
        assert packed_model==source_model, f'Day {day} model differs from Day07 Sales'
        model=json.loads(packed_model)['model']
        names={t['name'] for t in model['tables']}
        assert names==sales_tables
        assert len(model['relationships'])==4
        assert {r['toTable'] for r in model['relationships']}==sales_tables-{'FactSales'}
        assert all(r['fromTable']=='FactSales' and r['crossFilteringBehavior']=='oneDirection'
                   for r in model['relationships'])
        assert sha(packed_model)==info['model_sha256']
        meta=json.loads(z.read('Nova.Report/definition/pages/pages.json'))
        assert set(meta['pageOrder'])==source_pages|{'stage'+day}
        for n in z.namelist():
            if n.startswith('Nova.Report/') and n.endswith('.json'):
                assert not forbidden.search(z.read(n)),(day,n)
        assert meta['activePageName']=='stage'+day
        assert 'Nova.pbip' in z.namelist()
        assert not any(n.lower().endswith('.txt') for n in z.namelist()), f'Day {day} includes instructional TXT'
        assert not any(n.lower().endswith('.pbix') for n in z.namelist())
        pages=[n for n in z.namelist() if n.endswith('/page.json')]
        assert len(pages)>=2
cap=ROOT/'week3/day10/downloads/Day10_CAPSTONE.zip'
with zipfile.ZipFile(cap) as z:
    assert z.testzip() is None
    assert {'01_CAPSTONE_START_PBIP.zip','CAPSTONE_GUIDE.md','CAPSTONE_RUBRIC.csv',
            'CAPSTONE_QA_CHECKLIST.md'}.issubset(set(z.namelist()))
    validate_names(z)
    assert not any(name.lower().endswith('.txt') for name in z.namelist()), 'Day10 capstone bundle includes instructional TXT'
    nested_bytes=z.read('01_CAPSTONE_START_PBIP.zip')
    assert sha(nested_bytes)==manifest['days']['10']['archive_sha256']
    with zipfile.ZipFile(io.BytesIO(nested_bytes)) as nested:
        assert nested.testzip() is None
        validate_names(nested)
        assert nested.read(model_path)==source_model
        assert not any(name.lower().endswith('.txt') for name in nested.namelist()), 'Day10 nested PBIP includes TXT'
        assert 'Nova.pbip' in nested.namelist()
rubric=list(csv.DictReader((ROOT/'week3/day10/CAPSTONE_RUBRIC.csv').open(encoding='utf-8')))
assert sum(int(row['Points']) for row in rubric)==100
assert len(rubric)==6

# Site resource integrity, including archives and native links, without network access.
site=(ROOT/'data.js').read_text(encoding='utf-8')
refs=re.findall(r'url:\s*[\x27\x60\x22]([^\x27\x60\x22]+)[\x27\x60\x22]',site)
assert refs, 'No learner resource links found'
assert all(any(f'week3/day{day}/downloads/' in url for url in refs) for day in (8,9,10)), 'Missing Day08–10 download links'
broken=[u for u in refs if not u.startswith(('https:','http:')) and not (ROOT/u.split('?',1)[0].split('#',1)[0]).is_file()]
assert not broken,broken
for source in ['data.js','access.js','progress.js','videos.js']:
    subprocess.run(['node','--check',str(ROOT/source)],check=True)
for day in (8,9,10):
    block=site[site.index('id: '+str(day)+','):site.index('id: '+str(day+1)+',') if day<10 else len(site)]
    assert not any(n in block for n in ('MAHMOUD','SOMAYA','HISHAM','ENAS'))
assert (ROOT/'week3/day7/web/PERFORMANCE_SCENARIO.html').is_file()
for file in ['week3/day10/student-missions.html','week3/day10/ai-visual-design-lab.html','week3/day8/web/Day08_Every_Visual_Earns_Its_Place.html','week3/day9/DAY09_STUDENT_MISSIONS.md','week3/day10/STUDENT_MISSIONS.md','concepts/index.html']:
    txt=(ROOT/file).read_text(encoding='utf-8')
    for name in ('محمود','سمية','هشام','إيناس','ايناس'):
        assert name not in txt,(file,name)
print('STAGE4 QA PASSED: identical Day07 Sales models (5 tables, 4 relationships), 100-point capstone, site links and JavaScript.')
