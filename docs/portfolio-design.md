# Portfolio presentation

The homepage and Projects page share two substantial product features (Jambr and Atlas) and two concise technical projects (openfpa and benchrail). The screenshot picker is the only new client component. It has explicit button labels and pressed states, keyboard activation, stable image frames, and full-size image links. There are no autoplay previews, scroll reveals, or added dependencies.

The layout uses the existing Space Grotesk, warm neutral backgrounds, dark green, and lime accent. `app/refinement.css` holds the scoped presentation changes after the existing base styles. Keep article text and URLs unchanged.

## Asset provenance

Jambr screenshots were copied from its public marketing homepage on October 26, 2026:

- https://www.jambr.co/_next/image?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Foverview.3z6py73wv5fbi.webp&w=3840&q=75
- https://www.jambr.co/_next/image?url=%2F_next%2Fstatic%2Fimmutable%2Fmedia%2Fbudget.418qoxnpmbh1t.webp&w=3840&q=75

The source page identifies them as a real build with financial figures scaled by a fixed factor. These are public marketing assets, not captures from an authenticated customer workspace.

Atlas screenshots are the existing captures in `public/media/manual/jit-software-atlas/`, originally prepared for Jeff's Atlas article.

## Design reference

Reviewed https://github.com/elayadesign/redesign-skill/blob/main/skills/redesign-existing-projects/SKILL.md for hierarchy, spacing, proof placement, and interaction-state auditing. Jeff's brief takes precedence over that skill's font substitutions, gradient text, floating navigation, artificial content entrances, and other prescriptive effects. No global skill was installed or project instructions replaced.
