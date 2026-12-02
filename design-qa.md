# Analytics Studio - one viewport per Next

final result: passed

## Source and implementation

The existing approved design is retained. The user's correction requires separate sequential screens with no document scroll and persistent Next/Back controls.

Source visual: `docs/design/analytics-studio-guided.jpg` (the previous stacked overview).
Implementation sources: `assets/js/studio-pages-app.js`, `assets/js/studio-pages.js`, `assets/css/studio-pages.css`, loaded by `catalog.html`.
Isolated preview was verified before switching the production entry point.

Browser evidence:
- `docs/design/analytics-studio-pages-desktop.jpg`: 1363 x 936, desktop CSS viewport 1363 x 936, density 1.
- `docs/design/analytics-studio-pages-mobile.jpg`: 390 x 844, cropped from the actual 390 x 844 iframe viewport, density 1.
- `docs/design/viewport-metrics.json`: measured stage scroll/box bounds at each tested screen.
- Combined reference/implementation comparison: `/workspace/shared/studio-qa/pages-comparison.jpg`. Prior full-page source proportionally normalized and top-cropped to match the new viewport. Project/trainer content intentionally moves to following screens, not below the first viewport.
- Focused outcome and certificate captures: `/workspace/shared/studio-qa/pages-mobile-outcome-fixed.jpg` and `/workspace/shared/studio-qa/pages-mobile-certificate-fixed.jpg`.

## Findings and corrections

1. Previous overview stacked the hero, project and trainer. Split them into independent screens.
2. Compact overview could not hold both copy and charts at readable sizes. Added a compact-only report screen.
3. Long session lists cannot occupy one mobile viewport. Paginate configured sessions in groups of five, preserving every session.
4. Compact certificate preview and details now occupy separate screens.
5. Initial compact outcome page exceeded the stage by 59px. Split it into one outcome per compact screen. Recheck: zero overflow above/below/within every outcome screen.
6. Initial English compact certificate exceeded width by 85px. Fixed intrinsic grid sizing, bounded the preview, and enabled wrapping. Stable recapture: widthExcess=0 and heightExcess=0, full title visible.

## Required fidelity surfaces

- Typography: existing Almarai/Inter; body copy remains readable. No transform scale-to-fit is used.
- Layout: fixed viewport grid for header, step/progress, content and footer. Controls remain separate from the content region. The number of screens adapts for compact layouts; logical position is preserved across breakpoint changes.
- Colors: approved navy/slate/teal/gold tokens remain unchanged.
- Assets: original repository logos, workspace photograph, licensed icons and functional Chart.js report retained. No rasterized UI substitution.
- Copy: admin-managed course details, fees, dates, outcomes and certificate information preserved across the sequence. No new promotional claims.

## Browser checks

- Desktop 1363 x 936 and laptop 1366 x 768: every informational screen through registration; review checked at desktop. All tested stage vertical overflow measurements zero.
- Compact 390 x 844 Arabic: overview, report, project, trainer, individual outcomes, curriculum, schedule, session pages, certificate/details and registration. All final measured vertical overflow values zero. Review was also visually checked without submitting.
- Compact English: every screen through review; zero vertical overflow. All widths zero after the certificate correction.
- Desktop document: body clientHeight=936 and scrollHeight=936; stage clientHeight=744 and scrollHeight=744; stage clientWidth=1320 and scrollWidth=1320.
- Retained sequential Next/Back controls, field state on review/edit, language switching and region report interaction.
- App-origin console errors: none observed.
- No production registration submitted. Backend persistence and real device virtual-keyboard behavior were not claimed as tested. visualViewport handling is included for focus/keyboard layout.

## Automated checks

- `node tests/catalog-guided-flow.mjs`: previous module regression retained.
- `node tests/catalog-viewport-flow.mjs`: desktop/compact Arabic/English step order; one forward action; no skips; dedicated project/trainer/report pages; waiting-list/unavailable cases; all sessions included on exactly their assigned five-item pages; responsive remapping retains the logical outcome/certificate/form section without skipping ahead.
- JavaScript syntax checks and `git diff --check` pass.

No actionable P0/P1/P2 findings remain in the tested states. Screen readers, text zoom beyond the tested viewport sizes, and physical device keyboards require their own broader accessibility pass.
