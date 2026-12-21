# Day 09 - Acceptance Checklist

- [ ] Model uses FactSales and 4 dimensions with 4 active one-to-many relationships
- [ ] DAX conditional colors correctly distinguish negative, non-negative and blank performance
- [ ] Synced DimDate slicer affects only intended report pages
- [ ] Bookmarks: Display ON, Data OFF, Selected visuals
- [ ] Hiding a slicer does not misrepresent active filter selections
- [ ] What-if scenario matches actual at 0% and changes by ±10% at the corresponding settings; actual remains unchanged
- [ ] Dynamic title covers single, multi and cleared selections
- [ ] Edits to visual interactions are intentional and documented
- [ ] Values equal native measures under identical filters
- [ ] Interface readable and keyboard focus accessible
- [ ] Tested in Power BI Desktop and saved separately as PBIX

Exit: 1. Filter before load? Power Query. 2. Scenario at 0%? Equals actual. 3. Hidden slicer still filters? Expected. 4. Show/Hide resets data? Set Bookmark Data OFF. 5. Does the selected Year Month still filter [Total Revenue] after closing the panel? Yes.
