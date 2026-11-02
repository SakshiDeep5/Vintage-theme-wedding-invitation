<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- The invitation always renders inside the single shared `DeviceShell` (`.device-shell`) at every viewport; responsive classes use container queries (`@md:`), not viewport breakpoints, because layout width is the shell, not the page.
- DeviceShell supplies an asset-pointer parchment crop from the welcome artwork through a shared CSS property so every paper surface and opening overlay matches the same source image.
- Keep Story-specific presentation scoped to its section and semantic CSS classes so reference styling does not alter other invitation sections.
- Keep thank-you lettering and couple details as live text around a separate transparent illustration so invitation data stays editable and the shared paper remains visible.
- Isolate Events presentation in WeddingEvents and its static botanical vector frame; use transparent PNG central illustrations and content-only transitions so the shared paper and other sections remain unchanged.
- Keep countdown presentation in WeddingCountdown with scoped semantic styles; reuse the existing countdown hook and wedding data so visual changes do not change timer or calendar behavior.
- Isolate the reference-style album in WeddingGallery with scoped semantic styles and reuse galleryData for both the heart-shaped slideshow and photo viewer, leaving other sections unchanged.
- Keep Family presentation in WeddingFamily with scoped styles, deriving parent names from weddingData so the invitation remains consistent.
- Keep detailed RSVP botanical artwork in RsvpBotanicalArt so decorative changes stay separate from the acceptance flow.
- Keep the opening flight scene in OpeningJourney with scoped `opening-*` styles and `src/assets/world-map.png`; the scene animates itself (phases, reduced-motion, skip) and no other section may mount or depend on it.
- The Welcome section is Scene 3 of the OpeningJourney horizontal stage (rendered there, not as a standalone section in `index.tsx`); the Save the Date → Welcome transition stays one coordinated horizontal flight that lands the plane on the welcome destination pin — never reintroduce a vertical scroll-to-welcome entrance or auto-scroll after the opening.
