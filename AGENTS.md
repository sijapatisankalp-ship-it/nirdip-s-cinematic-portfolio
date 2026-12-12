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

- Keep verified portfolio entries and certificate asset pointers in the shared portfolio data module; render original certificate images in an accessible full-image dialog so previews never substitute for the source.
- Use shared typography classes for section names and supporting copy; this keeps readability and reduced-motion behavior consistent across portfolio sections.
- Serve responsive root-relative WebP previews using the shared image-variants module, but load uploaded originals in full-image dialogs; this reduces page transfers without sacrificing source fidelity or independent hosting.
- Update continuous scroll transforms through element refs rather than page state; this preserves motion without rerendering the entire portfolio on every frame.
- Cache the scroll range on page-size changes and read geometry before frame writes; this avoids forced layout during scrolling.
- Bundle Latin font files locally with swap display and preload the first-screen serif faces; this removes third-party font request chains while retaining typography.
- Keep homepage search identity and verified structured data in the shared SEO module, and page-specific tags only in leaf heads; this prevents duplicated canonicals and inconsistent search profiles.
- Generate sitemap URLs from explicit required route sitemap decisions, excluding non-pages and avoiding fallback lastmod dates; this keeps discovery aligned with public routes without misleading timestamps.
- Derive all browser and home-screen icons from the same NS monogram source in public assets; this keeps independent hosting and brand references consistent.
- Keep survey document pointers, highlight covers and responsive slide variants together in shared data; resolve their CDN URLs against the verified asset-serving host so independent Cloudflare deployments do not request missing local asset endpoints.
- Keep external study-guide links, access labels and cover variants in shared portfolio data; this lets Field Notes render lightweight highlights without fetching private Notion content.
- Keep educational resource pages as independent crawlable leaf routes using shared guide data and self-referencing metadata; this preserves homepage search identity without duplicating source materials.
- Scope touch entrance and press effects to coarse non-hover pointers, respect reduced motion, and reveal tall entries on viewport entry; this preserves desktop behavior and avoids hidden mobile content.
- Observe stable section-heading containers for touch accents and restrict badge hover transforms to hover-capable devices; this prevents replay replacements losing accents and touch taps leaving sticky enlargement.
- Keep the homepage contact destination in shared portfolio links and render only supplied social destinations; this avoids broken or placeholder actions.
- Keep the Contact section heading outside its question card and scope its larger typography to Contact; this preserves other section styles.
