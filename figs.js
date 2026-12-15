/* ══════════════════════════════════════════════════════════════
   기본도법 마스터 — 그림 모음 (그림02 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기)과 lesson.js(슬라이드)가 함께 부른다.

   한 칸의 모양
     'why-<작도키>': { cap:'캡션 한 줄', cards:['작도 이름'], draw:function(){ … } }
       작도키 = index.html 의 CONS 키(bisect · perp · divide …)
       배우기에서는 마지막 단계의 「왜 되나?」 설명 아래에 나온다.
       슬라이드에서는 「왜 ~」 장의 pic:'why-…' 가 이 그림을 부른다 — labels:false 로.
       슬라이드 요점의 {{빈칸}} 답이 그림 글자로 보이면 안 되므로, 그 글자는 ans:1 로 그렸다(슬라이드에서 ? 로 가려짐).

   작도 과정 자체는 index.html 의 캔버스가 단계별로 그린다. 여기 그림은 **원리** 만 보여 준다.
   점 이름(A·B·C…)은 배우기 캔버스와 같게 두었다. 교과서(기초제도 78~85쪽)와 다른 곳:
   수직 2등분의 2등분점을 교과서는 E, 이 도구는 M 으로 부른다.
   길이·각도는 모두 그림 안에서 계산한 값이다(치수 숫자는 넣지 않았다 — 60°·30°·90° 만 원리 그대로).
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C, t = F.t, line = F.line;
  var R2D = 180 / Math.PI;

  /* ── 작은 도우미 ── */
  function pol(c, r, deg) { return [c[0] + r * Math.cos(deg / R2D), c[1] + r * Math.sin(deg / R2D)]; }
  function ang(c, p) { return Math.atan2(p[1] - c[1], p[0] - c[0]) * R2D; }
  function dist(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  /* 원호: a0 → a1 (도, 화면 기준 시계방향이 +) */
  function arc(c, r, a0, a1, o) {
    var p0 = pol(c, r, a0), p1 = pol(c, r, a1), d = a1 - a0;
    return F.path('M' + p0[0].toFixed(1) + ',' + p0[1].toFixed(1) + ' A' + r + ',' + r + ' 0 ' +
      (Math.abs(d) > 180 ? 1 : 0) + ' ' + (d > 0 ? 1 : 0) + ' ' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1), o);
  }
  function seg(a, b, o) { return line(a[0], a[1], b[0], b[1], o); }
  function dot(p, c, r) { return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (r || 4) + '" fill="' + (c || C.ink) + '"/>'; }
  /* 점 + 이름. dx,dy 는 글자 자리 */
  function pt(p, lab, dx, dy, c) {
    return dot(p, c) + t(p[0] + dx, p[1] + dy, lab, { a: 'm', b: 1, size: 16, c: c || C.ink });
  }
  /* 같은 길이 표시 — 선분 가운데에 짧은 빗금 k 개 */
  function ticks(a, b, k, c) {
    var m = mid(a, b), th = Math.atan2(b[1] - a[1], b[0] - a[0]), ux = Math.cos(th), uy = Math.sin(th);
    var nx = -uy, ny = ux, s = '';
    for (var i = 0; i < k; i++) {
      var o = (i - (k - 1) / 2) * 6, cx = m[0] + ux * o, cy = m[1] + uy * o;
      s += line(cx - nx * 7, cy - ny * 7, cx + nx * 7, cy + ny * 7, { c: c || C.red, w: 2 });
    }
    return s;
  }
  /* 직각 표시 — 꼭짓점 p, 두 방향(단위벡터) u·v */
  function rightMark(p, u, v, s) {
    s = s || 14;
    return F.poly([[p[0] + u[0] * s, p[1] + u[1] * s], [p[0] + (u[0] + v[0]) * s, p[1] + (u[1] + v[1]) * s],
      [p[0] + v[0] * s, p[1] + v[1] * s]], { c: C.ink, w: 1.4 });
  }
  function unit(a, b) { var d = dist(a, b); return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (o.fill || 'none') +
      '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 2.2) + '"' +
      (o.dash ? ' stroke-dasharray="' + o.dash + '"' : '') + '/>';
  }
  function circ(c, r, o) {
    o = o || {};
    return F.circle(c[0], c[1], r, { fill: o.fill || 'none', c: o.c || C.ink, w: o.w || 1.6, dash: o.dash });
  }
  /* 두 선분(p1-p2, p3-p4)의 교점 */
  function lli(p1, p2, p3, p4) {
    var d = (p1[0] - p2[0]) * (p3[1] - p4[1]) - (p1[1] - p2[1]) * (p3[0] - p4[0]);
    var a = p1[0] * p2[1] - p1[1] * p2[0], b = p3[0] * p4[1] - p3[1] * p4[0];
    return [(a * (p3[0] - p4[0]) - (p1[0] - p2[0]) * b) / d, (a * (p3[1] - p4[1]) - (p1[1] - p2[1]) * b) / d];
  }

  return {

  /* ─────────── 선분의 수직 2등분 ─────────── */
  'why-bisect': { cards: ['선분의 수직 2등분'],
    cap: '수직 2등분 — 반지름이 선분의 절반보다 커야 두 원호가 두 점에서 만나고, 그 교점은 A·B 에서 거리가 같다',
    draw: function () {
      var s = divider(240, 16, 244);
      /* 왼쪽: 반지름이 작으면 */
      var A = [40, 150], B = [200, 150], r = 62;
      s += t(120, 26, '반지름이 절반보다 작으면', { a: 'm', b: 1 });
      s += seg(A, B, { w: 2.6 }) + arc(A, r, -52, 52, { c: C.orange, w: 2 }) + arc(B, r, 128, 232, { c: C.orange, w: 2 });
      s += pt(A, 'A', 0, 20) + pt(B, 'B', 0, 20);
      s += t(120, 104, '✗', { a: 'm', b: 1, size: 22, c: C.red });
      s += t(120, 250, '원호가 만나지 않는다', { a: 'm', size: 15, c: C.red, b: 1 });
      /* 오른쪽: 반지름이 크면 */
      var A2 = [280, 150], B2 = [440, 150], R = 100, h = Math.sqrt(R * R - 80 * 80);
      var Cp = [360, 150 - h], D = [360, 150 + h], M = [360, 150];
      s += t(360, 26, '절반보다 크면', { a: 'm', b: 1 });
      s += seg(Cp, A2, { c: C.blue, w: 1.4 }) + seg(Cp, B2, { c: C.blue, w: 1.4 }) +
        ticks(Cp, A2, 1) + ticks(Cp, B2, 1);
      s += seg(A2, B2, { w: 2.6 }) + arc(A2, R, -44, 44, { c: C.orange, w: 2 }) + arc(B2, R, 136, 224, { c: C.orange, w: 2 });
      s += seg([360, 150 - h - 6], [360, 150 + h + 6], { c: C.green, w: 2.6 });
      s += rightMark(M, [1, 0], [0, -1], 11);
      s += pt(A2, 'A', -4, 20) + pt(B2, 'B', 4, 20) + pt(Cp, 'C', 0, -22, C.green) + pt(D, 'D', 0, 22, C.green) +
        dot(M, C.green);
      s += t(474, 100, 'CA = CB', { a: 'e', b: 1, c: C.blue, size: 15 });
      s += t(360, 254, 'C·D 는 A·B 에서 거리가 같다', { a: 'm', size: 15, c: C.green, b: 1 });
      return F.svg(480, 272, s);
    } },

  /* ─────────── 직선 밖의 점에서 수선 ─────────── */
  'why-perp': { cards: ['직선 밖의 점에서 수선 긋기'],
    cap: '수선 — P 도 Q 도 A·B 에서 거리가 같으니, P 와 Q 를 이은 선은 직선과 직각이다',
    draw: function () {
      var P = [220, 44], A = [140, 150], B = [300, 150], Q = [220, 244], Fp = [220, 150];
      var s = line(30, 150, 410, 150, { w: 2.6 });
      s += seg(P, A, { c: C.blue, w: 1.6 }) + seg(P, B, { c: C.blue, w: 1.6 }) + ticks(P, A, 1, C.blue) + ticks(P, B, 1, C.blue);
      s += seg(Q, A, { c: C.orange, w: 1.6 }) + seg(Q, B, { c: C.orange, w: 1.6 }) + ticks(Q, A, 2, C.orange) + ticks(Q, B, 2, C.orange);
      s += seg([220, 28], [220, 262], { c: C.green, w: 2.6 });
      s += rightMark(Fp, [1, 0], [0, -1], 13);
      s += pt(P, 'P', -18, -2) + pt(A, 'A', -12, -16) + pt(B, 'B', 12, -16) + pt(Q, 'Q', -18, 2);
      s += t(330, 64, 'PA = PB', { b: 1, c: C.blue }) + t(330, 232, 'QA = QB', { b: 1, c: C.orange });
      s += t(246, 132, '직각', { b: 1, c: C.green, size: 15 });
      s += t(470, 150, '직선', { a: 'e', size: 14, c: C.sub });
      return F.svg(480, 276, s);
    } },

  /* ─────────── 선분 n등분 ─────────── */
  'why-divide': { cards: ['선분을 n등분하기 (5등분)'],
    cap: '평행선 비례 — 두 보조선에서 각각 일정한 간격으로 나누면 AB 위의 등분점은 같다',
    draw: function () {
      var A = [40, 214], B = [440, 214], n = 5, s = '';
      function set(deg, step, col) {
        var u = [Math.cos(deg / R2D), -Math.sin(deg / R2D)], out = '';
        var end = [A[0] + u[0] * step * n, A[1] + u[1] * step * n];
        out += seg(A, end, { c: col, w: 1.6 });
        for (var k = 1; k <= n; k++) {
          var p = [A[0] + u[0] * step * k, A[1] + u[1] * step * k], q = [A[0] + (B[0] - A[0]) * k / n, A[1]];
          out += seg(p, q, { c: col, w: 1.3, dash: '5 4' }) + dot(p, col, 3.2);
        }
        return { s: out, end: end };
      }
      var s1 = set(42, 46, C.blue), s2 = set(16, 74, C.orange);
      s += s1.s + s2.s + seg(A, B, { w: 2.6 });
      for (var k = 1; k < n; k++) s += dot([A[0] + (B[0] - A[0]) * k / n, A[1]], C.green, 5);
      s += pt(A, 'A', -4, 20) + pt(B, 'B', 4, 20);
      s += t(s1.end[0] - 6, s1.end[1] - 14, '보조선 ①', { a: 'm', b: 1, c: C.blue, size: 15 });
      s += t(s2.end[0] - 4, s2.end[1] - 16, '보조선 ②', { a: 'm', b: 1, c: C.orange, size: 15 });
      s += t(240, 244, '두 보조선 모두 같은 등분점에 떨어진다', { a: 'm', b: 1, c: C.green, size: 15 });
      return F.svg(480, 262, s);
    } },

  /* ─────────── 각의 2등분 ─────────── */
  'why-angle': { cards: ['각의 2등분'],
    cap: '각의 2등분 — OC = OD, CE = DE, OE 는 공통 → 두 삼각형이 합동이라 두 각이 같다',
    draw: function () {
      var O = [48, 232], th = 46, rc = 170, rr = 132;
      var Cp = pol(O, rc, 0), D = pol(O, rc, -th);
      var half = rc * Math.sin(th / 2 / R2D), foot = rc * Math.cos(th / 2 / R2D);
      var E = pol(O, foot + Math.sqrt(rr * rr - half * half), -th / 2);
      var s = '';
      s += F.poly([O, Cp, E], { close: 1, fill: C.blueL, c: 'none', w: 0 }) + F.poly([O, D, E], { close: 1, fill: C.orangeL, c: 'none', w: 0 });
      s += seg(O, pol(O, 420, 0), { w: 2.6 }) + seg(O, pol(O, 300, -th), { w: 2.6 });
      s += seg(Cp, E, { c: C.blue, w: 1.6 }) + seg(D, E, { c: C.orange, w: 1.6 });
      s += seg(O, pol(O, dist(O, E) + 40, -th / 2), { c: C.green, w: 2.4 });
      s += ticks(O, Cp, 1) + ticks(O, D, 1) + ticks(Cp, E, 2) + ticks(D, E, 2);
      s += arc(O, 58, -th / 2 + 2, -2, { c: C.blue, w: 2 }) + arc(O, 66, -th + 2, -th / 2 - 2, { c: C.orange, w: 2 });
      s += pt(O, 'O', -14, 12) + pt(Cp, 'C', 0, 20) + pt(D, 'D', -16, -8) + pt(E, 'E', 16, -8, C.green);
      s += t(300, 44, '△OCE ≡ △ODE', { a: 'm', b: 1, size: 17, ans: 1 });
      s += t(300, 70, '(세 변이 각각 같다)', { a: 'm', size: 14, c: C.sub });
      s += t(460, 196, '같은 변은 같은 빗금', { a: 'e', size: 14, c: C.red });
      return F.svg(480, 262, s);
    } },

  /* ─────────── 직각의 3등분 ─────────── */
  'why-trisect': { cards: ['직각의 3등분'],
    cap: '직각의 3등분 — 반지름과 같은 길이의 현은 정삼각형을 만들어 중심각이 60°, 그래서 90° 가 30° 씩 셋으로 나뉜다',
    draw: function () {
      var O = [60, 238], r = 172, Cp = pol(O, r, 0), D = pol(O, r, -90), E = pol(O, r, -60), Fp = pol(O, r, -30);
      var s = '';
      s += F.poly([O, Cp, E], { close: 1, fill: C.blueL, c: C.blue, w: 1.6 });
      s += arc(O, r, 0, -90, { c: C.grayM, w: 1.4 });
      s += seg(O, pol(O, r + 30, 0), { w: 2.6 }) + seg(O, pol(O, r + 20, -90), { w: 2.6 });
      s += seg(O, pol(O, r + 22, -60), { c: C.green, w: 2.4 }) + seg(O, pol(O, r + 22, -30), { c: C.green, w: 2.4 });
      s += ticks(O, Cp, 1, C.blue) + ticks(O, E, 1, C.blue) + ticks(Cp, E, 1, C.blue);
      s += rightMark(O, [1, 0], [0, -1], 14);
      [15, 45, 75].forEach(function (a) { var p = pol(O, 98, -a); s += t(p[0], p[1], '30°', { a: 'm', b: 1, size: 14, c: C.green }); });
      s += pt(O, 'O', -14, 12) + pt(Cp, 'C', 0, 20) + pt(D, 'D', -16, 0) + pt(E, 'E', 8, -16, C.green) + pt(Fp, 'F', 16, -8, C.green);
      s += t(270, 50, 'OC = OE = CE = 반지름', { b: 1, c: C.blue, size: 15 });
      s += t(270, 76, '→ 정삼각형, ∠COE = 60°', { b: 1, c: C.blue, size: 15, ans: 1 });
      s += t(270, 118, 'D 에서 똑같이 재면', { b: 1, c: C.orange, size: 15 });
      s += t(270, 144, '∠DOF = 60° → ∠COF = 30°', { b: 1, c: C.orange, size: 15, ans: 1 });
      return F.svg(480, 272, s);   /* 아래 「C」 글자가 잘려 높이 +10 (12-08 검수) */
    } },

  /* ─────────── 정육각형 ─────────── */
  'why-hexagon': { cards: ['원에 내접하는 정육각형'],
    cap: '정육각형 — 정삼각형 6개라서 한 변 = 반지름. 육각 너트·볼트머리를 그릴 때 그대로 쓴다',
    draw: function () {
      var Oc = [128, 132], r = 104, s = divider(262, 16, 250), V = [];
      for (var i = 0; i < 6; i++) V.push(pol(Oc, r, -90 + 60 * i));
      for (i = 0; i < 6; i++) s += F.poly([Oc, V[i], V[(i + 1) % 6]], { close: 1, fill: i % 2 ? C.blueL : '#fff', c: C.blue, w: 1.2 });
      s += circ(Oc, r, { c: C.sub, w: 1.2 });
      s += F.poly(V, { close: 1, c: C.green, w: 2.6 });
      s += seg(Oc, V[1], { c: C.orange, w: 2.4 }) + seg(V[1], V[2], { c: C.orange, w: 2.4 });
      var m1 = mid(Oc, V[1]), m2 = mid(V[1], V[2]);
      s += t(m1[0] - 6, m1[1] - 12, 'r', { a: 'm', b: 1, c: C.orange, size: 17 }) + t(m2[0] + 14, m2[1], 'r', { a: 'm', b: 1, c: C.orange, size: 17 });
      s += dot(Oc);
      s += t(128, 262, '한 변 = 반지름 r', { a: 'm', b: 1, c: C.green });
      /* 쓰임: 육각 너트를 위에서 본 모양 */
      var N = [372, 128], R = 80, H = [];
      for (i = 0; i < 6; i++) H.push(pol(N, R, 60 * i));
      s += t(372, 26, '육각 너트 (위에서)', { a: 'm', b: 1 });
      s += F.poly(H, { close: 1, fill: C.grayL, w: 2.4 });
      s += circ(N, R * Math.cos(30 / R2D), { w: 1.2 }) + circ(N, 32, { w: 2.2, fill: '#fff' });
      s += line(N[0] - R - 14, N[1], N[0] + R + 14, N[1], { c: C.sub, w: 1, dash: 'center' }) +
        line(N[0], N[1] - R - 12, N[0], N[1] + R + 12, { c: C.sub, w: 1, dash: 'center' });
      s += t(372, 250, '바깥 모양 = 정육각형', { a: 'm', size: 14, c: C.sub });
      s += t(372, 270, '같은 작도로 그린다', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 280, s);
    } },

  /* ─────────── 정오각형 ─────────── */
  'why-pentagon': { cards: ['원에 내접하는 정오각형'],
    cap: '정오각형 — 반지름으로 원둘레를 찍으면 6번에 닫힌다(정육각형). 그래서 한 변 CF 를 먼저 만들어 5번에 닫는다',
    draw: function () {
      var s = divider(240, 16, 262), r = 92;
      var O1 = [120, 152], H = [];
      for (var i = 0; i < 6; i++) H.push(pol(O1, r, -90 + 60 * i));
      s += t(120, 26, '반지름 r 로 찍으면', { a: 'm', b: 1 });
      s += circ(O1, r, { c: C.sub, w: 1.2 }) + F.poly(H, { close: 1, c: C.orange, w: 1.8, dash: '6 4' });
      H.forEach(function (p, k) { s += dot(p, C.orange, 4.2); });
      s += seg(O1, H[0], { c: C.blue, w: 2 }) + t(O1[0] + 10, O1[1] - 46, 'r', { b: 1, c: C.blue, size: 17 });
      s += t(120, 270, '6번 → 정육각형', { a: 'm', b: 1, c: C.orange });
      var O2 = [360, 152], P = [];
      for (i = 0; i < 5; i++) P.push(pol(O2, r, -90 + 72 * i));
      s += t(360, 26, '한 변 CF 로 찍으면', { a: 'm', b: 1 });
      s += circ(O2, r, { c: C.sub, w: 1.2 }) + F.poly(P, { close: 1, c: C.green, w: 2.4 });
      s += seg(P[0], P[1], { c: C.orange, w: 3.4 });
      s += seg(O2, P[0], { c: C.blue, w: 2 }) + t(O2[0] - 14, O2[1] - 46, 'r', { b: 1, c: C.blue, size: 17 });
      s += pt(P[0], 'C', -20, -12, C.orange) + pt(P[1], 'F', 16, -6, C.orange);
      s += t(346, 270, '5번 → 정오각형', { a: 'e', b: 1, c: C.green }) + t(356, 270, '(CF > r)', { b: 1, c: C.green, ans: 1 });
      return F.svg(480, 288, s);
    } },

  /* ─────────── 세 점을 지나는 원 ─────────── */
  'why-circum': { cards: ['세 점을 지나는 원 (외접원)'],
    cap: '외접원 — 두 수직 이등분선이 만나는 점 O 는 A·B·C 모두에서 거리가 같다 = 원의 중심',
    draw: function () {
      var Oc = [196, 140], R = 104;
      var A = pol(Oc, R, 152), B = pol(Oc, R, 22), Cp = pol(Oc, R, 258);
      function bis(p, q, ext) {
        var m = mid(p, q), u = unit(p, q), n = [-u[1], u[0]];
        return seg([m[0] - n[0] * ext, m[1] - n[1] * ext], [m[0] + n[0] * ext, m[1] + n[1] * ext], { c: C.orange, w: 1.4, dash: '6 4' });
      }
      var s = F.poly([A, B, Cp], { close: 1, c: C.sub, w: 1.2 });
      s += bis(A, B, 120) + bis(B, Cp, 124);
      s += circ(Oc, R, { c: C.green, w: 2.4 });
      s += seg(Oc, A, { c: C.blue, w: 1.8 }) + seg(Oc, B, { c: C.blue, w: 1.8 }) + seg(Oc, Cp, { c: C.blue, w: 1.8 });
      s += ticks(Oc, A, 1, C.blue) + ticks(Oc, B, 1, C.blue) + ticks(Oc, Cp, 1, C.blue);
      s += pt(A, 'A', -14, 8) + pt(B, 'B', 16, 6) + pt(Cp, 'C', -14, -8) + pt(Oc, 'O', 14, 14, C.green);
      s += t(330, 64, 'OA = OB = OC', { b: 1, c: C.blue, size: 17, ans: 1 });
      s += t(330, 92, '세 점에서 같은 거리', { size: 15, ans: 1 });
      s += t(330, 114, '= 원의 중심', { size: 15, b: 1, c: C.green });
      s += t(330, 214, '- - 수직 이등분선', { size: 14, c: C.orange, b: 1 });
      return F.svg(480, 262, s);
    } },

  /* ─────────── 타원 (동심원법) ─────────── */
  'why-ellipse': { cards: ['장축·단축이 주어진 타원 (동심원법)'],
    cap: '동심원법 — 점 P 의 가로 위치는 큰 원(장축원)의 E 에서, 세로 위치는 작은 원(단축원)의 F 에서 온다 = 원을 세로로 누른 모양',
    draw: function () {
      var O = [168, 144], a = 112, b = 64, deg = -52;
      var E = pol(O, a, deg), Fp = pol(O, b, deg), P = [E[0], Fp[1]];
      var s = circ(O, a, { c: C.sub, w: 1.2, dash: '5 4' }) + circ(O, b, { c: C.sub, w: 1.2, dash: '5 4' });
      s += line(O[0] - a - 12, O[1], O[0] + a + 12, O[1], { c: C.sub, w: 1, dash: 'center' }) +
        line(O[0], O[1] - a - 10, O[0], O[1] + a + 10, { c: C.sub, w: 1, dash: 'center' });
      s += ell(O[0], O[1], a, b, { c: C.green, w: 2.6 });
      /* 누르는 화살표 */
      var x = O[0] - 62, yb = Math.sqrt(a * a - 62 * 62), ye = b * Math.sqrt(1 - (62 / a) * (62 / a));
      s += F.arrow(x, O[1] - yb + 2, x, O[1] - ye - 4, { c: C.red, w: 2, head: 10 }) +
        F.arrow(x, O[1] + yb - 2, x, O[1] + ye + 4, { c: C.red, w: 2, head: 10 });
      s += seg(O, E, { c: C.sub, w: 1.2 });
      s += seg(E, P, { c: C.blue, w: 2.2 }) + seg(Fp, P, { c: C.orange, w: 2.2 });
      s += pt(E, 'E', 10, -12, C.blue) + pt(Fp, 'F', -14, -10, C.orange) + pt(P, 'P', 16, 4, C.green) + dot(O);
      s += t(310, 58, '세로선 ← 큰 원의 E', { b: 1, c: C.blue, size: 15 });
      s += t(310, 84, '가로선 ← 작은 원의 F', { b: 1, c: C.orange, size: 15 });
      s += t(310, 110, '두 선의 교점 = P', { b: 1, c: C.green, size: 15 });
      s += t(310, 206, '원을 세로로 누르면', { b: 1, c: C.red, size: 15 });
      s += t(310, 230, '→ 타원', { b: 1, c: C.red, size: 15 });
      return F.svg(480, 290, s);
    } }

  };
})();
