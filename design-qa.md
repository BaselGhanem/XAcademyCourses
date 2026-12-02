# Analytics Studio - guided journey QA

final result: passed

## Source and scope

The user's supplied current-site screenshot is the visual source for this scoped correction: keep the approved navy/teal design, remove competing navigation, and guide visitors sequentially through all course information before registration.

Source: `upload/screencapture-baselghanem-github-io-XAcademyCourses-catalog-2026-12-02-09_57_24.webp` (1392 x 1493 pixels; original CSS viewport/density not supplied).
Implementation: `catalog.html?course=powerbi&v=guided`, live GitHub Pages, desktop CSS viewport approximately 1348 x 926 at density 1.
Full-page browser evidence: `docs/design/analytics-studio-guided.jpg` (1348 x 1603 pixels).
Combined source/implementation evidence: `/workspace/shared/studio-qa/guided-comparison.jpg`; both full-page images scaled proportionally to 700px wide in one comparison input. Different document heights are expected because the requested step header and end-of-page navigation were restored.

## Findings and fixes

- The section navigation, header registration shortcut, hero registration and demo buttons, project shortcut and clickable schedule card competed with the intended reading sequence. Removed them from the rendered UI and removed the jump handler.
- The overview footer and progress header had been hidden. Restored both; the sole Next button appears after the retained project and trainer content.
- Each informational page has one forward action and one backward action. Review has Edit details (back to registration) and Submit registration, without a duplicate edit button.
- The step number, count and current section are visible and the progress bar has an accessible name/value.
- Step transitions return to the top and focus the new content. Input/country-picker rerenders do not steal focus back to the stage.
- Back navigation is disabled while submission is in progress.

No remaining actionable P0/P1/P2 issues were found in the inspected flow.

## Required fidelity surfaces

- Typography: existing Almarai/Inter families and title/body hierarchy retained; readable progress text added.
- Layout: same RTL hero, dashboard, facts, project and trainer sections. Header simplified. End-of-content Next replaces scattered CTAs. No source content removed.
- Colors/tokens: original approved navy, slate, teal and restrained gold retained. Existing focus styling retained.
- Images/assets: repository brand marks, workspace photograph and Chart.js report unchanged. No new illustrative assets or raster UI substitutions.
- Copy/content: existing remote course and cohort data retained. Next labels identify the upcoming section in Arabic and English. No new commercial claims.

## Browser validation

Verified the actual live sequence:
1. Overview, project and trainer -> Outcomes.
2. Outcomes -> Curriculum.
3. Curriculum -> Schedule and fee.
4. Schedule and fee -> Certificate.
5. Certificate -> Registration details.
6. Registration details -> Review.
7. Edit details returns exactly one step and retains the entered draft.
8. English switch preserves the current step and form values, showing Step 6 of 8.

Screenshots inspected for overview, curriculum and review. The combined before/after screenshot confirms the scoped visual changes. Header and footer controls were inspected at full browser resolution, so no additional focused crop was required for this small correction.

App-origin console errors: none observed. No production registration was submitted. Confirmation/persistence behavior remains the existing implementation and was not exercised against the live database.

## Automated validation

`node tests/catalog-guided-flow.mjs` passes for Arabic and English:
- Correct sequential open-cohort step order.
- No skip links or section navigation in any rendered stage.
- Exactly one Next control before confirmation and a single Back control where applicable.
- No early registration CTA or duplicate demo CTA.
- Progress displayed in every stage.
- Interactive report, project and trainer content retained.
- Full cohorts preserve the waiting-list flow.

`node --check` passes for both modified JavaScript modules. `git diff --check` passes.

The existing responsive styling is retained; this follow-up browser pass used desktop. Mobile keyboard and a new real-device pass were not claimed. Earlier responsive evidence is retained separately in docs/design/.
