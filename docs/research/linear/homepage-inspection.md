# Linear homepage inspection

**Source:** https://linear.app/  
**Scope:** Homepage only (`/`)  
**Evidence reviewed:** `mobile_home.png` (1920 × 926 image containing a 400 × 608 emulated viewport plus browser/DevTools chrome) and `desktop_full.png` (800 × 16,384 full-page capture). `desktop_wide.png` was requested for implementation, but was not present in the workspace at implementation time. `comparison.png` is excluded; it is a reference for another site. Page text was also checked via source-page extraction.  
**Status:** Useful first-pass evidence, but not complete for a faithful implementation. See inspection gaps.

## Evidence quality and caveats

- The mobile capture includes browser/device emulation UI. Its visible page is only the first viewport; it does not show the rest of the mobile homepage.
- The so-called desktop capture is only 800 px wide. It is a long page capture, but not evidence of a wide desktop layout or breakpoint behavior above 800 px.
- OCR was used to read the actual screenshot pixels, with the desktop image processed in temporary in-memory crops because of Windows OCR image-height limits. No screenshot or application files were changed during inspection.
- The desktop capture reaches a second customer testimonial at its bottom edge, but does not show a complete footer. Footer content below is known from source text extraction, not verified in the screenshot.
- Static captures cannot establish hover/click behavior or time-/scroll-driven animation.

## Page structure, top to bottom

1. **Header and hero.** Compact Linear mark/wordmark and navigation (`Log in`, `Sign up`). On mobile, a narrow announcement row reads “The new Linear” with “Learn more.” Hero heading: “Where your teams plan, build, and review software.” Primary actions: “Get started” and “Contact sales.” Supporting line: “The product development system for teams and agents.”
2. **Hero product preview.** Large dark product UI preview below the hero copy. The visible portion includes a “New Workbench” surface and an issue/product view labelled “Trip summary,” with navigation such as Overview, Activity, Signals, and Issues. Issue details and a feedback panel are visible in the desktop capture. On mobile, only the top of the preview enters the captured viewport.
3. **Customer proof.** “POWERING MORE THAN 50,000 COMPANIES” followed by customer marks; source extraction identifies OpenAI, Vercel, ElevenLabs, Salesforce, Figma, Coinbase, and Ramp.
4. **Build on a shared foundation.** Subtitle: “Structured context for your software factory.” Intake, Plan, Build, and Review are represented. Feature content includes Signals (“Understand what your customers actually want”), Documents (“Turn ideas into concrete specs, PRDs, and shared context”), and “Issues, projects, initiatives. A clear hierarchy to organize product work.” Product UI imagery accompanies this section.
5. **The best place to build with AI.** Subtitle: “Start, steer, and review agent work.” Workbench (“A cloud IDE for all your agents. A single focused interface to start, steer, and review agent work”) and Linear Code (“A cloud coding agent that already knows the work”). A customer quote for Chintan Turakhia / Coinbase is visible.
6. **Review more than just code.** Review Agent (“Go beyond code. Automatically review changes against the original intent and work behind it”) and Guided Reviews & Diffs (“A clear path through complex changes, with the issues and discussions behind them”). A light blue testimonial panel appears in the desktop image; exact quote attribution/content needs a sharper capture or source inspection.
7. **Self-driving product operations.** Subtitle: “Automate recurring workstreams.” “Coming soon” Autopilot card (ready-made workflows for triage, projects, and code review) and Automations (routine work across Linear and Slack, on a schedule or triggers).
8. **A platform you can build on.** Three visible content groups: Integrations, Linear MCP, and Developer platform, each with explanatory copy and a “Learn more” link. Source text lists Slack, GitHub, Figma, and Sentry as integration examples.
9. **Customer proof / closing area.** A second testimonial begins at the bottom of the desktop capture (“Every month that we’ve used Linear, we’ve been able to find and report more bugs and fix them faster.”); it is cut off by the image boundary. Source extraction indicates a closing “Built for the future. Available today” area with “Get started” and “Talk to sales.”
10. **Footer.** Source text extraction identifies columns: Core product, Features, Company, Resources, Connect, and Legal. The footer is not visible in the supplied desktop capture, so its layout and exact appearance remain unverified.

## Visual system observed

### Color and surface

- Both screenshots show a very dark interface. The desktop capture’s dominant page background samples near RGB `8, 9, 10` (`#08090A`); primary copy and UI lines are near-white (`#F7F8F8` / `#FFFFFF`), with secondary text and outlines in muted grays.
- The desktop capture includes a pale blue surface around the review testimonial/product content. A yellow-green accent is present in the lower capture, but its element and use cannot be confidently identified from this evidence alone.
- Product-preview surfaces are dark, layered panels with thin gray borders and dense, small interface text; they contrast with the spacious marketing copy.

### Layout and spacing

- At the captured widths, content is left aligned within generous horizontal insets (roughly 48 px in the 800 px desktop image; mobile content is inset by a small margin within the emulated 400 px viewport). Hero actions sit together on one row in both captures.
- Hero typography is large, bold, and tightly set, wrapping to two lines at both the 400 px mobile viewport and 800 px image width.
- The desktop capture is a very tall, vertically paced sequence of product sections. Section headings and concise descriptions precede or accompany large UI mockups/cards. The source capture does not establish whether these components become two columns at wider desktop widths.
- Feature copy wraps across multiple lines; individual feature/product demonstrations take substantial vertical space. The long full-page capture preserves section order but has insufficient pixel detail to measure exact CSS spacing or font metrics reliably.

