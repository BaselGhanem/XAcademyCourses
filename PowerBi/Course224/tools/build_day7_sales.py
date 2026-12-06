"""Create the student sales starter without changing the shared base."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

DOWNLOADS = Path(__file__).resolve().parents[1] / "week3/day7/downloads"
SOURCE = DOWNLOADS / "Nova_Day07_START_PBIP.zip"
TARGET = DOWNLOADS / "Nova_Day07_SALES_PBIP.zip"
MODEL = "Nova.SemanticModel/model.bim"
VISUAL = "Nova.Report/definition/pages/start/visuals/v0000/visual.json"
TABLES = {"FactSales", "DimDate", "DimBranch", "DimProduct", "DimCustomer"}
INTRO = [
    "NOVA · COURSE224 · DAY 07 / SALES TIME INTELLIGENCE",
    "Compare April 2026 sales with March 2026 and April 2025.",
    "160,000 original Jan–Apr 2026 rows + 160,000 synthetic Jan–Apr 2025 comparison rows.",
    "Mark DimDate[Date] as the date table. Use DimDate[Year Month] to choose one month.",
    "Build Revenue, MoM %, YoY % and YTD cards; add a trend and category/branch breakdowns.",
    "Clear category and branch filters, then verify April revenue directly from the source transactions.",
    "Validate refresh and the report in Power BI Desktop before saving as PBIX.",
]


def encode(document):
    return json.dumps(document, ensure_ascii=False, indent=2).encode("utf-8")


def build():
    with ZipFile(SOURCE) as source:
        assert source.testzip() is None
        entries = {name: source.read(name) for name in source.namelist()}
    model = json.loads(entries[MODEL])
    core = model["model"]
    core["tables"] = [table for table in core["tables"] if table["name"] in TABLES]
    assert {table["name"] for table in core["tables"]} == TABLES
    core["relationships"] = [
        item for item in core["relationships"]
        if item["fromTable"] in TABLES and item["toTable"] in TABLES
    ]
    assert len(core["relationships"]) == 4
    for annotation in core["annotations"]:
        if annotation["name"] == "PBI_QueryOrder":
            annotation["value"] = json.dumps([table["name"] for table in core["tables"]])
    entries[MODEL] = encode(model)

    visual = json.loads(entries[VISUAL])
    paragraphs = visual["visual"]["objects"]["general"][0]["properties"]["paragraphs"]
    assert len(paragraphs) == len(INTRO)
    for paragraph, sentence in zip(paragraphs, INTRO):
        runs = paragraph["textRuns"]
        assert len(runs) == 1
        runs[0]["value"] = sentence
    entries[VISUAL] = encode(visual)
    for forbidden in ("FactOperations", "FactFinance", "FactWorkforce", "DimDepartment"):
        assert not any(forbidden.encode() in entry for entry in entries.values())

    temp = TARGET.with_suffix(".tmp")
    with ZipFile(temp, "w") as out:
        for name, data in sorted(entries.items()):
            out.writestr(ZipInfo(name), data, ZIP_DEFLATED, compresslevel=6)
    with ZipFile(temp) as archive:
        assert archive.testzip() is None and "Nova.pbip" in archive.namelist()
    temp.replace(TARGET)
    print("Day 07 sales starter validated: 5 tables, 4 relationships, 1 report starter.")


if __name__ == "__main__":
    build()
