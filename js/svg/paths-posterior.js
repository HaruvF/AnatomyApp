window.Anatoma = window.Anatoma || {};

// Canonical viewer-left half (x <= 300). Mirrored cleanly onto right half by renderer.
// Redesigned for anatomical accuracy (correct lateral epicondyle extensor origins, sculpted
// Trapezius/Latissimus/Triceps/Gluteals/Hamstrings/Gastrocnemius-Soleus/deep flexors,
// cylindrical tones 1–6, alternating neighbor contrast, surfaceVisible & cutawayHide flags).
window.Anatoma.PATHS_POSTERIOR = {
  // ── Head, Occiput & Neck ────────────────────────────────────
  'occipitofrontalis-occipitalis': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 280, y: 118 },
    arrowFrom: { x: 214, y: 108 },
    zoomBox: { x: 194, y: 50, w: 120, h: 106 },
    shapes: [
      { type: 'tendon', d: 'M300 58 C278 58 262 76 260 106 C272 104 286 104 300 106 Z' },
      { type: 'belly', d: 'M263 105 C262 116 264 128 272 134 C282 134 292 132 298 126 C298 118 296 108 294 104 C282 103 272 104 263 105 Z' }
    ]
  },
  'splenius-capitis': {
    layer: 'deep',
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 278, y: 186 },
    arrowFrom: { x: 212, y: 176 },
    zoomBox: { x: 192, y: 132, w: 128, h: 132 },
    shapes: [
      { type: 'belly', d: 'M264 146 C270 142 276 144 280 154 C287 180 293 206 297 236 C292 241 285 242 281 236 C274 210 266 182 260 156 C260 150 261 147 264 146 Z' }
    ]
  },
  'levator-scapulae': {
    layer: 'intermediate',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 263, y: 222 },
    arrowFrom: { x: 192, y: 204 },
    zoomBox: { x: 172, y: 168, w: 128, h: 108 },
    shapes: [
      { type: 'belly', d: 'M276 186 C281 186 283 190 280 198 C272 218 263 236 254 252 C249 255 244 252 245 246 C252 226 264 204 276 186 Z' }
    ]
  },

  // ── Upper & Lower Back ──────────────────────────────────────
  'trapezius': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    anchor: { x: 266, y: 256 },
    arrowFrom: { x: 186, y: 194 },
    zoomBox: { x: 166, y: 122, w: 152, h: 318 },
    shapes: [
      // Full classic diamond-half Trapezius spanning occiput -> acromion/scapular spine -> T12
      { type: 'belly', d: 'M299 138 C288 158 274 188 260 212 C242 226 220 236 196 244 C194 251 200 256 212 258 C230 262 244 268 254 275 C262 308 276 362 298 414 C299 340 299 230 299 138 Z' },
      // Diamond C7–T1 aponeurosis & thin midline ligamentum nuchae
      { type: 'tendon', d: 'M299 144 C296 172 296 202 294 222 C288 232 280 238 272 242 C282 246 290 252 294 262 C296 286 297 338 299 412 Z' }
    ]
  },
  'rhomboids': {
    layer: 'intermediate',
    tone: 2,
    gradDir: 'h',
    fiberPattern: 'fibers-m55',
    anchor: { x: 274, y: 298 },
    arrowFrom: { x: 196, y: 296 },
    zoomBox: { x: 176, y: 230, w: 140, h: 138 },
    shapes: [
      // Rhomboid Minor (C7–T1 to root of spine)
      { type: 'belly', d: 'M297 248 C297 254 297 262 297 268 C282 276 268 282 253 289 C250 284 250 276 253 270 C268 262 282 254 297 248 Z' },
      // Rhomboid Major (T2–T5 to medial border down to inferior angle)
      { type: 'belly', d: 'M297 274 C297 288 297 308 297 322 C282 332 266 340 248 349 C244 342 246 318 252 296 C268 288 282 281 297 274 Z' }
    ]
  },
  'erector-spinae': {
    layer: 'deep',
    tone: 4,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 276, y: 406 },
    arrowFrom: { x: 198, y: 406 },
    zoomBox: { x: 178, y: 232, w: 138, h: 316 },
    shapes: [
      // Iliocostalis (lateral column)
      { type: 'belly', d: 'M269 278 C275 278 278 284 277 316 C276 376 274 446 273 516 C266 520 261 516 262 496 C263 422 265 344 269 278 Z' },
      // Longissimus & Spinalis (medial column)
      { type: 'belly', d: 'M280 248 C288 248 294 252 294 268 C295 346 294 434 292 522 C285 524 277 522 276 512 C275 428 276 334 280 248 Z' }
    ]
  },
  'latissimus-dorsi': {
    layer: 'superficial',
    tone: 3,
    gradDir: 'h',
    fiberPattern: 'fibers-m55',
    anchor: { x: 248, y: 408 },
    arrowFrom: { x: 162, y: 404 },
    zoomBox: { x: 142, y: 280, w: 176, h: 268 },
    shapes: [
      // Broad sweeping belly wrapping inferior scapula into posterior axillary fold
      { type: 'belly', d: 'M296 364 C272 356 248 346 232 332 C222 322 214 310 206 300 C203 306 205 316 210 328 C218 354 224 398 224 442 C224 468 226 490 228 506 C242 518 268 524 296 524 Z' },
      // Glistening diamond thoracolumbar fascia / aponeurosis
      { type: 'tendon', d: 'M296 392 C282 418 266 452 248 492 C242 504 240 512 244 518 C262 522 280 524 296 524 Z' }
    ]
  },

  // ── Shoulder & Rotator Cuff ─────────────────────────────────
  'deltoid': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 196, y: 292 },
    arrowFrom: { x: 118, y: 282 },
    zoomBox: { x: 98, y: 224, w: 166, h: 156 },
    shapes: [
      // Posterior & acromial Deltoid sweeping from scapular spine to deltoid tuberosity
      { type: 'belly', d: 'M244 268 C228 256 212 246 196 246 C181 252 172 268 172 292 C173 314 179 334 185 349 C189 352 194 351 196 344 C205 318 222 290 244 274 C247 271 247 269 244 268 Z' },
      { type: 'tendon', d: 'M185 344 L190 360 L195 344 Z' }
    ]
  },
  'supraspinatus': {
    layer: 'deep',
    tone: 5,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 232, y: 256 },
    arrowFrom: { x: 158, y: 238 },
    zoomBox: { x: 138, y: 214, w: 136, h: 72 },
    shapes: [
      { type: 'tendon', d: 'M210 250 C202 252 196 256 194 262 C200 265 208 264 214 260 Z' },
      { type: 'belly', d: 'M252 244 C238 242 222 245 208 251 C206 256 208 261 214 262 C228 264 242 264 252 260 C255 254 255 248 252 244 Z' }
    ]
  },
  'infraspinatus': {
    layer: 'intermediate',
    tone: 5,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    surfaceVisible: true,
    anchor: { x: 236, y: 294 },
    arrowFrom: { x: 158, y: 290 },
    zoomBox: { x: 138, y: 248, w: 138, h: 102 },
    shapes: [
      { type: 'tendon', d: 'M210 274 C202 272 196 270 194 276 C198 282 206 284 214 284 Z' },
      { type: 'belly', d: 'M252 274 C238 270 222 271 210 276 C210 294 220 314 236 326 C246 318 254 298 252 274 Z' }
    ]
  },
  'teres-minor': {
    layer: 'intermediate',
    tone: 6,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    surfaceVisible: true,
    anchor: { x: 224, y: 308 },
    arrowFrom: { x: 146, y: 312 },
    zoomBox: { x: 126, y: 266, w: 138, h: 82 },
    shapes: [
      { type: 'belly', d: 'M238 321 C224 310 210 296 200 282 C196 285 196 291 200 296 C212 308 224 320 234 328 C239 329 241 325 238 321 Z' }
    ]
  },
  'teres-major': {
    layer: 'intermediate',
    tone: 4,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    surfaceVisible: true,
    anchor: { x: 228, y: 334 },
    arrowFrom: { x: 148, y: 338 },
    zoomBox: { x: 128, y: 280, w: 144, h: 98 },
    shapes: [
      { type: 'belly', d: 'M246 350 C230 336 212 318 196 302 C195 296 198 292 204 294 C222 306 238 320 250 336 C252 342 250 348 246 350 Z' }
    ]
  },

  // ── Posterior Upper Arm (Multi-Head Triceps + Horseshoe Aponeurosis) ─
  'triceps-brachii': {
    layer: 'superficial',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 184, y: 378 },
    arrowFrom: { x: 112, y: 374 },
    zoomBox: { x: 92, y: 282, w: 136, h: 204 },
    shapes: [
      // Long Head (medial)
      { type: 'belly', d: 'M200 304 C205 304 208 316 205 344 C202 374 196 398 188 418 C184 420 180 416 180 408 C182 372 188 332 200 304 Z' },
      // Lateral Head (distinct outer bulge)
      { type: 'belly', d: 'M186 312 C174 334 166 368 167 408 C168 418 174 420 179 414 C182 384 186 346 190 318 C190 312 188 310 186 312 Z' },
      // Classic horseshoe Triceps aponeurosis -> Olecranon
      { type: 'tendon', d: 'M169 406 C176 392 185 392 190 410 C186 432 182 450 178 462 C173 464 168 462 167 456 C166 438 166 420 169 406 Z' }
    ]
  },

  // ── Posterior Forearm — Extensors (Proper LATERAL Epicondyle Origins!) ─
  'brachioradialis': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 148, y: 492 },
    arrowFrom: { x: 76, y: 486 },
    zoomBox: { x: 56, y: 400, w: 132, h: 224 },
    shapes: [
      { type: 'tendon', d: 'M135 552 C131 574 128 594 126 608 L132 610 C136 594 140 572 143 554 Z' },
      { type: 'belly', d: 'M162 420 C148 446 136 486 133 526 C132 542 134 552 139 556 C144 554 147 542 150 520 C156 486 162 454 166 430 C166 422 164 418 162 420 Z' }
    ]
  },
  'extensor-carpi-radialis-longus': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 154, y: 508 },
    arrowFrom: { x: 80, y: 510 },
    zoomBox: { x: 60, y: 430, w: 132, h: 214 },
    shapes: [
      { type: 'tendon', d: 'M144 562 L134 624 L140 626 L150 564 Z' },
      { type: 'belly', d: 'M164 446 C155 474 148 514 142 560 C142 565 147 567 151 562 C158 526 165 486 170 456 C170 448 167 444 164 446 Z' }
    ]
  },
  'extensor-digitorum': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 162, y: 522 },
    arrowFrom: { x: 88, y: 532 },
    zoomBox: { x: 68, y: 438, w: 140, h: 248 },
    shapes: [
      // Origin corrected to LATERAL epicondyle (x=158..162, y=456)
      { type: 'belly', d: 'M160 456 C155 488 150 532 148 574 C152 578 160 578 166 574 C170 536 172 496 170 462 C169 456 164 453 160 456 Z' },
      // 4 fanning dorsal extensor tendons + retinaculum strap
      { type: 'tendon', d: 'M150 574 L138 666 L142 666 L153 574 Z' },
      { type: 'tendon', d: 'M155 575 L148 674 L152 674 L158 575 Z' },
      { type: 'tendon', d: 'M159 575 L159 670 L163 670 L162 575 Z' },
      { type: 'tendon', d: 'M163 574 L170 658 L174 656 L166 574 Z' },
      { type: 'tendon', d: 'M135 612 Q151 609 167 615 L166 623 Q151 617 134 620 Z' }
    ]
  },
  'extensor-carpi-ulnaris': {
    layer: 'superficial',
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 174, y: 526 },
    arrowFrom: { x: 242, y: 526 },
    zoomBox: { x: 140, y: 440, w: 122, h: 214 },
    shapes: [
      // Origin corrected to LATERAL epicondyle + posterior ulna border
      { type: 'tendon', d: 'M164 576 L159 630 L166 631 L172 578 Z' },
      { type: 'belly', d: 'M163 458 C170 462 178 470 183 486 C183 516 178 552 172 578 C168 580 163 578 163 572 C167 536 169 494 163 458 Z' }
    ]
  },
  'supinator': {
    layer: 'deep',
    tone: 4,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 162, y: 486 },
    arrowFrom: { x: 90, y: 484 },
    zoomBox: { x: 70, y: 444, w: 130, h: 88 },
    shapes: [
      { type: 'belly', d: 'M176 462 C166 466 156 470 150 476 C146 488 147 500 150 510 C158 510 168 506 176 500 C178 486 178 472 176 462 Z' }
    ]
  },
  'abductor-pollicis-longus': {
    layer: 'deep',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-55',
    anchor: { x: 144, y: 572 },
    arrowFrom: { x: 70, y: 572 },
    zoomBox: { x: 50, y: 524, w: 126, h: 124 },
    shapes: [
      { type: 'tendon', d: 'M135 592 L120 632 L126 634 L142 594 Z' },
      { type: 'belly', d: 'M160 544 C148 556 138 572 133 590 C134 596 141 598 145 593 C153 576 162 560 168 548 C166 544 162 542 160 544 Z' }
    ]
  },

  // ── Gluteal & Deep Hip Rotators (TFL removed from posterior!) ─
  'gluteus-maximus': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'h',
    fiberPattern: 'fibers-m55',
    anchor: { x: 256, y: 596 },
    arrowFrom: { x: 164, y: 596 },
    zoomBox: { x: 144, y: 500, w: 172, h: 204 },
    shapes: [
      // Sleek lateral iliotibial tract band continuing down the thigh
      { type: 'tendon', d: 'M216 584 C205 612 204 656 208 710 C212 764 218 814 226 858 L236 856 C228 810 222 760 220 704 C218 656 220 618 228 590 Z' },
      // Oblique rhomboid-curved Gluteus Maximus with authentic inferior gluteal fold
      { type: 'belly', d: 'M286 534 C264 538 238 552 218 574 C210 594 212 624 226 644 C244 662 272 670 294 652 C299 630 300 592 296 558 C294 544 291 535 286 534 Z' }
    ]
  },
  'gluteus-medius': {
    layer: 'intermediate',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    surfaceVisible: true,
    cutawayHide: true,
    anchor: { x: 242, y: 540 },
    arrowFrom: { x: 164, y: 530 },
    zoomBox: { x: 144, y: 492, w: 152, h: 150 },
    shapes: [
      { type: 'tendon', d: 'M222 596 L216 618 L226 620 L234 598 Z' },
      { type: 'belly', d: 'M278 524 C258 508 228 506 216 526 C209 550 212 580 222 602 C230 603 240 600 246 592 C262 574 276 552 278 524 Z' }
    ]
  },
  'gluteus-minimus': {
    layer: 'deep',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 236, y: 560 },
    arrowFrom: { x: 160, y: 554 },
    zoomBox: { x: 140, y: 516, w: 142, h: 120 },
    shapes: [
      { type: 'tendon', d: 'M224 592 L216 616 L225 616 L234 592 Z' },
      { type: 'belly', d: 'M262 544 C244 532 226 536 220 556 C217 570 219 584 224 596 C232 597 239 594 244 588 C254 574 260 558 262 544 Z' }
    ]
  },
  'piriformis': {
    layer: 'deep',
    tone: 3,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 256, y: 584 },
    arrowFrom: { x: 170, y: 576 },
    zoomBox: { x: 150, y: 548, w: 154, h: 78 },
    shapes: [
      // Pear-shaped muscle exiting greater sciatic foramen
      { type: 'tendon', d: 'M234 590 C226 596 220 602 216 606 C220 610 226 610 236 604 Z' },
      { type: 'belly', d: 'M284 568 C264 570 246 578 232 590 C230 597 234 602 242 602 C258 598 274 590 286 584 C289 578 288 572 284 568 Z' }
    ]
  },
  'superior-gemellus': {
    layer: 'deep',
    tone: 6,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 244, y: 604 },
    arrowFrom: { x: 162, y: 600 },
    zoomBox: { x: 142, y: 576, w: 144, h: 58 },
    shapes: [
      { type: 'belly', d: 'M264 602 C250 601 234 602 220 605 C218 608 220 611 224 611 C238 611 252 610 264 609 C268 607 268 603 264 602 Z' }
    ]
  },
  'obturator-internus': {
    layer: 'deep',
    tone: 4,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 250, y: 615 },
    arrowFrom: { x: 162, y: 615 },
    zoomBox: { x: 142, y: 588, w: 154, h: 56 },
    shapes: [
      { type: 'tendon', d: 'M234 611 C226 611 220 612 217 615 C220 618 226 619 235 619 Z' },
      { type: 'belly', d: 'M278 611 C264 610 248 610 234 611 C232 615 232 619 235 620 C250 621 266 621 278 620 C282 617 282 613 278 611 Z' }
    ]
  },
  'inferior-gemellus': {
    layer: 'deep',
    tone: 6,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 244, y: 625 },
    arrowFrom: { x: 162, y: 627 },
    zoomBox: { x: 142, y: 598, w: 144, h: 56 },
    shapes: [
      { type: 'belly', d: 'M264 621 C250 619 234 619 220 621 C218 624 220 627 224 627 C238 628 252 629 264 629 C268 627 268 623 264 621 Z' }
    ]
  },
  'quadratus-femoris': {
    layer: 'deep',
    tone: 2,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 248, y: 643 },
    arrowFrom: { x: 164, y: 643 },
    zoomBox: { x: 144, y: 612, w: 144, h: 66 },
    shapes: [
      // Beveled rounded fleshy cushion (not a hard rectangle)
      { type: 'belly', d: 'M264 633 C252 632 238 632 229 634 C225 640 225 648 229 654 C240 656 254 656 264 653 C268 647 268 639 264 633 Z' }
    ]
  },

  // ── Posterior Thigh — Hamstrings & Popliteal Fossa ──────────
  'vastus-lateralis': {
    layer: 'intermediate',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    surfaceVisible: true,
    anchor: { x: 218, y: 742 },
    arrowFrom: { x: 142, y: 742 },
    zoomBox: { x: 122, y: 632, w: 128, h: 220 },
    shapes: [
      { type: 'belly', d: 'M216 648 C208 690 208 748 218 806 C222 818 228 820 232 810 C228 756 226 696 224 650 Z' }
    ]
  },
  'biceps-femoris-long': {
    layer: 'superficial',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 238, y: 726 },
    arrowFrom: { x: 156, y: 726 },
    zoomBox: { x: 136, y: 618, w: 148, h: 276 },
    shapes: [
      // Lateral cord-like tendon bordering popliteal fossa to fibular head
      { type: 'tendon', d: 'M234 796 C232 824 231 852 232 874 L240 874 C241 852 243 824 246 798 Z' },
      { type: 'belly', d: 'M260 638 C242 686 229 742 226 796 C230 806 240 808 247 798 C255 748 262 694 268 642 C266 636 263 635 260 638 Z' }
    ]
  },
  'biceps-femoris-short': {
    layer: 'deep',
    tone: 4,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 234, y: 786 },
    arrowFrom: { x: 156, y: 786 },
    zoomBox: { x: 136, y: 706, w: 130, h: 186 },
    shapes: [
      { type: 'tendon', d: 'M232 838 L232 874 L240 874 L242 838 Z' },
      { type: 'belly', d: 'M242 728 C230 760 223 800 226 840 C231 845 239 844 243 838 C247 802 249 764 250 730 C248 725 244 725 242 728 Z' }
    ]
  },
  'semitendinosus': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 266, y: 716 },
    arrowFrom: { x: 300, y: 716 },
    zoomBox: { x: 230, y: 616, w: 94, h: 282 },
    shapes: [
      // Long slender medial "semi-tendinous" cord descending into pes anserinus
      { type: 'tendon', d: 'M266 782 C266 814 267 848 269 882 L276 882 C276 848 275 814 274 782 Z' },
      { type: 'belly', d: 'M262 638 C255 680 255 734 262 782 C266 788 273 788 277 780 C282 734 278 682 272 638 C268 634 264 634 262 638 Z' }
    ]
  },
  'semimembranosus': {
    layer: 'deep',
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    surfaceVisible: true,
    anchor: { x: 270, y: 806 },
    arrowFrom: { x: 300, y: 806 },
    zoomBox: { x: 232, y: 620, w: 92, h: 266 },
    shapes: [
      { type: 'tendon', d: 'M262 638 C261 664 260 688 260 712 L268 712 C269 688 270 664 270 638 Z' },
      { type: 'belly', d: 'M256 710 C252 758 256 814 264 862 C270 866 277 865 280 858 C286 810 284 756 276 710 C270 705 260 705 256 710 Z' }
    ]
  },
  'gracilis': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 288, y: 726 },
    arrowFrom: { x: 300, y: 778 },
    zoomBox: { x: 248, y: 610, w: 76, h: 294 },
    shapes: [
      { type: 'tendon', d: 'M274 838 L268 884 L276 884 L282 840 Z' },
      { type: 'belly', d: 'M292 630 C296 686 292 758 282 840 C279 844 275 843 274 838 C280 756 284 686 284 632 Z' }
    ]
  },
  'adductor-magnus': {
    layer: 'deep',
    tone: 1,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 276, y: 718 },
    arrowFrom: { x: 300, y: 768 },
    zoomBox: { x: 234, y: 614, w: 90, h: 236 },
    shapes: [
      { type: 'belly', d: 'M268 636 L292 636 C292 694 286 762 278 824 C272 826 266 824 264 818 C258 756 260 692 268 636 Z' }
    ]
  },

  // ── Posterior Leg — Asymmetric Gastrocnemius, Soleus & Tapered Achilles ─
  'fibularis-longus': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 224, y: 944 },
    arrowFrom: { x: 152, y: 944 },
    zoomBox: { x: 132, y: 862, w: 120, h: 274 },
    shapes: [
      { type: 'tendon', d: 'M225 1012 L231 1094 L239 1114 L245 1112 L236 1092 L231 1012 Z' },
      { type: 'belly', d: 'M224 886 C217 918 217 970 223 1014 C227 1016 231 1014 232 1008 C232 964 232 918 232 888 Z' }
    ]
  },
  'soleus': {
    layer: 'intermediate',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    surfaceVisible: true,
    cutawayHide: true,
    anchor: { x: 256, y: 1004 },
    arrowFrom: { x: 168, y: 1004 },
    zoomBox: { x: 148, y: 868, w: 152, h: 272 },
    shapes: [
      // Broad lower margins peeking visibly past Gastrocnemius bellies
      { type: 'belly', d: 'M234 892 C222 932 225 994 242 1032 C250 1036 264 1036 272 1032 C286 994 286 936 272 894 C262 886 244 886 234 892 Z' },
      { type: 'tendon', d: 'M246 1028 C250 1054 251 1084 250 1114 C254 1117 262 1117 266 1114 C264 1084 264 1054 268 1028 Z' }
    ]
  },
  'plantaris': {
    layer: 'intermediate',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 243, y: 866 },
    arrowFrom: { x: 162, y: 860 },
    zoomBox: { x: 142, y: 820, w: 146, h: 316 },
    shapes: [
      { type: 'tendon', d: 'M247 890 C252 962 259 1038 263 1112 L267 1112 C263 1038 256 962 251 890 Z' },
      { type: 'belly', d: 'M235 842 C240 839 246 841 248 848 L252 890 C248 894 242 893 241 888 Z' }
    ]
  },
  'gastrocnemius': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 266, y: 924 },
    arrowFrom: { x: 166, y: 922 },
    zoomBox: { x: 146, y: 822, w: 156, h: 320 },
    shapes: [
      // Broad glistening aponeurosis tapering cleanly into slender Achilles tendon onto calcaneus
      { type: 'tendon', d: 'M234 964 C244 988 251 1018 252 1054 C252 1082 250 1102 246 1116 C252 1122 264 1122 269 1116 C265 1102 263 1082 263 1054 C264 1018 270 988 279 964 Z' },
      // Lateral Head (slightly shorter and higher)
      { type: 'belly', d: 'M242 848 C227 874 224 926 236 968 C242 978 250 978 255 966 C256 926 254 882 248 848 Z' },
      // Medial Head (larger, rounder, sits slightly lower)
      { type: 'belly', d: 'M268 846 C284 878 289 938 276 980 C270 990 260 988 255 972 C255 928 258 882 268 846 Z' }
    ]
  },
  'popliteus': {
    layer: 'deep',
    tone: 4,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    anchor: { x: 254, y: 868 },
    arrowFrom: { x: 168, y: 868 },
    zoomBox: { x: 148, y: 826, w: 140, h: 86 },
    shapes: [
      { type: 'belly', d: 'M234 848 C240 845 246 847 252 854 L274 882 C272 889 264 894 256 892 C244 878 236 864 234 848 Z' }
    ]
  },
  'tibialis-posterior': {
    layer: 'deep',
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 253, y: 958 },
    arrowFrom: { x: 168, y: 958 },
    zoomBox: { x: 148, y: 878, w: 144, h: 256 },
    shapes: [
      { type: 'tendon', d: 'M250 1028 L270 1104 L276 1102 L259 1028 Z' },
      { type: 'belly', d: 'M246 898 C252 895 258 897 260 906 C263 946 263 990 260 1030 C255 1035 247 1034 244 1026 C243 986 243 942 246 898 Z' }
    ]
  },
  'flexor-digitorum-longus': {
    layer: 'deep',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 267, y: 966 },
    arrowFrom: { x: 300, y: 966 },
    zoomBox: { x: 230, y: 882, w: 94, h: 250 },
    shapes: [
      { type: 'tendon', d: 'M262 1034 L274 1104 L280 1102 L270 1034 Z' },
      { type: 'belly', d: 'M260 906 C266 903 271 906 273 914 C275 954 275 996 272 1034 C267 1039 261 1038 259 1030 C258 992 258 948 260 906 Z' }
    ]
  },
  'flexor-hallucis-longus': {
    layer: 'deep',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 239, y: 974 },
    arrowFrom: { x: 160, y: 974 },
    zoomBox: { x: 140, y: 896, w: 134, h: 242 },
    shapes: [
      { type: 'tendon', d: 'M236 1044 L264 1110 L270 1108 L244 1042 Z' },
      { type: 'belly', d: 'M234 918 C240 914 246 916 247 926 C248 966 248 1006 246 1044 C241 1049 234 1048 232 1040 C231 1000 231 958 234 918 Z' }
    ]
  }
};
