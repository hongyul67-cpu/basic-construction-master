/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 기본 도법 작도 수업 슬라이드 22장에서 자료 열기 (작도와 투상)
   _작업/모듈편성/작도투상-장별자료.mjs 가 만든다. 손으로 고치면 다음 생성 때 덮인다.

   ▸ 선생님이 띄우는 장(lesson.js)마다 공용 뷰어(links/board-pro.js)의 「이 장의 활동지」가 생긴다.
     그 활동지는 같은 장의 그림 · 요점 · 「같이 복습하자」 발문을 그대로 쓰는 학생 PC 화면이고,
     같은 화면에서 A4 로 인쇄한다. 여기서는 장 주소(materialId)와 관련 자료(materials)만 붙인다.
   ▸ 주소
       index.html?bp-slide=bc-1   → 선생님 · 1장을 바로 연다
       index.html?bp-sheet=bc-1   → 학생 · 1장의 PC 활동지를 바로 연다
   ▸ 주차 유인물은 다른 수치·부품을 쓰므로 이름 앞에 「응용」을 붙였다.
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  var ROWS = [["작도 — 자와 컴퍼스만으로",[["이어서 · 1주 모듈 설명 「같은 거리를 만드는 두 원호」","plane-outline.html?w=1#slides"],
    ["응용 · 1주 유인물 「기준점과 수직이등분선」(다른 사례: AB = 48 mm 예제)","handout/w01.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["핵심은 하나 — 교점을 쓴다",[["이어서 · 1주 모듈 설명 「같은 거리를 만드는 두 원호」","plane-outline.html?w=1#slides"],
    ["응용 · 1주 유인물 「기준점과 수직이등분선」(다른 사례: AB = 48 mm 예제)","handout/w01.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["선의 색이 하는 말",[["이어서 · 1주 모듈 설명 「같은 거리를 만드는 두 원호」","plane-outline.html?w=1#slides"],
    ["응용 · 1주 유인물 「기준점과 수직이등분선」(다른 사례: AB = 48 mm 예제)","handout/w01.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["선분의 수직 2등분",[["이어서 · 1주 모듈 설명 「같은 거리를 만드는 두 원호」","plane-outline.html?w=1#slides"],
    ["응용 · 1주 유인물 「기준점과 수직이등분선」(다른 사례: AB = 48 mm 예제)","handout/w01.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["왜 수직이 되나",[["이어서 · 1주 모듈 설명 「같은 거리를 만드는 두 원호」","plane-outline.html?w=1#slides"],
    ["응용 · 1주 유인물 「기준점과 수직이등분선」(다른 사례: AB = 48 mm 예제)","handout/w01.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["직선 밖의 점에서 수선 긋기",[["이어서 · 3주 모듈 설명 「기준선에서 윤곽 옮기기」","plane-outline.html?w=3#slides"],
    ["응용 · 3주 유인물 「기준선이 있는 평면 형상도」(다른 사례: 부품 지시 치수)","handout/w03.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["왜 수선이 되나",[["이어서 · 3주 모듈 설명 「기준선에서 윤곽 옮기기」","plane-outline.html?w=3#slides"],
    ["응용 · 3주 유인물 「기준선이 있는 평면 형상도」(다른 사례: 부품 지시 치수)","handout/w03.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["선분을 5등분하기",[["이어서 · 3주 모듈 설명 「기준선에서 윤곽 옮기기」","plane-outline.html?w=3#slides"],
    ["응용 · 3주 유인물 「기준선이 있는 평면 형상도」(다른 사례: 부품 지시 치수)","handout/w03.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["왜 5등분이 되나 — 평행선 비례",[["이어서 · 3주 모듈 설명 「기준선에서 윤곽 옮기기」","plane-outline.html?w=3#slides"],
    ["응용 · 3주 유인물 「기준선이 있는 평면 형상도」(다른 사례: 부품 지시 치수)","handout/w03.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["각의 2등분",[["이어서 · 2주 모듈 설명 「각의 양쪽 출발점 맞추기」","plane-outline.html?w=2#slides"],
    ["응용 · 2주 유인물 「각을 이등분하는 순서 만들기」(다른 사례: 60° 예제와 짝의 작도)","handout/w02.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["왜 반으로 갈리나 — 삼각형 합동",[["이어서 · 2주 모듈 설명 「각의 양쪽 출발점 맞추기」","plane-outline.html?w=2#slides"],
    ["응용 · 2주 유인물 「각을 이등분하는 순서 만들기」(다른 사례: 60° 예제와 짝의 작도)","handout/w02.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["직각의 3등분",[["이어서 · 2주 모듈 설명 「각의 양쪽 출발점 맞추기」","plane-outline.html?w=2#slides"],
    ["응용 · 2주 유인물 「각을 이등분하는 순서 만들기」(다른 사례: 60° 예제와 짝의 작도)","handout/w02.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["반지름과 같은 현 = 중심각 60°",[["이어서 · 2주 모듈 설명 「각의 양쪽 출발점 맞추기」","plane-outline.html?w=2#slides"],
    ["응용 · 2주 유인물 「각을 이등분하는 순서 만들기」(다른 사례: 60° 예제와 짝의 작도)","handout/w02.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["원에 내접하는 정육각형",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["육각 볼트머리를 그릴 때 그대로",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["원에 내접하는 정오각형",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["정오각형은 왜 한 단계 더 필요한가",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["세 점을 지나는 원 (외접원)",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["왜 그 점이 중심인가",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["타원 — 동심원법",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["타원은 원을 한 방향으로 누른 것",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]],
    ["여기서 배운 것이 어디에 쓰이나",[["이어서 · 4주 모듈 설명 「짝이 그대로 재현할 수 있는가」","plane-outline.html?w=4#slides"],
    ["응용 · 4주 유인물 「짝이 그대로 그릴 수 있는 작도 순서」(다른 사례: 짝의 메모 세 장)","handout/w04.html"],
    ["보충 · 쉬운 단계 「기본 작도 다시 하기」","handout/m1-plus.html"],
    ["실습 과제 · 기본 도법으로 평면 형상 작도하기","plane-outline.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","slide-order.html"]]]];
  L.forEach(function (s, i) {
    var row = ROWS[i];
    var title = String(s.t || '').replace(/<[^>]+>/g, '').replace(/\{\{([^}]*)\}\}/g, '$1').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (!row || row[0] !== title) {           /* 원고의 장이 바뀌면 엉뚱한 자료를 붙이지 않는다 */
      if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + title);
      return;
    }
    s.materialId = 'bc-' + (i + 1);
    s.materials = row[1].map(function (m) { return { label: m[0], url: m[1] }; });
  });

  /* 과목 홈의 선생님 입구 옆에 작도와 투상 전체 장 순서를 둔다 */
  function entry() {
    var b = document.getElementById('openBoard') || document.getElementById('openBoardBtn') ||
      document.querySelector('[onclick="openBoard()"]');
    if (!b || document.getElementById('proj-order')) return b;
    var a = document.createElement('a');
    a.id = 'proj-order'; a.href = 'slide-order.html';
    a.textContent = '작도와 투상 전체 장 순서 · 장별 PC·A4 활동지';
    a.style.cssText = 'display:inline-block;margin:6px 10px;font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:3px';
    b.insertAdjacentElement('afterend', a);
    return b;
  }
  /* 공용 활동지는 장 그림의 HTML을 복사한다. canvas 로 그린 그림은 빈 칸이 되므로
     화면에 그려진 같은 그림을 이미지로 옮긴다(PC 활동지와 A4 인쇄 모두 같은 그림). */
  function copyCanvas() {
    var dlg = document.getElementById('bp-sheet'), host = document.getElementById('bp-in');
    var fig = dlg && dlg.querySelector('.sheet-source-figure');
    if (!fig || !host) return;
    var src = host.querySelectorAll('.bp-fig canvas');
    fig.querySelectorAll('canvas').forEach(function (cv, k) {
      var img = document.createElement('img');
      img.setAttribute('data-cv', k); img.alt = (cv.parentNode && cv.parentNode.textContent.trim()) || '장 그림';
      cv.replaceWith(img);
    });
    fig.querySelectorAll('img[data-cv]').forEach(function (img) {
      var cv = src[Number(img.getAttribute('data-cv'))];
      if (!cv || !cv.width) return;
      try {
        var data = cv.toDataURL('image/png');
        if (img.src !== data) img.src = data;
        img.style.cssText = 'display:block;max-width:100%;height:auto;width:' + Math.round(cv.getBoundingClientRect().width || cv.width) + 'px';
      } catch (e) { /* 다른 출처 그림은 옮기지 않는다 */ }
    });
  }
  var sheetWatch = new MutationObserver(function () {
    if (!document.getElementById('bp-sheet')) return;
    copyCanvas(); setTimeout(copyCanvas, 120); setTimeout(copyCanvas, 600);
  });
  function watchSheet() { sheetWatch.observe(document.body, {childList: true, subtree: true}); }
  if (document.body) watchSheet(); else document.addEventListener('DOMContentLoaded', watchSheet);

  /* 장 주소로 들어오면 수업 슬라이드를 바로 연다 */
  var q = new URLSearchParams(location.search), tries = 0;
  function boot() {
    var b = entry();
    if (!(q.has('bp-slide') || q.has('bp-sheet'))) return;
    if (!W.BoardPro) { if (++tries < 40) setTimeout(boot, 150); return; }
    if (b && typeof b.click === 'function') b.click();
    else if (typeof W.openBoard === 'function') W.openBoard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
