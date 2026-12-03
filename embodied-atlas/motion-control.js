(() => {
  'use strict';
  const g1 = 'Unitree（宇树）';
  const tracking = '全身运动跟踪';
  const group = '人形全身运动跟踪';
  const superProject = 'https://supermimic.github.io/';
  const sonicProject = 'https://nvlabs.github.io/GEAR-SONIC/';
  const beyondProject = 'https://beyondmimic.github.io/';
  const superPdf = 'https://arxiv.org/pdf/2610.28480v2';
  const sonicPdf = sonicProject + 'static/pdf/sonic_paper.pdf';
  const beyondPdf = 'https://arxiv.org/pdf/2508.08241v4';
  const award = 'https://qiayuanl.github.io/';
  const sonicJournal = 'https://research.nvidia.com/labs/dair/publication/sonic2026/';
  const beyondJournal = 'https://doi.org/10.1126/scirobotics.adx8924';

  window.PAPERS.unshift({
    id: 'supermimic', name: 'SuperMimic', year: 2026, category: group,
    title: 'SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model',
    summary: '同一个宇树 G1 控制器怎样学会跳跃、侧滚和起身？SuperMimic 从物理仿真中学出身体动力学，再沿着短轨迹的跟踪误差反向更新策略。',
    method: '在 MuJoCo Warp 采集状态转移，交替拟合可微动力学与优化跟踪策略。策略在模型中推演，并通过时间反向传播获得动作梯度。',
    platform: '宇树 Unitree G1，训练使用 MuJoCo Warp。',
    brands: [g1],
    compute: '单张 H100 80 GB 训练 3 小时便超过 SONIC 公开模型的归一化回报。数据为约 264.56 小时已重定向至 G1 的 BONES-SEED 人体动作。计时覆盖采样、拟合和策略更新，检查点评测另计。',
    tasks: '仿真中逐条跟踪参考动作，真机上展示跳步、侧滚和空翻。',
    result: '在 129,514 条训练库动作的统一仿真回放中，SONIC 公开模型失败 179 条，SuperMimic 单卡训练 3 小时后失败 25 条，双卡训练 9.8 小时后失败 0 条。',
    record: 'Qiayuan Liao、Yiyang Shao、Junfeng Long 等，加州大学伯克利分校。CoRL 2026 口头报告，获大会最佳论文奖。',
    paper: superPdf, project: superProject, code: 'https://github.com/HybridRobotics/supermimic',
    resources: [
      {label:'第一作者获奖公告', url:award},
      {label:'伯克利人工智能研究院获奖公告', url:'https://x.com/berkeley_ai/status/2121011370929909886'},
      {label:'作者交互式仿真', url:superProject+'demo/'}
    ]
  });
  window.PAPERS.push({
    id: 'sonic', name: 'SONIC', year: 2026, category: group,
    title: 'SONIC: Supersizing Motion Tracking for Natural Humanoid Whole-Body Control',
    summary: '把人体、机器人和遥操作设备给出的动作目标编码到同一空间，让一个用 PPO 训练的跟踪策略驱动 G1。它是 SuperMimic 的直接比较对象。',
    method: '不同动作格式使用各自的编码器，经量化形成共享运动表示，再由同一个控制解码器根据机器人自身状态给出关节目标。',
    platform: '宇树 Unitree G1，Isaac Lab 物理仿真。', brands: [g1],
    compute: '最大训练配置使用约一亿帧动作和 128 张 GPU，训练约 7 天，作者报告约 2.1 万 GPU 小时。',
    tasks: '未见动作跟踪、速度与风格控制、全身遥操作、移动操作。',
    result: '在包含 6,998 条片段的未见动作类别仿真测试中，最大模型跟踪成功率为 99.6%，平均每关节位置误差为 23.8 毫米。',
    record: 'Zhengyi Luo、Ye Yuan、Tingwu Wang 等。预印本于 2025 年公开，2026 年发表于 Science Robotics。',
    paper: sonicPdf, project: sonicProject, code: 'https://github.com/NVlabs/GR00T-WholeBodyControl'
  }, {
    id: 'beyondmimic', name: 'BeyondMimic', year: 2026, category: group,
    title: 'BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion',
    summary: '先教 G1 稳定地复现不同的人体动作，再把跟踪专家的技能压缩进潜空间。给定路点或障碍物后，扩散模型能组合这些技能来选择下一步。',
    method: '用共享奖励训练动作跟踪专家，通过 DAgger 蒸馏进变分自编码器，再学习状态和潜动作的联合扩散模型。测试时沿任务代价的梯度调整采样。',
    platform: '宇树 Unitree G1，Isaac Lab 训练，MuJoCo 跨仿真器测试。', brands: [g1],
    compute: '在多段人体参考上训练跟踪专家，再用学生策略的轨迹训练潜空间扩散模型。作者公布了跟踪训练代码。',
    tasks: '全身动作跟踪、摇杆遥操作、路点导航、绕障与动作补全。',
    result: '在 MuJoCo 侧手翻消融中，潜空间扩散模型有 95% 的试验能完成整套动作并站稳，直接建模状态与关节动作的对照为 5%。',
    record: 'Qiayuan Liao、Takara E. Truong、Xiaoyu Huang 等。预印本于 2025 年公开，2026 年发表于 Science Robotics。',
    paper: beyondPdf, project: beyondProject, code: 'https://github.com/HybridRobotics/whole_body_tracking'
  });

  Object.assign(window.PUBLICATIONS, {
    supermimic: {status:'已录用', venue:'CoRL', year:2026, format:'Oral', award:'Best Paper', url:'https://openreview.net/forum?id=psNqjklVOK', presentationUrl:'https://2026.corl.org/program/awards'},
    sonic: {status:'已发表', venue:'Science Robotics', year:2026, format:'期刊论文', url:sonicJournal},
    beyondmimic: {status:'已发表', venue:'Science Robotics', year:2026, format:'期刊论文', url:beyondJournal}
  });
  Object.assign(window.INSTITUTIONS, {
    supermimic: {names:['加州大学伯克利分校'], source:superProject},
    sonic: {names:['NVIDIA'], source:sonicPdf+'#page=1'},
    beyondmimic: {names:['加州大学伯克利分校','斯坦福大学'], source:beyondPdf+'#page=1'}
  });
  Object.assign(window.WORK_TASKS, {
    supermimic: [tracking],
    sonic: [tracking, '移动与导航', '工具与精细操作'],
    beyondmimic: [tracking, '移动与导航']
  });

  const platform = 'Unitree G1';
  window.FILMS.push(
    {id:'supermimic-roll', paperId:'supermimic', kind:'video', platform, brands:[g1], tasks:[tracking],
      title:'林地上的侧滚与起身', description:'G1 从站姿降低重心，身体接触地面后重新站起。地面接触是这段参考动作的一部分。',
      duration:15, source:superProject+'#robot', src:superProject+'media/real/real_grove-roll-wide.mp4', still:'assets/stills/supermimic-roll.webp'},
    {id:'supermimic-bay', paperId:'supermimic', kind:'video', platform, brands:[g1], tasks:[tracking],
      title:'水岸上的腾跃与落地', description:'从侧面可以看到机器人起跳、空中转身和着地时的姿态变化。片段使用与林地演示相同的跟踪策略。',
      duration:7, source:superProject, src:superProject+'media/real/real_bay-wide.mp4', still:'assets/stills/supermimic-bay.webp'},
    {id:'sonic-lawn', paperId:'sonic', kind:'video', platform, brands:[g1], tasks:['移动与导航','工具与精细操作'],
      title:'用三点遥操作推动割草机', description:'操作者提供头和双手的目标位置与姿态，规划器生成下肢参考。G1 一边走，一边保持双手对割草机的控制。',
      duration:12, source:sonicProject+'#teleoperation', src:sonicProject+'static/videos/teleop/vr_keypoints/3points_teleop_lawn.mp4', still:'assets/stills/sonic-lawn.webp'},
    {id:'beyondmimic-obstacle', paperId:'beyondmimic', kind:'video', platform, brands:[g1], tasks:['移动与导航'],
      title:'绕过立柱，走向目标路点', description:'目标路点与障碍物之间的距离共同引导扩散采样。实验室动捕系统提供路点与障碍物的位置，并辅助机器人状态估计。',
      duration:13, source:beyondProject, src:beyondProject+'static/videos/diffusion/prep_C1918.mp4', still:'assets/stills/beyondmimic-obstacle.webp'}
  );

  if (!window.READINGS) return;
  window.READINGS.supermimic = {
    question: '跳步时脚掌短暂离地，侧滚时躯干主动触地。两者的目标姿态完全不同，却服从同一台机器人的质量分布、关节约束和接触动力学。能否只学一次这套身体规律，再用它训练覆盖整座动作库的控制器？',
    tldr: 'SuperMimic 用物理仿真记录“在这个姿态下给关节这个目标，身体随后怎样动”，拟合一个可微的 G1 动力学模型。跟踪策略在模型里试走 32 步，沿着姿态误差反推哪些关节指令值得改变。单张 H100 训练 3 小时，它在作者的动作库仿真评测上超过了 SONIC 的公开模型。',
    figure: {src:'assets/frameworks/supermimic.webp', width:1212, height:405, locator:'原论文图 2', caption:'从左往右，当前策略采集仿真轨迹，动力学模型拟合轨迹，策略再通过模型更新。下方的经验池把三步连成循环，虚线标出梯度传播路径。', source:superPdf+'#page=4'},
    diagramCaption: '仿真采样、拟合共享动力学、在模型中优化策略。', source:superPdf,
    methodIntro: '以侧滚后的落地为例。参考动作规定了接下来身体应朝哪边转，控制器还得根据当下的关节位置和机身姿态，决定髋、膝、踝各自往哪动。世界模型在这里预测机器人身体的下一状态、观测、奖励和提前终止概率。不同动作共享这套预测，区别来自每次交给策略的参考轨迹。',
    nodes: [
      ['采样时，把机器人实际执行的动作记下来', '动作编码器读取未来 10 帧参考，与带噪声的本体观测一起决定这一刻的关节位置目标。MuJoCo Warp 执行加入探索噪声的指令，记录接下来身体怎么动。经验池同时保存实际施加的动作和这一回合的摩擦、标定偏移、躯干质心等条件。'],
      ['用连续 8 步学身体动力学', '从经验池取一段轨迹，只把起点和随后的动作序列交给模型。模型把自己的预测当作下一步输入，连续推演 8 步，再用仿真记录校正。这样，即使第一步对支撑脚的位置估偏了，后续姿态累积的偏差也会进入训练损失。'],
      ['在模型里推演 32 步，求出动作该怎样改', '每次更新策略时暂时固定世界模型。从经验池中的姿态出发，策略看参考、发指令，模型预测下一姿态与跟踪奖励，如此循环 32 步。若落地时身体倾斜，回报的梯度可以沿这些预测逐步传回，算出更早的关节目标应该怎样调整，再更新生成这些目标的策略。这条梯度来自学到的动力学模型，物理仿真器只需提供训练轨迹。'],
      ['让价值函数接住第 32 步以后的影响', '控制频率为 50 Hz，32 步只覆盖约 0.64 秒。价值函数估计末端状态以后的回报，让策略在这一窗口里也顾及落地后能否继续站稳。新策略随后回到仿真器收集轨迹，世界模型随策略访问到的新姿态继续更新。'],
      ['把学到的控制器放上真机', '部署时，策略根据机器人传感器读数和参考动作直接给出关节目标。摩擦、质心等仿真条件只供训练世界模型使用。作者在同一台 G1 上用同一套策略演示多种动作。']
    ],
    experiments: [
      {title:'单卡 3 小时衡量的是什么', text:'作者让每个模型在同一仿真设置下，从第一帧开始各播放一次 129,514 条过滤后的 BONES-SEED 动作。动作触发训练中的提前终止条件，就计为一次失败。这里衡量训练动作库的覆盖与跟踪质量。SuperMimic 使用约 264.56 小时动作，SONIC 原训练使用约 611 小时，两者使用的 GPU 型号也不同。',
        table:{caption:'BONES-SEED 统一仿真回放，原论文图 3 与附录 F', columns:['跟踪策略','训练配置','失败动作 / 129,514'], rows:[['SONIC 公开模型','128 × L40，7 天','179'],['SuperMimic','1 × H100，3 小时','25'],['SuperMimic','2 × H100，9.8 小时','0']]},
        sources:[['计算量与训练曲线',superPdf+'#page=7'],['附录 F · 失败动作明细',superPdf+'#page=18']]},
      {title:'训练为什么会变快', text:'作者做了两组拆解。在一张 H100 上、2,000 至 16,000 个环境并行时，学到的模型推进控制步的吞吐超过 MuJoCo Warp 的 10 倍。接着把两种优化算法都放进同一个世界模型，在 LAFAN1 的步行、跑步、冲刺子集上比较。反向传播达到 PPO 在该模型中取得的最佳训练回报，所用想象步数约为后者的 1/64。前一个数衡量每步成本，后一个数衡量学到同等回报所需的交互量。',
        sources:[['原论文图 5 · 吞吐与策略更新对照',superPdf+'#page=8']]},
      {title:'从仿真到实体 G1', text:'图 6 展示跳步、侧滚、90° 翻转和原地 360° 翻转。侧滚尤其能说明跟踪奖励怎样处理接触。躯干接触地面是动作的预定阶段。真机证据来自这些动作序列与作者原片，表中的失败数来自仿真回放。',
        sources:[['原论文图 6 · 实机动作序列',superPdf+'#page=9'],['作者实机演示',superProject+'#robot']]}
    ],
    insight:'这项工作的关键，是同一段落地经验既能改进身体模型，又能通过这个模型给多种动作提供优化方向。跟踪目标可以换，预测重心如何移动、身体如何与地面接触的模型可以复用。',
    mediaIntro:'两段片中运行的是同一个 G1 控制器。可以对照林地上的持续触地和水岸上的短暂腾空。',
    related:[['sonic','同场比较的 PPO 基线。看它怎样把多种输入接到同一个控制器上，再回来看 SuperMimic 怎样改变训练成本。'],['beyondmimic','SuperMimic 沿用了 BeyondMimic 的跟踪奖励，去掉了自碰撞惩罚。对照两者怎样获得稳定的动作，再看 BeyondMimic 怎样用扩散采样绕障。']]
  };

  window.READINGS.sonic = {
    question:'人体动捕给出骨架，VR 设备可能只给出头和双手，规划器则输出机器人参考姿态。怎样让同一个 G1 控制器理解这三种动作目标？',
    tldr:'SONIC 为不同动作格式设置独立编码器，把目标映射成共享的离散运动表示。控制解码器再结合 G1 的本体感知，逐步输出关节目标。一套通过大规模 PPO 训练的底层策略由此支持动作跟踪、遥操作和移动操作。',
    figure:{src:'assets/frameworks/sonic.webp',width:1449,height:501,locator:'原论文图 7',caption:'左侧的手柄、VR 或人体动作先转成相应的目标格式。中间的专用编码器共用一个量化空间，右侧控制解码器把目标落实到机器人关节。',source:sonicPdf+'#page=14'},
    diagramCaption:'动作目标进入专用编码器，再通过共享运动表示和控制解码器驱动 G1。', source:sonicPdf,
    methodIntro:'从推割草机这个任务看，操作者戴上 VR 设备后，系统能读到头和双手的目标，却缺少腿部动作。SONIC 用运动学规划器补足下肢参考，交给混合编码器。低层策略由此同时获得“手放在哪”和“腿往哪迈”的运动目标。',
    nodes:[
      ['把不同格式的动作对齐','机器人动作、人体骨架、上身关键点加下肢参考分别由专用编码器处理。量化层把输出映射到共享运动表示，辅助的运动解码器学习从这份表示重建机器人参考，使相同动作的不同描述更容易对齐。'],
      ['用本体感知闭环执行','控制解码器读取运动表示以及近期的关节状态、机身角速度、重力方向和历史动作，输出关节位置目标。PPO 在物理仿真中提高跟踪奖励，策略因此学会在保持身体平衡的同时追踪参考。'],
      ['更换上层输入','接手柄时由规划器产生动作参考，接三点遥操作时由操作者指定上身目标。两种方式都沿用学好的底层控制策略，应用之间可以共享大规模跟踪训练的成本。']
    ],
    experiments:[{title:'未见动作类别上的仿真跟踪',text:'作者单独留出 182 个动作子类，共 6,998 条片段。最大模型的跟踪成功率为 99.6%，平均每关节位置误差为 23.8 毫米。这个测试考察新动作内容，与 SuperMimic 论文重新回放 BONES-SEED 训练库的协议不同。',
      sources:[['原论文图 2',sonicPdf+'#page=4'],['测试集与误差定义',sonicPdf+'#page=5'],['NVIDIA 期刊发表记录',sonicJournal]]}],
    insight:'SONIC 解决了多种运动目标如何共享一个控制器的问题。SuperMimic 保留跟踪任务，改变了训练这个控制器时所用的梯度。',
    related:[['supermimic','在同一批参考动作上重评 SONIC 的公开模型，引入可微动力学直接计算策略梯度。'],['beyondmimic','比较局部动作跟踪奖励，以及多种运动技能汇入单一控制器的另一种训练方式。']]
  };

  window.READINGS.beyondmimic = {
    question:'跟踪一段参考动作可以教会机器人做侧手翻。面对路中间突然出现的立柱，机器人怎样用已学技能走出一条新的路线？',
    tldr:'BeyondMimic 先用强化学习训练不同动作的跟踪专家，再把多种专家压缩为共享的潜动作表示。部署时，扩散模型生成一小段未来状态和潜动作，路点距离与障碍代价引导采样，机器人执行其中的当前动作。',
    figure:{src:'assets/frameworks/beyondmimic.webp',width:1431,height:1443,locator:'原论文图 7',caption:'上半部给出参考动作和跟踪专家，中部展示专家蒸馏与潜空间扩散模型，下方给出摇杆、绕障、路点与动作补全四种目标。',source:beyondPdf+'#page=30'},
    diagramCaption:'参考动作训练跟踪专家，专家蒸馏为潜动作，再以任务代价引导扩散采样。',source:beyondPdf,
    methodIntro:'如果 G1 落脚比参考位置偏了几厘米，硬追整条动作在地面上的绝对坐标，可能让下一步更加失衡。作者把参考姿态重新对齐到机器人当前的位置与朝向，再衡量身体各部分的动作误差。这给了控制器重新站稳并继续动作的余地。',
    nodes:[
      ['用同一套奖励训练多种动作','把人体轨迹重定向到机器人，对不同参考训练相应跟踪专家。共用奖励和超参数，利用局部对齐的位姿、速度等误差奖励动作质量。'],
      ['把专家压缩成可组合的潜动作','用 DAgger 让学生访问自己的状态，并向相应专家查询应该执行的动作。变分自编码器把技能组织在连续潜空间里，解码器可以从机器人状态和潜动作还原关节指令。'],
      ['让任务目标引导采样','用学生轨迹训练状态与潜动作的联合扩散模型。部署时，目标路点越近、预测身体离障碍越远，轨迹代价越低。这个代价的梯度引导去噪，当前潜动作被解码执行，下一轮再根据新的机器人状态调整。']
    ],
    experiments:[{title:'动作压缩对侧手翻有什么影响',text:'在 MuJoCo 跨仿真器测试中，成功定义为完成整套侧手翻且不摔倒。直接在状态和关节动作上学习扩散模型时，成功率为 5%，改为状态和潜动作后达到 95%。实体 G1 的路点与绕障试验使用动捕获取环境位置。',
      sources:[['原论文 · 潜空间消融',beyondPdf+'#page=23'],['作者项目 · 实机导航与避障',beyondProject]]}],
    insight:'跟踪专家提供可执行的动作，扩散模型和任务代价负责组合动作。因此同一个地面障碍既可以改变行走路线，又不需要为这根立柱单独训练策略。',
    related:[['supermimic','沿用相关跟踪奖励，把策略更新放进可微的身体动力学模型。'],['sonic','将大规模参考动作和多种控制接口合在同一个 PPO 跟踪器中。']]
  };
})();
