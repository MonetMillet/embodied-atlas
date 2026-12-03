(() => {
  'use strict';
  const catalogue = window.REALMAN;
  const papers = window.PAPERS.filter(paper => paper.realmanEvidence);
  const grades = {A: '真机量化', B: '实机展示', C: '数据与分析', P: '平台待核'};
  const explanations = {
    '': 'A、B 分别收录定量实机评测和作者确认的实机展示。C 收录采集数据与现场分析，P 收录硬件归属待核的工作。',
    A: '作者报告了睿尔曼真机上的定量结果。不同论文采用的任务、试次数和重试上限各异，具体协议见各项研究记录。',
    B: '作者确认策略在真实平台上执行。这类记录可用于核对动作过程和实验环境。定量对照仍需查阅逐任务试验。',
    C: '研究使用睿尔曼平台采集的图像、视频或示范。数据来源可以说明采集设备，闭环控制能力则需要独立的实机执行记录。',
    P: '现有资料未充分说明具体平台或实机执行条件。条目保留论文、投稿或项目入口，便于追踪后续的硬件披露。'
  };
  const records = [
    ...papers.map(paper => ({
      name: paper.name, grade: paper.realmanEvidence, platform: paper.platform,
      text: ['A', 'B'].includes(paper.realmanEvidence) ? paper.tasks : (paper.realmanNote || paper.hardwareNote),
      url: 'article.html?paper=' + encodeURIComponent(paper.id)
    })),
    ...catalogue.pending.map(item => ({
      name: item.name, grade: 'P', platform: item.platform, text: item.summary, url: item.url
    }))
  ].sort((a, b) => a.grade.localeCompare(b.grade) || a.name.localeCompare(b.name, 'zh-CN', {numeric: true}));
  const node = (tag, text, className) => {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  };
  const link = (text, url) => {
    const anchor = node('a', text);
    anchor.href = url;
    return anchor;
  };
  const list = document.getElementById('realman-list');
  const tabs = document.getElementById('grade-tabs');
  const status = document.getElementById('grade-status');
  const explanation = document.getElementById('grade-explanation');
  let filter = '';
  let limit = 10;
  function render(focusIndex = -1) {
    const selection = records.filter(item => !filter || item.grade === filter);
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.dataset.grade === filter));
    list.replaceChildren();
    const visible = selection.slice(0, limit);
    explanation.textContent = explanations[filter];
    status.textContent = (filter ? grades[filter] : '全部专题记录') + ' · ' + selection.length + ' 项，当前显示 ' + visible.length + ' 项';
    for (const record of visible) {
      const row = link('', record.url);
      row.className = 'rm-entry';
      const name = node('span');
      name.append(node('strong', record.name), node('small', record.platform));
      const grade = node('span', record.grade, 'grade');
      grade.setAttribute('aria-label', grades[record.grade]);
      const arrow = node('span', '↗');
      arrow.setAttribute('aria-hidden', 'true');
      row.append(grade, name, node('span', record.text), arrow);
      list.append(row);
    }
    if (visible.length < selection.length) {
      const more = node('button', '再显示 ' + Math.min(10, selection.length - limit) + ' 项', 'rm-more');
      more.type = 'button';
      more.addEventListener('click', () => { const firstNew = limit; limit += 10; render(firstNew); });
      list.append(more);
    }
    if (focusIndex >= 0) list.children[focusIndex]?.focus({preventScroll:true});
  }
  for (const [grade, label] of [['','全部'], ...Object.entries(grades)]) {
    const count = records.filter(entry => !grade || entry.grade === grade).length;
    const button = node('button', (grade ? grade + ' · ' : '') + label + ' (' + count + ')');
    button.type = 'button';
    button.dataset.grade = grade;
    button.addEventListener('click', () => { filter = grade; limit = 10; render(); });
    tabs.append(button);
  }
  render();
  const engineering = document.getElementById('engineering-list');
  for (const item of catalogue.engineering) {
    const entry = node('article');
    const heading = node('h3');
    heading.append(link(item.name, item.url));
    const source = link('打开原始资源 ↗', item.url);
    entry.append(node('small', [item.kind, item.platform].filter(Boolean).join(' · ')), heading, node('p', item.summary), source);
    engineering.append(entry);
  }
  const deployment = document.getElementById('deployment-links');
  for (const item of catalogue.deployment) {
    const entry = node('div');
    entry.append(link(item.name + ' ↗', item.url), node('p', item.summary));
    deployment.append(entry);
  }
})();
