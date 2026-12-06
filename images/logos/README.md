# Brand logos

Drop the official asset in here using one of the file names below. Both PNG
and SVG are supported; if both exist, PNG is used first. Each logo is
optional: until an asset exists, the site shows a monospace letter plate
instead, so nothing looks broken.

| File                       | Used for                   | Where to get it |
|----------------------------|----------------------------|-----------------|
| `noventiq.png` or `.svg`   | Experience section header  | Noventiq brand/marketing team — ask for the official logo on a transparent background |
| `azure.png` or `.svg`      | Engagement platform tag    | Microsoft Azure architecture icons (official download from Microsoft Learn) |
| `aws.png` or `.svg`        | Engagement platform tag    | AWS Architecture Icons (official download from aws.amazon.com/architecture/icons) |
| `gcp.png` or `.svg`        | Engagement platform tag    | Google Cloud official icons (cloud.google.com/icons) |

Notes

- Use the exact base name shown above; the component tries `.png` first and
  falls back to `.svg`.
- Use a mark that reads on a dark background. Dark-on-transparent logos will
  disappear; ask for the white/mono version, or the full-colour one if it has
  enough contrast.
- Square or near-square crops sit best in the plate. The component uses
  `object-contain`, so it will not stretch anything.
- These are trademarks. Each vendor's brand guidelines govern how the mark may
  be shown; the usual rule is no recolouring, no distortion, and clear space
  around it.
