# Day 10 - Optional Nova Sales Visual Missions

The required project is assessed separately using the [Capstone Guide](CAPSTONE_GUIDE.md). Pick one optional sales visual to practise HTML Content and compare it with the native equivalent.

| Sales question | Existing Nova fields | Optional HTML approach |
|---|---|---|
| Which product categories lead in revenue? | [Total Revenue], DimProduct[Category] | Horizontal Top 5 bar |
| Which branches generate the most revenue? | [Total Revenue], DimBranch[Branch Name] | Horizontal Top 5 bar |
| How is revenue trending across the selected months? | [Total Revenue], DimDate[Year Month] | Column chart; use Year Month Sort |
| How much does each category's revenue differ from last year? | [Total Revenue], [Revenue YoY %], DimProduct[Category] | Diverging comparison; preserve BLANK |

Test the numbers in Power BI Desktop with identical filters; show zero, BLANK and negative values honestly. The AI lab builds a prompt, not a working DAX measure.
