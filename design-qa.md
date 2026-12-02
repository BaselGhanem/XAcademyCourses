# Analytics Studio design QA

Source visual truth: selected first generated concept, `generated_images/exec-15a1e4a6-d8c9-4fae-a7a4-775d18742ac4.png` (1487 x 1058).
Implementation: isolated GitHub Pages `catalog-preview.html?course=powerbi`. Local preview was inaccessible through the environment relay; the same static sources are being verified through the existing repository's isolated preview route before changing catalog.html.
Evidence: `/workspace/shared/studio-qa/overview-desktop.jpg` (1348 x 926) and `/workspace/shared/studio-qa/comparison.jpg`. Source normalized proportionally and top-cropped into the browser frame for comparison; not a pixel-diff assertion. CSS viewport approximately 1348 x 926, browser density 1.

## Comparison history

Initial combined reference/browser review identified:
- P2: extra journey progress strip shifted the hero below the selected composition. Hide the strip on overview only.
- P2: header registration shortcut missing. Add a direct registration button on desktop.
- P2: certificate title inherited white text on an off-white preview. Apply explicit dark text to the illustration.

Post-fix verification: versioned preview assets loaded with qa=4. Header registration button visible, overview progress strip removed, certificate title readable. Mobile 390 x 844 header overlap corrected using explicit flex-basis; navigation and content are separated. See final browser captures in docs/design/.

## Required surfaces

- Typography: Almarai Arabic / Inter English. Hero, readable body hierarchy, native form labels. Check post-fix desktop and 390px iframe viewport.
- Layout: two-column RTL hero with left interactive dashboard; dark cards, course facts, direct CTA and next-cohort details; consistent follow-on stages.
- Tokens: midnight #0B1524, dark slate #162438, desaturated teal #099999, restrained gold; focus outlines remain visible.
- Images/assets: actual repository Power BI mark, existing illustrative workspace photograph, licensed Bootstrap icons, native Chart.js data charts. No rasterized UI or invented instructor portraits.
- Copy: remote cohort data and existing course/certificate configuration retained. Demo numbers explicitly illustrative. English and Arabic supported. No new scarcity, testimonial or accreditation claims.

## Browser interactions tested

- Region filter: all regions 288,900 JOD / 4,445 orders -> Amman 147,300 JOD / 2,266 orders; both charts respond.
- Try report focuses region picker and updates instructions.
- Direct curriculum and schedule navigation.
- Curriculum, schedule, certificate, registration and review desktop states inspected.
- Empty name blocks advancement with required-field feedback.
- Review request retains entered data; Edit details returns to the form.
- English switch retains form values and changes direction and labels.
- Console logs reviewed: only chrome-extension metadata errors; no app-origin runtime errors observed.
- No registration submitted to production; confirmation persistence and end-to-end email/WhatsApp follow-up are not exercised.

## Final evidence and acceptance

- Desktop browser screenshot: `docs/design/analytics-studio-desktop.jpg` (1348 x 926).
- Mobile browser screenshot: `docs/design/analytics-studio-mobile.jpg` (390 x 844; cropped from the actual 390px iframe bounds x=486.5, y=0).
- Full-view combined final comparison: `/workspace/shared/studio-qa/comparison-final.jpg`.
- Focused certificate screenshot: `/workspace/shared/studio-qa/certificate-final.jpg`; explicit dark title now visible on pale illustration.
- Mobile hero, navigation, form and review inspected. Review action reachable by normal scrolling; no document-wide scale-to-fit or clipped mandatory fields.
- App-origin console errors: none observed. Browser extension metadata errors are external to the application.
- No production registration was submitted. Backend revalidation and persistence behavior reused from existing app; not newly exercised.

Intentional adaptations: retain real admin-managed course copy, fees and dates; render a functional flat Chart.js sample rather than a tilted raster dashboard; responsive two-line hero heading; reuse repository brand and workspace assets. The decorative teal sweep is omitted; below-fold project content follows the site's RTL grid. These are concept adaptations, not pixel-identical cloning claims.

No actionable P0/P1/P2 findings remain in the inspected states. Full accessibility conformance and real device keyboard behavior are outside this visual pass.

## Implementation checklist
- [x] Existing Firebase data loading, availability checks and registration submission preserved in isolated catalog module.
- [x] Direct informational navigation and registration shortcuts.
- [x] Interactive demo with accessible controls and reduced-motion support.
- [x] Arabic/English desktop rendering and form state retention.
- [x] Mobile 390 x 844 capture and registration review.
- [x] Syntax and asset checks.
- [x] Comparison loop and contrast/layout corrections.

final result: passed
