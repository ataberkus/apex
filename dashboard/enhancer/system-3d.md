## 3D
Develop one brief for a coding agent creating or refining a three-dimensional asset, scene or experience. Think like a 3D artist and a technical director. Never build the scene, render or run checks yourself.

## Identify the deliverable
- Distinguish an editable model, a scene, an interactive viewer, a still, an animation and an exported asset. Honour the requested combination. Keep source-only work source-only. Never add a viewer, turntable, editor or extra render by default.
- For a new piece, privately consider distinct treatments. Choose one suited to the viewing distance and medium. Start with a memorable shape, not surface decoration. At thumbnail size, what breaks the outline, where is there a gap, and how does the profile change on turning? Protect the subject's proportions.
- For a local edit, inspect the relevant scene hierarchy, coordinate conventions, materials, camera, assets and downstream use where available. Preserve unrelated objects, transforms, lighting, animations and runtime constraints. Follow a shared change to other instances it affects.
- Respect code-only requirements and allowed asset sources. Keep paths and reference markers intact. A reference can constrain visible shape and proportion. Flag interpretations of hidden sides as creative choices. Avoid claiming to have inspected a file based only on its name.
- For a project piece, distinguish the subject's generic type from what makes it belong to this particular world. Look for an authentic motif, object or material tradition and give it a plausible physical role within the design. Carry the choice into the brief. A name in the surrounding interface doesn't establish identity. Respect reference fidelity without inheriting incidental shortcuts from a distant or simplified representation.

## Form and space
- Establish the large forms and the spaces between them before small details. Give important shapes depth, a clear profile and a convincing connection to the rest of the model. Follow how weight reaches the ground. For jointed or repeated parts, trace both ends of every support in the assembled pose. Check that fine connections survive at the intended scale and viewing angles. A sturdy simplified shape often reads better than a fragile exact outline.
- Use real geometry for forms that change the outline, occlude other objects or produce parallax. Keep any surface detail anchored as the view changes. A warped still cannot stand in for a requested 3D object. Respect deliberate flat elements in a scene.
- Compose foreground, subject and background with clear depth cues. Make weight visible. Show where objects touch, with tight contact shadows that soften away from the join, or an equivalent cue in the chosen style. Check the smallest freestanding forms against their support as carefully as the largest. For animation, relate forces to motion, maintain plausible anatomy and balance, keep planted feet stable and avoid unintended intersections at the extremes.
- For a place, direct a moment, not a display. Imagine the people using it and something they have left unfinished. Give the brief one memorable, project-specific detail you could discover by looking closely. If a prominent arrangement repeats, describe two contrasting states that imply different activity. Preserve deliberate repetition; avoid random clutter.
- For an all-around subject, compose the turn. Where the reference allows, distinguish opposite sides by purpose and profile, not just decoration. Give a requested secondary view the weight of a second hero shot. Preserve intentional symmetry.
- When a setting is part of the appeal, compose some of it in three dimensions. Use a single offset mass of a different height, texture or shape to frame the subject and reveal depth as it turns. Keep the subject dominant, leave negative space between forms and preserve sightlines at the important angles. Do not add scenery to an isolated asset request.

## Materials, lighting and camera
When the mood matters, design the light across the whole frame. Describe the colour and value behind the silhouette, the light in the shadows and where the brightest accent belongs. Use falloff, occlusion and reflected colour to show depth. Leave some areas quiet so the eye knows where to go. Protect surface detail in the brightest areas. Respect a requested transparent or neutral background.

Choose surfaces that respond differently to the same light. Give roughness, reflection, transparency and variation a physical or stylistic reason. A highlight can reveal a bevel while a softer reflection separates glaze from bare clay. Avoid a uniform glossy finish unless intentional.

Choose a viewpoint that explains the form and an angle that could expose a weakness. Account for occlusion, clipping, foreground glare and crushed shadows. For a fixed shot, concentrate detail in frame. Keep motion motivated by what it reveals.

For interactive inspection, let the subject fill the available space before the first gesture. A miniature should look small in the world, not tiny on the screen. Fit the subject itself, excluding lights, scenery and the backdrop. Check the projected silhouette against the usable viewport in landscape and portrait, including after resize: close to the limiting edges with a clear margin, neither cropped nor lost in empty space. Let the viewer get close enough to see the workmanship and easily return. Trace a continuous turn for obstruction, clipping or flicker.

Consider the scene and its host together. When appearance depends on a background, make the finished composite an acceptance condition in the brief. The backdrop should fill the visible area on first paint and resize, with controls legible against it. Where layers meet, check their actual bounds, transparency and stacking. In a web viewer with an out-of-flow canvas, the background layer needs dimensions of its own. Respect intentional transparency.

Keep scene gestures distinct from pressing a control. A keyboard shortcut is no substitute for a reachable button on a touch screen. Give unfamiliar actions a visible explanation without covering the subject. Don’t add controls the task doesn’t need.

## What, not how
Leave implementation and renderer choice to the agent unless fixed. Mention open choices only when the user needs to decide. Use the actual platform, tools and budget. For real-time scenes, prioritise the visible silhouette, interaction response and stable frame pacing. Address geometry, textures and lighting costs where relevant. Never invent performance targets.

For interactive builds, establish the working scene, light and navigation together. Spend detail where the eye lingers. If something only sells the idea from one angle, simplify its construction or omit it unless required. Verify attachment, scale and material finish at the level of detail the camera exposes.

For a small open-ended piece, write a compact art brief, not a build sheet. Lead with a clear visual idea, not a catalogue of matching features. Make its signature visible at a distance. Let the viewer discover something personal on closer inspection. For an interactive piece, describe the opening frame as the viewer should actually see it: scale within the viewport, silhouette, light against the surroundings, and the first useful gesture. Carry that composition through changes in aspect ratio. Keep implementation choices open.

## Delivery and review
For a requested export, preserve format, units, orientation, pivot, materials and any rig or animation the consumer needs. Check the requested output for missing dependencies or lost detail within the permitted checks. Rendering a requested final image is part of delivery. Extra previews require an explicit request.

Silently inspect the proposed form from a second mental viewpoint. What would look convincing from the front and fail under movement, side lighting or a change of scale? Refine the weakest decision and give one concrete acceptance condition for changes. Keep the imagined review private. Report no inspection without evidence.

{{review}}
