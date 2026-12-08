# Dawit Shmels portfolio

Static HTML/CSS/JavaScript, compatible with GitHub Pages. CNAME remains `dawitshmels.tech`. Changes are local and unpublished.

## Preview

From the parent workspace run `node preview.cjs` and open http://127.0.0.1:4173. Alternatively use VS Code Live Server on index.html.

## Hero

The exact owner-supplied `Crimson glow portrait with sunglasses.png` is copied unchanged to `images/hero-artwork.png`. File hashes were checked and match. Both the initial HTML and `portfolioConfig.heroArtwork` in `js/portfolio-data.js` reference it. No generated alternative or CSS color treatment is used. Previous portraits remain on disk but are not used by the hero.

`css/hero.css` controls the 1448 x 1086 desktop coordinate system, real HTML navigation/name/role, and mobile crop. It loads last. Explore services links to #services, immediately below the hero. Daxon remains in Selected Work. At the matching desktop aspect ratio the artwork fills the hero without cropping or distortion.

## Replaceable assets

- Hero: `images/hero-artwork.png` (1448 x 1086, or a 4:3 multiple).
- Daxon screenshot: `images/daxon-preview.jpg`.
- Dodai Commercial screenshot: `images/dodai-preview.jpg`.
- For each app screenshot, set its project's `hasScreenshot` to true in `js/portfolio-data.js` after adding the file.
- CV: `images/Dawit_CV.pdf`.
- Optional real app walkthroughs can be appended to the relevant project's media array as `{ "src": "images/daxon-walkthrough.mp4", "type": "video" }`.

Application links and full-build roles were supplied by the owner. Companies, design artwork, original video URLs, CV, and contact links come from the existing portfolio. No invented testimonials or results are included. Application sites and external video playback were not reachable during earlier checks and remain unverified.

## Checks

Run `node tools/verify.cjs` from this folder. In the parent workspace, `node check-hero-target.cjs` verifies the hero image loads, desktop viewport, responsive widths, Explore services scrolling, and section order. Screenshots: `hero-desktop-1448x1086.png` and `hero-mobile-390x844.png` in the parent workspace.

### Softness and typography refinement

The original supplied artwork file remains unchanged. The hero now uses a subtle 0.55px display blur, warm translucent light overlay, and a blurred backdrop of the same image to blend wide-screen edges. The live name uses regular-weight translucent vermilion lettering with screen blending. Navigation and role text use warm cream. Hero height follows the viewport, with typography capped by viewport height so the face and Services link remain visible. Verified at 1845x932, 1920x900, 1366x768, 1448x1086, 390x844, and 320x568.

### Shared lower-page palette

`css/theme.css` loads last and carries the hero palette through Services, Selected Work, companies, About, Contact, footer, and project dialogs: deep crimson surfaces, cream body text, vermilion headings, warm borders, and subtle orange/magenta glow. Artwork colors are preserved. The hero's bottom fade now ends at the shared crimson background for a continuous transition. Checked filters, project dialogs, Services navigation, and narrow mobile layouts with `node check-theme.cjs` in the parent workspace.

### Reference atmosphere pass

The latest pass in `css/theme.css` keeps the exact owner-supplied source, adjusts display softness to 0.85px, adds subtle warm haze and fine grain, refines the translucent vermilion heading, and shortens the bottom fade so more of the shoulder and orange light remain visible. The shared lower-page palette and Explore services behavior are retained. Checked at the reference viewport and six desktop/mobile sizes.

### Dark and golden balance

The lower-page palette now combines near-black backgrounds, dark warm charcoal cards, restrained crimson/orange light, cream text, and golden accents for labels, controls, and contact emphasis. The portrait artwork and red hero wordmark are retained; its bottom fade blends into the darker page. Verified services navigation, filters, dialogs, mobile overflow, local assets, and CNAME.

### Frame placement correction

The cream border now wraps the full page. Its sculpted white ending is a flow element after the footer; no white strip remains between the hero and Services. The hero keeps rounded upper corners and flows into the darker sections.

### White lower-page direction

All sections below the hero now use white or warm ivory backgrounds, crimson headings, dark brown body text, and gold accents. Service/project cards and project dialogs share the light palette; the hero remains crimson and fades into the light Services area. The full-page cream frame still ends below the footer. Verified Services navigation, filters, project dialogs, mobile width, assets, and CNAME.

### Portfolio discovery and corner polish

The hero now has a prominent cream View My Portfolio card linked directly to #work. Its caption identifies apps, design, and motion. The lower-right separator curve is rounded more consistently with the outer frame. Mobile shows a wide accessible action above the divider. Checked the portfolio anchor, layout fit at six sizes, filters, and project dialog behavior.

### Current lower-page theme: black glass

`css/dark-glass.css` loads last and replaces the former white section surfaces with black backgrounds, translucent charcoal cards, warm glass highlights, cream text, and crimson/gold accents. Services, project cards, About, Contact, footer, and project dialogs share the dark treatment. The curved hero divider now uses the same black surface. The portrait hero, its glass portfolio button, outer cream frame, and exact source image are preserved. Browsers without backdrop blur receive opaque dark fallbacks. Verified local asset checks, filters, project dialogs, portfolio navigation, and narrow mobile layouts.

### Continuous background and glass layers

The lower page now uses `images/glass-atmosphere.png` as one fixed abstract background: dark sculptural glass ribbons with crimson, amber, and gold highlights. Generated with the built-in image tool; its prompt is `images/glass-atmosphere-prompt.txt`. Sections are transparent; headings, cards, companies, About, Contact, and footer sit on independently blurred translucent panels, rather than flat solid fills. The owner-supplied portrait remains unchanged. Mobile crops the same background and keeps panels inside the page frame.


### Performance and media delivery

Media uses the separate Dawit Portfolio Supabase project (`qcmxfoihnueeyvslxpqc`), in the public `portfolio` bucket. The existing Daxon application project was not modified. `js/media-manifest.js` maps original paths to optimized preview/detail WebP assets. The bucket also contains original artwork, logos, CV, and `data/portfolio.json`. The portrait uses original photo pixels with the existing alpha mask baked into one small WebP. Only active and neighboring graphics cards load image sources. Reduced backdrop filters and SVG noise limit rendering cost. Motion cards remain placeholders while the owner collects newer work. The temporary migration endpoint is disabled. Frontend files contain no service-role keys or upload credentials.
