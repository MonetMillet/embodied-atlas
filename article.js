(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const query = new URLSearchParams(location.search);
  const id = query.get('paper');
  const paper = window.PAPERS.find(entry => entry.id === id);
  const reading = window.READINGS?.[id];
  const agentRecord = window.ROBOT_USE_RECORDS?.[id];
  const depth = window.RESEARCH_DEPTH?.[id] || {};
  if (!paper || !reading) {
    byId('no-entry').hidden = false;
    return;
  }

  const publication = window.PUBLICATIONS[id] || {};
  const paperLabel = paper.paperLabel || (publication.status === '技术发布' ? '官方发布' : '原始论文');
  const films = window.FILMS.filter(film => film.paperId === id);
  const figure = reading.figure;
  const make = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  };
  const anchor = (text, href, newTab = false) => {
    const link = make('a', text);
    link.href = href;
    if (newTab) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    return link;
  };
  const distinct = values => [...new Set(values.filter(Boolean))];
  const linksAdded = new Set();
  function sourceLink(parent, label, url) {
    if (!url || linksAdded.has(url)) return;
    linksAdded.add(url);
    const link = anchor(label, url, true);
    if (parent.tagName === 'UL') {
      const item = make('li');
      item.append(link);
      parent.append(item);
    } else parent.append(link);
  }
  // Carry only catalogue filters so shared, offline and new-tab visits have a local return target.
  const allowedFilters = ['family','topic','tag','category','institution','brand','work-task','pub-status','venue','source','q','has-media','page'];
  const returnQuery = new URLSearchParams();
  const from = new URLSearchParams(query.get('from') || '');
  for (const key of allowedFilters) if (from.get(key)) returnQuery.set(key, from.get(key));
  if (returnQuery.size) {
    const returnUrl = 'index.html?' + returnQuery + '#papers';
    byId('library-link').href = returnUrl;
    document.querySelector('.masthead a[href="index.html#papers"]').href = returnUrl;
  }
  document.title = paper.name + ' · 具身图录';
  document.querySelector('meta[name="description"]').content = reading.tldr;
  const browse = filters => 'index.html?' + new URLSearchParams(filters) + '#papers';
  const crumb = byId('read-category');
  if (paper.methodFamily && paper.methodTopic) {
    crumb.replaceChildren(anchor(paper.methodFamily, browse({family:paper.methodFamily})), ' / ',
      anchor(paper.methodTopic, browse({family:paper.methodFamily,topic:paper.methodTopic})));
  } else crumb.textContent = paper.category;
  if (paper.sources?.includes('企业模型')) crumb.prepend(anchor('企业模型', browse({source:'企业模型'})), ' / ');
  if (paper.ruaRole) crumb.append(' · ',anchor('操作智能体专题','robot-use.html#catalogue'));
  byId('paper-name').textContent = paper.name;
  byId('paper-name').classList.toggle('long-name', paper.name.length > 15);
  byId('paper-title').textContent = paper.title;
  byId('paper-tldr').textContent = reading.tldr;
  byId('paper-imprint').textContent = distinct([publication.venue, publication.year || paper.year, publication.format || publication.status, publication.award]).join(' · ');
  const primary = byId('primary-sources');
  if(films.length) primary.append(anchor('真机演示','#media'));
  const credit = window.INSTITUTIONS?.[id];
  const affiliations = byId('paper-institutions');
  if (credit?.names.length) {
    const brief = credit.names.slice(0,3).join(' · ');
    const institutionLinks = make('span', '', 'affiliation-links');
    for (const name of credit.names) {
      if (institutionLinks.childElementCount) institutionLinks.append(' · ');
      const filters={institution:window.institutionKey(name)};
      if(paper.sources?.includes('企业模型')) filters.source='企业模型';
      institutionLinks.append(anchor(name, browse(filters)));
    }
    if (credit.names.length > 3) {
      const details = make('details');
      details.append(make('summary', brief+' 等 '+credit.names.length+' 家机构'), institutionLinks);
      affiliations.append(details);
    } else affiliations.append(institutionLinks);
    if (credit.source) affiliations.append(anchor('机构出处', credit.source, true));
  } else affiliations.textContent = '作者机构待核实';
  sourceLink(primary, paperLabel, paper.paper);
  sourceLink(primary, '作者项目', paper.project);
  sourceLink(primary, '代码', paper.code);
  const starRecord = window.REPO_STARS?.[id];
  if (starRecord) {
    const meta = make('p', '', 'repository-note');
    meta.append(anchor(starRecord.repo.replace('https://github.com/',''), starRecord.repo, true),
      ' · ★ '+starRecord.count.toLocaleString('en-US')+' · '+starRecord.date);
    if (starRecord.note) meta.append(make('small', starRecord.note));
    primary.after(meta);
  }

  function stageList(drawing) {
    const list = make('ol', '', drawing ? '' : 'method-steps');
    for (const [name, explanation] of reading.nodes) {
      const item = make('li');
      const text = make('div');
      text.append(make('strong', name), make('p', explanation));
      item.append(text);
      list.append(item);
    }
    return list;
  }
  function figureLink(data, label, onError) {
    const link = anchor('', data.src, true);
    link.className = 'figure-mat';
    link.setAttribute('aria-label', label);
    const image = make('img');
    image.referrerPolicy = 'no-referrer';
    image.alt = data.alt || data.caption;
    image.width = data.width;
    image.height = data.height;
    if (onError) {
      image.addEventListener('error', onError, {once:true});
      image.fetchPriority = 'high';
    } else image.loading = 'lazy';
    image.src = data.src;
    const expand = make('span', '', 'figure-expand');
    expand.setAttribute('aria-hidden','true');
    expand.innerHTML = '<svg viewBox="0 0 16 16"><path d="M9 2h5v5m0-5L9 7M7 14H2V9m0 5 5-5"/></svg>';
    link.append(image, expand);
    return link;
  }
  function drawFramework(usePicture = true) {
    const frame = byId('framework');
    frame.replaceChildren();
    const credit = make('figcaption', '', 'read-credit');
    const caption = make('p');
    if (figure && usePicture) {
      frame.append(figureLink(figure, '打开 '+paper.name+' 框架大图', () => drawFramework(false)));
      caption.append(make('strong', figure.locator+'　'), document.createTextNode(figure.caption));
      credit.append(caption, anchor(figure.kind === 'editorial' ? '依据原文' : '图源', figure.source, true));
    } else {
      const drawing = make('div', '', 'method-drawing');
      drawing.append(make('h2', paper.name + ' · 方法框架'), stageList(true));
      frame.append(drawing);
      caption.append(make('strong','本站绘制　'), document.createTextNode(reading.diagramCaption));
      credit.append(caption, anchor('依据原文', reading.source || paper.paper, true));
    }
    frame.append(credit);
  }
  function section(key, title) {
    const el = make('section');
    el.id = key;
    el.setAttribute('aria-labelledby', key+'-title');
    const h = make('h2', title);
    h.id = key+'-title';
    el.append(h);
    byId('contents').append(anchor(title, '#'+key));
    byId('chapters').append(el);
    return el;
  }
  function facts(pairs) {
    const dl = make('dl', '', 'experiment-notes');
    for (const [key, value] of pairs) {
      if (!value) continue;
      const row = make('div');
      row.append(make('dt', key), make('dd', value));
      dl.append(row);
    }
    return dl;
  }
  function trialTable(data) {
    const table = make('table', '', 'trial-table');
    table.createCaption().textContent = data.caption;
    const header = table.createTHead().insertRow();
    for (const label of data.columns) {
      const cell = make('th', label);
      cell.scope = 'col';
      header.append(cell);
    }
    const body = table.createTBody();
    for (const [label, ...scores] of data.rows) {
      const row = body.insertRow();
      const name = make('th', label);
      name.scope = 'row';
      row.append(name);
      for (const score of scores) row.insertCell().textContent = score;
    }
    const wrap = make('div', '', 'table-scroll');
    wrap.append(table);
    return wrap;
  }
  function appendDetails(parent, entries = []) {
    for (const entry of entries) {
      if (typeof entry === 'string') {
        parent.append(make('p', entry));
        continue;
      }
      if (entry.title) parent.append(make('h3', entry.title));
      if (entry.text) parent.append(make('p', entry.text));
      if (entry.table) parent.append(trialTable(entry.table));
      if (entry.url) {
        const links = make('p', '', 'read-links experiment-sources');
        links.append(anchor(entry.label || '查看原文', entry.url, true));
        parent.append(links);
      }
    }
  }

  drawFramework();
  const question = section('question', '研究问题');
  question.append(make('p', reading.question));
  appendDetails(question, depth.question);
  const method = section('method', '方法与机制');
  const intro = reading.methodIntro || paper.method || paper.summary;
  if (intro !== reading.tldr) method.append(make('p', intro));
  if (figure && !agentRecord?.entry) method.append(stageList(false));
  else if (paper.summary && paper.summary !== intro && paper.summary !== reading.tldr) method.append(make('p', paper.summary));
  else if (intro === reading.tldr && !depth.method?.length) method.append(stageList(false));
  if (reading.methodFigure) {
    const detail = reading.methodFigure;
    const frame = make('figure', '', 'method-detail');
    const credit = make('figcaption', '', 'read-credit');
    const caption = make('p');
    caption.append(make('strong', detail.locator+'　'), document.createTextNode(detail.caption));
    credit.append(caption, anchor('图源', detail.source, true));
    frame.append(figureLink(detail, '打开'+detail.locator+'大图'), credit);
    method.append(frame);
  }

  appendDetails(method, depth.method);
  if (agentRecord) {
    const evidence=section('agent-evidence','执行接口与学习证据');
    evidence.append(facts([
      ['执行接口',agentRecord.interface],['更新对象',agentRecord.update],
      ['原文使用的模型',agentRecord.models],['教师与监督',agentRecord.teacher],
      ['训练与评测数据',agentRecord.entry ? '' : agentRecord.data],['评测协议',agentRecord.entry ? '' : agentRecord.protocol]
    ]));
    evidence.append(make('h3','算力与费用'),facts([
      ['训练算力',agentRecord.training],['推理算力',agentRecord.inference],
      ['计算资源',agentRecord.compute],['论文费用记录',agentRecord.reportedCost],
      ['公开用量折算',agentRecord.derivedCost]
    ]));
    const refs=make('p','','read-links experiment-sources');
    for (const [label,url] of agentRecord.links || []) refs.append(anchor(label,url,true));
    refs.append(anchor('国产模型替代测算','robot-use.html#resources'));
    evidence.append(refs);
  }
  const results = section('experiments', '实验与结果');
  if (reading.experiments) {
    for (const experiment of reading.experiments) {
      results.append(make('h3', experiment.title), make('p', experiment.text));
      if (experiment.table) results.append(trialTable(experiment.table));
      const sources = make('p', '', 'read-links experiment-sources');
      for (const [label, url] of experiment.sources || []) sources.append(anchor(label, url, true));
      if (sources.children.length) results.append(sources);
    }
  } else {
    results.append(make('h3', agentRecord?.entry ? '训练与评测数据' : '实验设置'), make('p', paper.tasks),
      make('h3', agentRecord?.entry ? '评测协议与结果' : '主要结果'), make('p', paper.result));
  }
  appendDetails(results, depth.experiments);
  if (reading.insight) results.append(make('p', reading.insight, 'interpretation'));
  appendDetails(results, depth.interpretation);
  const platform = section('hardware', '平台与资源');
  const hardwareNote = distinct([paper.hardwareNote, paper.realmanNote]).join(' ');
  platform.append(facts([
    ['实验平台', paper.platform],
    ['机器人品牌', (paper.brands || []).join('、')],
    ['硬件记录', hardwareNote === paper.platform ? '' : hardwareNote],
    ['真机任务', (window.WORK_TASKS[id] || []).join('、')],
    ['计算与数据', paper.compute]
  ]));
  appendDetails(platform, depth.hardware);
  const photo=window.PLATFORM_PHOTOS?.[id];
  if(photo) {
    const figure=make('figure','','method-detail');
    const link=anchor('',photo.src,true);
    const image=make('img');
    image.src=photo.still;image.alt=photo.title;image.loading='lazy';image.style.maxWidth='100%';
    link.append(image);
    const caption=make('figcaption','','read-credit');
    caption.append(make('p',photo.description),anchor('图源',photo.source,true));
    figure.append(link,caption);platform.append(figure);
  }
  if (paper.realmanEvidence) {
    const links = make('p', '', 'read-links');
    links.append(anchor('睿尔曼真机专题', 'realman.html#inventory'));
    platform.append(links);
  }

  function mediaGallery() {
    const gallery = section('media', '真机演示');
    if (reading.mediaIntro) gallery.append(make('p', reading.mediaIntro));
    const stage = make('div', '', 'read-stage');
    const info = make('div', '', 'read-stage-info');
    const choices = make('div', '', 'media-choices');
    choices.setAttribute('role', 'group');
    choices.setAttribute('aria-label', '实验片段');
    function show(film) {
      const previous = stage.querySelector('video');
      if (previous) {
        previous.pause();
        previous.removeAttribute('src');
        previous.load();
      }
      const video = (film.kind || 'video') === 'video';
      let media;
      if (video) {
        media = make('video');
        media.controls = true;
        media.playsInline = true;
        media.preload = 'none';
        media.poster = film.still;
        media.src = film.src;
        media.setAttribute('aria-label', film.title);
      } else {
        media = anchor('', film.src, true);
        const image = make('img');
        const animated=film.kind==='image' && /\.gif(?:[?#]|$)/i.test(film.src);
        image.src = animated ? film.src : film.still || film.poster || film.src;
        if(animated && film.still)image.addEventListener('error',()=>{image.src=film.still;},{once:true});
        image.alt = film.title;
        image.loading = 'lazy';
        media.append(image);
        if(film.kind==='external'){
          media.className='official-player';
          media.append(make('span','观看官方视频 ↗'));
        }
      }
      stage.replaceChildren(media);
      const description = make('p', film.description);
      info.replaceChildren(make('strong', film.title), anchor(film.kind==='image' ? '作者原图' : '作者原片', film.src, true));
      if(film.source && film.source!==film.src) info.append(' · ',anchor('项目出处',film.source,true));
      info.append(description);
      if (video) media.addEventListener('error', () => {
        const error = make('p', '此浏览器未能播放该片段，可打开作者原片。');
        error.setAttribute('role','status');
        info.append(error);
      }, {once:true});
      for (const button of choices.children) button.setAttribute('aria-pressed', String(button.dataset.film === film.id));
    }
    if (films.length > 1) for (const film of films) {
      const button = make('button');
      button.type = 'button';
      button.dataset.film = film.id;
      const thumb = make('img');
      thumb.alt = '';
      thumb.src = film.still;
      thumb.loading = 'lazy';
      button.append(thumb, make('span', film.title));
      button.addEventListener('click', () => show(film));
      choices.append(button);
    }
    gallery.append(stage, info);
    if (choices.children.length) gallery.append(choices);
    show(films[0]);
  }
  if (films.length) mediaGallery();

  const relatedPapers=new Map([...(reading.related || []),...(paper.ruaRelated || [])]);
  if (relatedPapers.size) {
    const related = section('related', '延伸阅读');
    const list = make('ul', '', 'source-list');
    for (const [paperId, reason] of relatedPapers) {
      const other = window.PAPERS.find(entry => entry.id === paperId);
      if (!other) continue;
      const params = new URLSearchParams({paper: paperId});
      if (returnQuery.size) params.set('from', returnQuery.toString());
      const item = make('li');
      item.append(anchor(other.name, 'article.html?'+params), '　'+reason);
      list.append(item);
    }
    related.append(list);
  }

  const sources = section('references', '发表与出处');
  if (paper.crossTags?.length) {
    const tags=make('p','','read-links');
    tags.append(make('span','交叉标签'));
    for(const tag of paper.crossTags)tags.append(anchor(tag,browse({tag})));
    sources.append(tags);
  }
  const original = window.PAPER_SECTIONS?.[id];
  if (original) {
    for (const [key, parent] of Object.entries({question, method, experiments:results, hardware:platform, interpretation:results})) {
      const target = original[key];
      if (!target) continue;
      const url = original.url+'#'+target[0];
      if (Array.from(parent.querySelectorAll('a')).some(link => link.href === url)) continue;
      const note = make('p', '', 'chapter-source');
      note.append(anchor('论文原文 · '+target[1], url, true));
      parent.append(note);
    }
  }
  if (paper.hardwareEvidence?.length) {
    const links = make('p', '', 'read-links experiment-sources');
    for (const item of paper.hardwareEvidence) {
      if (item.url && item.label && !Array.from(links.children).some(link => link.href === item.url)) {
        links.append(anchor(item.label, item.url, true));
      }
    }
    if (links.children.length) platform.append(links);
  }
  const record = distinct([publication.status, publication.venue, publication.year || paper.year, publication.format, publication.award]).join(' · ');
  sources.append(make('p', record));
  for (const text of distinct([publication.note, paper.record])) sources.append(make('p', text));
  const sourceList = make('ul', '', 'source-list');
  // The bibliography is complete even when the same link appears in the opening.
  linksAdded.clear();
  sourceLink(sourceList, paperLabel, paper.paper);
  sourceLink(sourceList, '作者项目', paper.project);
  sourceLink(sourceList, '发表记录', publication.url);
  sourceLink(sourceList, '报告与展示记录', publication.presentationUrl);
  if (figure) sourceLink(sourceList, '框架图出处', figure.source);
  sourceLink(sourceList, '方法与实验原文', reading.source);
  sourceLink(sourceList, '作者代码', paper.code);
  for (const item of [...(paper.hardwareEvidence || []), ...(paper.resources || [])]) sourceLink(sourceList, item.label, item.url);
  sources.append(sourceList);
  byId('entry').hidden = false;

  // Fragment targets inside a dynamically rendered article also work on direct visits.
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView({behavior:'instant'}));
  }
})();
