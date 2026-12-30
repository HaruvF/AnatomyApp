window.Anatoma = window.Anatoma || {};

// Traced directly onto assets/atlas/anterior-body.jpg (viewBox="0 0 800 1200", midline x=400).
// Viewer's LEFT (x < 400): Superficial muscular layer.
// Viewer's RIGHT (x > 400): Deep dissected muscular layer.
window.Anatoma.PATHS_ANTERIOR = {
  // ── Superficial Layer (Viewer's LEFT, x < 400) ──────────────
  'sternocleidomastoid': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 372, y: 214 },
    arrowFrom: { x: 274, y: 204 },
    zoomBox: { x: 250, y: 155, w: 185, h: 120 },
    d: 'M357 174 C366 184 380 212 394 244 C388 248 378 248 372 240 C362 218 355 196 351 178 Z'
  },
  'trapezius': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 332, y: 222 },
    arrowFrom: { x: 248, y: 192 },
    zoomBox: { x: 225, y: 165, w: 165, h: 105 },
    d: 'M354 196 C344 212 316 226 286 238 C294 244 328 242 354 228 Z'
  },
  'deltoid': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 262, y: 294 },
    arrowFrom: { x: 168, y: 282 },
    zoomBox: { x: 145, y: 230, w: 195, h: 145 },
    d: 'M298 250 C272 248 242 260 234 292 C230 318 242 346 254 362 C264 342 276 312 288 286 C296 270 302 258 298 250 Z'
  },
  'pectoralis-major': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 342, y: 312 },
    arrowFrom: { x: 234, y: 318 },
    zoomBox: { x: 210, y: 242, w: 210, h: 155 },
    d: 'M392 256 C366 252 326 252 302 262 C292 276 284 298 274 312 C284 334 304 364 342 368 C370 370 388 358 394 336 Z'
  },
  'rectus-abdominis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 372, y: 454 },
    arrowFrom: { x: 265, y: 454 },
    zoomBox: { x: 240, y: 350, w: 185, h: 255 },
    d: 'M346 372 C362 368 382 368 396 372 L396 576 C382 582 368 574 358 552 C348 504 344 432 346 372 Z'
  },
  'external-oblique': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 318, y: 468 },
    arrowFrom: { x: 222, y: 468 },
    zoomBox: { x: 200, y: 365, w: 180, h: 210 },
    d: 'M296 384 C314 390 334 404 346 420 L346 544 C330 550 310 544 298 524 C294 482 296 426 296 384 Z'
  },
  'biceps-brachii': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 260, y: 386 },
    arrowFrom: { x: 162, y: 382 },
    zoomBox: { x: 140, y: 300, w: 175, h: 175 },
    d: 'M256 322 C240 344 232 396 238 446 C248 452 264 446 274 430 C284 394 288 352 280 324 C272 316 262 316 256 322 Z'
  },
  'brachioradialis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 222, y: 486 },
    arrowFrom: { x: 126, y: 478 },
    zoomBox: { x: 105, y: 405, w: 165, h: 205 },
    d: 'M234 424 C218 452 204 494 198 542 C196 564 198 584 204 592 L214 584 C224 542 234 492 246 440 Z'
  },
  'pronator-teres': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 242, y: 476 },
    arrowFrom: { x: 142, y: 448 },
    zoomBox: { x: 120, y: 422, w: 165, h: 108 },
    d: 'M262 448 C248 462 234 484 222 508 C228 514 238 512 246 502 C256 486 266 468 270 456 Z'
  },
  'flexor-carpi-radialis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 230, y: 524 },
    arrowFrom: { x: 132, y: 522 },
    zoomBox: { x: 110, y: 445, w: 170, h: 170 },
    d: 'M256 464 C240 492 224 534 208 588 L220 592 C236 546 250 502 264 472 Z'
  },
  'palmaris-longus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 242, y: 524 },
    arrowFrom: { x: 318, y: 506 },
    zoomBox: { x: 195, y: 448, w: 150, h: 172 },
    d: 'M264 466 C250 496 234 542 218 594 L228 596 C244 550 258 504 270 474 Z'
  },
  'flexor-carpi-ulnaris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 254, y: 534 },
    arrowFrom: { x: 328, y: 536 },
    zoomBox: { x: 205, y: 450, w: 148, h: 170 },
    d: 'M272 470 C266 508 252 554 234 596 L224 592 C240 546 256 502 266 470 Z'
  },
  'tensor-fasciae-latae': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 298, y: 604 },
    arrowFrom: { x: 202, y: 604 },
    zoomBox: { x: 180, y: 530, w: 165, h: 325 },
    d: 'M304 550 C290 572 282 612 286 658 C294 716 306 782 318 836 L326 832 C316 776 308 710 306 652 C314 616 318 582 314 554 Z'
  },
  'sartorius': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 344, y: 716 },
    arrowFrom: { x: 224, y: 696 },
    zoomBox: { x: 202, y: 552, w: 192, h: 325 },
    d: 'M302 572 C314 630 334 716 364 812 C368 832 368 852 364 866 L376 864 C378 842 374 814 368 790 C346 704 326 624 314 574 Z'
  },
  'rectus-femoris': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 328, y: 726 },
    arrowFrom: { x: 218, y: 730 },
    zoomBox: { x: 196, y: 600, w: 185, h: 278 },
    d: 'M316 626 C304 672 304 738 316 798 C324 824 332 852 338 864 C346 850 352 818 354 788 C354 730 344 666 328 626 Z'
  },
  'vastus-lateralis': {
    side: 'left',
    layer: 'intermediate',
    anchor: { x: 302, y: 748 },
    arrowFrom: { x: 204, y: 758 },
    zoomBox: { x: 182, y: 625, w: 168, h: 245 },
    d: 'M294 644 C282 696 286 766 304 824 C312 836 320 834 322 816 C318 762 314 700 308 648 Z'
  },
  'vastus-medialis': {
    side: 'left',
    layer: 'intermediate',
    anchor: { x: 360, y: 790 },
    arrowFrom: { x: 400, y: 820 },
    zoomBox: { x: 320, y: 705, w: 108, h: 162 },
    d: 'M356 728 C346 756 344 794 352 824 C360 838 372 834 378 814 C382 786 376 752 366 728 Z'
  },
  'pectineus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 362, y: 638 },
    arrowFrom: { x: 266, y: 626 },
    zoomBox: { x: 244, y: 590, w: 158, h: 102 },
    d: 'M348 614 C360 612 374 614 382 622 C376 644 366 660 356 670 C346 666 340 652 344 634 Z'
  },
  'adductor-longus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 372, y: 682 },
    arrowFrom: { x: 400, y: 742 },
    zoomBox: { x: 332, y: 618, w: 94, h: 160 },
    d: 'M378 632 L392 638 C386 678 374 718 360 746 L348 734 C358 698 368 662 378 632 Z'
  },
  'gracilis': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 386, y: 734 },
    arrowFrom: { x: 400, y: 804 },
    zoomBox: { x: 350, y: 628, w: 76, h: 242 },
    d: 'M390 644 C398 698 394 766 382 836 L372 832 C378 764 382 698 380 646 Z'
  },
  'tibialis-anterior': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 326, y: 966 },
    arrowFrom: { x: 230, y: 960 },
    zoomBox: { x: 208, y: 878, w: 165, h: 240 },
    d: 'M324 892 C314 934 314 996 322 1054 L334 1096 L342 1094 L336 1044 C342 992 342 932 338 892 Z'
  },
  'extensor-digitorum-longus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 310, y: 985 },
    arrowFrom: { x: 216, y: 992 },
    zoomBox: { x: 194, y: 882, w: 158, h: 248 },
    d: 'M310 896 C300 944 302 1008 310 1068 L322 1108 L330 1104 L322 1058 C324 1002 322 942 320 896 Z'
  },
  'fibularis-longus': {
    side: 'left',
    layer: 'superficial',
    anchor: { x: 302, y: 942 },
    arrowFrom: { x: 212, y: 936 },
    zoomBox: { x: 190, y: 875, w: 148, h: 210 },
    d: 'M302 894 C292 928 292 982 300 1034 L310 1030 C312 980 312 930 312 896 Z'
  },

  // ── Deep Dissection Layer (Viewer's RIGHT, x > 400) ─────────
  'scalenes': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 432, y: 222 },
    arrowFrom: { x: 522, y: 204 },
    zoomBox: { x: 398, y: 175, w: 155, h: 100 },
    d: 'M418 192 C432 204 446 226 456 248 L434 252 C424 234 416 214 414 196 Z'
  },
  'pectoralis-minor': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 472, y: 312 },
    arrowFrom: { x: 572, y: 292 },
    zoomBox: { x: 425, y: 245, w: 175, h: 145 },
    d: 'M494 268 C478 286 456 312 442 338 L456 356 C474 338 494 312 504 282 Z'
  },
  'serratus-anterior': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 492, y: 392 },
    arrowFrom: { x: 588, y: 386 },
    zoomBox: { x: 452, y: 325, w: 165, h: 148 },
    d: 'M478 342 C494 348 506 364 508 394 C506 420 496 440 484 448 C474 434 472 396 474 362 Z'
  },
  'subscapularis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 496, y: 296 },
    arrowFrom: { x: 592, y: 268 },
    zoomBox: { x: 462, y: 242, w: 158, h: 112 },
    d: 'M482 268 C496 266 510 272 516 286 C514 306 504 324 490 330 C482 316 480 292 482 268 Z'
  },
  'internal-oblique': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 468, y: 496 },
    arrowFrom: { x: 564, y: 490 },
    zoomBox: { x: 425, y: 412, w: 165, h: 160 },
    d: 'M452 434 C468 430 486 438 498 456 C498 492 492 526 482 546 C464 552 448 544 442 524 C444 490 448 458 452 434 Z'
  },
  'transversus-abdominis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 454, y: 472 },
    arrowFrom: { x: 562, y: 452 },
    zoomBox: { x: 418, y: 418, w: 170, h: 145 },
    d: 'M438 446 C454 444 472 448 484 460 L482 532 C466 536 448 534 438 524 Z'
  },
  'coracobrachialis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 525, y: 332 },
    arrowFrom: { x: 620, y: 324 },
    zoomBox: { x: 496, y: 270, w: 152, h: 132 },
    d: 'M512 288 C522 288 532 302 538 334 C540 356 538 374 532 380 C522 368 514 334 510 296 Z'
  },
  'brachialis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 545, y: 398 },
    arrowFrom: { x: 640, y: 392 },
    zoomBox: { x: 505, y: 330, w: 162, h: 148 },
    d: 'M532 346 C546 346 562 366 568 408 C568 432 562 448 552 452 C538 444 528 410 526 372 Z'
  },
  'flexor-digitorum-superficialis': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 572, y: 526 },
    arrowFrom: { x: 668, y: 518 },
    zoomBox: { x: 520, y: 448, w: 175, h: 175 },
    d: 'M546 468 C564 474 584 508 598 564 L588 588 C570 554 554 512 542 478 Z'
  },
  'flexor-digitorum-profundus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 556, y: 536 },
    arrowFrom: { x: 472, y: 540 },
    zoomBox: { x: 450, y: 462, w: 155, h: 160 },
    d: 'M538 478 C550 486 566 522 578 574 L568 594 C554 556 542 518 534 486 Z'
  },
  'flexor-pollicis-longus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 588, y: 546 },
    arrowFrom: { x: 682, y: 548 },
    zoomBox: { x: 548, y: 475, w: 160, h: 155 },
    d: 'M572 492 C586 504 600 540 610 584 L598 594 C586 562 574 526 566 498 Z'
  },
  'pronator-quadratus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 595, y: 592 },
    arrowFrom: { x: 686, y: 592 },
    zoomBox: { x: 555, y: 555, w: 158, h: 80 },
    d: 'M576 576 C590 574 604 576 614 584 C614 596 610 606 602 610 C588 610 578 606 574 596 Z'
  },
  'psoas-major': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 444, y: 578 },
    arrowFrom: { x: 558, y: 552 },
    zoomBox: { x: 405, y: 515, w: 180, h: 145 },
    d: 'M422 536 C436 538 456 556 468 592 C470 614 464 632 454 636 C440 618 426 578 418 544 Z'
  },
  'iliacus': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 478, y: 574 },
    arrowFrom: { x: 574, y: 572 },
    zoomBox: { x: 438, y: 525, w: 164, h: 120 },
    d: 'M468 542 C486 540 502 548 504 568 C498 592 484 612 468 616 C458 602 458 568 468 542 Z'
  },
  'vastus-intermedius': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 478, y: 748 },
    arrowFrom: { x: 580, y: 748 },
    zoomBox: { x: 432, y: 662, w: 175, h: 195 },
    d: 'M464 686 C480 684 498 692 504 718 C504 762 492 806 476 822 C462 818 452 786 452 742 C454 712 458 694 464 686 Z'
  },
  'adductor-brevis': {
    side: 'right',
    layer: 'intermediate',
    anchor: { x: 434, y: 662 },
    arrowFrom: { x: 400, y: 724 },
    zoomBox: { x: 378, y: 608, w: 102, h: 145 },
    d: 'M414 628 C428 626 446 636 456 656 C454 676 444 692 430 696 C418 682 412 654 414 628 Z'
  },
  'adductor-magnus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 434, y: 734 },
    arrowFrom: { x: 400, y: 790 },
    zoomBox: { x: 378, y: 648, w: 104, h: 185 },
    d: 'M412 668 C428 668 446 686 456 724 C456 764 446 798 432 806 C418 792 410 742 412 668 Z'
  },
  'obturator-externus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 448, y: 630 },
    arrowFrom: { x: 556, y: 625 },
    zoomBox: { x: 414, y: 596, w: 168, h: 72 },
    d: 'M426 614 C442 612 460 614 472 624 C470 638 456 648 438 646 C426 640 422 626 426 614 Z'
  },
  'extensor-hallucis-longus': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 482, y: 996 },
    arrowFrom: { x: 576, y: 996 },
    zoomBox: { x: 448, y: 912, w: 155, h: 185 },
    d: 'M474 934 C484 934 494 958 496 1004 C494 1044 486 1070 476 1074 C468 1054 468 996 474 934 Z'
  },
  'fibularis-brevis': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 494, y: 1012 },
    arrowFrom: { x: 586, y: 1022 },
    zoomBox: { x: 462, y: 938, w: 150, h: 165 },
    d: 'M486 956 C496 956 504 982 504 1026 C502 1056 496 1076 488 1076 C482 1054 482 998 486 956 Z'
  },
  'fibularis-tertius': {
    side: 'right',
    layer: 'deep',
    anchor: { x: 484, y: 1046 },
    arrowFrom: { x: 580, y: 1056 },
    zoomBox: { x: 452, y: 992, w: 154, h: 120 },
    d: 'M476 1010 C486 1010 494 1030 496 1064 C492 1082 484 1090 476 1086 C472 1064 472 1032 476 1010 Z'
  }
};
