(() => {
  'use strict';
  const family = window.ROBOT_USE_FAMILY;
  const records = window.ROBOT_USE_RECORDS;
  const primary = window.PAPERS.filter(paper => paper.methodFamily === family);
  const route = window.PAPERS.filter(paper => paper.ruaRole);
  const groups = [
    ['直接动作控制', '从相机和本体观测直接确定末端位姿、路点或离散动作。'],
    ['代码与工具接口', '把指令写成可执行程序，调用感知、几何计算和机器人 API。'],
    ['技能与策略编排', '决定下一个子目标、调用哪项技能，以及失败后何时接管或重试。'],
    ['记忆与程序自改进', '将一次尝试的反馈写入可复用的程序、技能库或跨回合记忆。'],
    ['智能体后训练', '用示范、偏好对或交互回报更新承担推理、规划和工具调用的模型。'],
    ['开发期智能体', '智能体在开发阶段构建环境、奖励或控制程序，部署时使用产出的策略。'],
    ['评测与接口对照', '比较相同模型在不同工具、动作接口和任务协议下的表现。'],
    ['关联研究', '从可微动力学、几何约束、视频预测和低层控制理解相邻方法。']
  ];
  const index = document.getElementById('route-groups');
  const count = Object.keys(records).length;
  const auditedPrimary = primary.filter(p => Object.hasOwn(records,p.id)).length;
  document.getElementById('route-count').textContent =
    '专题逐项整理 '+count+' 项研究，其中 '+auditedPrimary+' 项以操作智能体为主要贡献。结合文献库已有工作，以下索引共收录 '+route.length+' 项，每项按主要贡献列出一次。';
  const familyQuery = new URLSearchParams({family});
  document.getElementById('family-link').href='index.html?'+familyQuery+'#papers';
  for (const [name, description] of groups) {
    const studies = route.filter(p => p.methodFamily===family ? p.methodTopic===name : p.ruaRole===name)
      .sort((a,b) => a.name.localeCompare(b.name,'en',{sensitivity:'base'}));
    if (!studies.length) continue;
    const group=document.createElement('details');
    group.className='rua-group';group.open=index.childElementCount===0;
    const summary=document.createElement('summary');
    for (const [tag,text] of [['strong',name],['span',description],['small',studies.length+' 项']]) {
      const child=document.createElement(tag);child.textContent=text;summary.append(child);
    }
    const list=document.createElement('ul');
    for (const study of studies) {
      const item=document.createElement('li'),link=document.createElement('a');
      link.textContent=study.name;
      link.href='article.html?'+new URLSearchParams({paper:study.id});
      item.append(link);list.append(item);
    }
    group.append(summary,list);index.append(group);
  }
  const prices = {
    qwen: [0.8,0.1,2.7,'https://help.aliyun.com/zh/model-studio/qwen3-8-flash'],
    'deepseek-off': [1,0.02,4,'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/'],
    'deepseek-peak': [2,0.04,8,'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/']
  };
  const fields=['uncached','cached','output'].map(id=>document.getElementById(id));
  const pricing=document.getElementById('rate'),result=document.getElementById('estimate');
  const currency=new Intl.NumberFormat('zh-CN',{style:'currency',currency:'CNY',minimumFractionDigits:2,maximumFractionDigits:8});
  function estimate() {
    const [uncached,cached,output,source]=prices[pricing.value];
    document.getElementById('price-source').href=source;
    const peakHours=pricing.value==='qwen'?'':' 高峰为北京时间周一至周五 09:00–12:00、14:00–18:00，法定节假日除外。';
    document.getElementById('unit-prices').textContent='每百万 token 单价：未命中输入 ¥'+uncached+'、命中输入 ¥'+cached+'、输出 ¥'+output+'。'+peakHours;
    if (fields.some(input=>!input.validity.valid || (input.value!=='' && !Number.isSafeInteger(input.valueAsNumber)))) {
      result.value='请输入有效的非负整数。';return;
    }
    if (fields.every(input=>input.value==='')) {result.value='输入用量后显示估算金额';return;}
    const [a,b,c]=fields.map(input=>Number(input.value));
    result.value='预计 API 费用 '+currency.format((a*uncached+b*cached+c*output)/1e6);
  }
  pricing.addEventListener('change',estimate);
  for(const input of fields)input.addEventListener('input',estimate);
  estimate();
})();
