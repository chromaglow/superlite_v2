---
title: "A Take-Apart Brain from My Own MRI"
description: "My brain at real size in 13 magnetic pieces, made from three of my own MRI scans, plus the free tools I built to do it."
pubDate: '2026-12-21T14:30:00.000Z'
datePosted: '2026-12-21'
author: Ezra
type: project
image:
  url: ./brain_print_on_stand.webp
  alt: 'A white 3D printed brain at real size sitting on a dark stand'
tags:
  - dicom
  - synthseg
  - anatomical-models
  - medical-3d-printing
  - project
---

I turned three of my own MRI scans into a 13-piece brain at real size. The right hemisphere comes off whole and the left splits into its four lobes. The cerebellum and brainstem come away on their own, and twenty magnets hold it all together on a printed stand.

&nbsp;

**How it was built**

&nbsp;

1\. dcm2niix turned each disc's DICOM files into one volume.

&nbsp;

2\. SynthSeg, from the Martinos Center, labeled 98 regions on all three scans. Brain volume across the three scanners agreed within one percent.

![Brain Explorer showing a whole brain in gray with the cerebellum and brainstem in color, and a list of region groups to show or hide](./brain_explorer_regions.webp)

*Brain Explorer groups regions to reveal or hide anatomy.*

&nbsp;

3\. I cut along the brain's own divisions and left at least 0.28 mm of clearance at every joint. Each piece slides out in one direction, in a numbered order.

![Render of the brain model pulled apart, gray lobes around a coral deep core](./exploded_view.webp)

*Exploded view showing assembly direction.*

![The kit viewer with the pieces pulled apart and a list naming each piece and the order it comes off](./kit_viewer.webp)

*The kit viewer names every piece and the order it comes off.*

&nbsp;

4\. A Blender script smoothed all 13 pieces, and I touched up the smallest ones by hand in the Model Smoother.

![The same brain surface before and after smoothing, side by side](./bump_smoothing.webp)

*Before and after bump smoothing.*

![The Model Smoother tool with a whole brain loaded and sliders for strength, passes and groove protection](./model_smoother.webp)

*The Model Smoother, with my whole brain loaded.*

&nbsp;

5\. I printed the pieces and set the magnets in.

![The printed brain partway apart, with lobes set beside the stand](./partially_assembled.webp)

*Partially assembled.*

![Every printed piece of the brain laid out flat around the stand](./brain_print_all_pieces.webp)

*All pieces laid out.*

&nbsp;

**The tools, free, running on your own computer**

1\. <a href="https://disc.tools.ezrashively.com" style="text-decoration:underline">Disc to Brain</a>, a double-click package for Windows that turns your MRI disc into a labeled brain.

2\. <a href="https://brain.tools.ezrashively.com" style="text-decoration:underline">Brain Explorer</a>, where you turn your brain around, see each part named and download a print-ready model.

3\. <a href="https://smoother.tools.ezrashively.com" style="text-decoration:underline">Model Smoother</a>, for smoothing any brain mesh before you print it.

![Brain Explorer with a pop-up naming the left putamen and describing what it does](./brain_explorer_named.webp)

*Point at any part and Brain Explorer tells you its name and what it does.*

&nbsp;

The code is on <a href="https://github.com/ezrashivelystjarna/disc-to-brain" style="text-decoration:underline">GitHub</a> under Apache 2.0, and the full story is on <a href="https://distmind.substack.com/p/printing-my-own-brain-from-mri" style="text-decoration:underline">Distributed Mind</a>.

&nbsp;

*For education and display only. Not a medical device. Not for diagnosis or treatment.*
