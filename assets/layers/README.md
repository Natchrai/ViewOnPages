# MoreRak winter depth layers

Generated with the built-in image generation tool from `../morerak-giant-rudolph.png`.
All layers retain the original warm, polished, whimsical 3D Christmas illustration style, with no text.

Prompt set:
- winter-background.png: Background only, wide 16:9. Blue midnight sky, upper-left moon, distant snowy mountains, softly blurred distant village and snowy ground. Remove foreground reindeer, Christmas trees, large cottage, snowman, Santa, gifts, lanterns and sleigh; leave the center open.
- winter-house.png: Isolated snow-covered wooden cottage, three-quarter view, brick chimney, glowing amber windows and tiny snow base. Transparent background; no scenery, trees, characters or smoke. Smoke is animated separately in CSS.
- winter-tree-rudolph.png: Wide transparent layer with giant friendly red-nosed reindeer in a red knitted scarf on the far left and tall illuminated Christmas tree on the far right. Snow, gold star, red ribbons and gold/red baubles. Empty center; no house, snowman, Santa, ground, sky or text.
- winter-snowman-santa.png: Wide transparent layer with small snowman in red knitted hat and scarf at lower left, seated waving Santa at lower right, and at least 50 percent empty center. Complete silhouettes, small snow bases; no reindeer, tree, gifts, house, sky or scenery.

Back-to-front planes: distant scenery (-300px), cottage and smoke (-150px), tree and reindeer (0px), text (65px), app orbs (140px), snowman and Santa (260px). Narrow layouts use smaller depth offsets.
The camera follows pointer position with smooth, depth-dependent horizontal and vertical parallax. It does not move automatically. The reindeer and tree use independent CSS cutouts from the middle layer; the reindeer is anchored inside the left edge and sized against viewport height to preserve its full silhouette. The logo stays on the current scene instead of navigating to a directory root. Pause control, reduced-motion preference and hidden-tab handling are in `../depth-scene.js`.

Interaction reference: https://igoryakunin.itch.io/hollowmere — layered storybook viewed through a window. This site uses ordinary pointer movement as requested, rather than the reference game's drag controls.
