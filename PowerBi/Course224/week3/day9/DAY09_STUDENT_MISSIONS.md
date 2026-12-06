# Day 09 - Advanced Interactivity for Nova Sales

Continue from the Day08 report using the same five-table Day07 Nova Sales model.

## 120-minute core
1. Visual / Page / Report filter scopes (15m). Try DimProduct[Category] at visual, page and report level; use it only where the question requires it.
2. Sync a DimDate Year Month slicer between two pages (15m).
3. Create a Show/Hide panel using Selection + Bookmarks. **Display ON; Data OFF; Selected visuals** (25m).
4. Create a Field Parameter using valid model fields, e.g. DimBranch[Region] vs DimBranch[Branch Name] (25m).
5. Dynamic Title for single, multiple and cleared selections (20m).
6. Test interactions and save distinct PBIX after Desktop QA (20m).

## Nova Sales scenarios
Switch revenue between Region and Branch Name with a Field Parameter, then test revenue by Category under the same Year Month selection. Use only fields present in the model.

Optional: show Top 5 Branches by [Total Revenue], or test a Relative Date filter on DimDate[Date].

## Submission
One working filter panel, synchronized date slicer, field parameter and dynamic title, plus one source-checked insight. The supplied PBIP page is an instruction starter, **not** a pre-built working demo.
