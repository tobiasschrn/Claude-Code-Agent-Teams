---
name: "saas-animation-cinematic"
description: "Use instead of saas-animation for any SaaS/app/product/brand animation, motion ad, logo animation or 3D product shot: grill-me questions first, storyboard, picture-only preview, then sound. Cinematic; Blender for 3D, Remotion automatically for 2D."
---

# SaaS animation (cinematic)

This is Tobias' improved version of the `saas-animation` skill. **The scripts, templates and references live in the
original `saas-animation` skill.** Load `saas-animation` with the Skill tool once to get its base folder, then use its
`scripts/`, `templates/` and `references/` from there. Where the two skills disagree, this one wins.

Build a short ad (about 8–20s) as code, check it frame by frame, render it to 4K, then add sound. Because it's all
code, a note like "slower here" is a quick edit and a re-render, not a re-shoot. Nothing here needs an AI video or
image model.

**Fixed order, every time.** Each stage waits for the user's clear approval ("yes", "go ahead", "approved") before the
next one starts. Notes are not approval. This applies to every ad, every level and every new version, even if they ask
to start straight away: it saves usage and time.

1. **Questions first (grill-me).** The first reply to a new ad is questions, not a plan or a build. Load the `grill-me`
   skill and work through every open point one at a time with AskUserQuestion: idea, audience, length, ending/CTA,
   style, personality, voiceover yes/no, where it runs, and **2D or 3D** if the request doesn't make it clear.
   Answer what you can from the folder and files yourself.
2. **Ask for high-quality images and screenshots.** In the same round, ask for the best available version of every
   asset: logos (vector if possible), product photos, illustrations. For every UI surface that will appear, including
   surfaces from ideas *you* propose, ask for a screenshot of the real screen, so nothing has to be rebuilt or
   invented. Only rebuild a surface if the user can't supply it, and say so.
3. **Storyboard** (workflow step 3), then stop and wait for approval.
4. **Picture only.** A silent 1080p preview of the animation. Wait for approval, then render the 4K master.
5. **Sound**, only after the picture is approved (workflow step 7).

**Cinematic by default** unless the user asks for something else: considered camera moves, depth of field, one key
light, real motion blur.

## Pick an engine and a level

**The engine follows from 2D or 3D, automatically:**
- **3D asked for (or 3D/product/camera-through-space by nature): Blender.** Anything cinematic in 3D, product shots,
  UI flying through 3D space.
- **No 3D asked for, the ad is 2D: Remotion, automatically and without asking.** Flat motion graphics, kinetic type,
  2D UI animation, logo animations, puppet/illustration animation, Instagram reels in 2D. Load
  `remotion-best-practices` (and `remotion-render` for rendering) before building.
- Unclear? Ask it in the grill-me round (step 1). Say the chosen engine in one line in the storyboard message.

The browser templates stay only as a helper (e.g. rendering UI screens as textures for Blender) or when the user asks
for them. Everything else in this skill (questions, storyboard, picture-only preview, sound, the style rules) stays the
same for both engines; in Remotion the camera moves, depth of field and motion blur are done in 2D (scale/translate
"camera", blur on background layers, `@remotion/motion-blur`).

| Level | Adds | Use it for | Tools |
|---|---|---|---|
| 1. Assets only | Real logo, font, colours, screenshots | Apps and software. Clean UI flying through 3D space, or a game world | Blender with UI screenshots as textures (`scripts/blender/`), or `templates/template-3d.html` when the browser clearly works better. See `references/blender.md`, `references/engine-3d.md` |
| 2. Brand art and voice (2D) | Existing illustrations, puppet animation, kinetic type, voiceover, music | Brands with illustrations or characters, any 2D ad | Remotion (`remotion-best-practices`). Puppet technique from `references/engine-2d-puppet.md`, sound from `references/sound-and-music.md` |
| 3. Blender product | Photoreal light and a cinematic studio look. Free, the user never has to open it, renders more slowly | Physical products, or anything that should look shot in a studio | `scripts/blender/`. See `references/blender.md` |

If the ad has to run into real footage, also read `references/into-footage.md`.

## The workflow

1. **Brief and ingredients (grill-me round).** Run the questions round above before anything else: product, audience,
   length, voiceover, where it will be seen, plus requests for high-quality images and screenshots of every surface.
   Put everything for the ad in one folder. Search that folder and the computer for logos, fonts, colours,
   illustrations and screenshots before inventing anything, and read any brand guidelines.
   - Check resolution. If an asset is too small for how close the camera gets, ask for a better one or rebuild it as
     vector shapes, then compare the rebuild with the original. Don't crop logos out of screenshots, and don't draw a
     logo from memory unless the user agrees and checks it.
   - For physical products, get reference that shows every angle: a 3D viewer turning it, wireframes, or several photos.
