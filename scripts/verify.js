// Automated verification suite for Anatoma (runs in macOS JavaScriptCore `jsc`).
// Usage: /System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc scripts/verify.js

var window = this;
window.Anatoma = {};

// Minimal DOM/browser shims so controller scripts load cleanly for syntax & logic validation
var document = {
  readyState: 'loading',
  documentElement: {
    getAttribute: function () { return null; },
    setAttribute: function () {},
    removeAttribute: function () {}
  },
  getElementById: function () { return null; },
  querySelectorAll: function () { return []; },
  addEventListener: function () {}
};
var localStorage = { getItem: function () { return null; }, setItem: function () {} };
var performance = { now: function () { return Date.now(); } };
function requestAnimationFrame() { return 0; }
function cancelAnimationFrame() {}

function assert(cond, msg) {
  if (!cond) {
    throw new Error('ASSERTION FAILED: ' + msg);
  }
}

var scripts = [
  'js/data/muscles-lower.js',
  'js/data/muscles-upper.js',
  'js/data/muscles-trunk.js',
  'js/data/muscles-face.js',
  'js/data/regions-stacks.js',
  'js/svg/skeleton.js',
  'js/svg/paths-anterior.js',
  'js/svg/paths-posterior.js',
  'js/viewport.js',
  'js/renderer.js',
  'js/inspector.js',
  'js/quiz.js',
  'js/app.js'
];

// 1. Syntax & load check
for (var i = 0; i < scripts.length; i++) {
  load(scripts[i]);
}
print('[PASS] Loaded all ' + scripts.length + ' JS modules without syntax or runtime errors.');

var A = window.Anatoma;

// 2. Anatomical data completeness
assert(Array.isArray(A.MUSCLES), 'A.MUSCLES must be an array');
assert(A.MUSCLES.length === 97, 'Expected 97 muscles, got ' + A.MUSCLES.length);

var pdfMuscles = A.MUSCLES.filter(function (m) { return m.source === 'pdf'; });
assert(pdfMuscles.length === 39, 'Expected 39 pdf lower-extremity muscles, got ' + pdfMuscles.length);

var faceMuscles = A.MUSCLES.filter(function (m) { return m.region === 'face'; });
assert(faceMuscles.length === 19, 'Expected 19 face/mastication muscles, got ' + faceMuscles.length);

var baseRequired = ['id', 'name', 'region', 'compartment', 'layer', 'depthRank', 'primaryView', 'function'];
var fullRequired = baseRequired.concat(['origin', 'insertion', 'innervation']);
var seenIds = {};
for (var j = 0; j < A.MUSCLES.length; j++) {
  var m = A.MUSCLES[j];
  assert(!seenIds[m.id], 'Duplicate muscle id: ' + m.id);
  seenIds[m.id] = true;
  var req = m.fieldsMode === 'name-function' ? baseRequired : fullRequired;
  for (var f = 0; f < req.length; f++) {
    var k = req[f];
    assert(m[k] !== undefined && m[k] !== null && String(m[k]).trim() !== '', 'Missing field "' + k + '" on muscle: ' + m.id);
  }
  if (m.fieldsMode === 'name-function') {
    assert(m.origin === '' && m.insertion === '' && m.innervation === '', 'Face muscle must not store O/I/N: ' + m.id);
  }
  assert(['superficial', 'intermediate', 'deep'].indexOf(m.layer) !== -1, 'Invalid layer on ' + m.id + ': ' + m.layer);
  assert(['anterior', 'posterior'].indexOf(m.primaryView) !== -1, 'Invalid primaryView on ' + m.id);
}
print('[PASS] Data completeness validated for all 97 muscles (39 PDF + 24 upper + 15 trunk/neck + 19 face Name/Function-only).');

// 3. Skeleton & SVG definitions check
var defs = A.SKELETON.getDefs();
var antSkel = A.SKELETON.buildAnteriorSkeleton();
var postSkel = A.SKELETON.buildPosteriorSkeleton();
assert(typeof defs === 'string' && defs.indexOf('<defs>') !== -1, 'Invalid SVG defs');
assert(typeof antSkel === 'string' && antSkel.length > 500, 'Anterior skeleton too short');
assert(typeof postSkel === 'string' && postSkel.length > 500, 'Posterior skeleton too short');

