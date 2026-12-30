window.Anatoma = window.Anatoma || {};

// Canonical viewer-left half (x <= 300). Mirrored cleanly onto right half by renderer.
// Every zoomBox encloses BOTH the muscle belly/tendons AND arrowFrom with generous padding.
window.Anatoma.PATHS_ANTERIOR = {
  // ── Head & Neck ─────────────────────────────────────────────
  'temporalis': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 266, y: 98 },
    arrowFrom: { x: 205, y: 80 },
    zoomBox: { x: 185, y: 55, w: 125, h: 115 },
    shapes: [
      { type: 'tendon', d: 'M262 118 L266 136 L272 132 L270 116 Z' },
      { type: 'belly', d: 'M278 72 C264 76 256 94 258 112 C260 118 267 121 273 116 C276 104 281 86 278 72 Z' }
    ]
  },
  'masseter': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 271, y: 146 },
    arrowFrom: { x: 206, y: 146 },
    zoomBox: { x: 186, y: 110, w: 118, h: 80 },
    shapes: [
      { type: 'belly', d: 'M263 130 L277 132 L281 162 L267 162 Z' }
    ]
  },
  'zygomaticus-major': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 280, y: 138 },
    arrowFrom: { x: 215, y: 118 },
    zoomBox: { x: 195, y: 98, w: 122, h: 78 },
    shapes: [
      { type: 'belly', d: 'M269 125 C276 131 285 140 291 149 L286 153 C279 144 271 135 266 129 Z' }
    ]
  },
  'sternocleidomastoid': {
    layer: 'superficial',
    fiberPattern: 'fibers-m25',
    anchor: { x: 278, y: 202 },
    arrowFrom: { x: 210, y: 190 },
    zoomBox: { x: 190, y: 136, w: 132, h: 135 },
    shapes: [
      { type: 'tendon', d: 'M293 238 L299 246 L289 249 L282 241 Z' },
      { type: 'belly', d: 'M261 154 C269 178 279 208 294 240 L282 244 C268 214 260 184 256 158 Z' }
    ]
  },
  'scalenes': {
    layer: 'deep',
    fiberPattern: 'fibers-25',
    anchor: { x: 264, y: 214 },
    arrowFrom: { x: 204, y: 214 },
    zoomBox: { x: 184, y: 170, w: 120, h: 108 },
    shapes: [
      { type: 'belly', d: 'M278 188 L286 190 L271 236 L258 238 C264 220 272 204 278 188 Z' },
      { type: 'belly', d: 'M274 192 C264 208 254 226 246 244 L257 245 C265 228 274 210 280 196 Z' }
    ]
  },
  'trapezius': {
    layer: 'superficial',
    fiberPattern: 'fibers-55',
    anchor: { x: 242, y: 224 },
    arrowFrom: { x: 178, y: 198 },
    zoomBox: { x: 158, y: 172, w: 128, h: 95 },
    shapes: [
      { type: 'belly', d: 'M269 194 C262 212 242 224 214 236 L216 243 C244 235 264 226 276 208 Z' }
    ]
  },

  // ── Chest & Abdomen ─────────────────────────────────────────
  'pectoralis-major': {
    layer: 'superficial',
    fiberPattern: 'fibers-80',
    anchor: { x: 256, y: 292 },
    arrowFrom: { x: 186, y: 260 },
    zoomBox: { x: 165, y: 222, w: 155, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M216 290 L196 298 L198 308 L220 302 Z' },
      { type: 'belly', d: 'M294 247 C276 244 252 243 238 249 C226 266 218 286 206 296 L212 311 C228 318 246 336 274 342 C286 344 294 338 296 322 Z' }
    ]
  },
  'pectoralis-minor': {
    layer: 'deep',
    fiberPattern: 'fibers-55',
    anchor: { x: 246, y: 294 },
    arrowFrom: { x: 174, y: 292 },
    zoomBox: { x: 154, y: 238, w: 138, h: 132 },
    shapes: [
      { type: 'tendon', d: 'M228 258 L220 264 L228 274 L236 268 Z' },
      { type: 'belly', d: 'M228 264 C242 276 258 292 270 306 L264 316 C252 310 236 298 228 284 Z' },
      { type: 'belly', d: 'M228 270 C240 290 256 314 268 332 L258 336 C244 322 232 300 226 276 Z' }
    ]
  },
  'serratus-anterior': {
    layer: 'deep',
    fiberPattern: 'fibers-55',
    anchor: { x: 229, y: 348 },
    arrowFrom: { x: 162, y: 348 },
    zoomBox: { x: 142, y: 274, w: 128, h: 145 },
    shapes: [
      { type: 'belly', d: 'M222 304 C232 306 242 310 246 316 C236 320 226 318 220 314 Z' },
      { type: 'belly', d: 'M220 319 C232 322 243 326 246 333 C234 337 224 335 218 330 Z' },
      { type: 'belly', d: 'M219 336 C232 340 243 344 246 352 C234 355 224 353 219 348 Z' },
      { type: 'belly', d: 'M221 353 C234 357 244 362 247 369 C236 373 226 370 222 365 Z' },
      { type: 'belly', d: 'M224 370 C236 375 246 380 248 386 C237 390 228 387 224 382 Z' }
    ]
  },
  'rectus-abdominis': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 282, y: 432 },
    arrowFrom: { x: 205, y: 432 },
    zoomBox: { x: 185, y: 332, w: 132, h: 295 },
    shapes: [
      { type: 'tendon', d: 'M297 352 L300 352 L300 606 L296 606 Z' },
      { type: 'belly', d: 'M264 352 L296 352 L296 392 L263 392 Z' },
      { type: 'belly', d: 'M264 398 L296 398 L296 440 L265 440 Z' },
      { type: 'belly', d: 'M266 446 L296 446 L296 492 L268 492 Z' },
      { type: 'belly', d: 'M270 498 L296 498 L296 594 C290 606 286 606 280 598 C274 566 270 532 270 498 Z' }
    ]
  },
  'external-oblique': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 244, y: 446 },
    arrowFrom: { x: 170, y: 446 },
    zoomBox: { x: 150, y: 338, w: 145, h: 245 },
    shapes: [
      { type: 'tendon', d: 'M264 398 L268 512 L248 536 L236 520 Z' },
      { type: 'belly', d: 'M222 362 C236 368 252 378 264 390 L264 510 C252 522 238 530 226 522 C222 486 226 444 224 408 C222 390 220 374 222 362 Z' }
    ]
  },
  'internal-oblique': {
    layer: 'intermediate',
    fiberPattern: 'fibers-55',
    anchor: { x: 246, y: 472 },
    arrowFrom: { x: 172, y: 472 },
    zoomBox: { x: 152, y: 378, w: 135, h: 178 },
    shapes: [
      { type: 'belly', d: 'M224 404 C240 400 256 404 266 416 L267 526 C252 530 236 528 226 518 C224 480 226 438 224 404 Z' }
    ]
  },
  'transversus-abdominis': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 250, y: 468 },
    arrowFrom: { x: 174, y: 492 },
    zoomBox: { x: 154, y: 388, w: 145, h: 168 },
    shapes: [
      { type: 'tendon', d: 'M266 414 L276 414 L276 524 L266 524 Z' },
      { type: 'belly', d: 'M228 414 L266 414 L266 522 L230 518 C227 488 229 448 228 414 Z' }
    ]
  },

  // ── Shoulder & Upper Arm ────────────────────────────────────
  'deltoid': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 196, y: 286 },
    arrowFrom: { x: 120, y: 274 },
    zoomBox: { x: 100, y: 222, w: 148, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M184 342 L192 356 L198 342 Z' },
      { type: 'belly', d: 'M228 244 C206 244 182 252 174 274 C168 294 176 322 186 346 L196 344 C204 322 214 292 222 274 C228 260 232 250 228 244 Z' }
    ]
  },
  'subscapularis': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 230, y: 284 },
    arrowFrom: { x: 154, y: 280 },
    zoomBox: { x: 134, y: 234, w: 140, h: 138 },
    shapes: [
      { type: 'tendon', d: 'M216 266 L198 268 L200 280 L218 278 Z' },
      { type: 'belly', d: 'M248 256 C234 258 220 262 214 272 C216 296 226 326 242 346 C250 326 254 292 248 256 Z' }
    ]
  },
  'biceps-brachii': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 185, y: 378 },
    arrowFrom: { x: 112, y: 372 },
    zoomBox: { x: 92, y: 244, w: 146, h: 242 },
    shapes: [
      { type: 'tendon', d: 'M198 266 L192 318 L198 318 L206 270 Z' },
      { type: 'tendon', d: 'M218 264 L204 316 L210 318 L224 268 Z' },
      { type: 'tendon', d: 'M174 432 L162 464 L178 468 L196 476 L200 464 L182 430 Z' },
      { type: 'belly', d: 'M189 314 C174 338 168 388 172 434 C180 436 190 434 196 426 C204 390 208 346 206 318 C200 312 194 310 189 314 Z' }
    ]
  },
  'brachialis': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 179, y: 404 },
    arrowFrom: { x: 108, y: 404 },
    zoomBox: { x: 88, y: 332, w: 132, h: 158 },
    shapes: [
      { type: 'tendon', d: 'M171 446 L176 468 L186 466 L184 446 Z' },
      { type: 'belly', d: 'M172 356 C164 382 162 418 168 448 L192 446 C198 418 198 382 192 358 Z' }
    ]
  },
  'coracobrachialis': {
    layer: 'deep',
    fiberPattern: 'fibers-m25',
    anchor: { x: 208, y: 336 },
    arrowFrom: { x: 140, y: 336 },
    zoomBox: { x: 120, y: 244, w: 124, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M218 264 L211 294 L218 296 L225 266 Z' },
      { type: 'belly', d: 'M211 294 C205 320 198 348 192 372 L202 374 C210 350 218 320 220 296 Z' }
    ]
  },

  // ── Anterior Forearm — Flexors (Reference Plate 2) ──────────
  'brachioradialis': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 152, y: 492 },
    arrowFrom: { x: 78, y: 486 },
    zoomBox: { x: 58, y: 398, w: 134, h: 228 },
    shapes: [
      { type: 'tendon', d: 'M135 554 L126 608 L134 610 L144 556 Z' },
      { type: 'belly', d: 'M162 418 C150 442 138 480 134 522 C133 538 134 550 138 558 L150 554 C156 520 162 478 168 432 Z' }
    ]
  },
  'pronator-teres': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 168, y: 482 },
    arrowFrom: { x: 96, y: 468 },
    zoomBox: { x: 76, y: 432, w: 132, h: 112 },
    shapes: [
      { type: 'belly', d: 'M184 452 C172 466 158 492 146 516 L156 522 C168 504 182 478 190 462 Z' }
    ]
  },
  'flexor-carpi-radialis': {
    layer: 'superficial',
    fiberPattern: 'fibers-25',
    anchor: { x: 166, y: 516 },
    arrowFrom: { x: 90, y: 522 },
    zoomBox: { x: 70, y: 436, w: 140, h: 215 },
    shapes: [
      { type: 'tendon', d: 'M148 564 L138 628 L145 630 L156 566 Z' },
      { type: 'belly', d: 'M184 454 C172 478 158 518 148 566 L160 568 C170 534 182 492 190 462 Z' }
    ]
  },
  'palmaris-longus': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 174, y: 506 },
    arrowFrom: { x: 102, y: 506 },
    zoomBox: { x: 82, y: 436, w: 128, h: 222 },
    shapes: [
      { type: 'tendon', d: 'M162 548 L149 634 L155 636 L168 550 Z' },
      { type: 'belly', d: 'M186 455 C176 476 168 512 162 550 L170 552 C178 520 186 484 192 462 Z' }
    ]
  },
  'flexor-carpi-ulnaris': {
    layer: 'superficial',
    fiberPattern: 'fibers-m25',
    anchor: { x: 178, y: 526 },
    arrowFrom: { x: 242, y: 524 },
    zoomBox: { x: 142, y: 438, w: 120, h: 215 },
    shapes: [
      { type: 'tendon', d: 'M168 574 L158 628 L166 630 L176 576 Z' },
      { type: 'belly', d: 'M192 456 C188 492 184 536 176 578 L166 576 C172 534 178 492 186 462 Z' }
    ]
  },
  'flexor-digitorum-superficialis': {
    layer: 'intermediate',
    fiberPattern: 'fibers-0',
    anchor: { x: 162, y: 540 },
    arrowFrom: { x: 86, y: 548 },
    zoomBox: { x: 66, y: 440, w: 145, h: 242 },
    shapes: [
      { type: 'tendon', d: 'M148 588 L138 660 L144 662 L154 590 Z' },
      { type: 'tendon', d: 'M158 588 L154 662 L160 662 L164 590 Z' },
      { type: 'belly', d: 'M186 458 C166 486 150 536 146 590 L172 590 C180 546 188 498 190 462 Z' }
    ]
  },
  'flexor-digitorum-profundus': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 166, y: 548 },
    arrowFrom: { x: 238, y: 554 },
    zoomBox: { x: 132, y: 454, w: 126, h: 230 },
    shapes: [
      { type: 'tendon', d: 'M156 592 L148 666 L154 666 L162 592 Z' },
      { type: 'belly', d: 'M182 474 C168 506 158 546 152 592 L172 594 C178 552 184 510 186 476 Z' }
    ]
  },
  'flexor-pollicis-longus': {
    layer: 'deep',
    fiberPattern: 'fibers-25',
    anchor: { x: 148, y: 552 },
    arrowFrom: { x: 74, y: 562 },
    zoomBox: { x: 54, y: 472, w: 122, h: 208 },
    shapes: [
      { type: 'tendon', d: 'M138 588 L120 656 L126 658 L144 590 Z' },
      { type: 'belly', d: 'M158 496 C148 522 140 554 136 590 L152 590 C158 558 164 526 168 498 Z' }
    ]
  },
  'pronator-quadratus': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 148, y: 598 },
    arrowFrom: { x: 76, y: 598 },
    zoomBox: { x: 56, y: 558, w: 124, h: 80 },
    shapes: [
      { type: 'belly', d: 'M134 584 L162 586 L160 610 L132 608 Z' }
    ]
  },
  'abductor-pollicis-longus': {
    layer: 'deep',
    fiberPattern: 'fibers-55',
    anchor: { x: 132, y: 590 },
    arrowFrom: { x: 64, y: 584 },
    zoomBox: { x: 44, y: 538, w: 112, h: 112 },
    shapes: [
      { type: 'tendon', d: 'M129 600 L118 628 L124 630 L134 602 Z' },
      { type: 'belly', d: 'M144 560 C136 572 130 586 126 602 L134 604 C139 590 144 576 150 564 Z' }
    ]
  },

  // ── Hip & Anterior Thigh ────────────────────────────────────
  'tensor-fasciae-latae': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 214, y: 582 },
    arrowFrom: { x: 146, y: 582 },
    zoomBox: { x: 126, y: 525, w: 128, h: 350 },
    shapes: [
      { type: 'tendon', d: 'M206 624 C202 686 212 768 228 860 L238 858 C222 768 214 686 218 624 Z' },
      { type: 'belly', d: 'M224 544 C212 560 202 590 206 628 L222 624 C228 594 232 564 232 548 Z' }
    ]
  },
  'sartorius': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 256, y: 716 },
    arrowFrom: { x: 170, y: 696 },
    zoomBox: { x: 150, y: 524, w: 150, h: 382 },
    shapes: [
      { type: 'tendon', d: 'M270 854 L264 888 L272 888 L278 856 Z' },
      { type: 'belly', d: 'M224 544 C232 612 246 706 266 806 C270 828 272 846 270 858 L279 856 C278 838 276 818 272 798 C256 702 244 612 234 548 Z' }
    ]
  },
  'psoas-major': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m25',
    anchor: { x: 268, y: 518 },
    arrowFrom: { x: 194, y: 518 },
    zoomBox: { x: 174, y: 416, w: 132, h: 245 },
    shapes: [
      { type: 'tendon', d: 'M260 604 L250 638 L258 640 L268 606 Z' },
      { type: 'belly', d: 'M280 432 C272 478 264 538 258 606 L272 606 C278 542 286 482 288 434 Z' }
    ]
  },
  'iliacus': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m25',
    anchor: { x: 244, y: 546 },
    arrowFrom: { x: 172, y: 546 },
    zoomBox: { x: 152, y: 492, w: 130, h: 168 },
    shapes: [
      { type: 'tendon', d: 'M246 594 L249 634 L257 634 L256 594 Z' },
      { type: 'belly', d: 'M228 514 C244 514 260 520 266 534 C264 562 258 584 252 598 L242 594 C232 572 222 544 228 514 Z' }
    ]
  },
  'rectus-femoris': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 242, y: 716 },
    arrowFrom: { x: 154, y: 724 },
    zoomBox: { x: 134, y: 554, w: 148, h: 356 },
    shapes: [
      { type: 'tendon', d: 'M240 818 L248 886 L262 886 L264 818 Z' },
      { type: 'belly', d: 'M234 574 C222 618 220 698 228 784 C232 806 238 820 248 824 C258 820 262 804 264 780 C266 696 258 616 244 574 Z' }
    ]
  },
  'vastus-lateralis': {
    layer: 'intermediate',
    fiberPattern: 'fibers-25',
    anchor: { x: 222, y: 728 },
    arrowFrom: { x: 142, y: 742 },
    zoomBox: { x: 122, y: 590, w: 148, h: 298 },
    shapes: [
      { type: 'tendon', d: 'M224 814 L238 860 L250 858 L240 810 Z' },
      { type: 'belly', d: 'M216 616 C202 664 202 742 216 806 C220 820 232 824 238 814 C244 762 242 686 232 620 Z' }
    ]
  },
  'vastus-medialis': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m25',
    anchor: { x: 268, y: 786 },
    arrowFrom: { x: 300, y: 786 },
    zoomBox: { x: 230, y: 650, w: 94, h: 235 },
    shapes: [
      { type: 'tendon', d: 'M264 826 L256 860 L266 860 L276 828 Z' },
      { type: 'belly', d: 'M258 688 C264 720 268 758 260 798 C258 816 266 832 276 828 C286 808 286 762 278 720 C272 696 264 682 258 688 Z' }
    ]
  },
  'vastus-intermedius': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 244, y: 724 },
    arrowFrom: { x: 158, y: 752 },
    zoomBox: { x: 138, y: 618, w: 142, h: 268 },
    shapes: [
      { type: 'tendon', d: 'M242 822 L248 860 L262 860 L260 820 Z' },
      { type: 'belly', d: 'M232 642 C226 692 228 764 236 822 L262 820 C264 762 258 692 250 644 Z' }
    ]
  },

  // ── Medial Thigh ────────────────────────────────────────────
  'pectineus': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 268, y: 632 },
    arrowFrom: { x: 300, y: 632 },
    zoomBox: { x: 232, y: 586, w: 90, h: 98 },
    shapes: [
      { type: 'belly', d: 'M268 606 L286 608 L268 662 L252 652 Z' }
    ]
  },
  'adductor-longus': {
    layer: 'superficial',
    fiberPattern: 'fibers-m55',
    anchor: { x: 274, y: 682 },
    arrowFrom: { x: 300, y: 682 },
    zoomBox: { x: 238, y: 594, w: 86, h: 176 },
    shapes: [
      { type: 'belly', d: 'M286 616 L296 620 C290 666 278 712 262 752 L254 742 C264 698 276 654 286 616 Z' }
    ]
  },
  'adductor-brevis': {
    layer: 'intermediate',
    fiberPattern: 'fibers-m55',
    anchor: { x: 274, y: 660 },
    arrowFrom: { x: 300, y: 660 },
    zoomBox: { x: 236, y: 602, w: 86, h: 120 },
    shapes: [
      { type: 'belly', d: 'M282 622 L294 628 C286 658 274 686 258 706 L252 694 C264 670 274 644 282 622 Z' }
    ]
  },
  'adductor-magnus': {
    layer: 'deep',
    fiberPattern: 'fibers-m25',
    anchor: { x: 276, y: 742 },
    arrowFrom: { x: 300, y: 786 },
    zoomBox: { x: 234, y: 612, w: 90, h: 248 },
    shapes: [
      { type: 'tendon', d: 'M270 818 L272 840 L278 838 L276 816 Z' },
      { type: 'belly', d: 'M268 634 L294 636 C294 696 286 762 276 822 L262 818 C258 756 260 692 268 634 Z' }
    ]
  },
  'gracilis': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 288, y: 726 },
    arrowFrom: { x: 300, y: 778 },
    zoomBox: { x: 248, y: 608, w: 76, h: 300 },
    shapes: [
      { type: 'tendon', d: 'M274 842 L266 888 L274 888 L282 844 Z' },
      { type: 'belly', d: 'M292 626 C298 684 294 756 282 844 L274 842 C280 756 284 686 284 628 Z' }
    ]
  },
  'obturator-externus': {
    layer: 'deep',
    fiberPattern: 'fibers-80',
    anchor: { x: 266, y: 620 },
    arrowFrom: { x: 300, y: 618 },
    zoomBox: { x: 222, y: 590, w: 100, h: 66 },
    shapes: [
      { type: 'tendon', d: 'M252 614 L236 618 L238 626 L254 622 Z' },
      { type: 'belly', d: 'M280 612 C270 612 258 614 250 618 C252 628 264 632 278 630 Z' }
    ]
  },

  // ── Anterior & Lateral Leg ──────────────────────────────────
  'tibialis-anterior': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 248, y: 946 },
    arrowFrom: { x: 174, y: 938 },
    zoomBox: { x: 154, y: 862, w: 138, h: 292 },
    shapes: [
      { type: 'tendon', d: 'M246 1020 L256 1118 L264 1118 L254 1020 Z' },
      { type: 'belly', d: 'M246 882 C238 914 236 968 242 1024 L256 1020 C260 968 258 914 256 882 Z' }
    ]
  },
  'extensor-hallucis-longus': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 244, y: 1002 },
    arrowFrom: { x: 170, y: 1002 },
    zoomBox: { x: 150, y: 928, w: 138, h: 234 },
    shapes: [
      { type: 'tendon', d: 'M242 1044 L258 1138 L265 1138 L249 1044 Z' },
      { type: 'belly', d: 'M238 948 C236 984 238 1018 241 1046 L250 1044 C252 1016 250 982 246 950 Z' }
    ]
  },
  'extensor-digitorum-longus': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 236, y: 958 },
    arrowFrom: { x: 164, y: 960 },
    zoomBox: { x: 144, y: 864, w: 134, h: 296 },
    shapes: [
      { type: 'tendon', d: 'M236 1034 L240 1106 L252 1140 L256 1138 L244 1106 L236 1138 L230 1136 L238 1106 L242 1034 Z' },
      { type: 'belly', d: 'M232 882 C226 916 226 978 232 1038 L244 1036 C246 976 244 918 242 884 Z' }
    ]
  },
  'fibularis-tertius': {
    layer: 'deep',
    fiberPattern: 'fibers-25',
    anchor: { x: 234, y: 1038 },
    arrowFrom: { x: 164, y: 1038 },
    zoomBox: { x: 144, y: 992, w: 118, h: 158 },
    shapes: [
      { type: 'tendon', d: 'M231 1068 L224 1118 L230 1120 L237 1068 Z' },
      { type: 'belly', d: 'M230 1014 C228 1034 228 1054 230 1070 L240 1068 C240 1052 240 1034 238 1014 Z' }
    ]
  },
  'fibularis-longus': {
    layer: 'superficial',
    fiberPattern: 'fibers-0',
    anchor: { x: 226, y: 944 },
    arrowFrom: { x: 156, y: 944 },
    zoomBox: { x: 136, y: 860, w: 120, h: 278 },
    shapes: [
      { type: 'tendon', d: 'M226 1012 L232 1094 L240 1116 L246 1114 L236 1092 L232 1012 Z' },
      { type: 'belly', d: 'M226 882 C218 914 218 968 224 1014 L234 1012 C234 964 234 916 234 884 Z' }
    ]
  },
  'fibularis-brevis': {
    layer: 'deep',
    fiberPattern: 'fibers-0',
    anchor: { x: 227, y: 1020 },
    arrowFrom: { x: 156, y: 1020 },
    zoomBox: { x: 136, y: 954, w: 120, h: 186 },
    shapes: [
      { type: 'tendon', d: 'M226 1064 L228 1106 L222 1120 L228 1122 L234 1104 L232 1064 Z' },
      { type: 'belly', d: 'M224 976 C220 1006 220 1038 224 1066 L234 1064 C234 1036 234 1006 232 978 Z' }
    ]
  }
};
