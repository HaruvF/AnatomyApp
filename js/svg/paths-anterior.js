window.Anatoma = window.Anatoma || {};

// Canonical viewer-left half (x <= 300). Mirrored cleanly onto right half by renderer.
// Includes all 18 anterior Face (Expression & Mastication) muscles + polished body muscles
// using cylindrical tones 1–6, alternating neighbor contrast, and organic Bézier silhouettes.
window.Anatoma.PATHS_ANTERIOR = {
  // ── Face — Mastication (4: Temporalis, Masseter, Medial & Lateral Pterygoid) ─
  'temporalis': {
    layer: 'superficial',
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 263, y: 94 },
    arrowFrom: { x: 204, y: 86 },
    zoomBox: { x: 184, y: 56, w: 106, h: 90 },
    shapes: [
      { type: 'tendon', d: 'M260 115 L264 134 L270 130 L268 114 Z' },
      { type: 'belly', d: 'M272 68 C261 74 255 92 257 110 C258 116 264 119 269 114 C272 102 275 82 272 68 Z' }
    ]
  },
  'lateral-pterygoid': {
    layer: 'deep',
    tone: 5,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 272, y: 130 },
    arrowFrom: { x: 208, y: 130 },
    zoomBox: { x: 188, y: 104, w: 110, h: 56 },
    shapes: [
      { type: 'belly', d: 'M264 126 C270 123 276 123 280 126 C281 131 278 135 272 136 C267 135 264 132 264 126 Z' }
    ]
  },
  'medial-pterygoid': {
    layer: 'deep',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 273, y: 150 },
    arrowFrom: { x: 208, y: 150 },
    zoomBox: { x: 188, y: 116, w: 110, h: 66 },
    shapes: [
      { type: 'belly', d: 'M276 135 C280 138 281 149 278 161 C274 164 268 162 267 156 C268 146 270 138 276 135 Z' }
    ]
  },
  'masseter': {
    layer: 'superficial',
    tone: 4,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 265, y: 144 },
    arrowFrom: { x: 204, y: 144 },
    zoomBox: { x: 184, y: 108, w: 108, h: 74 },
    shapes: [
      { type: 'belly', d: 'M259 127 C264 126 269 127 272 132 C273 142 272 153 269 162 C264 163 260 158 259 148 C258 140 258 132 259 127 Z' }
    ]
  },

  // ── Face — Facial Expression (14 anterior) ──────────────────
  'occipitofrontalis-frontalis': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 282, y: 79 },
    arrowFrom: { x: 222, y: 72 },
    zoomBox: { x: 202, y: 50, w: 112, h: 66 },
    shapes: [
      { type: 'tendon', d: 'M268 62 C280 56 292 55 299 56 L299 69 C286 68 274 69 266 71 Z' },
      { type: 'belly', d: 'M266 71 C276 68 289 68 299 69 C299 79 298 88 296 92 C284 91 274 92 266 93 C264 85 264 77 266 71 Z' }
    ]
  },
  'corrugator-supercilii': {
    layer: 'deep',
    tone: 4,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    anchor: { x: 284, y: 97 },
    arrowFrom: { x: 222, y: 92 },
    zoomBox: { x: 202, y: 72, w: 108, h: 50 },
    shapes: [
      { type: 'belly', d: 'M275 94 C281 92 288 94 294 98 C293 102 288 103 282 101 C277 99 274 97 275 94 Z' }
    ]
  },
  'procerus': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 296, y: 102 },
    arrowFrom: { x: 228, y: 98 },
    zoomBox: { x: 208, y: 78, w: 108, h: 52 },
    shapes: [
      { type: 'belly', d: 'M294 93 C296 92 299 92 300 94 L300 112 C297 112 294 111 293 108 C292 102 293 96 294 93 Z' }
    ]
  },
  'orbicularis-oculi': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 274, y: 104 },
    arrowFrom: { x: 214, y: 106 },
    zoomBox: { x: 194, y: 80, w: 112, h: 56 },
    shapes: [
      // Concentric eye ring with central eyelid aperture (evenodd)
      {
        type: 'belly',
        fillRule: 'evenodd',
        d: 'M282 95 C291 95 297 100 297 108 C297 116 291 121 282 121 C273 121 267 116 267 108 C267 100 273 95 282 95 Z M282 102 C287 102 290 105 290 108 C290 111 287 114 282 114 C277 114 274 111 274 108 C274 105 277 102 282 102 Z'
      }
    ]
  },
  'nasalis': {
    layer: 'superficial',
    tone: 3,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 294, y: 124 },
    arrowFrom: { x: 224, y: 124 },
    zoomBox: { x: 204, y: 100, w: 110, h: 54 },
    shapes: [
      { type: 'belly', d: 'M299 114 C294 116 290 120 289 128 C290 132 294 133 299 131 Z' }
    ]
  },
  'levator-labii-superioris': {
    layer: 'superficial',
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 284, y: 130 },
    arrowFrom: { x: 216, y: 132 },
    zoomBox: { x: 196, y: 104, w: 108, h: 60 },
    shapes: [
      { type: 'belly', d: 'M280 119 C283 119 287 120 289 122 L288 142 C284 143 281 142 280 138 Z' }
    ]
  },
  'zygomaticus-minor': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 279, y: 134 },
    arrowFrom: { x: 212, y: 136 },
    zoomBox: { x: 192, y: 104, w: 108, h: 60 },
    shapes: [
      { type: 'belly', d: 'M274 122 C276 121 278 122 279 125 L284 144 C282 146 279 145 278 143 Z' }
    ]
  },
  'zygomaticus-major': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
    fiberPattern: 'fibers-m55',
    anchor: { x: 273, y: 136 },
    arrowFrom: { x: 208, y: 138 },
    zoomBox: { x: 188, y: 104, w: 108, h: 64 },
    shapes: [
      { type: 'belly', d: 'M266 125 C269 123 272 124 274 128 L283 146 C281 150 278 150 276 147 Z' }
    ]
  },
  'buccinator': {
    layer: 'deep',
    tone: 3,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 276, y: 146 },
    arrowFrom: { x: 210, y: 146 },
    zoomBox: { x: 190, y: 116, w: 112, h: 58 },
    shapes: [
      { type: 'belly', d: 'M268 136 C276 135 284 138 286 146 C285 153 278 156 269 155 C266 149 266 142 268 136 Z' }
    ]
  },
  'risorius': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 272, y: 151 },
    arrowFrom: { x: 206, y: 151 },
    zoomBox: { x: 186, y: 126, w: 110, h: 52 },
    shapes: [
      { type: 'belly', d: 'M264 149 C270 147 277 148 282 150 C282 153 276 154 265 153 C263 152 263 150 264 149 Z' }
    ]
  },
  'orbicularis-oris': {
    layer: 'superficial',
    tone: 6,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 290, y: 145 },
    arrowFrom: { x: 222, y: 146 },
    zoomBox: { x: 202, y: 122, w: 114, h: 62 },
    shapes: [
      { type: 'belly', d: 'M299 141 C288 141 281 146 281 151 C281 157 288 162 299 162 L299 155 C292 155 288 153 288 151 C288 149 292 147 299 147 Z' }
    ]
  },
  'depressor-anguli-oris': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 279, y: 162 },
    arrowFrom: { x: 214, y: 164 },
    zoomBox: { x: 194, y: 134, w: 108, h: 60 },
    shapes: [
      { type: 'belly', d: 'M280 152 C283 152 284 155 285 170 C281 173 276 172 272 168 C275 160 278 155 280 152 Z' }
    ]
  },
  'depressor-labii-inferioris': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 288, y: 166 },
    arrowFrom: { x: 220, y: 168 },
    zoomBox: { x: 200, y: 140, w: 110, h: 58 },
    shapes: [
      { type: 'belly', d: 'M285 158 C288 158 292 159 294 162 L293 175 C288 176 284 174 283 170 Z' }
    ]
  },
  'mentalis': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 296, y: 171 },
    arrowFrom: { x: 228, y: 174 },
    zoomBox: { x: 208, y: 144, w: 108, h: 58 },
    shapes: [
      { type: 'belly', d: 'M293 163 C296 162 298 162 299 163 L299 179 C296 179 293 177 292 173 Z' }
    ]
  },

  // ── Neck ────────────────────────────────────────────────────
  'sternocleidomastoid': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 278, y: 204 },
    arrowFrom: { x: 210, y: 192 },
    zoomBox: { x: 190, y: 136, w: 132, h: 135 },
    shapes: [
      { type: 'tendon', d: 'M292 238 L299 246 L289 249 L282 241 Z' },
      { type: 'belly', d: 'M260 154 C266 152 271 156 273 166 C279 188 286 212 294 240 L282 244 C269 216 260 186 256 160 C256 156 258 154 260 154 Z' }
    ]
  },
  'scalenes': {
    layer: 'deep',
    tone: 4,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 264, y: 214 },
    arrowFrom: { x: 204, y: 214 },
    zoomBox: { x: 184, y: 170, w: 120, h: 108 },
    shapes: [
      { type: 'belly', d: 'M278 188 L285 190 C279 208 274 224 270 237 L258 238 C264 220 272 204 278 188 Z' },
      { type: 'belly', d: 'M273 192 C264 208 254 226 246 244 L257 245 C265 228 274 210 280 196 Z' }
    ]
  },
  'trapezius': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    anchor: { x: 242, y: 224 },
    arrowFrom: { x: 178, y: 198 },
    zoomBox: { x: 158, y: 172, w: 128, h: 95 },
    shapes: [
      { type: 'belly', d: 'M268 194 C260 212 242 224 212 236 L215 243 C244 235 264 226 276 208 Z' }
    ]
  },

  // ── Chest & Abdomen ─────────────────────────────────────────
  'pectoralis-major': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 256, y: 292 },
    arrowFrom: { x: 186, y: 260 },
    zoomBox: { x: 165, y: 222, w: 155, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M218 289 L196 297 L198 307 L222 301 Z' },
      // Distinct clavicular & sternocostal fan contours
      { type: 'belly', d: 'M294 247 C276 243 252 243 238 249 C226 266 218 286 208 295 C208 302 212 310 218 313 C232 322 250 338 276 343 C288 344 295 338 296 322 C296 296 296 268 294 247 Z' }
    ]
  },
  'pectoralis-minor': {
    layer: 'deep',
    tone: 5,
    gradDir: 'h',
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
    tone: 2,
    gradDir: 'h',
    fiberPattern: 'fibers-55',
    surfaceVisible: true,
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
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 282, y: 432 },
    arrowFrom: { x: 205, y: 432 },
    zoomBox: { x: 185, y: 332, w: 132, h: 295 },
    shapes: [
      // Linea alba & tendinous intersections
      { type: 'tendon', d: 'M296 352 L300 352 L300 606 L295 606 Z' },
      // Rounded organic abdominal bellies (no sharp bricks)
      { type: 'belly', d: 'M270 350 C282 348 292 350 296 354 L296 390 C286 394 274 394 265 390 C263 376 264 362 270 350 Z' },
      { type: 'belly', d: 'M266 398 C276 395 288 395 296 398 L296 438 C286 442 274 442 266 438 C264 424 264 410 266 398 Z' },
      { type: 'belly', d: 'M268 446 C278 444 289 444 296 447 L296 490 C286 494 276 494 269 490 C267 475 267 460 268 446 Z' },
      { type: 'belly', d: 'M270 498 C280 496 290 496 296 499 L295 594 C290 606 285 606 280 598 C274 568 270 532 270 498 Z' }
    ]
  },
  'external-oblique': {
    layer: 'superficial',
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-m55',
    anchor: { x: 242, y: 446 },
    arrowFrom: { x: 170, y: 446 },
    zoomBox: { x: 150, y: 338, w: 145, h: 245 },
    shapes: [
      { type: 'tendon', d: 'M262 396 C265 436 267 476 268 514 C259 524 251 532 246 536 L236 520 C246 478 256 436 262 396 Z' },
      { type: 'belly', d: 'M222 362 C236 368 252 378 262 392 C264 434 264 474 262 508 C250 520 238 528 226 520 C222 486 226 444 224 408 C222 390 220 374 222 362 Z' }
    ]
  },
  'internal-oblique': {
    layer: 'intermediate',
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-55',
    cutawayHide: true,
    anchor: { x: 246, y: 472 },
    arrowFrom: { x: 172, y: 472 },
    zoomBox: { x: 152, y: 378, w: 135, h: 178 },
    shapes: [
      { type: 'belly', d: 'M224 404 C240 400 256 404 266 416 L267 526 C252 530 236 528 226 518 C224 480 226 438 224 404 Z' }
    ]
  },
  'transversus-abdominis': {
    layer: 'deep',
    tone: 4,
    gradDir: 'h',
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
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    anchor: { x: 196, y: 286 },
    arrowFrom: { x: 120, y: 274 },
    zoomBox: { x: 100, y: 222, w: 148, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M184 342 L191 358 L197 342 Z' },
      { type: 'belly', d: 'M228 244 C206 244 182 252 174 274 C168 294 176 322 186 346 L196 344 C204 322 214 292 222 274 C228 260 232 250 228 244 Z' }
    ]
  },
  'subscapularis': {
    layer: 'deep',
    tone: 4,
    gradDir: 'h',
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
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    anchor: { x: 185, y: 378 },
    arrowFrom: { x: 112, y: 372 },
    zoomBox: { x: 92, y: 244, w: 146, h: 242 },
    shapes: [
      { type: 'tendon', d: 'M198 266 L192 318 L198 318 L206 270 Z' },
      { type: 'tendon', d: 'M218 264 L204 316 L210 318 L224 268 Z' },
      { type: 'tendon', d: 'M174 430 L163 464 L178 468 L195 476 L200 464 L182 428 Z' },
      // Distinct lateral Long Head & medial Short Head contour
      { type: 'belly', d: 'M189 314 C174 338 168 386 172 432 C178 436 184 436 189 430 C192 394 195 352 195 316 C193 312 191 312 189 314 Z' },
      { type: 'belly', d: 'M196 314 C202 312 206 316 207 324 C207 358 202 398 194 430 C190 434 186 432 186 424 C190 388 192 350 196 314 Z' }
    ]
  },
  'brachialis': {
    layer: 'deep',
    tone: 3,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    surfaceVisible: true,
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
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    anchor: { x: 208, y: 336 },
    arrowFrom: { x: 140, y: 336 },
    zoomBox: { x: 120, y: 244, w: 124, h: 155 },
    shapes: [
      { type: 'tendon', d: 'M218 264 L211 294 L218 296 L225 266 Z' },
      { type: 'belly', d: 'M211 294 C205 320 198 348 192 372 L202 374 C210 350 218 320 220 296 Z' }
    ]
  },

  // ── Anterior Forearm — Flexors (Ref Plate 2) ────────────────
  'brachioradialis': {
    layer: 'superficial',
    tone: 2,
    gradDir: 'v',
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
    tone: 5,
    gradDir: 'h',
    fiberPattern: 'fibers-m55',
    anchor: { x: 168, y: 482 },
    arrowFrom: { x: 96, y: 468 },
    zoomBox: { x: 76, y: 432, w: 132, h: 112 },
    shapes: [
      { type: 'belly', d: 'M184 452 C172 466 158 492 146 516 C149 522 154 523 158 518 C170 498 182 476 190 462 C190 455 187 451 184 452 Z' }
    ]
  },
  'flexor-carpi-radialis': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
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
    tone: 6,
    gradDir: 'v',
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
    tone: 3,
    gradDir: 'v',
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
    tone: 2,
    gradDir: 'v',
    fiberPattern: 'fibers-0',
    cutawayHide: true,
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
    tone: 4,
    gradDir: 'v',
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
    tone: 5,
    gradDir: 'v',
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
    tone: 3,
    gradDir: 'h',
    fiberPattern: 'fibers-80',
    anchor: { x: 148, y: 598 },
    arrowFrom: { x: 76, y: 598 },
    zoomBox: { x: 56, y: 558, w: 124, h: 80 },
    shapes: [
      { type: 'belly', d: 'M135 585 C144 584 154 584 161 587 C162 595 161 604 158 609 C148 611 139 610 132 606 C131 598 132 591 135 585 Z' }
    ]
  },
  'abductor-pollicis-longus': {
    layer: 'deep',
    tone: 6,
    gradDir: 'v',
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
    tone: 3,
    gradDir: 'v',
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
    tone: 2,
    gradDir: 'v',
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
    tone: 4,
    gradDir: 'v',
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
    tone: 6,
    gradDir: 'v',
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
    tone: 1,
    gradDir: 'v',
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
    tone: 5,
    gradDir: 'v',
    fiberPattern: 'fibers-25',
    surfaceVisible: true,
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
    tone: 6,
    gradDir: 'v',
    fiberPattern: 'fibers-m25',
    surfaceVisible: true,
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
    tone: 4,
    gradDir: 'v',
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
    tone: 5,
    gradDir: 'h',
    fiberPattern: 'fibers-m55',
    anchor: { x: 268, y: 632 },
    arrowFrom: { x: 300, y: 632 },
    zoomBox: { x: 232, y: 586, w: 90, h: 98 },
    shapes: [
      { type: 'belly', d: 'M268 606 C276 604 282 606 286 610 C282 628 275 648 267 662 C261 662 254 658 252 652 C258 634 263 618 268 606 Z' }
    ]
  },
  'adductor-longus': {
    layer: 'superficial',
    tone: 1,
    gradDir: 'v',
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
    tone: 2,
    gradDir: 'v',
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
    tone: 3,
    gradDir: 'v',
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
    tone: 6,
    gradDir: 'v',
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
    tone: 4,
    gradDir: 'h',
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
    tone: 1,
    gradDir: 'v',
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
    tone: 4,
    gradDir: 'v',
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
    tone: 2,
    gradDir: 'v',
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
    tone: 6,
    gradDir: 'v',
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
    tone: 5,
    gradDir: 'v',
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
    tone: 3,
    gradDir: 'v',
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