var patternIds = {};
var patRe = /<pattern[^>]+id="([^"]+)"/g;
var match;
while ((match = patRe.exec(defs)) !== null) {
  patternIds[match[1]] = true;
}
print('[PASS] Skeleton builders & ' + Object.keys(patternIds).length + ' fiber patterns verified.');

// 4. SVG path & referential integrity
function validatePaths(map, viewName) {
  var keys = Object.keys(map);
  var failures = [];
  for (var idx = 0; idx < keys.length; idx++) {
    var id = keys[idx];
    var p = map[id];
    if (!A.MUSCLE_BY_ID[id]) {
      failures.push(viewName + ': orphan path id "' + id + '"');
      continue;
    }
    if (!Array.isArray(p.shapes) || p.shapes.length === 0) {
      failures.push(viewName + ':' + id + ' has no shapes');
    }
    if (p.fiberPattern && !patternIds[p.fiberPattern]) {
      failures.push(viewName + ':' + id + ' references unknown pattern "' + p.fiberPattern + '"');
    }
    if (typeof p.tone !== 'number' || p.tone < 1 || p.tone > 6) {
      failures.push(viewName + ':' + id + ' missing valid tone 1..6 (got ' + p.tone + ')');
    }
    if (!p.anchor || typeof p.anchor.x !== 'number' || typeof p.anchor.y !== 'number') {
      failures.push(viewName + ':' + id + ' invalid anchor');
    }
    if (!p.arrowFrom || typeof p.arrowFrom.x !== 'number' || typeof p.arrowFrom.y !== 'number') {
      failures.push(viewName + ':' + id + ' invalid arrowFrom');
    }
    var dist = Math.hypot(p.anchor.x - p.arrowFrom.x, p.anchor.y - p.arrowFrom.y);
    if (dist < 25) {
      failures.push(viewName + ':' + id + ' arrow too short (' + dist.toFixed(1) + ')');
    }
    var z = p.zoomBox;
    if (!z || typeof z.x !== 'number' || typeof z.y !== 'number' || z.w <= 0 || z.h <= 0) {
      failures.push(viewName + ':' + id + ' invalid zoomBox');
    } else {
      if (p.anchor.x < z.x || p.anchor.x > z.x + z.w || p.anchor.y < z.y || p.anchor.y > z.y + z.h) {
        failures.push(viewName + ':' + id + ' anchor (' + p.anchor.x + ',' + p.anchor.y + ') outside zoomBox');
      }
      if (p.arrowFrom.x < z.x || p.arrowFrom.x > z.x + z.w || p.arrowFrom.y < z.y || p.arrowFrom.y > z.y + z.h) {
        failures.push(viewName + ':' + id + ' arrowFrom (' + p.arrowFrom.x + ',' + p.arrowFrom.y + ') outside zoomBox');
      }
    }
  }
  return failures;
}

var pathFailures = validatePaths(A.PATHS_ANTERIOR, 'anterior').concat(validatePaths(A.PATHS_POSTERIOR, 'posterior'));
for (var mi = 0; mi < A.MUSCLES.length; mi++) {
  var mu = A.MUSCLES[mi];
  var targetMap = mu.primaryView === 'posterior' ? A.PATHS_POSTERIOR : A.PATHS_ANTERIOR;
  if (!targetMap[mu.id]) {
    pathFailures.push('Muscle "' + mu.id + '" missing from primaryView "' + mu.primaryView + '"');
  }
}
assert(pathFailures.length === 0, 'Path integrity failures:\n  - ' + pathFailures.join('\n  - '));
print('[PASS] SVG path integrity verified (' + Object.keys(A.PATHS_ANTERIOR).length + ' anterior, ' + Object.keys(A.PATHS_POSTERIOR).length + ' posterior; 0 orphans, 0 missing, all anchors/arrows enclosed).');