2. **Decide the ending.** What should the viewer do next (App Store, website, sign up), or what footage does it cut
   into? The end of the animation is designed backwards from that.
3. **Numbered storyboard, then stop and wait for approval.** 5–10 numbered shots, each with a time range, a frame made
   with real assets, any on-screen line, the camera move and focus, what moves, and how it seamlessly turns into the next
   shot. Fill `templates/storyboard.html`, screenshot it and show it. Then ask the user to approve it or give notes, and stop.
   - Don't build, render, run Blender or make sound until the user clearly approves. Notes are not approval: update the
     storyboard, show it again and wait again.
   - If a later note changes the shots, their order or a transition, update the storyboard and get it approved again
     before rebuilding. Small timing or styling notes don't need a new storyboard.
4. **Build, once the storyboard is approved.** Default to Blender (`references/blender.md`): copy `kit.py`, `tracks.py`
   and the example next to the assets. Put every beat time in one block at the top, so re-timing is a one-line change,
   and export the beat list for the sound step. For 2D, build in Remotion (`npx create-video@latest --blank` in the
   ad folder, or an existing Remotion project): one composition per ad (1920×1080 or 1080×1920, 25 fps), every beat
   time as a frame constant in one block at the top, assets in `public/` via `staticFile()`, all motion from
   `useCurrentFrame()` with `interpolate`/`spring` (no CSS transitions), and export the beat list as `events.json`.
   For a browser build (helper only), copy the right template and keep the page contract: canvas `#c`,
   `window.renderAt(t)`, `window.TOTAL`, `window.ready`, `window.EVENTS`, `?t=` for a still, `?scale=2` for 4K.
5. **Review stills as a motion designer.** Render stills at key times (Blender: pass times after `--`; browser:
   `node scripts/render.mjs stills page.html out/ 0.5 1.2 …`, `--gpu` for 3D; Remotion:
   `npx remotion still <id> out/f-<frame>.png --frame=<frame>` per time), then `python3 scripts/contact_sheet.py out/ sheet.jpg`,
   and look at it. Check each transition at 3–4 points, not just the holds: is there motion in every frame, is the action
   centred, is focus where it should be? Compare against real life: Claude won't notice a wrong shape, the wrong left and
   right, or parts passing through each other unless it looks for them. Fix what the rules below would flag first.
6. **Render picture only: 1080p preview first, 4K after approval.** Show the user a silent 1080p preview (Blender at
   1920 wide with fewer samples; Remotion `npx remotion render <id> "Brand ad - Vorschau.mp4" --muted`; browser without
   `--scale 2`) and wait for their OK. Notes go back into the build; only an approved picture gets the 4K master
   (Remotion: `npx remotion render <id> "Brand ad - 4K.mp4" --scale=2 --muted`; browser:
   `node scripts/render.mjs video page.html "Brand ad - 4K.mp4" --fps 25 --scale 2 [--gpu]`).
   Use 24 fps for posterised animation. Run one or two 4K renders at a time. Then check a key-frame sheet:
   `ffmpeg -i ad.mp4 -vf "fps=2,scale=640:-1,tile=4x10" -frames:v 1 sheet.jpg`.
