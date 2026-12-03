(() => {
  // Run after the catalogue, company releases and survey records have all loaded.
  const papers = new Map(window.PAPERS.map(p => [p.id, p]));
  const robotUse = window.ROBOT_USE_FAMILY;
  const world = '世界模型与预测规划';
  const tools = '机器人数据与工具';
  const wam = 'WAM · 世界动作模型';
  const vla = 'VLA · 视觉语言动作模型';
  const [method, development, evaluation, related] = window.ROBOT_USE_ROLES =
    ['操作智能体', '开发期智能体', '评测与接口对照', '关联研究'];

  function place(ids, family, topic, role, focus = topic) {
    for (const id of ids.split(' ')) {
      const paper = papers.get(id);
      if (paper) Object.assign(paper, {methodFamily:family, methodTopic:topic, methodFocus:focus, ruaRole:role});
    }
  }

  const methods = {
    '直接动作控制': 'amp1 auriga justrua reins roboprobe world-action-agent',
    '代码与工具接口': 'acap agp cap-x code-as-policies openrua ora pyrua-lean uni-robot-agent unimanip rosclaw embodiedus uspilot',
    '技能与策略编排': 'astranomy gemini-robotics-er-2 harness-vla inner-monologue moma-llm roboharness-zero robotuse palm-saycan skillharness the-harness harnesswam interactvla roboduo where-to-fetch safety-control-ekg embodiedus-fs',
    '记忆与程序自改进': 'aspire dynaharness physicalrsi-10 rally rats seek simplevo racap life-robobeats',
    '智能体后训练': 'agenticroborl captain cortex guava pear roboharness-rl roborsi show-harness zap dreamplan'
  };
  window.ROBOT_USE_TOPICS = Object.keys(methods);
  for (const [topic, ids] of Object.entries(methods)) place(ids, robotUse, topic, method);

  place('cleo harbor reset objectives-as-policies', tools, '系统接口与策略开发', development, '策略开发与验证');
  place('roboescape robotworld ruibench toward-agentic-robotics', tools, '评测基准与协议', evaluation, '机器人操作与接口评测');
  place('dlo-lab', tools, '评测基准与协议', evaluation, '形变物体与物理仿真');
  place('radar', tools, '数据与采集', related, '语言规划与自主采集');
  place('diffvl', world, '预测与规划', related, '可微物理与轨迹优化');
  place('supermimic objmimic', world, '动力学与策略学习', related, '可微动力学与策略学习');
  place('gr-mg robodreamer susie unipi', world, '预测与规划', related, '视频计划与视觉子目标');
  place('rekep voxposer', '机器人策略与控制', '几何约束与运动规划', related, '几何约束与价值场');
  place('jil', wam, '策略优化与控制', related, '接管校准与策略蒸馏');
  place('gemini-robotics-15', vla, '模型与预训练', related, '通用策略与跨本体预训练');
  place('wmpo', vla, '策略优化与控制', related, '世界模型辅助策略优化');
  // These systems contribute relevant components while retaining their own model family.
  for (const id of ['groot-2', 'aw-0', 'grace', 'analytic-concepts']) {
    const paper = papers.get(id);
    if (paper) paper.ruaRole = related;
  }

  const specificTags = {
    'LLM/VLM': 'voxposer rekep grace analytic-concepts anyuser diffvl dlo-lab cleo harbor reset objectives-as-policies jil gemini-robotics-15 groot-2 aw-0 roboescape robotworld ruibench toward-agentic-robotics radar',
    'VLA': 'rynnbrain rynnbrain-11 gemini-robotics-er-2 harness-vla roboharness-zero the-harness interactvla roboduo pyrua-lean agenticroborl cortex roborsi toward-agentic-robotics lorn',
    'WAM': 'harnesswam astranomy lorn',
    '世界模型': 'dreamplan wmpo jil harnesswam objectives-as-policies',
    '可微物理': 'diffvl dlo-lab',
    '可微动力学': 'diffvl dlo-lab supermimic objmimic',
    '可微动作引导': 'interactvla',
    '强化学习': 'cap-x agenticroborl captain guava pear roboharness-rl zap harbor dlo-lab wmpo groot-2 halo-wa gr-rl pi06-recap r2-wam gigabrain-05m wam-rl simplevla-rl vla-rl hint-wam daydreamer world4rl ls-mbpo world-gymnast wovr wevo find lorn object-centric-residual-rl safevla hil-serl resfit harc viki-r rynnvalue',
    '偏好优化': 'dreamplan',
    '真实机器人': 'amp1 reins acap agp cap-x code-as-policies uni-robot-agent gemini-robotics-15 gemini-robotics-er-2 harness-vla inner-monologue moma-llm palm-saycan skillharness aspire dynaharness rally rats seek captain cortex guava pear roborsi show-harness zap cleo reset dlo-lab dreamplan interactvla jil objectives-as-policies rekep voxposer ruibench toward-agentic-robotics gr-mg objmimic supermimic susie wmpo unimanip rosclaw embodiedus uspilot roboduo where-to-fetch safety-control-ekg embodiedus-fs grace analytic-concepts radar'
  };
  const tagSets = Object.entries(specificTags).map(([tag, ids]) => [tag, new Set(ids.split(' '))]);
  const coreTags = new Map([[robotUse, 'LLM/VLM'], [window.LANGUAGE_FAMILY, 'LLM/VLM'], [world, '世界模型'], [wam, 'WAM'], [vla, 'VLA']]);
  const filmed = new Set((window.FILMS || []).map(f => f.paperId));
  for (const p of papers.values()) {
    const tags = new Set();
    const core = coreTags.get(p.methodFamily);
    if (core) tags.add(core);
    for (const [tag, ids] of tagSets) if (ids.has(p.id)) tags.add(tag);
    if (filmed.has(p.id)) tags.add('真实机器人');
    p.crossTags = [...tags];
    p.ruaRelated = [];
    if (!p.methodFocus) p.methodFocus = p.methodTopic;
  }

  // Each link has two directional reading notes. Article IDs remain the canonical URLs.
  const pairs = [
    ['supermimic','objmimic','物体轨迹跟踪如何用接触模型的可靠度门控策略梯度。','人形全身控制如何用短程想象轨迹训练同一个跟踪器。'],
    ['supermimic','pear','PEAR 把仿真成败用于训练输出末端位姿的推理模型。','SuperMimic 将跟踪回报沿想象轨迹传回连续控制器。'],
    ['objmimic','diffvl','同样沿动力学求导，DiffVL 为每段任务优化一条动作轨迹。','ObjMimic 把许多参考轨迹的控制规律学进共享 actor。'],
    ['diffvl','dlo-lab','对照形变物体平台中的梯度基线与 VLM 实验采用的 CMA-ES。','查看几何目标如何沿可微软体仿真回传至分阶段动作序列。'],
    ['diffvl','interactvla','比较经冻结动作专家传给去噪变量的几何梯度。','比较经软体仿真回传给一段动作轨迹的任务损失。'],
    ['dreamplan','wmpo','WMPO 在模型生成的回合上以组内优势更新 VLA 动作策略。','DreamPlan 把想象的候选结果配成偏好对，用 ORPO 训练规划器。'],
    ['dreamplan','objmimic','查看接触动力学如何把回报梯度直接传到连续控制策略。','查看想象结果如何为高层规划器产生偏好监督。'],
    ['harnesswam','jil','比较 WAM 的置信度校准、通用 Agent 接管与恢复片段蒸馏。','比较由 VLM 维护任务图、调用 WAM 技能的长程执行方式。'],
    ['harness-vla','interactvla','从调用冻结技能，进一步看如何用末端目标引导 VLA 生成动作。','查看冻结 VLA 技能如何与解析运动交替完成长程任务。'],
    ['harness-vla','agenticroborl','在相同的 RPent 接口上，高层选技能的策略可以用仿真回报训练。','查看训练规划器时使用的 RPent 技能接口与任务记忆。'],
    ['roboharness-zero','roboduo','比较由代码调度整任务 VLA 与原子技能 VLA 的恢复方式。','比较冻结执行器停滞后由上层改写指令或接管的方式。'],
    ['pear','agp','AGP 用控制程序组合观测和动作，可与直接生成末端位姿对照。','PEAR 在仿真中更新直接输出末端位姿的推理模型。'],
    ['ora','pyrua-lean','查看同一 Python 单元怎样容纳多步反馈、分支和重试。','比较逐工具调用和 Python 程序在开放执行框架中的行为。'],
    ['racap','roboharness-rl','比较以成功示范和 GRPO 更新工具决策模型的路线。','RACaP 的主实验保存并冻结演化出的技能接口，另有角色蒸馏。'],
    ['dlo-lab','objectives-as-policies','在重建的场景中迭代代价程序，控制器用 MPPI 采样动作。','比较 VLM 在形变物体仿真中修订抓点与分段目标的实验。'],
    ['voxposer','rekep','比较将语言指令编译为关键点约束并据此求解轨迹的做法。','比较由语言模型编写三维价值场、再滚动规划运动的做法。'],
    ['world-action-agent','dreamplan','用学习到的视频动力学预测候选结果，并以偏好数据微调规划器。','用点云、逆运动学和碰撞检查预览候选位姿，再根据反馈修订。'],
    ['ruibench','toward-agentic-robotics','跨多个环境比较代码形态、动作层级、感知工具与调用时机。','在固定模型和环境下只改变动作接口与程序粒度。'],
    ['roboprobe','justrua','在同一末端控制接口上逐步改变历史、时域和几何证据。','查看 L3 末端位姿协议及其跨模型评测结果。'],
    ['palm-saycan','inner-monologue','跟踪场景变化和执行回执如何触发下一轮规划。','查看语言分数与当前状态的技能可执行性如何共同决定下一步。'],
    ['groot-2','harnesswam','比较显式任务图如何在多个 WAM 技能之间调度及恢复。','查看视频动作基座、真机后训练和上层现场恢复如何配合。'],
    ['gr-mg','susie','比较通过图像编辑器生成子目标、再以目标图控制机器人的流程。','比较由控制进度决定何时更新目标图的方法。'],
    ['unipi','robodreamer','比较用多种条件组合视频计划、再解码为动作的做法。','查看分层视频计划如何由逆动力学还原为可执行动作。'],
    ['cleo','harbor','对照编码 Agent 如何组织奖励设计、训练与验证低层策略。','查看编码 Agent 怎样从实景构建仿真教师并训练实时学生。'],
    ['show-harness','cortex','比较高层技能监督与低层 VLA 执行的分工。','查看如何把动作接口写成语义 token，并据示范监督训练。']
  ];
  for (const [left, right, leftNote, rightNote] of pairs) {
    if (!papers.has(left) || !papers.has(right)) continue;
    papers.get(left).ruaRelated.push([right, leftNote]);
    papers.get(right).ruaRelated.push([left, rightNote]);
  }
  const used = new Set(window.PAPERS.map(p => p.methodFamily));
  window.METHOD_FAMILIES = [...new Set([...window.METHOD_FAMILIES, ...used])].filter(f => used.has(f));
})();
