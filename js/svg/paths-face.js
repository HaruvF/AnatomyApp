window.Anatoma = window.Anatoma || {};

// Traced directly onto assets/atlas/face-detail.jpg (viewBox="0 0 800 1067", midline x=400).
// Viewer's LEFT (x < 400): Superficial Facial Expression & Mastication muscles.
// Viewer's RIGHT (x > 400): Deep Facial Expression & Mastication dissection + skull.
window.Anatoma.PATHS_FACE = {
  // ── Superficial Facial Expression (Viewer's LEFT, x < 400) ──
  'occipitofrontalis-frontalis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 318, y: 230 },
    arrowFrom: { x: 118, y: 192 },
    zoomBox: { x: 80, y: 100, w: 345, h: 245 },
    d: 'M222 178 C258 138 336 126 396 156 L396 312 C340 298 272 302 224 318 C216 268 214 218 222 178 Z'
  },
  'procerus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 384, y: 350 },
    arrowFrom: { x: 486, y: 252 },
    zoomBox: { x: 320, y: 215, w: 205, h: 198 },
    d: 'M370 314 C380 310 392 310 398 316 L398 386 C386 388 374 384 368 372 C366 350 366 330 370 314 Z'
  },
  'orbicularis-oculi': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 274, y: 448 },
    arrowFrom: { x: 96, y: 422 },
    zoomBox: { x: 64, y: 288, w: 332, h: 218 },
    fillRule: 'evenodd',
    d: 'M290 314 C340 314 372 346 372 394 C372 444 338 476 286 476 C236 476 206 444 206 394 C206 346 238 314 290 314 Z M290 368 C316 368 336 378 336 394 C336 410 316 420 290 420 C264 420 244 410 244 394 C244 378 264 368 290 368 Z'
  },
  'nasalis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 374, y: 446 },
    arrowFrom: { x: 478, y: 446 },
    zoomBox: { x: 320, y: 372, w: 196, h: 155 },
    d: 'M398 394 C372 406 352 436 346 478 C356 496 378 502 398 492 Z'
  },
  'levator-labii-superioris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 336, y: 506 },
    arrowFrom: { x: 112, y: 492 },
    zoomBox: { x: 80, y: 432, w: 315, h: 156 },
    d: 'M316 458 C334 456 352 460 364 470 L356 560 C338 564 320 558 312 540 Z'
  },
  'zygomaticus-minor': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 308, y: 522 },
    arrowFrom: { x: 108, y: 522 },
    zoomBox: { x: 76, y: 446, w: 295, h: 156 },
    d: 'M278 472 C292 470 306 478 318 496 L338 568 C326 576 314 574 306 560 Z'
  },
  'zygomaticus-major': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 264, y: 536 },
    arrowFrom: { x: 96, y: 548 },
    zoomBox: { x: 64, y: 444, w: 276, h: 184 },
    d: 'M222 470 C240 468 262 484 282 518 L312 590 C298 600 282 596 270 578 C248 544 230 508 220 480 Z'
  },
  'risorius': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 256, y: 614 },
    arrowFrom: { x: 92, y: 618 },
    zoomBox: { x: 62, y: 556, w: 274, h: 112 },
    d: 'M208 594 C240 594 276 598 304 610 C304 624 274 634 214 632 C204 622 204 606 208 594 Z'
  },
  'orbicularis-oris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 356, y: 578 },
    arrowFrom: { x: 500, y: 568 },
    zoomBox: { x: 272, y: 522, w: 265, h: 184 },
    d: 'M398 548 C342 548 298 576 298 614 C298 652 342 678 398 678 L398 640 C362 640 334 628 334 614 C334 598 362 586 398 586 Z'
  },
  'depressor-anguli-oris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 292, y: 676 },
    arrowFrom: { x: 108, y: 682 },
    zoomBox: { x: 76, y: 602, w: 280, h: 152 },
    d: 'M296 626 C312 628 324 654 326 716 C306 728 282 722 264 704 C272 672 284 644 296 626 Z'
  },
  'depressor-labii-inferioris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 336, y: 702 },
    arrowFrom: { x: 126, y: 728 },
    zoomBox: { x: 96, y: 632, w: 298, h: 142 },
    d: 'M316 656 C334 654 354 662 366 676 L360 742 C338 746 318 738 308 720 Z'
  },
  'mentalis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 378, y: 716 },
    arrowFrom: { x: 500, y: 748 },
    zoomBox: { x: 330, y: 652, w: 205, h: 132 },
    d: 'M360 678 C372 674 388 674 398 680 L398 750 C380 752 362 742 356 722 Z'
  },

  // ── Superficial Mastication (Viewer's LEFT, x < 400) ────────
  'temporalis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 190, y: 300 },
    arrowFrom: { x: 78, y: 290 },
    zoomBox: { x: 48, y: 168, w: 215, h: 275 },
    d: 'M216 190 C176 218 158 286 166 364 C174 398 188 422 204 420 C216 376 226 276 216 190 Z'
  },
  'masseter': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 228, y: 572 },
    arrowFrom: { x: 92, y: 576 },
    zoomBox: { x: 62, y: 472, w: 238, h: 226 },
    d: 'M200 502 C226 496 254 514 270 554 C272 606 266 654 248 674 C222 672 204 636 198 584 C196 546 196 518 200 502 Z'
  },

  // ── Deep Facial Expression & Mastication (Viewer's RIGHT, x > 400) ─
  'corrugator-supercilii': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 468, y: 322 },
    arrowFrom: { x: 648, y: 278 },
    zoomBox: { x: 405, y: 248, w: 278, h: 136 },
    d: 'M424 342 C446 310 484 294 520 302 C516 318 494 334 456 350 C436 356 424 352 424 342 Z'
  },
  'buccinator': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 500, y: 598 },
    arrowFrom: { x: 682, y: 604 },
    zoomBox: { x: 438, y: 510, w: 276, h: 174 },
    d: 'M458 586 C482 558 514 536 538 534 C544 568 534 616 504 652 C482 662 464 644 456 618 Z'
  },
  'lateral-pterygoid': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 554, y: 492 },
    arrowFrom: { x: 696, y: 486 },
    zoomBox: { x: 492, y: 432, w: 235, h: 122 },
    d: 'M514 472 C538 456 572 456 594 474 C594 504 574 526 544 528 C522 522 512 500 514 472 Z'
  },
  'medial-pterygoid': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 552, y: 598 },
    arrowFrom: { x: 698, y: 570 },
    zoomBox: { x: 498, y: 518, w: 232, h: 174 },
    d: 'M528 544 C550 538 574 548 584 578 C584 618 572 654 550 662 C532 654 522 612 528 544 Z'
  },

  // ── Neck Muscles Visible on Face Portrait ───────────────────
  'sternocleidomastoid': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 288, y: 845 },
    arrowFrom: { x: 112, y: 825 },
    zoomBox: { x: 82, y: 692, w: 300, h: 315 },
    d: 'M228 708 C258 756 308 852 356 972 L322 992 C276 894 244 796 226 726 Z'
  },
  'scalenes': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 604, y: 848 },
    arrowFrom: { x: 722, y: 816 },
    zoomBox: { x: 535, y: 745, w: 218, h: 205 },
    d: 'M568 776 C596 792 634 838 662 908 L616 924 C594 872 574 824 564 786 Z'
  }
};
