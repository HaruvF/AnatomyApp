window.Anatoma = window.Anatoma || {};

(function () {
  function getDefs() {
    return `
      <defs>
        <!-- Bone & Cartilage Gradients -->
        <linearGradient id="bone-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#cfc5b1"/>
          <stop offset="32%" stop-color="#f2ece0"/>
          <stop offset="68%" stop-color="#e5dccb"/>
          <stop offset="100%" stop-color="#bfb39d"/>
        </linearGradient>
        <linearGradient id="bone-dark-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#d7cdba"/>
          <stop offset="55%" stop-color="#c3b69f"/>
          <stop offset="100%" stop-color="#9e917a"/>
        </linearGradient>
        <linearGradient id="cartilage-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#b9c9cf" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#879da6" stop-opacity="0.88"/>
        </linearGradient>
        <radialGradient id="joint-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#5a5042" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#5a5042" stop-opacity="0"/>
        </radialGradient>

        <!-- Cylindrical Anatomical Muscle Tones (1–6, Vertical & Horizontal Belly Variants) -->
        <linearGradient id="muscle-tone-1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#6d1c1c"/>
          <stop offset="30%" stop-color="#b9423c"/>
          <stop offset="56%" stop-color="#c8514a"/>
          <stop offset="82%" stop-color="#9e302c"/>
          <stop offset="100%" stop-color="#5e1617"/>
        </linearGradient>
        <linearGradient id="muscle-tone-1-h" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#6d1c1c"/>
          <stop offset="30%" stop-color="#b9423c"/>
          <stop offset="56%" stop-color="#c8514a"/>
          <stop offset="82%" stop-color="#9e302c"/>
          <stop offset="100%" stop-color="#5e1617"/>
        </linearGradient>

        <linearGradient id="muscle-tone-2" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#632518"/>
          <stop offset="30%" stop-color="#ae533b"/>
          <stop offset="56%" stop-color="#c06247"/>
          <stop offset="82%" stop-color="#943f2c"/>
          <stop offset="100%" stop-color="#541e13"/>
        </linearGradient>
        <linearGradient id="muscle-tone-2-h" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#632518"/>
          <stop offset="30%" stop-color="#ae533b"/>
          <stop offset="56%" stop-color="#c06247"/>
          <stop offset="82%" stop-color="#943f2c"/>
          <stop offset="100%" stop-color="#541e13"/>
        </linearGradient>

        <linearGradient id="muscle-tone-3" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#5d1928"/>
          <stop offset="30%" stop-color="#a63f52"/>
          <stop offset="56%" stop-color="#b54b5e"/>
          <stop offset="82%" stop-color="#8b2f41"/>
          <stop offset="100%" stop-color="#4e1320"/>
        </linearGradient>
        <linearGradient id="muscle-tone-3-h" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5d1928"/>
          <stop offset="30%" stop-color="#a63f52"/>
          <stop offset="56%" stop-color="#b54b5e"/>
          <stop offset="82%" stop-color="#8b2f41"/>
          <stop offset="100%" stop-color="#4e1320"/>
        </linearGradient>

        <linearGradient id="muscle-tone-4" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#4d1722"/>
          <stop offset="30%" stop-color="#913646"/>
          <stop offset="56%" stop-color="#a04353"/>
          <stop offset="82%" stop-color="#7a2a38"/>
          <stop offset="100%" stop-color="#40111a"/>
        </linearGradient>
        <linearGradient id="muscle-tone-4-h" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#4d1722"/>
          <stop offset="30%" stop-color="#913646"/>
          <stop offset="56%" stop-color="#a04353"/>
          <stop offset="82%" stop-color="#7a2a38"/>
          <stop offset="100%" stop-color="#40111a"/>
        </linearGradient>

        <linearGradient id="muscle-tone-5" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#5c271c"/>
          <stop offset="30%" stop-color="#a85038"/>
          <stop offset="56%" stop-color="#b85d44"/>
          <stop offset="82%" stop-color="#8f3d28"/>
          <stop offset="100%" stop-color="#4e2016"/>
        </linearGradient>
        <linearGradient id="muscle-tone-5-h" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5c271c"/>
          <stop offset="30%" stop-color="#a85038"/>
          <stop offset="56%" stop-color="#b85d44"/>
          <stop offset="82%" stop-color="#8f3d28"/>
          <stop offset="100%" stop-color="#4e2016"/>
        </linearGradient>

        <linearGradient id="muscle-tone-6" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#64161f"/>
          <stop offset="30%" stop-color="#b03a45"/>
          <stop offset="56%" stop-color="#bf4752"/>
          <stop offset="82%" stop-color="#912a34"/>
          <stop offset="100%" stop-color="#531018"/>
        </linearGradient>
        <linearGradient id="muscle-tone-6-h" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#64161f"/>
          <stop offset="30%" stop-color="#b03a45"/>
          <stop offset="56%" stop-color="#bf4752"/>
          <stop offset="82%" stop-color="#912a34"/>
          <stop offset="100%" stop-color="#531018"/>
        </linearGradient>

        <!-- Pearlescent Aponeurosis & Tendon Gradient -->
        <linearGradient id="tendon-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f2eee6"/>
          <stop offset="48%" stop-color="#ddd7c9"/>
          <stop offset="78%" stop-color="#c9c0b0"/>
          <stop offset="100%" stop-color="#b4ab9a"/>
        </linearGradient>
        <linearGradient id="body-contour-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#94a3b8" stop-opacity="0.14"/>
          <stop offset="50%" stop-color="#64748b" stop-opacity="0.10"/>
          <stop offset="100%" stop-color="#475569" stop-opacity="0.08"/>
        </linearGradient>

        <!-- Fine-Grained Anatomical Muscle Fascicle Striation Patterns -->
        <pattern id="fibers-0" width="3.6" height="10" patternUnits="userSpaceOnUse">
          <line x1="1.1" y1="0" x2="1.1" y2="10" stroke="#ffe4d6" stroke-opacity="0.13" stroke-width="0.42"/>
          <line x1="2.7" y1="0" x2="2.7" y2="10" stroke="#220506" stroke-opacity="0.22" stroke-width="0.48"/>
        </pattern>
        <pattern id="fibers-25" width="3.8" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
          <line x1="1.1" y1="0" x2="1.1" y2="9" stroke="#ffe4d6" stroke-opacity="0.13" stroke-width="0.42"/>
          <line x1="2.8" y1="0" x2="2.8" y2="9" stroke="#220506" stroke-opacity="0.22" stroke-width="0.46"/>
        </pattern>
        <pattern id="fibers-m25" width="3.8" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-25)">
          <line x1="1.1" y1="0" x2="1.1" y2="9" stroke="#ffe4d6" stroke-opacity="0.13" stroke-width="0.42"/>
          <line x1="2.8" y1="0" x2="2.8" y2="9" stroke="#220506" stroke-opacity="0.22" stroke-width="0.46"/>
        </pattern>
        <pattern id="fibers-55" width="3.8" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(55)">
          <line x1="1.1" y1="0" x2="1.1" y2="9" stroke="#ffe4d6" stroke-opacity="0.12" stroke-width="0.42"/>
          <line x1="2.8" y1="0" x2="2.8" y2="9" stroke="#220506" stroke-opacity="0.21" stroke-width="0.46"/>
        </pattern>
        <pattern id="fibers-m55" width="3.8" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-55)">
          <line x1="1.1" y1="0" x2="1.1" y2="9" stroke="#ffe4d6" stroke-opacity="0.12" stroke-width="0.42"/>
          <line x1="2.8" y1="0" x2="2.8" y2="9" stroke="#220506" stroke-opacity="0.21" stroke-width="0.46"/>
        </pattern>
        <pattern id="fibers-80" width="3.8" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(82)">
          <line x1="1.1" y1="0" x2="1.1" y2="9" stroke="#ffe4d6" stroke-opacity="0.13" stroke-width="0.42"/>
          <line x1="2.8" y1="0" x2="2.8" y2="9" stroke="#220506" stroke-opacity="0.22" stroke-width="0.46"/>
        </pattern>

        <!-- Subtle Clinical Contour Shadows -->
        <filter id="glow-select" x="-18%" y="-18%" width="136%" height="136%">
          <feDropShadow dx="0" dy="0" stdDeviation="1.6" flood-color="#f59e0b" flood-opacity="0.72"/>
        </filter>
        <filter id="glow-quiz" x="-18%" y="-18%" width="136%" height="136%">
          <feDropShadow dx="0" dy="0" stdDeviation="1.8" flood-color="#38bdf8" flood-opacity="0.78"/>
        </filter>

        <!-- Quiz Pointer Arrowheads -->
        <marker id="quiz-arrow-head" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 L 3.4 6 Z" fill="#38bdf8" stroke="#0f172a" stroke-width="0.7"/>
        </marker>
        <marker id="quiz-arrow-correct" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 L 3.4 6 Z" fill="#22c55e" stroke="#052e16" stroke-width="0.7"/>
        </marker>
        <marker id="quiz-arrow-wrong" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 L 3.4 6 Z" fill="#f43f5e" stroke="#4c0519" stroke-width="0.7"/>
        </marker>
      </defs>
    `;
  }

  function buildBodySilhouette() {
    // Soft anatomical silhouette centered on x=300
    return `
      <path class="body-contour"
        d="M300 46
           C330 46 346 74 345 110 C345 140 332 162 323 176
           C322 192 324 205 336 214
           C360 225 388 229 412 246
           C426 258 430 282 432 315
           C436 362 444 415 450 456
           C458 494 468 548 476 594
           C482 612 496 636 498 656 C498 666 488 672 480 662
           C478 682 476 706 468 708 C462 710 458 692 456 678
           C454 696 450 714 444 714 C438 714 436 696 436 676
           C432 692 426 706 420 704 C414 702 414 680 416 660
           C412 642 418 614 422 590
           C410 538 398 486 388 450
           C382 425 376 380 374 345
           C374 388 372 430 378 468
           C388 504 396 544 396 596
           C396 646 392 712 384 770
           C378 814 374 845 372 872
           C378 906 382 952 374 1006
           C368 1044 366 1072 368 1094
           C374 1112 388 1134 386 1146 C382 1154 336 1154 328 1144
           C322 1134 326 1108 326 1084
           C322 1042 314 988 314 934
           C314 892 316 862 320 832
           C312 768 308 694 306 644
           C304 636 296 636 294 644
           C292 694 288 768 280 832
           C284 862 286 892 286 934
           C286 988 278 1042 274 1084
           C274 1108 278 1134 272 1144
           C264 1154 218 1154 214 1146 C212 1134 226 1112 232 1094
           C234 1072 232 1044 226 1006
           C218 952 222 906 228 872
           C226 845 222 814 216 770
           C208 712 204 646 204 596
           C204 544 212 504 222 468
           C228 430 226 388 226 345
           C224 380 218 425 212 450
           C202 486 190 538 178 590
           C182 614 188 642 184 660
           C186 680 186 702 180 704 C174 706 168 692 164 676
           C164 696 162 714 156 714 C150 714 146 696 144 678
           C142 692 138 710 132 708 C124 706 122 682 120 662
           C112 672 102 666 102 656 C104 636 118 612 124 594
           C132 548 142 494 150 456
           C156 415 164 362 168 315
           C170 282 174 258 188 246
           C212 229 240 225 264 214
           C276 205 278 192 277 176
           C268 162 255 140 255 110 C254 74 270 46 300 46 Z"
        fill="url(#body-contour-grad)"
        stroke="currentColor"
        stroke-opacity="0.16"
        stroke-width="1.2"/>
    `;
  }

  function buildLeftSideBones(view) {
    const isAnt = view === 'anterior';
    const ribs = [];
    for (let i = 0; i < 10; i++) {
      const y0 = 256 + i * 17.5;
      const xOut = i < 2 ? 250 - i * 12 : i < 7 ? 228 - (i - 2) * 2.2 : 226 + (i - 7) * 4.5;
      const yMid = y0 + (i < 6 ? 12 : 16);
      const xEnd = i < 7 ? 286 : i === 7 ? 274 : 262 - (i - 8) * 10;
      const yEnd = y0 + 2 + i * 0.7;
      ribs.push(`<path d="M292 ${y0} C268 ${y0 - 4} ${xOut} ${y0 + 2} ${xOut} ${yMid} C${xOut} ${yMid + 13} ${xEnd - 18} ${yEnd + 8} ${xEnd} ${yEnd}" fill="none" stroke="url(#bone-grad)" stroke-width="${i < 7 ? 7.2 : 5.6}" stroke-linecap="round"/>`);
      ribs.push(`<path d="M292 ${y0} C268 ${y0 - 4} ${xOut} ${y0 + 2} ${xOut} ${yMid} C${xOut} ${yMid + 13} ${xEnd - 18} ${yEnd + 8} ${xEnd} ${yEnd}" fill="none" stroke="#6f6556" stroke-opacity="0.45" stroke-width="0.9"/>`);
      if (isAnt && i < 7) {
        ribs.push(`<path d="M${xEnd} ${yEnd} Q291 ${yEnd - 1} 295 ${y0 + 14 * (i < 3 ? 0.25 : 0.05)}" fill="none" stroke="url(#cartilage-grad)" stroke-width="5.2" stroke-linecap="round"/>`);
      }
    }
    // Floating ribs 11 & 12
    ribs.push(`<path d="M292 426 Q256 426 238 446" fill="none" stroke="url(#bone-grad)" stroke-width="4.4" stroke-linecap="round"/>`);
    ribs.push(`<path d="M292 442 Q264 443 248 462" fill="none" stroke="url(#bone-grad)" stroke-width="4.0" stroke-linecap="round"/>`);

    const scapula = isAnt
      ? `
        <!-- Anterior Scapula & Coracoid Process -->
        <path d="M250 248 C236 254 218 260 208 266 C214 294 226 334 246 355 C254 334 256 286 250 248 Z"
          fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.9" opacity="0.72"/>
        <path d="M229 250 C222 252 217 258 220 264 C225 266 232 260 234 254 Z"
          fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.9"/>
      `
      : `
        <!-- Posterior Scapula with Spine & Acromion -->
        <path d="M252 246 C236 250 214 256 198 252 L206 272 C214 304 228 338 246 356 C255 332 258 282 252 246 Z"
          fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
        <path d="M254 275 Q228 268 197 250 L201 242 Q228 258 254 268 Z"
          fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.9"/>
      `;

    const clavicle = isAnt
      ? `<path d="M294 244 C272 235 236 234 202 242 C200 246 203 249 208 248 C238 241 271 243 293 250 Z"
          fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1"/>`
      : `<path d="M294 243 C270 237 234 236 204 244" fill="none" stroke="url(#bone-dark-grad)" stroke-width="5.5" opacity="0.5" stroke-linecap="round"/>`;

    const pelvisHalf = `
      <!-- Ilium Wing -->
      <path d="M282 528
               C264 510 238 500 222 508
               C212 518 214 542 226 558
               C234 570 238 584 240 598
               C252 606 266 604 274 590
               C282 574 282 550 282 528 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
      <!-- Obturator Ring (Pubis & Ischium) -->
      <path d="M242 596
               C254 606 278 608 298 610
               L298 624
               C286 630 274 638 262 638
               C250 638 244 624 242 612 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
      <!-- Obturator Foramen -->
      <ellipse cx="272" cy="620" rx="11" ry="8" fill="#1e293b" fill-opacity="0.35" stroke="#6f6556" stroke-width="0.9"/>
      <!-- Ischial Tuberosity / Acetabulum Cue -->
      <circle cx="242" cy="602" r="13" fill="url(#joint-shadow)"/>
      ${isAnt ? `<ellipse cx="228" cy="548" rx="4" ry="3.2" fill="#e8dfd0" stroke="#6f6556" stroke-width="0.8"/>` : `<ellipse cx="264" cy="634" rx="8" ry="6" fill="#d9ceb8" stroke="#6f6556" stroke-width="0.8"/>`}
    `;

    const upperLimb = `
      <!-- Humerus -->
      <circle cx="202" cy="268" r="14" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1"/>
      <path d="M194 274 C191 312 184 366 173 434 L158 454 C162 463 182 463 187 454 L184 432 C194 368 205 314 210 276 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.05"/>
      <circle cx="172" cy="456" r="14" fill="url(#joint-shadow)"/>
      ${!isAnt ? `<ellipse cx="174" cy="457" rx="6.5" ry="5.5" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.9"/>` : ''}

      <!-- Radius (lateral) -->
      <path d="M158 462 C152 504 142 560 132 608 L143 610 C152 562 162 508 167 464 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.95"/>
      <!-- Ulna (medial) -->
      <path d="M177 458 C172 502 164 560 154 612 L162 612 C173 560 183 506 187 460 Z"
        fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.95"/>
      <!-- Interosseous membrane hint -->
      <path d="M167 472 L159 606 L146 605 L159 472 Z" fill="#cbd5e1" fill-opacity="0.22"/>

      <!-- Carpals -->
      <rect x="132" y="612" width="32" height="17" rx="6" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.9"/>
      <!-- Metacarpals & Phalanges (Digits 1–5) -->
      <g fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.85">
        <!-- Thumb (lateral) -->
        <path d="M132 626 L116 646 L110 662 L117 666 L124 650 L138 632 Z"/>
        <!-- Index -->
        <path d="M136 629 L129 662 L125 696 L131 697 L136 664 L142 630 Z"/>
        <!-- Middle -->
        <path d="M144 629 L142 666 L142 708 L148 708 L149 666 L150 629 Z"/>
        <!-- Ring -->
        <path d="M151 629 L154 665 L157 704 L163 703 L161 664 L156 628 Z"/>
        <!-- Pinky -->
        <path d="M157 628 L166 658 L174 686 L180 684 L172 655 L162 626 Z"/>
      </g>
    `;

    const lowerLimb = `
      <!-- Femur Head, Neck, Trochanters & Shaft -->
      <circle cx="242" cy="602" r="13.5" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1"/>
      <path d="M234 598 L218 606 C210 612 208 624 216 634 L224 644
               C230 704 236 782 238 838 L234 854
               C242 864 268 864 275 854 L270 834
               C264 780 258 702 252 644
               C256 638 258 630 254 624 L244 612 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
      ${isAnt
        ? `<ellipse cx="254" cy="848" rx="11" ry="12" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>`
        : `<path d="M238 848 Q254 840 272 848" fill="none" stroke="#6f6556" stroke-width="1" opacity="0.5"/>`
      }
      <circle cx="254" cy="856" r="18" fill="url(#joint-shadow)"/>

      <!-- Tibia (medial, load-bearing) -->
      <path d="M244 866 C250 864 268 864 274 868 L271 886
               C269 946 270 1018 273 1076 L278 1090
               C271 1096 258 1096 253 1088 L255 1074
               C253 1016 250 946 247 886 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
      <!-- Fibula (lateral, slender) -->
      <path d="M235 874 C239 872 244 875 244 884
               L244 1076 L246 1094 C240 1098 234 1096 234 1088
               L236 1076 L235 884 Z"
        fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.95"/>
      <!-- Tibiofibular Interosseous membrane -->
      <path d="M244 892 L250 892 L254 1070 L244 1070 Z" fill="#cbd5e1" fill-opacity="0.22"/>

      <!-- Foot & Ankle -->
      <circle cx="256" cy="1096" r="14" fill="url(#joint-shadow)"/>
      ${isAnt
        ? `
          <path d="M240 1092 C248 1088 266 1088 272 1094 L274 1114 C258 1122 238 1122 228 1116 Z"
            fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1"/>
          <g fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.8">
            <path d="M268 1112 L268 1142 L260 1144 L259 1114 Z"/>
            <path d="M258 1114 L254 1145 L247 1145 L250 1114 Z"/>
            <path d="M249 1114 L242 1144 L236 1143 L242 1114 Z"/>
            <path d="M241 1114 L231 1141 L226 1139 L235 1114 Z"/>
            <path d="M234 1114 L222 1137 L218 1134 L228 1112 Z"/>
          </g>
        `
        : `
          <!-- Calcaneus & Posterior Tarsals -->
          <path d="M242 1092 C252 1088 266 1088 272 1096 L272 1134 C264 1144 244 1144 238 1132 Z"
            fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
        `
      }
    `;

    return `
      <g class="skeleton-half">
        ${ribs.join('')}
        ${scapula}
        ${clavicle}
        ${pelvisHalf}
        ${upperLimb}
        ${lowerLimb}
      </g>
    `;
  }

  function buildMidlineBones(view) {
    const isAnt = view === 'anterior';
    const vertebrae = [];
    // Cervical C1-C7
    for (let i = 0; i < 7; i++) {
      const y = 186 + i * 8.2;
      vertebrae.push(`<rect x="287" y="${y}" width="26" height="6.8" rx="2.5" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.7"/>`);
      if (!isAnt) {
        vertebrae.push(`<rect x="297.5" y="${y + 1.2}" width="5" height="6.2" rx="1.5" fill="#d3c7b0" stroke="#6f6556" stroke-width="0.6"/>`);
      }
    }
    // Thoracic T1-T12
    for (let i = 0; i < 12; i++) {
      const y = 248 + i * 14.5;
      vertebrae.push(`<rect x="286" y="${y}" width="28" height="11" rx="3" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.75" opacity="${isAnt ? 0.55 : 0.96}"/>`);
      if (!isAnt) {
        vertebrae.push(`<path d="M297 ${y + 2} L303 ${y + 2} L301 ${y + 13} L299 ${y + 13} Z" fill="#cabda4" stroke="#6f6556" stroke-width="0.6"/>`);
      }
    }
    // Lumbar L1-L5
    for (let i = 0; i < 5; i++) {
      const y = 424 + i * 18.8;
      vertebrae.push(`<rect x="282" y="${y}" width="36" height="15" rx="4" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="0.9"/>`);
      vertebrae.push(`<rect x="285" y="${y + 15}" width="30" height="3.2" rx="1" fill="url(#cartilage-grad)"/>`);
      if (!isAnt) {
        vertebrae.push(`<rect x="296" y="${y + 2.5}" width="8" height="11" rx="2" fill="#c9bca4" stroke="#6f6556" stroke-width="0.7"/>`);
      }
    }

    const skull = isAnt
      ? `
        <!-- Anterior Skull (Proportioned for Facial Expression & Mastication Overlay) -->
        <path d="M300 54 C327 54 344 77 343 108 C342 126 337 140 331 151 C325 164 316 178 300 182 C284 178 275 164 269 151 C263 140 258 126 257 108 C256 77 273 54 300 54 Z"
          fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.15"/>
        <!-- Zygomatic Arches -->
        <path d="M258 120 Q268 126 278 123 L276 128 Q266 131 258 126 Z" fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.7"/>
        <path d="M342 120 Q332 126 322 123 L324 128 Q334 131 342 126 Z" fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.7"/>
        <!-- Mandibular Contour Cue -->
        <path d="M266 134 C267 154 277 171 289 178 C294 181 306 181 311 178 C323 171 333 154 334 134"
          fill="none" stroke="#6f6556" stroke-width="0.9" opacity="0.6"/>
        <!-- Orbits -->
        <ellipse cx="282" cy="108" rx="10.5" ry="8.5" fill="#1b2434" fill-opacity="0.78" stroke="#6f6556" stroke-width="0.9"/>
        <ellipse cx="318" cy="108" rx="10.5" ry="8.5" fill="#1b2434" fill-opacity="0.78" stroke="#6f6556" stroke-width="0.9"/>
        <!-- Nasal Aperture -->
        <path d="M300 112 L294 132 L300 129 L306 132 Z" fill="#1b2434" fill-opacity="0.72"/>
        <!-- Teeth Line -->
        <path d="M285 151 Q300 155 315 151" fill="none" stroke="#6f6556" stroke-width="1.1"/>
        <path d="M288 148 L288 154 M294 149 L294 155 M300 149 L300 156 M306 149 L306 155 M312 148 L312 154" stroke="#6f6556" stroke-width="0.55" opacity="0.65"/>
      `
      : `
        <!-- Posterior Skull (Occiput & Superior Nuchal Line) -->
        <path d="M300 54 C328 54 345 78 344 109 C343 134 334 158 318 172 C311 177 289 177 282 172 C266 158 257 134 256 109 C255 78 272 54 300 54 Z"
          fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.15"/>
        <path d="M266 134 Q300 148 334 134 C329 158 318 172 300 175 C282 172 271 158 266 134 Z"
          fill="url(#bone-dark-grad)" stroke="#6f6556" stroke-width="0.9"/>
        <path d="M270 118 Q300 132 330 118" fill="none" stroke="#6f6556" stroke-width="0.9" stroke-dasharray="3 2" opacity="0.6"/>
        <circle cx="300" cy="126" r="2.8" fill="#8b7d66" opacity="0.72"/>
      `;

    const sternum = isAnt
      ? `
        <!-- Manubrium, Body & Xiphoid -->
        <path d="M288 242 Q300 248 312 242 L310 272 L290 272 Z" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1"/>
        <path d="M291 273 L309 273 L308 352 L300 370 L292 352 Z" fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1"/>
      `
      : '';

    const sacrum = `
      <!-- Sacrum & Coccyx -->
      <path d="M274 522 Q300 516 326 522 L316 588 L300 612 L284 588 Z"
        fill="url(#bone-grad)" stroke="#6f6556" stroke-width="1.1"/>
      ${!isAnt
        ? `<path d="M290 538 L293 538 M307 538 L310 538 M291 554 L294 554 M306 554 L309 554 M293 570 L296 570 M304 570 L307 570" stroke="#475569" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>`
        : ''
      }
      <!-- Pubic Symphysis -->
      ${isAnt ? `<rect x="296" y="608" width="8" height="17" rx="2" fill="url(#cartilage-grad)" stroke="#6f6556" stroke-width="0.8"/>` : ''}
    `;

    return `
      <g class="skeleton-midline">
        ${vertebrae.join('')}
        ${sacrum}
        ${sternum}
        ${skull}
      </g>
    `;
  }

  function buildSkeleton(view) {
    const left = buildLeftSideBones(view);
    return `
      ${buildBodySilhouette()}
      ${buildMidlineBones(view)}
      ${left}
      <g transform="translate(600, 0) scale(-1, 1)">
        ${left}
      </g>
    `;
  }

  window.Anatoma.SKELETON = {
    getDefs: getDefs,
    buildAnteriorSkeleton: function () { return buildSkeleton('anterior'); },
    buildPosteriorSkeleton: function () { return buildSkeleton('posterior'); }
  };
})();
