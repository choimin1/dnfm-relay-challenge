const gates = [
  {
    name: '1관문 · 분열된 풀 코스모핀드',
    label: 'PLANT / GROWTH',
    concept:
      '풀의 생장 능력에 특화된 신규 분열체. 공통 뿔·무안면·가슴 핵을 유지하며 신체는 나무·뿌리·덩굴로 독자적으로 형성된다.',
    base: '기본 공격 모션은 별도 추가 결정 없이 기존 전투 흐름에 맞춰 구현',
    normal: [
      '① 덩굴 확산 — 보스 중심에서 덩굴이 주변 지면으로 방사형 확산하는 일반 패턴',
      '② 풀 폭풍 — 보스 주변 원형 범위에 식물 폭풍이 일어나는 일반 패턴'
    ],
    gimmick: [
      '발동 시점 — 보스 HP 70% / 30% 구간',
      '연출 — "이 주변 일대를 삼켜주마" 대사 후 보스가 맵 중앙으로 이동하고, 좌상단 · 우상단 · 하단 위치에 정삼각형 형태로 거대한 꽃 3개가 개화',
      '공략 방식 — 10초 안에 생성된 3개의 꽃을 모두 파괴하면 보스가 15초 그로기 상태에 진입',
      '실패 결과 — 각 꽃을 중심으로 넓은 범위의 원형 폭발이 발생해 큰 피해를 준다'
    ],
    art: 'plant_concept_final',
    fight: 'plantfight_main',
    color: '#a3e87b'
  },
  {
    name: '2관문 · 분열된 불 코스모핀드',
    label: 'FIRE / COLLISION',
    concept:
      '파멸의 열에 특화된 신규 분열체. 공통 뿔·무안면·가슴 핵을 유지하면서 신체 구조를 화산암과 용암, 용광로형 어깨 장치로 차별화했다.',
    base: '기본 공격 모션은 별도 추가 결정 없이 기존 전투 흐름에 맞춰 구현',
    normal: [
      '① 메테오 소환 — 플레이어 위치를 중심으로 원형 경고 장판 표시 후 운석을 떨어뜨리는 일반 패턴',
      '② 소형 불 운석 낙하 — 전장 곳곳에 다수의 소형 화염 운석이 떨어지는 일반 패턴'
    ],
    gimmick: [
      '발동 시점 — 보스 HP 70% / 30% 구간',
      '연출 — "내 앞의 모든 것은 재가 될 것이니.." 대사 후 보스가 맵의 가장 왼쪽으로 이동하고, 왼쪽 어깨의 용광로에서 맵 전방을 덮는 거대한 부채꼴 화염 범위를 전개',
      '공략 방식 — 화염 분사 약 2초 전 플레이어 주변에 생성되는 노란 원장판에 진입하면 격돌이 시작된다. X키 연타로 보스의 게이지를 모두 밀어내면 보스가 15초 그로기 상태에 진입',
      '실패 결과 — 보스 전방의 거대한 부채꼴 화염 공격을 그대로 받아 매우 큰 피해를 입는다'
    ],
    art: 'fire_concept_final',
    fight: 'firefight_main',
    color: '#ff956a'
  },
  {
    name: '3관문 · 분열된 코스모핀드',
    label: 'NEUTRAL / ELASTIC',
    concept:
      '풀과 불의 시각 효과가 분리된 무속성 개체. 팔과 신체를 길게 늘리는 신축 능력을 활용한다.',
    base: '기본 공격 모션은 별도 추가 결정 없이 기존 전투 흐름에 맞춰 구현',
    normal: [
      '① 신축 팔 휘두르기 — 팔을 길게 늘려 보스 중심의 넓은 범위를 공격하는 일반 패턴',
      '② 지면 관통 — 전장 곳곳에 손이 불규칙하게 솟아오르는 일반 패턴'
    ],
    gimmick: [
      '발동 시점 — 보스 HP 70% / 30% 구간',
      '연출 — "내게서 도망칠 순 없을 것이다.." 대사 후 보스가 맵 중앙에서 양팔을 땅에 꽂고, 15초 동안 전장 전역과 캐릭터 발밑에 손이 계속 솟아오른다',
      '공략 방식 — 패턴 지속 중 공격을 피하면서 보스에게 일정량의 목표 데미지를 누적하면 보스가 즉시 15초 그로기 상태에 진입',
      '실패 결과 — 패턴 종료 시 보스가 팔을 길게 늘려 맵 전체를 휘둘러 큰 피해를 준다'
    ],
    art: 'void',
    fight: 'voidfight_main',
    color: '#cfb5ff'
  }
];

const gv = document.getElementById('gateView');

function gate(i) {
  const g = gates[i];
  gv.innerHTML = `
    <div class="gate-view" style="--gate:${g.color}">
      <figure class="art">
        <img src="assets/${g.art}.webp" alt="${g.name}" loading="lazy">
        <figcaption>${g.name} · 콘셉트 원화</figcaption>
      </figure>
      <div>
        <span class="kicker">${g.label}</span>
        <h3>${g.name}</h3>
        <p>${g.concept}</p>
        <p><strong>기본 공격</strong><br>${g.base}</p>
        <p><strong>일반 패턴</strong></p>
        <ul>${g.normal.map(item => `<li>${item}</li>`).join('')}</ul>
        <p><strong>메인 기믹</strong></p>
        <ul>${g.gimmick.map(item => `<li>${item}</li>`).join('')}</ul>
        <figure class="art fight">
          <img src="assets/${g.fight}.webp" alt="${g.name} 인게임 플레이 예시" loading="lazy">
          <figcaption>메인 기믹 인게임 플레이 예시 — 실제 구현 화면 아님</figcaption>
        </figure>
      </div>
    </div>`;

  document.querySelectorAll('.gate-tab').forEach((b, j) => {
    b.classList.toggle('active', i === j);
    b.setAttribute('aria-selected', String(i === j));
  });
}

document.querySelectorAll('.gate-tab').forEach(b =>
  b.addEventListener('click', () => gate(Number(b.dataset.gate)))
);
gate(0);

document.getElementById('menu').addEventListener('click', () =>
  document.getElementById('mobileNav').classList.toggle('open')
);

document.querySelectorAll('.mobile-nav a').forEach(a =>
  a.addEventListener('click', () => document.getElementById('mobileNav').classList.remove('open'))
);

window.addEventListener('scroll', () => {
  const h = document.documentElement;
  document.getElementById('progress').style.width = ((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100) + '%';
});

const box = document.getElementById('lightbox');
document.body.addEventListener('click', e => {
  if (e.target.matches('figure.art img')) {
    box.classList.add('show');
    box.setAttribute('aria-hidden', 'false');
    document.getElementById('lightboxImg').src = e.target.src;
    document.getElementById('lightboxCap').textContent = e.target.closest('figure').querySelector('figcaption')?.textContent || '';
    document.body.style.overflow = 'hidden';
  }
});

function shut() {
  box.classList.remove('show');
  box.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.getElementById('closeLightbox').addEventListener('click', shut);
box.addEventListener('click', e => {
  if (e.target === box) shut();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') shut();
});