### Typography

- Screenshot evidence supports a modern sans-serif family, heavy display face for hero/section headings, regular-weight body copy, and compact UI typography inside product previews.
- Exact font family, loaded file, font weights, line heights, and letter spacing are **not verified**. Do not infer a specific font from appearance alone.

## Desktop/mobile comparison

- **Mobile:** 400 × 608 emulated viewport. Compact announcement and navigation; hero headline wraps to two lines, followed by adjacent Get started / Contact sales buttons, one supporting sentence, and the beginning of the product preview. The supplied mobile image does not show any lower sections.
- **800 px capture:** same dark theme, headline/copy/actions and product preview, followed by customer logos, feature sections, testimonials, and platform content. The image has left-aligned content with approximately 48 px inset and is 800 px wide; it cannot prove behavior at common wide-desktop widths.
- **Verified differences:** visible mobile navigation is compact; the captured mobile area ends shortly after the hero starts its preview. The wider capture exposes the full section sequence and more product content. Since the captures are not matched viewport-height/scroll-position states and the mobile image contains browser chrome, precise responsive deltas remain tentative.

## Interactions and motion

- Text extraction shows navigational destinations for signup/login, product features, integrations, developer information, and footer items. These establish that links are present, not their hover/focus behavior or whether menus open.
- The hero preview includes product UI elements (tabs/sections and issue controls), but screenshot evidence does not establish that these are interactive in the marketing page.
- No animation trigger, duration, easing, sticky behavior, scroll-linked scene, carousel, or responsive motion preference can be verified from still screenshots or page text extraction. These need direct browser interaction/scroll inspection.

## Asset evidence and mapping

- The dominant hero and feature visuals are product-interface mockups, with customer logos and testimonial panels elsewhere on the page.
- The live page exposes InterVariable (`https://static.linear.app/fonts/InterVariable.woff2?v=4.1`) and CDN product illustrations. The implementation stores these locally under `public/sites/linear/`.
- Feature illustration mapping (source URLs use `https://linear.app/cdn-cgi/imagedelivery/fO02fVwohEs9s9UHFwon6A/<ID>/f=auto,fit=scale-down,metadata=none`; each pair is desktop/mobile):
	- `3207388a-ad25-4170-db43-45aae8f59400` → `foundation-signals-wide.png`; `7b4c7309-4527-4bb0-3cb1-9d1598d20c00` → `foundation-signals-mobile.png`.
	- `b453ec5b-54ad-4c0b-f2cd-a70087a74a00` → `foundation-documents-wide.png`; `5f10c76a-a41b-47c8-a722-343f83c75700` → `foundation-documents-mobile.png`.
	- `805bfd78-92ee-4ab6-556a-09e84e208c00` → `ai-workbench-wide.png`; `7f64a10d-f7ba-4380-47f7-abe3e507de00` → `ai-workbench-mobile.png`.
	- `d01b1e6f-84d2-450b-bcd5-445138b8bb00` → `ai-code-wide.png`; `0ab30179-dd6d-40e4-9aef-cab87ee80100` → `ai-code-mobile.png`.
	- `3018ee5f-6318-4683-ebcb-89cb9e701800` → `review-agent-wide.png`; `73d3a421-540b-4573-f5f6-728dabedf800` → `review-agent-mobile.png`.
	- `35368d65-dcd8-46db-1e2c-9a0aa259dc00` → `review-diffs-wide.png`; `1b90dff7-5542-4ee4-3f44-8ceeb5712c00` → `review-diffs-mobile.png`.
	- `761b755f-289b-41ca-0d14-f2b325326100` → `operations-autopilot-wide.png`; `08d12c9b-622d-46c5-a298-f11530b45700` → `operations-autopilot-mobile.png`.
	- `62c639a3-808d-4cb5-ad9a-425ffcf28f00` → `operations-automations-wide.png`; `ea6fb955-3db0-4e3d-6317-2a8447cc5800` → `operations-automations-mobile.png`.
	- Font source `https://static.linear.app/fonts/InterVariable.woff2?v=4.1` → `InterVariable.woff2`.
- The customer marks and hero product window are recreated as editable text/SVG/CSS because matching customer logo files and a hero preview image were not downloaded. The hero preview UI is a local mockup, not a screenshot.
- The local asset directory includes the original file downloads; the CDN reported `image/png` for inspected image delivery URLs. Desktop source dimensions range from 448 × 288 to 896 × 640; paired mobile illustrations are provided for narrow screens.
- Screenshot crop/format behavior is not a source-fidelity guarantee; rendered comparison remains necessary.

## Remaining inspection gaps before implementation

1. A clean, high-resolution capture of the entire page at a genuinely wide desktop viewport, plus matching mobile full-page views.
2. Exact font identification and measured heading/body/UI styles, content widths, gutters, section gaps, radii, and button geometry.
3. Direct source inspection of actual media/assets (including video, image crops, SVG definitions, and fonts) and source-URL → local-path mapping.
4. Browser checks of nav/menu, CTA destinations, controls, hover/focus states, scrolling, pinned/reveal behavior, and mobile menu.
5. A complete visible footer and full testimonial/closing CTA evidence. Existing footer structure is based on text extraction only.

**Implementation should wait until these gaps are resolved or explicitly accepted as approximations.**