// 5. Stack referential integrity
var stackIds = Object.keys(A.STACKS);
var stackFailures = [];
for (var si = 0; si < stackIds.length; si++) {
  var st = A.STACKS[stackIds[si]];
  var memberSet = {};
  for (var li = 0; li < st.layers.length; li++) {
    var lyr = st.layers[li];
    for (var lmi = 0; lmi < lyr.muscleIds.length; lmi++) {
      var mid = lyr.muscleIds[lmi];
      if (!A.MUSCLE_BY_ID[mid]) {
        stackFailures.push('Stack "' + st.id + '" contains unknown muscle "' + mid + '"');
      }
      memberSet[mid] = true;
    }
  }
  st._memberSet = memberSet;
}
for (var ms = 0; ms < A.MUSCLES.length; ms++) {
  var mm = A.MUSCLES[ms];
  if (mm.stackId) {
    if (!A.STACKS[mm.stackId]) {
      stackFailures.push('Muscle "' + mm.id + '" points to unknown stackId "' + mm.stackId + '"');
    } else if (!A.STACKS[mm.stackId]._memberSet[mm.id]) {
      stackFailures.push('Muscle "' + mm.id + '" has stackId "' + mm.stackId + '" but is not listed inside that stack');
    }
  }
}
assert(stackFailures.length === 0, 'Stack integrity failures:\n  - ' + stackFailures.join('\n  - '));
assert(stackIds.length === 15, 'Expected 15 stacks, got ' + stackIds.length);
print('[PASS] All ' + stackIds.length + ' stacks cross-referenced cleanly.');

// 6. Quiz Engine Stress Test (50 questions per area)
var totalQs = 0;
for (var ai = 0; ai < A.QUIZ_AREAS.length; ai++) {
  var area = A.QUIZ_AREAS[ai];
  assert(area.muscleIds.length > 0, 'Empty quiz area: ' + area.id);
  var sess = A.QUIZ.createQuizSession({
    areaId: area.id,
    attributes: ['name', 'origin', 'insertion', 'innervation', 'function'],
    format: 'mc',
    length: 50
  });
  var prevAttr = null;
  for (var qn = 0; qn < 50; qn++) {
    var q = sess.nextQuestion();
    if (q.muscle.fieldsMode === 'name-function') {
      assert(q.attribute === 'name' || q.attribute === 'function', 'Face muscle quizzed on forbidden attr "' + q.attribute + '": ' + q.muscle.id);
    }
    assert(q.attribute !== prevAttr, 'Consecutive attribute repeat in area "' + area.id + '": ' + q.attribute);
    prevAttr = q.attribute;
    assert(q.options.length === 4, 'Expected 4 MC options in ' + area.id + ', got ' + q.options.length);
    var normSeen = {};
    var correctCount = 0;
    for (var oi = 0; oi < q.options.length; oi++) {
      var opt = q.options[oi];
      var norm = A.QUIZ.normalizeText(opt.text);
      assert(norm.length > 0, 'Empty option text in ' + area.id);
      assert(!normSeen[norm], 'Duplicate MC option in ' + area.id + ' (' + q.muscle.id + ' / ' + q.attribute + '): "' + opt.text + '"');
      normSeen[norm] = true;
      if (opt.correct) {
        correctCount++;
        assert(norm === A.QUIZ.normalizeText(q.muscle[q.attribute]), 'Correct option mismatch on ' + q.muscle.id);
      }
    }
    assert(correctCount === 1, 'Expected exactly 1 correct answer, got ' + correctCount);
    var pMap = q.muscle.primaryView === 'posterior' ? A.PATHS_POSTERIOR : A.PATHS_ANTERIOR;
    assert(Boolean(pMap[q.muscle.id]), 'Quiz target missing SVG path: ' + q.muscle.id);
    sess.recordAnswer(q, qn % 3 !== 0);
    totalQs++;
  }
}
print('[PASS] Quiz engine stress-tested: ' + totalQs + ' questions across ' + A.QUIZ_AREAS.length + ' areas (4 unique options, 1 correct, 0 consecutive attribute repeats).');

// 7. Reference plates metadata check
assert(A.REFERENCE_PLATES.length === 4, 'Expected 4 reference plates');
print('[PASS] All checks passed!');
