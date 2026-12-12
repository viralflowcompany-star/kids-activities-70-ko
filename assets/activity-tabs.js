(() => {
  const tabs = [1, 2, 3].map((n) => document.getElementById(`activity-tab-${n}`));
  const panel = document.getElementById('activity-example-panel');
  if (!panel || tabs.some((tab) => !tab)) return;

  const content = panel.children[0];
  const badgeText = content.children[0].lastChild;
  const title = content.querySelector('h3');
  const description = content.querySelector('p');
  const bullets = [...content.children[3].querySelectorAll('span')];
  const image = panel.querySelector('img');
  const caption = image?.nextElementSibling?.querySelector('span');
  if (!badgeText || !title || !description || bullets.length !== 4 || !image || !caption) return;

  const activeClass = tabs[0].className;
  const inactiveClass = tabs[1].className;
  const examples = [
    {
      badge: badgeText.textContent.trim(), title: title.textContent,
      description: description.textContent,
      bullets: bullets.map((item) => item.textContent),
      image: image.getAttribute('src'), alt: image.alt, caption: caption.textContent,
    },
    {
      badge: '예시 – 2단계', title: '사고력과 논리력',
      description: '아이의 논리적 사고를 돕는 재미있는 관찰과 기억력 활동입니다.',
      bullets: [
        '사물을 자세히 보고 기억하기',
        '색과 모양으로 규칙 찾기',
        '오려 붙이는 퍼즐 만들기',
        '놀이하며 숫자 세기와 관계 이해하기',
      ],
      image: 'assets/img/activiteit-2-nl-v2.webp',
      alt: '예시 페이지: 사물 기억하기', caption: '예시 페이지: 사물 기억하기',
    },
    {
      badge: '예시 – 3단계', title: '소근육 발달과 정서 안정',
      description: '소근육과 손의 움직임을 차분히 연습하는 활동입니다.',
      bullets: [
        '같은 그림끼리 선으로 연결하기',
        '단계별 소근육 운동 연습하기',
        '그림과 부드러운 패턴을 그리며 차분해지기',
        '숫자에 맞춰 색칠하고 모양 알아보기',
      ],
      image: 'assets/img/activiteit-3-nl-v2.webp',
      alt: '예시 페이지: 같은 그림 연결하기', caption: '예시 페이지: 같은 그림 연결하기',
    },
  ];

  function select(index, focus = false) {
    const example = examples[index];
    tabs.forEach((tab, n) => {
      tab.className = n === index ? activeClass : inactiveClass;
      tab.setAttribute('aria-selected', n === index ? 'true' : 'false');
      tab.tabIndex = n === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    badgeText.textContent = ` ${example.badge}`;
    title.textContent = example.title;
    description.textContent = example.description;
    bullets.forEach((item, n) => { item.textContent = example.bullets[n]; });
    image.src = example.image;
    image.alt = example.alt;
    caption.textContent = example.caption;
    if (focus) tabs[index].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length
        : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length
          : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
      if (next === null) return;
      event.preventDefault();
      select(next, true);
    });
  });
})();