7. **Sound, once the picture is approved.** A changed animation moves every beat. See `references/sound-and-music.md`.
   - **Sound effects come from the user's own pack**, the folder `sfx` (path: "sfx-Pack" in `~/.claude/team-config.md`). It holds `1000+ SOUND EFFECTS` (Whoosh, Woosh, Impact,
     Risers, Pop, Digital, Trailer Sounds, Slow Motion …), `Andere soundeffecte pack` (risers short/long/before kick,
     transitions, subdrops, FX loops, noise textures), `Free Transitions SFX Inst` and `Vintage SFX`. If that folder isn't
     attached to the session, say that you need the sound pack and ask the user to attach it. Don't fall back to
     `synth_sfx.py` without asking.
   - **Background music:** compose it yourself (e.g. synthesize it in code, matched to the cut's tempo and landing on the
     reveal) unless the user supplies a track. If your own music isn't getting good enough, say so plainly and give a
     ready-to-paste Suno prompt (Style line + Lyrics/structure box, exact length) so the user can generate it.
   - **Voiceover:** as soon as the user mentions a voiceover, ask about the ElevenLabs connector (search the connector
     registry and suggest it if it isn't connected). Without it, give them the script to paste in.
   - Show the mix and wait for approval before calling it done.
8. **Notes rounds.** Back up the scene or page before each round, apply every note, re-check stills, and report what
   changed in plain words. Save a new version unless the user asks you to replace one, and never delete their files. Be
   honest about what you checked: stills aren't playback, and you can't hear a mix.

**Paid tools:** ElevenLabs, Suno and any other paid service use the user's credits, so generate only when they ask. For
Suno, by default hand the user a prompt and let them generate the track.

## The rules that make it look good

`references/style-rules.md` has the full list and the reasons.

- **Seamless transitions, every shot transforms into the next.** Never a cross dissolve, never a hard cut. A shape,
  object or camera move in this shot becomes the next storyboard frame, which keeps the eye in the same place and keeps
  people engaged. Look at the storyboard and ask how this shape can turn into that shape.
- **The action stays dead centre,** so the eye never has to go looking for it. Imagine an invisible crosshair. If the
  next thing happens off-centre, motion carries it (or the camera) to the centre; nothing just appears somewhere else.
- **Always motion, always fluid.** Something on the image moves in every frame, even in holds: a slow camera push,
  drift or parallax is enough. A still frame feels stale.
- **Interesting camera moves.** Plan a camera path per shot (push-ins, orbits, crane/dolly moves, macro fly-bys, rack
  focus) and chain them into one continuous move. Vary them across the ad instead of repeating one move.
- **Depth of field, always considered.** Set focus distance and aperture per shot: subject sharp, background soft. Use
  focus pulls to guide the eye and as part of transitions.
- **Direction never suddenly changes.** No zoom in then out, no scale up then down, no orbit that stops and turns back.
  Drive each move with one continuous curve, as a join between two paths shows up as a kink.
- **Fast, then slow for longer.** First drafts are nearly always too quick.
- **Shapes keep their shape.** Curves don't invert mid-morph, and parts moving together keep an even speed and spacing.
- **Text:** the brand font, short lines, sentence case. Each word fades up from blurred to sharp with a small rise,
  with no hard reveal edge. A subtle gradient on the lower half of the letters adds polish. No bounces or scale pops.
- **Light from one source** for 3D and product work. That's most of what makes it look cinematic.
- **Real UI, cleaned up.** Real screenshots (ask for them) or faithful rebuilds only if none exist, with personal
  details and notification badges removed.
- **A clear call to action.** "On the App Store now", a URL, a search box. Think about what the viewer does next.
- **Direction beats a clever prompt.** Grill the user about the idea, the style and the personality, and treat their
  notes as the real work.

## Keep it above board

Check these with the user before anything is published:
- **Brands.** Make ads for brands the user owns or has permission to use. A spec ad for any other brand is a practice or
  portfolio piece: end it with a small "Spec ad. Not affiliated with <brand>." line, don't imitate the brand's real
  campaigns, don't present it as official, and don't run it as paid advertising.
- **Assets.** Only use footage, images, fonts, sounds, music and 3D models the user made or is licensed to use.
- **Claims.** Everything on screen or in a voiceover must be true and backed up by the user. No guarantees of money or
  results, no invented stats, reviews or badges.
- **Privacy.** Remove personal details from screenshots and footage, and get consent from anyone who appears.

## Where to read more (in the saas-animation folder)

| When you are… | Read |
|---|---|
| deciding look, motion, transitions, text, endings | `references/style-rules.md` |
| building in Blender (3D), product or UI-as-texture scenes | `references/blender.md` |
| building in Remotion (2D) | skills `remotion-best-practices`, `remotion-render` |
| building UI or game worlds in 3D in the browser | `references/engine-3d.md` |
| animating illustrations (technique, build it in Remotion) | `references/engine-2d-puppet.md` |
| running the ad into real footage | `references/into-footage.md` |
| adding sound, a voiceover or music | `references/sound-and-music.md` |
| something looks wrong | `references/pitfalls.md` |

## Setup

Needs Blender (free from blender.org) for 3D, Remotion for 2D (runs via `npx`, no global install), Node 18+, Python 3 with Pillow, numpy, scipy and opencv-python, ffmpeg, and
Google Chrome or Chromium. On Windows use `python` instead of `python3`, and set `CHROME` if Chrome isn't found. If
something's missing, say what it is and how to install it before starting. If the `saas-animation` skill itself is
missing, tell the user its scripts are needed.