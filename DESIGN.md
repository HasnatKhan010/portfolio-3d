# AI Buddy

## Direction

1. Recruiters and engineers visiting the portfolio on desktop or a phone should be able to ask a question without leaving a project.
2. The face is the focal point when closed. When open, a single orange send key anchors the composer. Reset and close are quiet mechanical keys.
3. Seat the panda on the far-right shoulder and keep the input visible in the open panel. Use one continuous display with signed entries in place of separate speech balloons.
4. **Warm desk instrument.** Compact, curious, precise and tactile. A red silk scarf and two round black ears make the character recognizable at a glance.
5. Pair the site's locally hosted Geist with a monospaced instrument legend. The warm pinpoints of light in the portfolio skyline inform the key color. Draw articulated vector features without external image requests.
6. The same face appears in the launcher and header. It looks up on approach, blinks at rest, tracks writing, glances side to side during a request, pulses while answering, then smiles. Use text equivalents in the status line. Listening means text input. No microphone or audio.

## Component tokens

Use CSS variables scoped to the widget. Existing site colors remain outside it. All OKLCH values are specified as lightness, chroma and hue.

| Token | Value | Use |
| --- | --- | --- |
| shell | oklch(94% .011 85) | satin warm white enclosure |
| edge | oklch(76% .012 85) | bottom bevel |
| key | oklch(98% .006 85) | ceramic key tops and high contrast screen type |
| ink | oklch(22% .009 165) | printed legends |
| quiet | oklch(42% .012 165) | secondary legends |
| glass | oklch(18% .009 165) | inset display |
| screen | oklch(24% .012 165) | display surface |
| dim | oklch(81% .014 165) | secondary screen text |
| mint | oklch(92% .125 167) | illuminated eyes and confirmation |
| signal | oklch(73% .18 42) | orange key and side dial |
| warning | oklch(86% .12 80) | local information |
| error | oklch(80% .13 35) | interruptions |

Geist 430 for body, 620 for keys and 690 for titles. Use Consolas or the device monospace for short labels and shortcut keys. Base 14px with a 1.2 ratio, rounded to 10, 12, 14, 17, 20 and 24px. Keep the text field at 16px to avoid mobile zoom. Use a 4px spacing unit, 8px within controls and 16px between groups. Panel width 372px, shell corner radius 28px, display and key radius 16px. Round rotating controls fully.

## Light and motion

Light comes from the upper left. Borders are optical highlights on the physical object only. Use the following layer order, from the top highlight to the cast shadow.

- Shell uses inset 0 2px 1px #fff, inset 0 -3px 2px #0002, 0 3px 0 var(--edge), 0 8px 12px #0004, 0 22px 56px #0006.
- Glass uses inset 0 3px 6px #0009, 0 -1px 1px #0006, 0 2px 1px #fff.
- Keys use inset 0 1px 1px #fffc, 0 2px 0 #0003, 0 3px 5px #0002. On press the cap drops 2px and loses the last two layers.
- Sample a damped spring with a single rebound for opening and hover. Use linear(0, .135 5%, .417 10%, .697 15%, .903 20%, 1.022 25%, 1.071 30%, 1.075 35%, 1.042 45%, 1.008 55%, .994 65%, 1) over 460ms for the enclosure and 300ms for keys. Press takes 85ms, close takes 165ms with cubic-bezier(.4,0,1,1).
- Reduced motion resolves to the end state immediately. No ambient movement while hidden. Escape returns focus to the launcher. Outside clicks dismiss without stealing focus. Use a named nonmodal dialog and keep the conversation in memory only.
- Keep the launcher clear of sky controls and footer links. Hide it on the chess route, which already includes its own full chat. Do not cover an active project dialog.

## The shoulder companion

Soft, curious, weightless. A baby martial artist in a vermilion scarf sits on the portrait’s shoulder. The silhouette itself opens chat. Keep the shortcut label for hover and keyboard focus only. No badge, disc, pedestal or visible button. Render the same fur and eyes in the chat portrait.

| Material | Light | Midtone | Shadow |
| --- | --- | --- | --- |
| Ivory coat | #fffdf3 | #f4e5d8 | #987986 |
| Black fur | #534954 | #241f2b | #100e19 |
| Scarf | #ff9363 | #d93e32 | #701626 |
| Toe pads | #ffc2ad | #d77e7c | #874057 |
| Starlight | #fffce1 | #ffcf68 | #f17a21 |

Use warm rim lighting from the skyline and cool reflected light on the shaded cheek. Ground the pose with two elliptical shadows (#140d21b0 and #100c1a66). Use soft edge fibers, pupil catchlights, a rounded muzzle and sculpted paws. Glowing stars cast warm highlights. Keep the resting silhouette open so the stars read against the sky.

Animate a continuous three-star cascade. Launch every 580ms with 2.45 beats in parabolic flight, then absorb the catch in the paw and scoop inward. Alternate paws, shift gaze and tilt the head with each throw. Let the feet dangle in motion and let the scarf respond to travel. Scroll continuously along a curved path anchored to the actual portrait and section positions. Follow with a critically damped spring (mass 1, stiffness 144, damping 24). Keep the hit target steady on approach. Pause offscreen and while chat is open. Reduced motion uses a still pose.

## Portfolio buttons

The opening pose sits on the far right, with room for the outer paw and scarf. Follow the portrait’s right shoulder as the camera moves, then rejoin the established route at About.

The [Dribbble button gallery](https://dribbble.com/search/button) informs the tactile glass controls and moving light. Pair a solid lavender key with a charcoal glass companion. Keep Geist at 550 for labels and 620 on the main action.

- Use #c2a4ff for the lavender face, #190e2a for the ink, #211334 for the arrow disc and #f9f6ff for reversed type. Glass uses #171321bf with an existing #e2d2ff47 edge, a #ffffff1f top reflection and #ffffff38 pointer glint.
- Give glass a 1px inset top light, 2px inset lower bevel #08051055, 0 2px 0 #08051070 contact shadow and 0 6px 16px #08051036 cast shadow. The primary cap uses inset 0 1px #ffffffa8, inset 0 -2px #190e2a22, 0 3px 0 #72519a and 0 7px 22px #08051055.
- Expand the primary arrow disc behind the label over 460ms with cubic-bezier(.22,.78,.18,1). Turn labels vertically and pass the arrows through clipped tracks. Use linear(0,.21 9%,.61 23%,.91 37%,1.035 53%,1.018 68%,.997 84%,1) for 460ms slider travel and 340ms lift. Press 2px in 85ms and shorten the shadow. Keep the existing reduced motion rule, preserve keyboard focus and keep hit targets stable.

## Portfolio answers

Use the existing chat layout and font tokens. Keep the conversational history in memory and render only text and links from the public portfolio. A rate limit gets a plain retry message. Preserve line breaks in the chess assistant and use the existing accent light #e6c3ff for its source links. Both inputs share the 600-character server limit.
