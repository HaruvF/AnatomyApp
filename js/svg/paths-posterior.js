window.Anatoma = window.Anatoma || {};

// Canonical viewer-left half (x <= 300). Mirrored cleanly onto right half by renderer.
// Every zoomBox encloses BOTH the muscle belly/tendons AND arrowFrom with generous padding.
window.Anatoma.PATHS_POSTERIOR = {
  // ── Head, Neck & Back ───────────────────────────────────────
  'splenius-capitis': {
    layer: 'deep',
    fiberPattern: 'fibers-m25',
    anchor: { x: 280, y: 186 },
    arrowFrom: { x: 214, y: 176 },
    zoomBox: { x: 194, y: 130, w: 126, h: 132 },
    shapes: [
      { type: 'belly', d: 'M266 152 C276 176 284 206 294 238 L284 240 C274 212 264 182 258 158 Z' }
    ]
  },
  'trapezius': {
    layer: 'superficial',
    fiberPattern: 'fibers-55',
    anchor: { x: 266, y: 266 },
    arrowFrom: { x: 188, y: 198 },
    zoomBox: { x: 168, y: 120, w: 152, h: 300 },
    shapes: [
      { type: 'tendon', d: 'M296 244 L300 244 L300 398 L294 398 Z' },
      { type: 'belly', d: 'M296 142 C282 178 266 218 206 246 C222 268 248 312 296 398 L298 142 Z' }
    ]
  },
  'levator-scapulae': {
    layer: 'intermediate',
    fiberPattern: 'fibers-25',
    anchor: { x: 264, y: 222 },
    arrowFrom: { x: 192, y: 204 },
    zoomBox: { x: 172, y: 168, w: 128, h: 108 },
    shapes: [
      { type: 'belly', d: 'M280 190 C272 210 264 232 254 252 L244 248 C254 228 266 208 274 188 Z' }
    ]
  },
  'rhomboids': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m55',
    anchor: { x: 272, y: 294 },
    arrowFrom: { x: 194, y: 296 },
    zoomBox: { x: 174, y: 230, w: 142, h: 132 },
    shapes: [
      { type: 'belly', d: 'M296 250 L296 270 L254 294 L252 272 Z' },
      { type: 'belly', d: 'M296 276 L296 322 L248 342 L252 298 Z' }
    ]
  },
  'latissimus-dorsi': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 248, y: 386 },
    arrowFrom: { x: 164, y: 392 },
    zoomBox: { x: 144, y: 268, w: 174, h: 278 },
    shapes: [
      { type: 'tendon', d: 'M296 382 L296 520 L248 518 C258 470 272 426 296 382 Z' },
      { type: 'belly', d: 'M216 300 C236 328 264 352 296 364 L296 420 C274 446 256 480 242 518 L224 510 C226 456 226 392 214 342 Z' }
    ]
  },
  'erector-spinae': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 276, y: 408 },
    arrowFrom: { x: 196, y: 408 },
    zoomBox: { x: 176, y: 230, w: 140, h: 318 },
    shapes: [
      { type: 'belly', d: 'M278 250 L294 250 L294 522 L266 522 C264 448 268 352 278 250 Z' }
    ]
  },

  // ── Shoulder & Rotator Cuff ─────────────────────────────────
  'deltoid': {
    layer: 'superficial',
    fiberPattern: 'fibers-m25',
    anchor: { x: 198, y: 286 },
    arrowFrom: { x: 120, y: 274 },
    zoomBox: { x: 100, y: 222, w: 148, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M184 342 L192 356 L198 342 Z' },
      { type: 'belly', d: 'M228 248 C204 246 180 256 174 278 C168 298 176 324 186 346 L198 344 C208 320 218 290 226 270 Z' }
    ]
  },
  'supraspinatus': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 232, y: 256 },
    arrowFrom: { x: 162, y: 242 },
    zoomBox: { x: 142, y: 218, w: 132, h: 68 },
    shapes: [
      { type: 'tendon', d: 'M208 252 L194 258 L196 266 L210 260 Z' },
      { type: 'belly', d: 'M252 246 C236 244 218 248 206 254 L208 264 C224 264 240 264 252 260 Z' }
    ]
  },
  'infraspinatus': {
    layer: 'intermediate',
    fiberPattern: 'fibers-80',
    anchor: { x: 232, y: 294 },
    arrowFrom: { x: 158, y: 294 },
    zoomBox: { x: 138, y: 252, w: 136, h: 98 },
    shapes: [
      { type: 'tendon', d: 'M210 274 L196 270 L196 280 L212 284 Z' },
      { type: 'belly', d: 'M252 274 C236 270 218 272 208 278 C212 296 222 316 238 328 C248 312 254 292 252 274 Z' }
    ]
  },
  'teres-minor': {
    layer: 'intermediate',
    fiberPattern: 'fibers-55',
    anchor: { x: 222, y: 306 },
    arrowFrom: { x: 146, y: 312 },
    zoomBox: { x: 126, y: 266, w: 136, h: 82 },
    shapes: [
      { type: 'belly', d: 'M234 326 L198 286 L206 280 L240 318 Z' }
    ]
  },
  'teres-major': {
    layer: 'intermediate',
    fiberPattern: 'fibers-55',
    anchor: { x: 226, y: 332 },
    arrowFrom: { x: 150, y: 336 },
    zoomBox: { x: 130, y: 282, w: 138, h: 98 },
    shapes: [
      { type: 'belly', d: 'M246 348 C230 332 212 316 196 302 L202 292 C222 308 238 322 250 336 Z' }
    ]
  },

  // ── Posterior Upper Arm ─────────────────────────────────────
  'triceps-brachii': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 184, y: 378 },
    arrowFrom: { x: 112, y: 374 },
    zoomBox: { x: 92, y: 284, w: 136, h: 204 },
    shapes: [
      { type: 'tendon', d: 'M168 416 L166 462 L182 464 L188 418 Z' },
      { type: 'belly', d: 'M192 310 C174 334 166 376 168 418 L188 420 C200 384 206 346 206 312 Z' }
    ]
  },

  // ── Posterior Forearm — Extensors ───────────────────────────
  'brachioradialis': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 150, y: 492 },
    arrowFrom: { x: 78, y: 486 },
    zoomBox: { x: 58, y: 400, w: 132, h: 224 },
    shapes: [
      { type: 'tendon', d: 'M136 552 L128 606 L136 608 L144 554 Z' },
      { type: 'belly', d: 'M162 422 C148 448 136 488 134 528 L146 554 C154 518 160 478 166 436 Z' }
    ]
  },
  'extensor-carpi-radialis-longus': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 156, y: 512 },
    arrowFrom: { x: 82, y: 510 },
    zoomBox: { x: 62, y: 432, w: 132, h: 214 },
    shapes: [
      { type: 'tendon', d: 'M144 562 L134 624 L142 626 L152 564 Z' },
      { type: 'belly', d: 'M166 450 C156 480 148 522 142 564 L154 566 C162 526 168 486 174 456 Z' }
    ]
  },
  'extensor-digitorum': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 168, y: 516 },
    arrowFrom: { x: 96, y: 526 },
    zoomBox: { x: 76, y: 438, w: 134, h: 240 },
    shapes: [
      { type: 'tendon', d: 'M158 574 L148 656 L154 656 L164 576 Z' },
      { type: 'tendon', d: 'M166 576 L160 656 L166 656 L172 578 Z' },
      { type: 'belly', d: 'M174 456 C164 488 156 534 154 576 L172 578 C178 538 184 494 184 462 Z' }
    ]
  },
  'extensor-carpi-ulnaris': {
    layer: 'superficial',
    fiberPattern: 'fibers-m25',
    anchor: { x: 178, y: 526 },
    arrowFrom: { x: 242, y: 526 },
    zoomBox: { x: 142, y: 440, w: 120, h: 214 },
    shapes: [
      { type: 'tendon', d: 'M166 578 L160 628 L168 630 L174 580 Z' },
      { type: 'belly', d: 'M186 458 C182 496 176 540 166 580 L178 580 C186 540 192 498 192 462 Z' }
    ]
  },
  'supinator': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 162, y: 486 },
    arrowFrom: { x: 92, y: 484 },
    zoomBox: { x: 72, y: 444, w: 128, h: 88 },
    shapes: [
      { type: 'belly', d: 'M176 462 L150 472 L148 510 L174 504 Z' }
    ]
  },
  'abductor-pollicis-longus': {
    layer: 'deep',
    fiberPattern: 'fibers-55',
    anchor: { x: 144, y: 572 },
    arrowFrom: { x: 72, y: 572 },
    zoomBox: { x: 52, y: 524, w: 124, h: 124 },
    shapes: [
      { type: 'tendon', d: 'M136 592 L120 630 L128 632 L144 594 Z' },
      { type: 'belly', d: 'M160 544 C148 558 138 574 134 594 L146 594 C154 578 162 562 168 548 Z' }
    ]
  },

  // ── Gluteal & Deep Hip Rotators ─────────────────────────────
  'gluteus-maximus': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 256, y: 598 },
    arrowFrom: { x: 168, y: 598 },
    zoomBox: { x: 148, y: 500, w: 168, h: 184 },
    shapes: [
      { type: 'tendon', d: 'M216 588 C206 616 208 648 214 676 L226 672 C222 646 222 618 228 594 Z' },
      { type: 'belly', d: 'M286 534 C258 536 228 554 214 584 C206 614 218 652 246 664 C272 670 294 646 298 614 C298 582 296 556 286 534 Z' }
    ]
  },
  'gluteus-medius': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m25',
    anchor: { x: 244, y: 548 },
    arrowFrom: { x: 166, y: 538 },
    zoomBox: { x: 146, y: 492, w: 152, h: 150 },
    shapes: [
      { type: 'tendon', d: 'M222 598 L216 618 L228 620 L236 600 Z' },
      { type: 'belly', d: 'M278 524 C256 508 226 506 216 528 C210 554 214 582 222 602 L242 598 C258 582 276 558 278 524 Z' }
    ]
  },
  'gluteus-minimus': {
    layer: 'deep',
    fiberPattern: 'fibers-m25',
    anchor: { x: 236, y: 562 },
    arrowFrom: { x: 162, y: 556 },
    zoomBox: { x: 142, y: 516, w: 140, h: 120 },
    shapes: [
      { type: 'tendon', d: 'M224 594 L216 616 L226 616 L234 594 Z' },
      { type: 'belly', d: 'M262 544 C244 532 226 536 220 556 C218 572 220 586 224 596 L242 594 C252 578 260 562 262 544 Z' }
    ]
  },
  'tensor-fasciae-latae': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 212, y: 584 },
    arrowFrom: { x: 142, y: 584 },
    zoomBox: { x: 122, y: 528, w: 132, h: 350 },
    shapes: [
      { type: 'tendon', d: 'M206 626 C202 688 212 770 228 860 L238 858 C222 768 214 686 218 626 Z' },
      { type: 'belly', d: 'M222 548 C210 564 202 594 206 630 L220 626 C224 598 228 570 226 550 Z' }
    ]
  },
  'piriformis': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 256, y: 586 },
    arrowFrom: { x: 174, y: 580 },
    zoomBox: { x: 154, y: 548, w: 150, h: 78 },
    shapes: [
      { type: 'tendon', d: 'M234 592 L216 604 L222 612 L240 600 Z' },
      { type: 'belly', d: 'M284 568 C264 572 246 580 232 592 L238 602 C254 596 272 588 286 584 Z' }
    ]
  },
  'superior-gemellus': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 244, y: 604 },
    arrowFrom: { x: 164, y: 600 },
    zoomBox: { x: 144, y: 576, w: 142, h: 58 },
    shapes: [
      { type: 'belly', d: 'M266 604 L220 604 L220 611 L266 610 Z' }
    ]
  },
  'obturator-internus': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 248, y: 614 },
    arrowFrom: { x: 164, y: 614 },
    zoomBox: { x: 144, y: 588, w: 152, h: 56 },
    shapes: [
      { type: 'tendon', d: 'M234 611 L218 612 L218 619 L236 619 Z' },
      { type: 'belly', d: 'M278 611 L234 611 L234 620 L278 620 Z' }
    ]
  },
  'inferior-gemellus': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 244, y: 625 },
    arrowFrom: { x: 164, y: 626 },
    zoomBox: { x: 144, y: 598, w: 142, h: 56 },
    shapes: [
      { type: 'belly', d: 'M266 622 L220 619 L220 626 L266 630 Z' }
    ]
  },
  'quadratus-femoris': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 248, y: 642 },
    arrowFrom: { x: 166, y: 642 },
    zoomBox: { x: 146, y: 612, w: 142, h: 66 },
    shapes: [
      { type: 'belly', d: 'M266 632 L228 632 L228 654 L266 654 Z' }
    ]
  },

  // ── Posterior Thigh — Hamstrings ────────────────────────────
  'semitendinosus': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 266, y: 722 },
    arrowFrom: { x: 300, y: 722 },
    zoomBox: { x: 230, y: 614, w: 94, h: 286 },
    shapes: [
      { type: 'tendon', d: 'M266 798 L268 880 L276 880 L274 798 Z' },
      { type: 'belly', d: 'M262 636 C254 686 254 748 262 802 L278 800 C282 746 278 686 272 636 Z' }
    ]
  },
  'semimembranosus': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 270, y: 760 },
    arrowFrom: { x: 300, y: 760 },
    zoomBox: { x: 232, y: 618, w: 92, h: 268 },
    shapes: [
      { type: 'tendon', d: 'M262 636 L260 704 L268 704 L270 636 Z' },
      { type: 'belly', d: 'M256 700 C252 754 256 812 264 862 L278 860 C284 810 282 752 276 700 Z' }
    ]
  },
  'biceps-femoris-long': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 238, y: 728 },
    arrowFrom: { x: 158, y: 728 },
    zoomBox: { x: 138, y: 616, w: 148, h: 278 },
    shapes: [
      { type: 'tendon', d: 'M234 806 L232 874 L240 874 L244 806 Z' },
      { type: 'belly', d: 'M260 638 C242 686 230 746 226 810 L246 808 C252 750 260 692 268 640 Z' }
    ]
  },
  'biceps-femoris-short': {
    layer: 'deep',
    fiberPattern: 'fibers-25',
    anchor: { x: 234, y: 790 },
    arrowFrom: { x: 158, y: 790 },
    zoomBox: { x: 138, y: 706, w: 128, h: 186 },
    shapes: [
      { type: 'tendon', d: 'M232 838 L232 874 L240 874 L242 838 Z' },
      { type: 'belly', d: 'M242 728 C230 762 224 802 226 842 L242 840 C246 802 248 764 250 728 Z' }
    ]
  },
  'gracilis': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 288, y: 726 },
    arrowFrom: { x: 300, y: 778 },
    zoomBox: { x: 248, y: 610, w: 76, h: 294 },
    shapes: [
      { type: 'tendon', d: 'M274 840 L268 884 L276 884 L282 842 Z' },
      { type: 'belly', d: 'M292 630 C296 688 292 758 282 842 L274 840 C280 756 284 688 284 632 Z' }
    ]
  },
  'adductor-magnus': {
    layer: 'deep',
    fiberPattern: 'fibers-m25',
    anchor: { x: 276, y: 718 },
    arrowFrom: { x: 300, y: 768 },
    zoomBox: { x: 234, y: 614, w: 90, h: 236 },
    shapes: [
      { type: 'belly', d: 'M268 636 L292 636 C292 694 286 762 278 824 L264 818 C258 756 260 692 268 636 Z' }
    ]
  },

  // ── Posterior Leg — Calf & Deep Flexors ─────────────────────
  'gastrocnemius': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 256, y: 922 },
    arrowFrom: { x: 168, y: 922 },
    zoomBox: { x: 148, y: 822, w: 152, h: 320 },
    shapes: [
      { type: 'tendon', d: 'M246 994 L250 1114 L262 1114 L268 994 Z' },
      { type: 'belly', d: 'M240 848 C222 878 218 938 232 982 C240 996 248 996 254 980 C254 934 252 886 246 848 Z' },
      { type: 'belly', d: 'M268 848 C282 882 288 942 276 986 C268 998 258 998 254 980 C254 934 258 886 268 848 Z' }
    ]
  },
  'soleus': {
    layer: 'intermediate',
    fiberPattern: 'fibers-0',
    anchor: { x: 256, y: 964 },
    arrowFrom: { x: 170, y: 964 },
    zoomBox: { x: 150, y: 862, w: 148, h: 274 },
    shapes: [
      { type: 'tendon', d: 'M246 1028 L250 1114 L262 1114 L266 1028 Z' },
      { type: 'belly', d: 'M234 888 C222 930 226 992 240 1032 L272 1030 C282 990 282 932 270 892 Z' }
    ]
  },
  'plantaris': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m25',
    anchor: { x: 244, y: 866 },
    arrowFrom: { x: 164, y: 862 },
    zoomBox: { x: 144, y: 822, w: 142, h: 312 },
    shapes: [
      { type: 'tendon', d: 'M248 892 L262 1112 L266 1112 L252 892 Z' },
      { type: 'belly', d: 'M236 842 L248 844 L252 892 L242 892 Z' }
    ]
  },
  'popliteus': {
    layer: 'deep',
    fiberPattern: 'fibers-55',
    anchor: { x: 254, y: 868 },
    arrowFrom: { x: 170, y: 868 },
    zoomBox: { x: 150, y: 826, w: 138, h: 86 },
    shapes: [
      { type: 'belly', d: 'M234 848 L244 848 L272 886 L256 894 Z' }
    ]
  },
  'tibialis-posterior': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 252, y: 958 },
    arrowFrom: { x: 170, y: 958 },
    zoomBox: { x: 150, y: 878, w: 142, h: 256 },
    shapes: [
      { type: 'tendon', d: 'M252 1030 L270 1102 L276 1100 L260 1028 Z' },
      { type: 'belly', d: 'M244 900 L260 902 L262 1032 L244 1030 Z' }
    ]
  },
  'flexor-digitorum-longus': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 266, y: 966 },
    arrowFrom: { x: 300, y: 966 },
    zoomBox: { x: 230, y: 882, w: 94, h: 250 },
    shapes: [
      { type: 'tendon', d: 'M262 1036 L274 1104 L280 1102 L270 1034 Z' },
      { type: 'belly', d: 'M258 906 L272 908 L272 1038 L258 1036 Z' }
    ]
  },
  'flexor-hallucis-longus': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 238, y: 974 },
    arrowFrom: { x: 162, y: 974 },
    zoomBox: { x: 142, y: 896, w: 132, h: 242 },
    shapes: [
      { type: 'tendon', d: 'M236 1044 L264 1110 L270 1108 L244 1042 Z' },
      { type: 'belly', d: 'M232 918 L246 918 L246 1046 L232 1044 Z' }
    ]
  },
  'fibularis-longus': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 226, y: 946 },
    arrowFrom: { x: 156, y: 946 },
    zoomBox: { x: 136, y: 862, w: 120, h: 274 },
    shapes: [
      { type: 'tendon', d: 'M226 1012 L232 1094 L240 1114 L246 1112 L236 1092 L232 1012 Z' },
      { type: 'belly', d: 'M226 884 C218 916 218 970 224 1014 L234 1012 C234 964 234 918 234 886 Z' }
    ]
  }
};
