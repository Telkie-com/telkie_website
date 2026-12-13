# Telkie website design system

[src/app/globals.css](src/app/globals.css) defines the shared styles. Page sections use these styles and the components in `src/components/`.

## Color and shape

| Token or utility | Value | Use |
| --- | --- | --- |
| `bg-bg` | `#f7f5f0` | Page background |
| `bg-bg-raised` | `#ffffff` | Cards and the messaging demo frame |
| `bg-bg-panel` | `#f1eee6` | Tinted cards, labels and light hover states |
| `site-border` | Solid `1px #898883` | Card and demo outlines, outlined buttons |
| `site-divider` | Same stroke on the bottom edge | Sticky navigation |
| `rounded-panel` | `1rem` | Cards, panels, photos and the demo frame |
| `rounded-full` | Pill shape | Buttons, the hero label and circular details |
| `text-fg` | `#3a3a3d` | Headings and primary text |
| `text-fg-muted` | `#6b6b6e` | Body copy |
| `text-fg-faint` | `#706e6a` | Captions and decorative details |
| `accent` | `#2c5468` | Primary button, contact panel and highlights |
| `accent-text` | `#24475a` | Section labels and headings within cards |
| `accent-dim` | `#1c384a` | Primary button hover |
| `accent-fg` | `#ffffff` | Text on an accent surface |

The filled hero label, photos and contact panel use their surfaces to define their edges. Sections are separated by spacing. Outlined buttons keep the same stroke on hover and change the fill and text. Keyboard focus uses a 2px outline, with a light outline on the contact panel.

## Layout and type

- Use Geist for the website. Body copy and navigation links use Regular (400). Headings, section labels, the hero label, step numbers and buttons use Medium (500). Headings inherit their shared weight from `globals.css`.
- Use `Container` for the page width and responsive gutters.
- Use `section-spacing` for full sections, with 48px vertical padding on small screens and 64px from the `sm` breakpoint. The hero and adjacent explanatory sections use local spacing to keep related content together.
- Use `SplitSection` for text beside a photo. It stacks the text first on mobile. Use `ImageBand` for standalone photography.
- Use `SectionHeading` for section titles and optional descriptions. Use `section-label` for uppercase labels outside that component.
- Named sections and the three-step workflow use native anchor links. The scroll offset for the sticky header is set once on `html`.

## Components

- `Card` owns the shared stroke, panel radius and responsive padding. Its default surface is white. Use `surface="tinted"` for an inset callout such as the roadmap.
- `Button` is an anchor with a 44px minimum height and a pill shape. Use `primary` for the main call to action, `outline` for the secondary action and `inverse` on the accent panel.
- `Reveal` provides the entrance motion and respects the viewer's reduced-motion preference.
- The messaging demo uses the website's own frame around the exported screenshot. Export the screenshot content without its presentation border so that the website controls the stroke and corner radius.

## Images

Use static `<img>` elements with descriptive alt text and dimensions for each image. Use `rounded-panel` for photo edges and preserve the crop that best shows the subject at each breakpoint. Lifestyle photos live in `public/images/lifestyle/`, software screenshots in `public/images/feature-ui/` and logos in `public/images/logo/`. Keep source documents outside the served asset directories.
