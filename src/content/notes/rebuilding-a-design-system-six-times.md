# Rebuilding a design system six times

The Wardrobe Mixer is a mix-and-match wardrobe app with zero dependencies. It's live at man3ng.github.io/wardrobe. Your data is AES-256-GCM passphrase-encrypted at build time. The site is CSP-locked. Every render is a partial refresh, so the page never fully reloads. The architecture settled quickly. The design system took six attempts.

This is the build log of those six attempts, and what they taught me about restraint, tokens, and shipping a redesign without regressions.

## Five versions of boring

The early builds ran on neutral defaults. Neutral palettes, default type, nothing that could offend anyone. Each version worked. Each one looked like a template. I called the earlier versions boring, and that was my own feedback. Nobody had to tell me.

If I remember the sequence right, each rebuild adjusted around the edges. Something shifted, something got polished, the defaults stayed. Safe changes kept the app feeling generic. Polishing a design with no point of view just produces a cleaner template.

A wardrobe app makes this worse, I think. The whole product is taste. You are asking people to judge outfits, and the interface judging alongside them has no opinion of its own. Neutral defaults in a taste product read as a shrug.

The fix, when it finally came, was more commitment. A real palette. A real display face. Answers instead of defaults.

Verdict: a neutral default is a decision you didn't make.

## What version six committed to

Version six threw out the neutral ground and picked actual answers. Light mode is warm paper, #faf6ee. Dark mode is chocolate. Display type is a serif. Accents are camel. The ok state is olive green.

The paper tone makes the page feel printed rather than rendered. The serif display face gives headers the weight of a record book. Camel carries the highlights without shouting. Olive marks a good state quietly, the way a checkmark should.

Committing answered hundreds of small questions at once. When every token has a reason, there is nothing left to second-guess. Version six was less work than version five, and it finally didn't look boring.

## Why tokens made the restyle survivable

A restyle on a working app is a regression exercise. Six versions of rebuilding had turned the design into tokens instead of scattered values. The restyle changed definitions. It didn't hunt hex codes through components.

Partial-refresh rendering helps here too. The page never fully reloads, so every rendered piece has to hold up on its own. A design system made of tokens keeps every partial coherent. A pile of one-off styles would not.

Then came the verification, which was boring in the best way. The formula scores stayed byte-identical through the restyle. Same inputs, same outputs, before and after, byte for byte. That single check covers the scariest failure mode of a restyle, which is the redesign quietly changing behavior somewhere you forgot to look.

Mobile got the same treatment. Zero overflow after the restyle. No horizontal scroll anywhere. A new serif at new sizes can quietly wreck a layout, and the byte-level checks let me trust the change instead of squinting at it.

Verdict: tokens turn a redesign into a diff instead of a rewrite.

## What six rebuilds taught me

Boring usually means default. If a design reads like a template, the honest fix is commitment, not more polish.

Restraint is choosing, not minimizing. Warm paper, chocolate, camel, olive is a small palette. Every part of it is an opinion.

Restyles need receipts. Byte-identical formula scores and zero mobile overflow turned "it looks fine" into "it measured fine."

I would rather have shipped version six first. Six attempts was the tuition. The app at man3ng.github.io/wardrobe is what the tuition bought.
