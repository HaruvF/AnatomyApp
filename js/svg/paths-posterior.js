window.Anatoma = window.Anatoma || {};

// Traced directly onto assets/atlas/posterior-body.jpg (viewBox="0 0 800 1200", midline x=400).
// Viewer's LEFT (x < 400): Superficial posterior muscular layer.
// Viewer's RIGHT (x > 400): Deep posterior muscular dissection.
window.Anatoma.PATHS_POSTERIOR = {
  // ── Superficial Posterior Layer (Viewer's LEFT, x < 400) ────
  'occipitofrontalis-occipitalis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 376, y: 116 },
    arrowFrom: { x: 286, y: 108 },
    zoomBox: { x: 262, y: 50, w: 165, h: 105 },
    d: 'M360 100 C372 96 388 96 396 104 C396 120 392 132 378 134 C364 134 356 120 360 100 Z'
  },
  'trapezius': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 368, y: 274 },
    arrowFrom: { x: 264, y: 192 },
    zoomBox: { x: 242, y: 140, w: 180, h: 305 },
    d: 'M398 148 C382 184 352 214 282 246 C288 260 318 274 344 294 C358 336 376 384 398 424 Z'
  },
  'deltoid': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 266, y: 292 },
    arrowFrom: { x: 170, y: 280 },
    zoomBox: { x: 148, y: 234, w: 195, h: 140 },
    d: 'M324 268 C298 250 262 248 242 272 C230 296 238 330 254 350 C268 332 292 302 324 278 Z'
  },
  'latissimus-dorsi': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 334, y: 416 },
    arrowFrom: { x: 218, y: 416 },
    zoomBox: { x: 196, y: 325, w: 222, h: 245 },
    d: 'M398 378 C372 370 338 358 308 342 C294 374 294 428 302 486 C318 524 354 544 398 544 Z'
  },
  'triceps-brachii': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 254, y: 368 },
    arrowFrom: { x: 158, y: 364 },
    zoomBox: { x: 136, y: 300, w: 178, h: 180 },
    d: 'M278 320 C254 328 232 362 228 416 C230 444 238 458 250 458 C264 438 280 390 290 334 Z'
  },
  'brachioradialis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 222, y: 488 },
    arrowFrom: { x: 128, y: 480 },
    zoomBox: { x: 106, y: 410, w: 165, h: 195 },
    d: 'M234 426 C216 458 202 504 198 564 L208 574 C220 532 234 484 246 438 Z'
  },
  'extensor-carpi-radialis-longus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 226, y: 518 },
    arrowFrom: { x: 132, y: 518 },
    zoomBox: { x: 110, y: 442, w: 165, h: 172 },
    d: 'M244 456 C228 492 214 536 204 590 L214 594 C228 548 242 502 254 466 Z'
  },
  'extensor-digitorum': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 238, y: 526 },
    arrowFrom: { x: 142, y: 546 },
    zoomBox: { x: 120, y: 448, w: 165, h: 185 },
    d: 'M252 462 C238 498 224 544 214 600 L226 604 C240 556 254 508 262 470 Z'
  },
  'extensor-carpi-ulnaris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 248, y: 534 },
    arrowFrom: { x: 322, y: 534 },
    zoomBox: { x: 204, y: 452, w: 145, h: 168 },
    d: 'M264 468 C258 506 246 554 232 598 L222 594 C236 548 248 504 256 470 Z'
  },
  'gluteus-medius': {
    side: 'left',
    layer: 'intermediate',
    anchor: { x: 334, y: 532 },
    arrowFrom: { x: 228, y: 524 },
    zoomBox: { x: 206, y: 492, w: 188, h: 90 },
    d: 'M366 516 C344 506 312 508 298 528 C294 544 302 556 318 556 C338 548 358 536 366 516 Z'
  },
  'gluteus-maximus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 348, y: 604 },
    arrowFrom: { x: 220, y: 604 },
    zoomBox: { x: 198, y: 518, w: 220, h: 175 },
    d: 'M386 538 C354 538 314 552 296 588 C290 622 308 656 344 666 C376 672 396 650 398 614 C398 580 394 552 386 538 Z'
  },
  'biceps-femoris-long': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 320, y: 742 },
    arrowFrom: { x: 216, y: 742 },
    zoomBox: { x: 194, y: 646, w: 175, h: 225 },
    d: 'M342 666 C318 706 304 758 302 822 L316 846 L326 842 C334 786 344 726 352 672 Z'
  },
  'semitendinosus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 360, y: 734 },
    arrowFrom: { x: 400, y: 798 },
    zoomBox: { x: 325, y: 642, w: 102, h: 225 },
    d: 'M356 658 C344 704 344 762 356 820 L368 848 L376 844 C378 784 378 716 374 660 Z'
  },
  'gracilis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 386, y: 726 },
    arrowFrom: { x: 400, y: 782 },
    zoomBox: { x: 350, y: 638, w: 76, h: 210 },
    d: 'M386 656 C394 704 394 764 384 822 L374 818 C378 762 380 704 378 658 Z'
  },
  'gastrocnemius': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 342, y: 942 },
    arrowFrom: { x: 222, y: 942 },
    zoomBox: { x: 200, y: 842, w: 196, h: 300 },
    d: 'M324 862 C304 892 300 956 318 994 C330 1030 332 1076 330 1122 L352 1122 C350 1076 354 1030 364 996 C380 954 378 892 358 862 C348 886 336 886 324 862 Z'
  },
  'soleus': {
    side: 'left',
    layer: 'intermediate',
    anchor: { x: 312, y: 1004 },
    arrowFrom: { x: 218, y: 1004 },
    zoomBox: { x: 196, y: 938, w: 196, h: 155 },
    d: 'M304 962 C302 998 310 1036 324 1062 L358 1062 C370 1036 376 998 372 964 C354 990 324 990 304 962 Z'
  },
  'fibularis-longus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 304, y: 938 },
    arrowFrom: { x: 214, y: 912 },
    zoomBox: { x: 192, y: 878, w: 145, h: 165 },
    d: 'M302 894 C294 926 294 974 302 1018 L312 1014 C312 972 312 928 310 896 Z'
  },

  // ── Deep Posterior Dissection (Viewer's RIGHT, x > 400) ─────
  'splenius-capitis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 428, y: 184 },
    arrowFrom: { x: 520, y: 174 },
    zoomBox: { x: 396, y: 136, w: 152, h: 118 },
    d: 'M424 148 C436 164 442 194 442 228 L422 232 C416 202 414 174 416 150 Z'
  },
  'levator-scapulae': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 446, y: 226 },
    arrowFrom: { x: 540, y: 210 },
    zoomBox: { x: 408, y: 176, w: 158, h: 108 },
    d: 'M430 186 C444 202 458 228 466 256 L448 260 C436 236 426 212 422 192 Z'
  },
  'rhomboids': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 428, y: 302 },
    arrowFrom: { x: 576, y: 236 },
    zoomBox: { x: 398, y: 214, w: 204, h: 165 },
    d: 'M404 248 C422 258 440 274 452 292 L450 356 C432 346 416 332 404 316 Z'
  },
  'supraspinatus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 484, y: 256 },
    arrowFrom: { x: 582, y: 236 },
    zoomBox: { x: 438, y: 214, w: 168, h: 80 },
    d: 'M452 246 C474 240 502 242 524 252 C524 264 504 270 478 268 C462 266 452 258 452 246 Z'
  },
  'infraspinatus': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 488, y: 304 },
    arrowFrom: { x: 588, y: 288 },
    zoomBox: { x: 440, y: 256, w: 172, h: 112 },
    d: 'M456 274 C480 270 508 274 528 286 C524 312 504 334 476 344 C462 326 454 298 456 274 Z'
  },
  'teres-minor': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 498, y: 326 },
    arrowFrom: { x: 598, y: 318 },
    zoomBox: { x: 452, y: 292, w: 170, h: 82 },
    d: 'M472 336 C488 324 506 310 524 302 C528 310 524 322 512 332 C498 342 484 348 472 346 Z'
  },
  'teres-major': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 496, y: 354 },
    arrowFrom: { x: 600, y: 352 },
    zoomBox: { x: 452, y: 316, w: 172, h: 84 },
    d: 'M468 358 C484 346 504 332 522 324 C526 336 518 352 504 364 C488 372 474 374 468 358 Z'
  },
  'erector-spinae': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 432, y: 422 },
    arrowFrom: { x: 566, y: 422 },
    zoomBox: { x: 398, y: 320, w: 192, h: 222 },
    d: 'M406 338 C424 338 446 346 462 368 C464 422 462 478 456 520 L408 522 Z'
  },
  'supinator': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 564, y: 490 },
    arrowFrom: { x: 658, y: 484 },
    zoomBox: { x: 525, y: 448, w: 158, h: 92 },
    d: 'M544 468 C558 464 574 472 582 488 C582 504 574 516 560 518 C548 512 542 490 544 468 Z'
  },
  'abductor-pollicis-longus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 588, y: 576 },
    arrowFrom: { x: 682, y: 574 },
    zoomBox: { x: 550, y: 528, w: 158, h: 108 },
    d: 'M568 544 C582 554 598 574 608 606 L596 612 C584 590 572 568 564 550 Z'
  },
  'gluteus-minimus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 474, y: 562 },
    arrowFrom: { x: 578, y: 552 },
    zoomBox: { x: 430, y: 520, w: 172, h: 92 },
    d: 'M446 544 C464 534 488 538 500 558 C502 574 494 586 480 588 C462 582 448 566 446 544 Z'
  },
  'piriformis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 464, y: 588 },
    arrowFrom: { x: 572, y: 584 },
    zoomBox: { x: 420, y: 552, w: 176, h: 78 },
    d: 'M434 570 C454 570 478 580 496 594 C496 604 488 608 474 604 C456 598 440 590 432 582 Z'
  },
  'superior-gemellus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 466, y: 606 },
    arrowFrom: { x: 576, y: 604 },
    zoomBox: { x: 424, y: 582, w: 176, h: 56 },
    d: 'M438 600 C456 598 478 600 494 606 C494 612 486 615 472 614 C456 612 444 610 438 606 Z'
  },
  'obturator-internus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 464, y: 617 },
    arrowFrom: { x: 576, y: 618 },
    zoomBox: { x: 422, y: 594, w: 178, h: 56 },
    d: 'M436 611 C456 610 478 611 494 616 C494 622 484 625 468 624 C452 624 440 622 436 617 Z'
  },
  'inferior-gemellus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 464, y: 627 },
    arrowFrom: { x: 576, y: 632 },
    zoomBox: { x: 424, y: 604, w: 176, h: 58 },
    d: 'M438 622 C456 620 476 622 492 627 C492 633 482 636 468 634 C454 634 442 632 438 627 Z'
  },
  'quadratus-femoris': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 465, y: 646 },
    arrowFrom: { x: 576, y: 650 },
    zoomBox: { x: 428, y: 618, w: 172, h: 68 },
    d: 'M444 635 C458 634 474 635 486 640 C488 648 486 658 476 660 C462 662 448 660 442 652 Z'
  },
  'semimembranosus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 440, y: 746 },
    arrowFrom: { x: 400, y: 798 },
    zoomBox: { x: 378, y: 652, w: 108, h: 215 },
    d: 'M426 668 C442 668 456 692 460 742 C460 792 452 832 440 842 C426 832 418 784 418 728 Z'
  },
  'biceps-femoris-short': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 482, y: 774 },
    arrowFrom: { x: 580, y: 774 },
    zoomBox: { x: 446, y: 690, w: 158, h: 176 },
    d: 'M470 708 C484 708 498 734 502 782 C500 822 492 846 480 846 C468 830 462 778 464 732 Z'
  },
  'adductor-magnus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 420, y: 716 },
    arrowFrom: { x: 400, y: 770 },
    zoomBox: { x: 378, y: 642, w: 84, h: 162 },
    d: 'M406 656 C418 656 432 678 436 720 C434 756 426 778 416 778 C408 758 404 706 406 656 Z'
  },
  'popliteus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 458, y: 892 },
    arrowFrom: { x: 566, y: 888 },
    zoomBox: { x: 420, y: 846, w: 170, h: 98 },
    d: 'M482 864 C470 874 452 890 436 906 C434 916 442 924 454 920 C470 906 484 888 490 872 Z'
  },
  'plantaris': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 478, y: 868 },
    arrowFrom: { x: 578, y: 858 },
    zoomBox: { x: 450, y: 826, w: 152, h: 92 },
    d: 'M470 842 C478 840 488 848 490 868 C488 886 482 896 474 896 C468 884 466 858 470 842 Z'
  },
  'tibialis-posterior': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 465, y: 974 },
    arrowFrom: { x: 568, y: 966 },
    zoomBox: { x: 432, y: 902, w: 162, h: 165 },
    d: 'M454 918 C466 916 476 936 478 978 C478 1018 472 1042 462 1042 C454 1024 450 972 454 918 Z'
  },
  'flexor-digitorum-longus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 444, y: 982 },
    arrowFrom: { x: 400, y: 1028 },
    zoomBox: { x: 378, y: 908, w: 104, h: 162 },
    d: 'M434 924 C446 924 456 948 458 988 C456 1024 450 1046 440 1046 C432 1028 430 976 434 924 Z'
  },
  'flexor-hallucis-longus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 485, y: 988 },
    arrowFrom: { x: 582, y: 992 },
    zoomBox: { x: 454, y: 912, w: 152, h: 165 },
    d: 'M474 928 C486 928 496 954 498 996 C496 1030 490 1052 480 1052 C472 1032 470 980 474 928 Z'
  }
};
