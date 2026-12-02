# SimplePlans — Brand Guidelines

## Visual Identity

SimplePlans combines neo-brutalist web design with playful retro cartoon illustrations and independent music culture.

The visual identity is intended to make health insurance feel approachable, understandable, and less intimidating.

## Color Palette

| Color | Hex |
|---|---|
| Lime | #DFFF43 |
| Lavender | #B6A1F4 |
| Coral | #FF785B |
| Golden | #F5D66D |
| Cream | #F5F1E6 |
| Ink | #171717 |

## Typography

- **Space Grotesk:** Headings, wordmark, buttons, and display typography.
- **Inter:** Body copy and general interface text.
- **Space Mono:** Numerical and technical information where appropriate.

## Wordmark

The SimplePlans wordmark uses bold Space Grotesk typography followed by a lavender medical cross.

The reusable Logo component supports light and dark variants.

## Mascot

The SimplePlans mascot is a friendly skeleton wearing a vintage nurse cap with a lavender cross.

Character design principles:

- Playful retro rubber-hose cartoon style.
- Thick black outlines and exaggerated expressions.
- Subtle vintage print texture.
- Primarily cream and ink with brand accent colors.
- Friendly and approachable rather than authoritative.
- Consistent character proportions and signature accessories.

See [Mascot Character Sheet](mascot-character-sheet.png) for the visual reference.

## Illustration Assets

Production illustrations are stored in `src/assets/illustrations/`.

| Filename | Purpose |
|---|---|
| hero-overwhelmed.webp | Homepage |
| insurance-101-learning.webp | Health Insurance 101 |
| calculator-crunching.webp | Calculator |
| scenarios-crossroads.webp | Common Scenarios |

Illustrations are original AI-generated artwork developed through iterative creative direction.

## Asset Standards

- WebP format for production raster illustrations.
- Transparent backgrounds.
- Maximum target width of 1,600 pixels.
- Target file size below 300 KB per illustration.
- Lowercase, kebab-case filenames.
- SVG for lightweight decorative graphics.
- Meaningful alternative text for informative images.
- Decorative graphics hidden from assistive technology.

## Reusable Brand Components

- `Logo.tsx`: Shared application wordmark.
- `Doodle.tsx`: Decorative SVG graphics, including stars, lightning bolts, arrows, question marks, emphasis lines, and sparkles.

## Browser Icons

Browser icons are stored in `public/`.

- `favicon.ico`
- `favicon.png`
- `apple-touch-icon.png`

## Brand Voice

SimplePlans communicates using approachable, conversational language with occasional humor and light irreverence.

Humor should target the complexity of health insurance, never the people struggling to understand it.

Educational accuracy, accessibility, and user trust take priority over visual style or humor.