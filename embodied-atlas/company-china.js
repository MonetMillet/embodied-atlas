(() => {
  'use strict';
  const vla = 'VLA · 视觉语言动作模型', wam = 'WAM · 世界动作模型';
  const pretrain = '模型与预训练', predict = '预测与动作生成';
  const xSquare = '自变量机器人（X Square Robot）', galaxea = '星海图（Galaxea AI）', agibot = '智元机器人', galbot = '银河通用', spirit = '千寻智能';
  const xBrand = 'X Square Robot（自变量）', gBrand = 'Galaxea（星海图）', aBrand = 'AgiBot（智元）';
  const grasp = '抓取与放置', sort = '分类与收纳', fine = '工具与精细操作', bimanual = '双臂协作与交接', nav = '移动与导航';
  const wallRepo = 'https://github.com/X-Square-Robot/wall-x', galaxeaRepo = 'https://github.com/OpenGalaxea/GalaxeaVLA';
  const entries = [
    {
      id:'wall-oss-1', name:'WALL-OSS-1.0', title:'WALL-OSS-1.0: Understand More, Act Better', org:[xSquare], kind:[vla,pretrain],
      primary:'https://x2robot.com/blogs/wall-oss-1-en/', release:true,
      summary:'先让模型像预测文字一样预测机器人动作，再让连续动作专家把语义意图转为平滑轨迹。评估者在开放环境中自选 312 种任务，单一预训练策略的零样本成功率为 55.1%。',
      question:'拿起一个没有见过的工具，与用它完成指令是两个难度不同的问题。预训练能否让机器人同时理解新工具的用途、选择双臂动作，并在失手后恢复？作者为此把动作提前纳入基础模型的预训练。',
      method:'模型分两阶段学习。Qwen3.5 基座首先联合预测文字与离散动作，随后从共享上下文生成连续控制。评估中还单独测试理解能力，以及开放任务中每一步的物理完成度。',
      nodes:[['为轨迹建立共用词表','改进的 X-Tokenizer 将不同本体的连续轨迹压缩成动作 token。视觉观测、指令、历史动作和参考示范都能进入上下文。'],['让动作参与预训练','数据包括通用图文、动作预测，以及解释或纠正动作的图文任务。人工接管轨迹提供在模型自己访问的失败状态中如何继续操作的样本。'],['恢复连续的控制轨迹','MoT 架构中的流匹配专家共享视觉语言上下文。执行当前动作块时以动作前缀约束下一块，让实际运动在相邻预测间连贯。']],
      trials:[['评估者自选任务','作者报告 312 种不同任务的零样本成功率为 55.1%，平均质量评分为 6.45/10。任务由评估者现场提出，统计对象和任务难度分布与固定题库不同。'],['固定桌面协议','在 X2Real 桌面评测中，综合分为 67.55/100，LingBot-VLA 2.0 为 40.94/100。这里同时考察推理操作和纯操作，数值是该平台的计分结果。']],
      insight:'开放测试回答“临时提出的请求能完成多少”，固定桌面基准回答“相同任务下谁完成得更好”。读到 55.1% 与 67.55 时应分别保留它们的分母与计分规则。',
      platform:'作者的开放式实机操作评测与 X2Real 桌面平台，覆盖工具使用、双臂配合和失败恢复。',brands:[xBrand],tasks:[fine,bimanual,'动态抓取与恢复'],
      compute:'机器人示范、UMI 采集、策略干预和公开数据共同提供监督。官方另列 Lite（4B）、Nano（2B）、Gen 和自回归 AR 分支。',
      record:'自变量机器人于 2026 年 11 月 23 日发布该模型族的技术说明及实机案例。0.5 的公开权重在其单独条目中列出。',
      figure:[1080,837,'官方方法图 · 第一部分','预训练 VLA 提取视觉语言上下文，流匹配动作专家将条件信息变成连续轨迹。'],
      links:[['全幅四阶段原图','https://x2robot.com/blogs/wall-oss-1-en/assets/unified-training/stage-one-vla-inference.svg']],
      related:[['wall-oss-05','回看上一代怎样用离散动作监督连接语言主干与连续控制。'],['wall-wm','比较同一团队用事件边界组织世界动作模型训练的路线。']]
    },
    {
      id:'wall-oss-05',name:'WALL-OSS-0.5',title:'Wall-OSS-0.5 Technical Report',org:[xSquare],kind:[vla,pretrain],
      primary:'https://arxiv.org/abs/2605.30877',project:'https://huggingface.co/x-square-robot/wall-oss-0.5',figureSource:'https://arxiv.org/html/2605.30877v1',code:wallRepo,
      summary:'4B 模型把同一批真实动作同时写成离散 token 和连续轨迹。前一种目标给语言主干提供训练信号，后一种目标提供真机执行接口。',
      question:'下游微调后的表现同时受到预训练和任务示范影响。作者先把预训练检查点直接放到实体机器人上，再做分任务微调，以区分两种能力。',
      method:'在 3B 视觉语言主干旁增加动作生成组件，联合训练离散动作、具身多模态理解和连续流匹配。离散动作损失作为梯度桥，把执行相关信息送入已有的自回归表示。',
      nodes:[['对一条示范构造两种目标','使用与视觉空间对齐的残差量化动作编码器生成离散目标，同时保留执行器真正需要的连续动作。'],['共享上下文并联合训练','语言专家处理图像与文本，动作专家学习连续轨迹。离散动作监督沿主干回传，图文任务继续锚定物体和空间关系。'],['按本体还原动作','部署时通过连续动作接口预测控制量。模型卡列出不同机器人本体的数据归一化配置，实际控制必须与采集约定相匹配。']],
      trials:[['预训练策略直接上机','作者在 17 项实机任务上先测零样本行为，其中包含留出的可变形物体操作。预训练检查点已能完成部分任务，各个任务的难度和完成度差异显著。'],['再观察微调收益','在另一组 15 项真机微调任务中，平均任务进度为 60.5/100，相较 π₀.₅ 高 17.5 个百分点。进度分允许部分完成，不等于完成整项任务的比例。']],
      insight:'同看这两组实验，可以分辨预训练直接学会的技能与少量示范容易补齐的技能。比较后续模型时应先对齐是否微调，再对齐任务进度或完整成功率。',
      platform:'自研实机平台和多种机器人数据接口。模型仓库另提供 LIBERO 仿真复现入口。',brands:[xBrand],tasks:[grasp,sort,'柔性物操作'],
      compute:'模型约 4B，预训练覆盖超过 20 种本体，每个 epoch 处理逾百万条轨迹。',record:'自变量机器人 2026 年 5 月预印本。代码、模型权重及各本体归一化配置已在官方仓库公开。',
      figure:[1360,701,'论文图 2','上方三类训练信号通过共享注意力连接语言理解、离散动作与连续动作专家。'],related:[['wall-oss-1','看新一代怎样把动作引入更早的原生多模态预训练。']]
    },
    {
      id:'wall-oss',name:'WALL-OSS / Flow-0.1',year:2025,title:'Igniting VLMs toward the Embodied Space',org:[xSquare],kind:[vla,pretrain],
      primary:'https://arxiv.org/abs/2509.11766',project:'https://huggingface.co/x-square-robot/wall-oss-flow',code:wallRepo,
      summary:'WALL-OSS 早期系列把从任务语义到动作的中间推理接入一个策略，并分别开放 FLOW、FAST 检查点。Flow-0.1 的模型卡进一步说明了动作与非动作 token 的参数分工。',
      question:'视觉语言模型能够描述场景，机器人还需要回答手应该向哪个方向移动、动作如何收尾。如何在同一模型里关联任务文字、操作意图与运动尺度？',
      method:'统一跨层级思维链将抽象目标与可执行动作关联，用多种训练任务同时学习具身图文理解和实际操作。代码保留流匹配和离散动作两套分支。',
      nodes:[['接入视觉与动作上下文','把相机观测、语言指令和机器人状态作为条件，同时训练具身场景理解与语言到动作的对应。'],['连接任务层与运动层','中间推理监督描述任务目的及其操作步骤，使动作预测能利用语义和空间信息。'],['选择检查点与输出分支','FLOW 分支生成连续动作，FAST 分支预测离散动作。Flow-0.1 的专用参数区分动作 token 和语义 token。']],
      trials:[['指令跟随与组合操作','首份报告按指令理解、组合推理和长程操作测试策略。模型卡另列出了 Flow-0.1 的架构升级与微调流程，版本对照需要同时标明检查点和动作表示。']],
      insight:'系列名称覆盖不同动作头。复现时应记录选用的 FLOW 或 FAST 权重，以及机器人状态、动作维度与掩码配置。',
      platform:'自变量机器人操作平台，代码以不同本体的输入与输出配置连接控制器。',brands:[xBrand],tasks:[grasp,bimanual,sort],
      compute:'提供预训练权重、LeRobot 数据接入、训练与推理代码。',record:'首版 WALL-OSS 及后续 Flow-0.1 工程升级归在此条，0.5 与 1.0 单独收录。',links:[['Flow-0.1 模型卡','https://huggingface.co/x-square-robot/wall-oss-flow-0.1'],['FAST 权重','https://huggingface.co/x-square-robot/wall-oss-fast']]
    },
    {
      id:'wall-wm',name:'WALL-WM',title:'WALL-WM: Carving World Action Modeling at the Event Joints',org:[xSquare],kind:[wam,predict],
      primary:'https://arxiv.org/abs/2606.01955',code:'https://github.com/X-Square-Robot/wall-wm',
      summary:'把“把杯子倒过来”作为一个完整事件，配对这句话对应的视频和动作，再联合学习未来观察与控制。这样同一个事件可以持续不同数量的控制步。',
      question:'固定长度的动作块可能在夹爪刚接触物体时结束，也可能把抓起和放下混为一块。语言、画面变化和高频控制能否在一个有语义的时间单位上对齐？',
      method:'以事件描述组织训练数据，给每个事件配上起止时间、视频和真实动作。预训练同时去噪未来视觉与动作，事件模式和统一模式共享基础表示。',
      nodes:[['划分和均衡采样事件','标注多尺度动作描述，把文字对齐到真实操作的时间范围，再按事件簇采样以覆盖不同技能。'],['联合预测事件的视频与动作','给定当前观测和下一事件目标，世界模型学习物体将发生的变化以及达成这项变化的控制。'],['选取线上运行方式','事件模式接收下一事件说明，输出可变长度动作。统一模式通过视觉语言主干的阶梯式解码衔接固定长度动作块。']],
      trials:[['桌面操作的任务进度','原报告图 16 在真实机器人上比较倒水、放置杯碗、按颜色摆块等操作。事件模式平均进度 75.86/100，统一模式从头训练为 63.00，π₀.₅ 为 55.64。不同设定的条件输入见图 16 与协议说明。']],
      insight:'用这一结果讨论动作分段时，应同时看事件提示的来源与训练方式。两种输入设定都会影响机器人能否把一个动作做完。',
      platform:'自变量自研操作平台，论文还分别评测推理、灵巧操作和泛化。',brands:[xBrand],tasks:[grasp,'倾倒与备餐','推移与重排'],
      compute:'训练包含事件级描述、簇均衡采样及 Muon 优化器。官方仓库给出模型、训练和评测实现。',record:'2026 年 arXiv 预印本，9 月修订。',figure:[1199,664,'论文图 3','语言条件、当前多视角视觉、下一事件视频和动作的时间对齐及联合建模方式。']
    },
    {
      id:'galaxea-g07',name:'Galaxea G0.7',title:'G0.7: Scaling Up a Fast World Action Model with Long Context',org:[galaxea],kind:[wam,predict],
      primary:'https://arxiv.org/abs/2611.31822',project:'https://www.galaxea-ai.com/en/model-g07.html',
      summary:'把 Fast-WAM 扩展到最长五分钟观察历史。机器人能记住先前看过的分拣示范，在线从历史缓存直接解码下一个 16 步动作块。',
      question:'给四只杯子重新排序后，当前画面已经无法确定哪个杯子藏了目标。仅看最后一帧的策略缺少信息。世界动作模型能否把更早的观测和人类示范作为执行条件？',
      method:'模型按时间块自回归训练，在滑动 KV 缓存中保存已观测的视频潜变量。语言条件进入视觉动作专家的各层，统一检查点可选直接输出动作，或先生成未来再输出动作。',
      nodes:[['构造多块训练序列','每块配对一个视频潜变量与 16 个动作，串接真实机器人遥操作和人类第一视角视频。指令按整段、子目标与原子动作三级标注。'],['保留有用的过去','缓存最多五分钟相机历史，也可放入参考演示。分拣任务据此恢复之前出现的目标、顺序和目标箱。'],['执行时切换推理路径','Fast 模式直接去噪动作块，IDM 模式先去噪未来视频。实时分块可以在当前块执行时计算下一块。']],
      trials:[['相同权重的推理速度','单卡 RTX 5090 上，实际部署的 FP8 Fast 模式为 60 毫秒/动作块。相同的未优化 BF16 eager 条件下为 156 毫秒对 457 毫秒（IDM）。'],['零样本与长程后训练','真实抓放中，G0.7 在 R1 Pro 成功 12/25 次，R1 Lite 成功 27/50 次。另一项折快递盒实验为每项任务约 5 小时后训练，完整成功率 90%，任务进度 95%。']],
      insight:'速度对照指向测试时生成视频的代价。零样本抓放与折箱使用不同训练条件，两组结果分别说明预训练迁移和少量专项数据适配。',
      platform:'星海图 R1 Pro、R1 Lite；延迟测试使用 RTX 5090。',brands:[gBrand],tasks:[grasp,sort,'按序与记忆','柔性物操作'],
      compute:'机器人语料含星海图遥操作及 DROID、RoboMIND、BridgeData 等公开数据，另加入头戴相机拍摄的人类活动。',record:'星海图于 2026 年 11 月 24 日公布技术报告。',figure:[800,599,'论文图 1','历史观测缓存、语言条件与动作块解码构成实际控制回路。'],related:[['fast-wam','二者共享训练期视频预测与测试期直接动作解码的思路。'],['galaxea-g05','对比 G0.5 如何在一个自回归序列中输出推理与动作。']]
    },
    {
      id:'galaxea-g05',name:'Galaxea G0.5',title:'G0.5: One Autoregressive Stream for Robot Reasoning and Action',org:[galaxea],kind:[vla,pretrain],
      primary:'https://arxiv.org/abs/2608.11739',project:'https://opengalaxea.github.io/G05/',code:galaxeaRepo,
      summary:'一个自回归解码器可以先写出子任务或物体框，再生成能还原成关节轨迹的动作 token。G0.5 用相同的预测目标学习回答问题与控制机器人。',
      question:'当理解场景与生成动作分别交给两个网络时，动作分支如何用上推理结果？G0.5 把推理结果直接放进动作 token 前面的序列里。',
      method:'以 Qwen3.5-2B 初始化主干，输入多视角 RGB、本体标记、指令与本体感觉。动作编码器把左右手、夹爪和下身的不同控制量投到共享的 27 维表示。',
      nodes:[['先对齐跨本体的控制量','动作编码器对不同机器人的有效部位编码，将连续轨迹压缩为离散词元。'],['统一预测推理与动作','以同一个交叉熵目标混合图文问答和机器人示范。可选的子目标、目标框等推理序列为随后动作生成提供条件。'],['从动作词元回到闭环控制','以动作块为单位解码并执行，然后更新相机观测。论文另对比可选的流匹配头，主结果采用自回归策略。']],
      trials:[['下游任务与检查点','团队报告在 DROID 的 10 个桌面任务上，零样本平均成功率为 82.5%；在 R1 Lite/R1 Pro 的真机微调设置中为 76.7%。代码给两套测试分别指定模型检查点，复现需按对应入口运行。']],
      insight:'DROID 零样本指向目标任务上的适配条件，R1 的 76.7% 来自微调。共享一个算法名不代表这些数字来自同一个训练阶段。',
      platform:'星海图 R1 Lite、R1 Pro 和 DROID 真机部署入口。',brands:[gBrand,'Franka Robotics'],tasks:[grasp,sort,'柔性物操作'],
      compute:'14 种本体的机器人数据与图文问答共同训练，问答与动作样本比例为 1:4。',record:'项目于 2026 年 5 月公开，8 月发表 arXiv 预印本。',figure:[1360,426,'论文图 3','结构化动作编码器把各本体的有效控制部位压缩为可自回归预测的词元。']
    },
    {
      id:'galaxea-g0',name:'Galaxea G0',year:2025,title:'Galaxea Open-World Dataset and G0 Dual-System VLA Model',org:[galaxea],kind:[vla,pretrain],
      primary:'https://arxiv.org/abs/2509.00576',project:'https://opengalaxea.github.io/GalaxeaVLA/',code:galaxeaRepo,
      summary:'用一个视觉语言模型决定当前子任务，再交给动作模型执行。团队用同一款机器人在真实生活与工作场所采集示范，并逐段标注子任务。',
      question:'异构数据有利于学到常见行为，但不同机器人的相机和控制器不一致。如何让一台特定的移动双臂机器人把通用经验用于本体上的长程任务？',
      method:'先用跨本体示范预训练，再在统一硬件的真实场景数据上继续训练，最后对目标任务后训练。高层视觉语言规划器与低层 VLA 分工处理时间尺度。',
      nodes:[['采集同一本体的真实场景','同一硬件在不同生活和工作环境中演示技能，并标注每项子任务的起止时间与语言描述。'],['从多本体迁移到单本体','三阶段训练先扩大技能覆盖，再校准相机、关节和动作约定，最后适配目标工作台。'],['把长目标逐步落地','规划器根据观察形成子任务，执行器进行具体操作。模型可单独测桌面技能，也可连同高层规划测移动任务。']],
      trials:[['拆出单本体预训练的价值','论文在桌面操作、少样本学习及长程移动操作中评测，并通过消融比较移除单本体阶段的影响。代码随后增加 G0Plus 与 250M 参数的 G0Tiny，后者提供 R1 Pro Orin 端侧部署示例。']],
      insight:'数据是否在同一套相机与动作标定下采集，是解释这组消融的要素。桌面成功率和移动任务的整条链路表现应分别阅读。',
      platform:'星海图 R1 系列移动双臂机器人。',brands:[gBrand],tasks:[grasp,bimanual,nav],
      compute:'开放数据集带子任务级语言标注。G0Tiny 官方示例用约 1,000 小时 R1 Pro 遥操作预训练。',record:'2025 年技术报告。后续 G0Plus 与 G0Tiny 的更新记录见同一官方仓库。',figure:[1360,756,'论文图 7','G0-VLA 的视觉语言条件与跨本体、单本体、下游任务三阶段训练。']
    },
    {
      id:'ge-act-2',name:'GE-Act 2.0',title:'GE-Act 2.0: Pretraining and Scaling a World-Action Model for Robotic Manipulation',org:[agibot],kind:[wam,predict],
      primary:'https://arxiv.org/abs/2609.05588',project:'https://ge-act-v2.github.io/',
      summary:'智元在操作数据上从头训练世界预测与动作模块。用同样的训练配置把数据由 300 小时增至 3 万小时，比较两个机器人在 100 项原子任务上的零样本表现。',
      question:'世界动作模型经常从大型视频模型起步，因而很难拆出操作数据本身带来的收益。随机初始化可训练模块，再逐级扩充机器人数据，会带来哪些新技能？',
      method:'控制导向的视觉编码器把每幅图像压缩为少量 token。单步预测未来视觉表征，并让动作误差回传到预测器。多种未来都可能正确时，挑选与示范动作相符的一个做联合训练。',
      nodes:[['保留与控制相关的视觉信息','CoAE 将 256×384 图像压缩成 24 个视觉 token，使动作、局部结构和语言目标仍可从紧凑表征读出。'],['从未来状态推断控制','世界模型一步预测未来，逆动力学模块将观察变化映射到连续动作。可以利用有动作标签的示范，也可利用只有视觉的材料。'],['让示范动作与预测未来一致','KASO 在多个候选未来中选择最符合真实执行的一个。比如示范用右手拿物体，就避免用“左手抓取”的未来监督同一段动作。']],
      trials:[['同一配置扩大 100 倍训练数据','预训练规模依次为 300、1,200、5,000 和 30,000 小时。G1-OP 上的零样本任务成功率从 17.1% 到 44.1%，G2-90D 从 13.4% 到 31.1%。测试覆盖 100 个原子任务、20 类技能及未见环境条件。'],['单卡动作延迟','官方报告单张 RTX 5090 生成一个连续动作块用时 104 毫秒。RoboTwin 等仿真数字采用微调后的模型，真机扩展实验采用同一预训练策略直接测试。']],
      insight:'G2-90D 在数据中占比不足 2%，仍随整体规模扩大而提高。这个对照比只报数据量最大的机器人更能看出共享操作经验的迁移。',
      platform:'智元 G1-OP 和 G2-90D。',brands:[aBrand],tasks:[fine,'柔性物操作',grasp],
      compute:'四档操作预训练数据，比较中保持训练设置一致。3 万小时语料中包含约 2,000 小时失败操作与部署轨迹。',record:'智元研究团队 2026 年 9 月发布技术报告。',figure:[1360,691,'官方训练数据示意','真实示范、交互失败与部署回放向世界动作模型提供不同种类的学习信号。'],
      figureSource:'https://www.agibot.com/news/newsroom/agibot-releases-ge-act-2-0-providing-the-120',links:[['官方发布与评估','https://www.agibot.com/news/newsroom/agibot-releases-ge-act-2-0-providing-the-120']]
    },
    {
      id:'genie-operator-2',name:'Genie Operator-2',title:'Genie Operator-2: The Unity of Reasoning and Action',org:[agibot],kind:[vla,'策略优化与控制'],release:true,
      primary:'https://www.agibot.com/news/newsroom/the-unity-of-reasoning-and-action-agibot-56',
      summary:'GO-2 将动作推理与伺服执行放在两种频率上。高层给出下一步的动作意图，低层用最新观察修正轨迹，并在高层更新之前继续控制。',
      question:'任务规划虽然正确，手在靠近物体时仍会受相机偏差和外部扰动影响。怎样把推理变成可跟随的空间约束，同时给低层留出反应时间？',
      method:'动作思维链把长指令细化为按序的高层动作意图。低频规划器生成几何锚点，高频跟随模块根据实时观测作残差修正，让执行在两次计划之间保持稳定。',
      nodes:[['形成有序动作意图','根据任务目标和当前画面推理行为路径，将长程任务拆成可执行的阶段。'],['低频规划给出锚点','System 2 逐步细化高层动作序列，为下一阶段动作提供目标和空间约束。'],['高频跟随修正偏差','System 1 把意图与最新观测结合，输出更细粒度的电机控制。在慢速推理尚未更新时仍能跟踪已有计划。']],
      trials:[['仿真扰动与实机迁移','团队发布页列出 LIBERO 平均成功率 98.5%，LIBERO-Plus 零样本成功率 86.6%。另一组仅用 Genie Sim 3.0 仿真数据训练后上机的实验为 82.9%，三者所用环境与训练条件不同。']],
      insight:'评估异步控制的价值，除完成率外还要看扰动发生在两次规划之间时，跟随器能否在新计划到达前恢复运动。',
      platform:'智元实机操作测试、Genie Sim 3.0 及 LIBERO 系列。',brands:[aBrand],tasks:[grasp,fine,'按序与记忆'],
      compute:'团队披露使用数万小时交互数据，公开资料分别介绍动作推理和异步跟随模块。',record:'智元 2026 年 4 月技术发布。团队将 CVPR、ACL 的接收记录指向组成技术，本条按整套 GO-2 产品发布登记。',figure:[1029,499,'官方双系统示意','高层动作思维链给出目标序列，异步跟随器根据图像进行意图跟随和运动细化。']
    },
    {
      id:'life-robobeats',name:'LIFE / RoboBeats',title:'Learning to Live: A Step Toward Lifelong Embodied Intelligence',org:[agibot],kind:[window.ROBOT_USE_FAMILY,'记忆与程序自改进'],
      primary:'https://arxiv.org/abs/2611.00180',code:'https://github.com/AgibotTech/LIFE',
      summary:'LIFE 让机器人在任务之间也持续观察。RoboBeats 每秒判断一次新事件或指定条件是否出现，把值得记住的片段交给持久记忆和后续技能调用。',
      question:'如果重要事件只占半小时视频中的几秒，每帧都写入记忆既昂贵又会淹没线索。机器人必须只看已经发生的事，同时决定何时保存、何时主动响应。',
      method:'RoboBeats 是严格因果的流式视觉语言门控，用 1 fps 观察流给每帧打分。LIFE 将这些触发信号与可更新的记忆、工具和技能结合，使旧经验在后续任务中可被调用。',
      nodes:[['监测条件或发现事件','门控既可以回答当前是否满足某个条件，也能发现新事件。判定时仅使用当前及此前的帧。'],['只写入有意义的片段','阈值触发后收集事件附近的画面，由记忆模块保留对象、地点、时间和行动线索。'],['查找经验并复用技能','智能体围绕新请求读取记忆，选择工具并执行。框架还描述如何将探索所得的新能力整理成后续可调用的技能。']],
      trials:[['稀疏事件的长视频协议','SSS-Bench 使用最长 30 分钟的流式视频，问题要求找回只短暂出现的细节。官方复现将门控、记忆写入器和最终问答器分别运行，便于区分事件发现与信息回忆。'],['机器人上的长时案例','作者以一整天的观察和基于记忆的后续任务展示系统行为。真机案例与长视频问答分属两种证据，应分别看事件是否被发现、记忆是否能帮助随后执行。']],
      insight:'小门控的参数量与全系统推理成本不同。完整问答复现还调用记忆写入和读取模型，报告开销时应把这些环节一并计入。',
      platform:'连续视觉流、真实机器人日常场景和录像评测。',brands:[],tasks:['按序与记忆'],
      compute:'2026 年 11 月公开 RoboBeats 0.8B、2B、4B 权重、推理代码与 SSS-Bench 评测器。仓库列出的完整复现另用 27B 写入器与读取器。',record:'智元研究团队 2026 年预印本，11 月 3 日公布首批模型权重。',figure:[851,432,'论文图 2','从连续观察到主动感知、可更新记忆和机器人执行的 LIFE 系统。']
    },
    {
      id:'galbot-alv',name:'ALV',title:'ALV: Advancing Whole-Body Intelligence in Reverse, from Action to Language to Vision',org:[galbot,'清华大学','北京大学'],kind:[vla,pretrain],
      primary:'https://arxiv.org/abs/2611.37854',project:'https://galaxygeneralrobotics.github.io/alv/',code:'https://github.com/GalaxyGeneralRobotics/ALV',
      summary:'先学会身体确实能跟随的运动，再学怎么用语言指挥它，最后接入视觉。ALV 用三步训练把全身运动能力带入人形机器人的视觉操作。',
      question:'从文本或图像直接生成的人体动作未必能被实体机器人稳定复现。能否先学一个可执行的全身动作空间，让之后的语言和视觉学习都在这个空间里进行？',
      method:'先用跟踪器检验动作并学习执行表示，然后训练以语言和本体感觉为条件的流策略，最后用遥操作数据把视觉接到已训练的生成主干。',
      nodes:[['用可执行动作建立先验','在训练动作空间前用跟踪器验证动作，把能够可靠执行的参考运动作为学习材料。'],['在运动中响应语言','语言条件流模型根据指令与实时身体状态连续生成运动，用户改变意图时可中途更新。'],['用视觉和遥操作进行适配','已有生成主干再接图像条件，利用同步遥操作示范将可靠的身体运动用于具体场景。']],
      trials:[['扰动与指令切换','作者在 MuJoCo 加 100 N 扰动并延长轨迹至 5 倍时，所报最大跌倒率为 0%；不同文本到动作基线为 2.2% 至 63.2%。中途改指令的规则判定成功率为 40.0%，单指令训练对照为 26.6%。'],['实体 G1 的视觉适配','团队使用约 11.1 小时实体 G1 遥操作数据学习视觉条件，并展示由图像与指令驱动的家庭任务。这部分验证跨阶段的技能迁移。']],
      insight:'前两阶段解决动作能否稳定执行以及语言能否在线切换，第三阶段才引入视觉条件。仿真跌倒率与视觉家庭操作有不同的成功定义。',
      platform:'宇树 G1 真机与 MuJoCo 仿真跟踪器。',brands:['Unitree（宇树）'],tasks:['全身运动跟踪',grasp],
      compute:'具身遥操作数据主要用于视觉后训练，更大规模的运动学习先集中于前两个阶段。',record:'2026 年 11 月 27 日提交，11 月 30 日修订。',figure:[1360,661,'论文图 2','分三个阶段接入动作、语言与视觉，后续训练继承先前学到的可执行运动。']
    },
    {
      id:'graspvla',name:'GraspVLA',year:2025,title:'GraspVLA: a Grasping Foundation Model Pre-trained on Billion-scale Synthetic Action Data',org:[galbot,'北京大学','香港大学','北京智源人工智能研究院'],kind:[vla,pretrain],
      primary:'https://proceedings.mlr.press/v305/deng25a.html',project:'https://pku-epic.github.io/GraspVLA-web/',venue:'CoRL',
      summary:'把十亿帧合成抓取轨迹与互联网物体定位数据共同训练。机器人先预测所指物体的位置和抓姿，再生成连续轨迹，因此能够抓取缺少真机动作示范的新物体。',
      question:'若动作示范完全来自仿真，如何让机器人在真实桌面上理解开放词汇的物体名称，同时学会适合该物体的抓取动作？',
      method:'SynGrasp-1B 用超过一万个物体网格、240 个类别生成抓姿和运动轨迹，随机改变材质、光照、视角及背景。共享视觉语言主干接受有无动作标签的两类数据。',
      nodes:[['生成可执行的仿真示范','用 BoDex 生成稳定抓姿，CuRobo 规划到该抓姿的轨迹，再渲染出不同外观与布局的图像。'],['用物体框对齐两个数据源','互联网图片和合成图像都能训练“根据名字找出物体”的能力。只有合成示范还带真实可用的抓姿与动作标签。'],['按空间层级生成动作','先输出目标二维框，再预测抓姿与分块动作。流匹配专家根据前面定位和姿态信息生成连续控制。']],
      trials:[['从合成数据到真实桌面','作者在 Franka Panda 真机用前、侧两台 RealSense 相机评估，改变干扰物、光照、类别、背景和空间位姿，并测试物体被移动后的闭环调整。'],['少样本学偏好','针对专有零件名称，增加只有物体框的样本；针对杯把朝向等抓姿偏好，再给少量动作示范。两种补充监督分别解决语义识别和动作选择。']],
      insight:'新增物体名称和新增抓取风格需要不同监督。定位数据能教会机器人“是哪一个”，动作示范则能指定“从哪里、以什么姿态抓”。',
      platform:'Franka Panda 与两台 RealSense；附录另测试 UR5e 加 Robotiq 2F-85。',brands:['Franka Robotics','Universal Robots'],tasks:[grasp,'动态抓取与恢复'],
      compute:'十亿帧合成抓取动作数据，叠加互联网语义定位数据。',record:'CoRL 2025 收录，论文集发表于 PMLR 第 305 卷。',figure:[1306,497,'作者方法图','互联网图文与合成轨迹共享二维定位，再分阶段生成抓姿与动作。']
    },
    {
      id:'navfom',name:'NavFoM',title:'Embodied Navigation Foundation Model',org:['北京大学',galbot,'中国科学技术大学','北京智源人工智能研究院'],kind:[vla,pretrain],
      primary:'https://proceedings.iclr.cc/paper_files/paper/2026/hash/ceb45c48e29e7f49b0b47edb98e43691-Abstract-Conference.html',project:'https://pku-epic.github.io/NavFoM-Web/',venue:'ICLR',links:[['预印本','https://arxiv.org/abs/2509.12129']],
      summary:'用一个模型统一不同本体的导航任务。视觉语言模块读场景与命令，规划头输出空间轨迹，再由每种机器人的局部控制器负责真正运动。',
      question:'轮式车、四足、无人机和车辆的自由度不同，但沿着可通行路径找到目标是一类共同问题。怎样表示摄像头的位置、历史和目标，使共享模型能提出可执行轨迹？',
      method:'训练混合导航样本和图像、视频问答。在固定 token 预算下选取历史观测，用时间与视角标记说明每幅图的来历。问答用语言头，导航用独立的轨迹规划头。',
      nodes:[['用有限预算取历史','BATS 随可用 token 数挑选有代表性的历史观察，同一历史序列保留粗、细两种视觉信息。'],['标注每帧的视角与时间','TVI token 将模型看到的过去画面与不同摄像头对应起来，避免把同一时刻的侧视图误作较早的正视图。'],['将轨迹交给本地规划器','机器人上传压缩观察与指令，服务器返回轨迹。本地规划器再将其转成该平台需要的速度或关节命令。']],
      trials:[['跨任务与跨视角测试','项目按语言导航、动态跟踪、目标搜索和驾驶分别给出结果，并标明单前视、四视角、六视角或八视角设置。不同基准的轨迹与终点指标按各自协议计算。'],['实际部署如何闭环','项目描述远端 RTX 5090 推理服务与本地底盘闭环。跨本体指模型输出轨迹的接口可共用，最后一段转向、速度和关节控制由各自的控制器完成。']],
      insight:'导航基座泛化的输出是轨迹。重用策略时，仍要准备该机器人正确的相机视角、尺度表示和轨迹跟随器。',
      platform:'多种导航本体与本地控制器，实验另覆盖无人机与驾驶数据。',brands:[],tasks:[nav],
      compute:'约 800 万条导航样本，跨越四足、无人机、轮式平台与车辆。',record:'2025 年首发预印本，ICLR 2026 会议论文。',figure:[1360,653,'作者方法图','多时间、多视角输入经共享主干处理，问答与导航请求连接不同输出头。']
    },
    {
      id:'limx-vgm',name:'LimX VGM',year:2025,title:'LimX VGM: Embodied Manipulation Framework Based on Video Generation Models',org:['逐际动力（LimX Dynamics）'],kind:['世界模型与预测规划','预测与规划'],release:true,
      primary:'https://www.limxdynamics.com/en/news/BK000042',
      summary:'先生成一个人把任务做完的 RGB 与深度视频，再把其中的物体运动转成机械臂轨迹。逐际动力用三种不同机械臂展示了从人类视频到机器动作的迁移。',
      question:'如果没有某款机械臂的动作示范，能否先学习任务中物体应该怎样移动，再按新机械臂的几何与可达空间生成控制？',
      method:'用带深度的人类操作视频后训练生成模型，输入初始画面和任务指令预测操作视频，随后从视频中提取空间运动并映射到机器人。',
      nodes:[['采集人的操作和深度','用深度相机录制人与物体互动，给模型提供颜色、外观变化及空间距离信息。'],['想象操作过程','生成智能体结合初始场景和文字任务，给出对应的 RGB 与深度视频，作为物体变化的中间表达。'],['翻译为当前机械臂的运动','运动模块将视频里的三维物体轨迹转化为控制指令，依据实际机器人的配置调试执行。']],
      trials:[['三种机械臂上的同类操作','官方演示使用 KUKA iiwa 7 R800、UR3 和 AIRBOT Play。团队在三类硬件上展示相近的操作表现。报告未为这组跨臂演示给出统一试次数与完成率。']],
      insight:'这套方法把采集成本转移到人类视频，同时把执行难点集中在视频预测的几何精度与轨迹转换。跨臂演示最直接支持的是流程可迁移。',
      platform:'KUKA iiwa 7 R800、Universal Robots UR3 与 AIRBOT Play。',brands:['KUKA','Universal Robots','AIRBOT'],tasks:[grasp,'推移与重排'],
      compute:'后训练使用人类操作视频和深度，不需要对应机械臂的动作标签。',record:'逐际动力于 2025 年 2 月 14 日发布方法说明与真机演示。',figure:[1360,765,'官方流程图','由场景、文字生成 RGB 与深度操作视频，再通过动作模块驱动机械臂。']
    },
    {
      id:'spirit-v15',name:'Spirit v1.5',title:'Spirit-v1.5: Clean Data Is the Enemy of Great Robot Foundation Models',org:[spirit],kind:[vla,pretrain],release:true,
      primary:'https://www.spirit-ai.com/en/blog/spirit-v1-5',project:'https://huggingface.co/Spirit-AI-robotics/Spirit-v1.5',code:'https://github.com/Spirit-AI-Team/spirit-v1.5',
      summary:'千寻智能用多样的真实操作数据训练通用策略。公开实现由 Qwen3-VL 视觉语言主干和 DiT 动作头组成，并提供 RoboChallenge 真机评测的运行封装。',
      question:'真实采集包含环境杂乱、操作者差异和硬件噪声。若只保留同一工位上的标准示范，是否会丢掉下游任务真正需要的变化？',
      method:'研究把多环境真实数据用于预训练，再按目标任务适配。公开仓库分别给出图像、任务与状态的处理、动作预测接口，以及供基准调用的策略封装。',
      nodes:[['扩大真实场景覆盖','在不同环境和操作条件下采集示范，使模型在预训练中接触外观与动作方式的变化。'],['用视觉语言主干编码任务','Qwen3-VL 读取视觉观察和任务条件，DiT 动作头在这些上下文下预测连续控制。'],['接入实机任务协议','仓库按任务组织机器人类型、动作约定与指令模板，通过统一包装器把策略接入 RoboChallenge。']],
      trials:[['Table30 的时间截面','团队仓库记录，2026 年 1 月 11 日 Spirit v1.5 位列 RoboChallenge Table30 榜首。Table30 包含 30 项实机操作，排名与提交日期和这套基准相关。']],
      insight:'复现时值得同时检查数据处理和执行封装。任务名称相同，机器人动作规范、观测键或控制频率不同，也会改变测到的结果。',
      platform:'RoboChallenge Table30 多任务真机测试。',brands:[],tasks:[grasp,'插接与装配','倾倒与备餐'],
      compute:'官方公开模型权重、训练依赖、策略实现与 RoboChallenge 部署封装。',record:'2026 年 1 月公开的企业模型。',related:[['spirit-v16','下一版本在实体 Moz1 上展示多阶段任务与动态规划。']]
    },
    {
      id:'spirit-v16',name:'Spirit v1.6',title:'Spirit v1.6 on Moz1: Long-Horizon Compound Tasks in the Real World',org:[spirit],kind:[vla,'策略优化与控制'],release:true,
      primary:'https://spirit-ai.com/en/news/48',
      summary:'Spirit v1.6 在 Moz1 上展示了从一句“整理客厅”展开的连续操作。官方把它描述为结合 VLA 与世界模型的系统，重点在跨步骤保持任务上下文。',
      question:'一次性给出房间级目标之后，机器人如何在完成单件操作后继续决定下一步？面向用户的任务要求在物体位置改变后仍能保持全局目标。',
      method:'根据团队披露，系统将环境感知、任务理解、动作规划与执行整合起来。官方用复杂任务、动态规划、精细操作与交互四类展示解释模型覆盖的能力。',
      nodes:[['观察场景并接受总体目标','从单条自然语言请求出发，机器人需要将目标与现场可操作的物体联系起来。'],['维持任务的跨步上下文','在移动和整理过程中根据当前环境继续组织接下来的子任务。官方给出的是系统行为与总体架构描述。'],['落到精细交互','旋转扭蛋机旋钮的片段展示如何定位接触部位、控制旋转角度并完成出货流程。']],
      trials:[['现场展示的证据范围','千寻在 WAIC 报道中展示 Moz1 的整理客厅与旋钮操作等任务。发布页给出行为描述和现场记录，未列这些任务的重复试验次数、全程成功率或与 v1.5 相同协议的对照。']],
      insight:'两代公开证据有不同的分辨率。v1.5 提供可运行检查点和基准封装，v1.6 的这份来源适合观察任务链及本体行为。',
      platform:'千寻智能 Moz1 实体机器人。',brands:['Spirit AI（千寻智能）'],tasks:[sort,fine,nav],
      compute:'这份公开说明披露 VLA 与世界模型结合的设计及任务演示，未列权重、训练算力或分项训练数据。',record:'2026 年企业实机演示记录。',related:[['spirit-v15','可从上一代的公开策略与 Table30 基准入口理解该系列。']]
    },
    {
      id:'cloudrobo-wm12',name:'CloudRobo-WM1.2',title:'CloudRobo-WM1.2 昇腾原生具身世界模型',org:['华为云'],kind:[wam,predict],release:true,
      primary:'https://www.huaweicloud.com/news/2026/20261116171910882.html',
      summary:'一个世界模型提供两种动作出口。主干可以直接产生控制量，也可以将场景表示交给较小的动作专家。机器人可按时延预算选择是否同时预测未来场景。',
      question:'机器人数据常常缺少深度、完整的控制维度或部分相机视角。怎样利用这些不完整的示范，同时让不同结构的机器人共享对物理交互的预测？',
      method:'PPA 模块学习带预测信息的多模态世界表示。DualAct 在同一骨干上支持世界模型直接出动作或由动作专家出动作，预训练则按每个样本实际包含的监督信息组织目标。',
      nodes:[['保留部分标注','某段示范即使少一个相机视角或部分动作维度，仍可用已观测到的字段更新对应的学习目标。'],['学习交互后的场景','共享骨干将多模态观察变成用于预测结果的表示，并用本体相关的运动描述区分单臂、双臂和轮式平台。'],['组合两项推理选择','控制可来自世界模型或动作专家；部署者还可以选择联合预测或只输出动作，使同一模型适应不同的控制周期。']],
      trials:[['两套仿真基准','华为云在 2026 年 11 月 16 日的发布说明中称，该版本在 RoboTwin 2.0 和 LiberoPro 2.0 两项评测排名第一。发布页未列逐任务分数、重复次数或真机成功率。']],
      insight:'这个设计的重要取舍在于什么时候值得付出预测未来画面的计算成本。只读排名很难回答这一点，还需要将四种推理模式放在相同任务、硬件和时延目标下比较。',
      platform:'官方列出单臂、双臂和轮式本体的数据接口，发布页的具名评测为仿真。',brands:[],tasks:[grasp,bimanual],compute:'面向昇腾平台，动作专家尺寸可按部署预算配置。',record:'华为云于 2026 年 11 月 16 日发布并宣布开源。'
    },
    {
      id:'thinker-wm',name:'Thinker-WM',title:'Thinker-WM: A Unified World Model with Shared Multimodal Representations for Embodied Intelligence',org:['优必选科技（UBTECH）'],kind:[wam,predict],
      primary:'https://arxiv.org/abs/2610.18447',project:'https://thinkercosmos.ubtrobot.com/thinker-wm/',code:'https://github.com/UBTECH-Robot/Thinker-WM',links:[['模型权重','https://huggingface.co/UBTECH-Robotics/Thinker-WM']],
      summary:'同一台世界模型既能根据动作预测机器人将看到什么，也能根据当前观察生成动作。彩色视频、深度、语言和动作通过各自的接口进入共享 Transformer。',
      question:'一段看似流畅的视频可能把距离或接触位置画错。能否用深度和真实动作共同约束中间表示，让它既支持预测画面，也保留控制需要的几何和运动信息？',
      method:'模型采用按模态区分的输入输出专家和共享的中间主干。有方向的跨模态注意力控制哪些信息能互相访问，改变条件和输出模态即可切换预测任务。',
      nodes:[['为各模态建立接口','彩色视频提供外观，深度提供几何，动作记录执行器如何移动。各自的编码器将这些观测送到同一中间空间。'],['在共享主干中对齐','预训练混合约两万小时第一视角数据与一万小时机器人数据，其中约四千小时机器人数据带对齐的深度监督。'],['选择预测方向','给定候选动作可预测后续场景，也可根据图像或文字预测视频和动作。官方推理代码提供六个模式，可在单张 GPU 调用。']],
      trials:[['世界预测质量','作者仓库记录 WorldArena Track 1 的 EWMScore 为 71.73。该分数汇总 12 项世界模型指标，衡量生成质量与物理一致性。','https://github.com/UBTECH-Robot/Thinker-WM#evaluation-results'],['仿真中的动作执行','仓库列出 RoboTwin 50 项模拟任务的独立明细，Clean 平均成功率 92.6%，Randomized 为 91.4%。两者均对 50 个任务的成功率等权平均。','https://github.com/UBTECH-Robot/Thinker-WM#robotwin-50-task-evaluation']],
      insight:'视频分数与控制成功率可以独立变化。这个项目同时公开世界预测和动作执行结果，适合分别检查场景几何是否可信，以及预测动作能否真正完成任务。',
      platform:'第一视角与机器人录制数据；RoboTwin 模拟环境闭环操作。',brands:[],tasks:[grasp,bimanual],compute:'约三万小时预训练素材，官方公开检查点、配置及单 GPU 推理流程。',record:'2026 年 10 月预印本，配套模型权重与推理仓库公开。'
    },
    {
      id:'robotera-era42',name:'ERA-42',year:2024,title:'ERA-42 端到端原生机器人大模型',org:['星动纪元（RobotEra）'],kind:[vla,pretrain],release:true,
      primary:'https://www.worldrobotconference.com/profile/robot/download/2025/07/09/%E6%98%9F%E5%AE%87%E7%BA%AA%E5%85%83%E5%85%AC%E5%8F%B8%E4%BB%8B%E7%BB%8D_%E7%94%B5%E5%AD%90%E7%89%88_20250709212505A043.pdf#page=6',project:'https://www.robotera.com/',links:[['首发及任务展示','https://capital.lenovo.com/news/detail/id/1066/s/1.html']],
      summary:'把对物体未来状态的预测引入五指灵巧手的操作。星动纪元用同一模型驱动 XHAND1 处理多种工具，演示包括翻正杯子后倒水和拾起工具拧紧螺钉。',
      question:'抓住工具只是第一步。机器人还需要让工具保持正确的朝向，找准接触位置，并在杯子或工具被移动后继续原先的任务。',
      method:'星动纪元在参展材料中将 ERA-42 描述为融合世界模型的端到端策略。系统根据观察预判环境变化，并在操作过程中更新行为。公开材料重点展示灵巧手执行效果。',
      nodes:[['感知现有布局','建立任务与当前物体状态的联系，例如先判断杯子是否倒置，再决定如何接触和翻转。'],['预测操作的后果','让世界模型参与判断动作会怎样改变场景，后续步骤可随实际物体状态变化而调整。'],['用五指完成接触操作','把策略落实为手部与机械臂的协作，工具抓握和工具使用必须连续完成，才能实现最终目的。']],
      trials:[['实机任务的具体内容','首发展示给出了 XHAND1 拾起工具拧螺钉、用锤子敲钉、把杯子翻正后倒水等案例。团队披露覆盖百余种操作，展示材料没有逐任务试次数与成功率。','https://capital.lenovo.com/news/detail/id/1066/s/1.html']],
      insight:'观察这组演示时，最值得区分的是稳定抓握与工具使用。后者额外要求接触位置、施力方向及物体的最终状态都正确。',
      platform:'星动纪元 XHAND1 五指灵巧手。',brands:['RobotEra（星动纪元）'],tasks:[fine,'倾倒与备餐',grasp],compute:'公司材料披露模型与预测机制，尚未在这些来源中给出可复现实验配置。',record:'2024 年 12 月发布，星动纪元在 2025 年世界机器人大会资料中继续介绍该模型。'
    },
    {
      id:'xpeng-iron-vlm',name:'IRON VLM / 小鹏第二代 VLA',title:'小鹏图灵具身智能架构与 IRON 多模态理解系统',org:['小鹏（XPENG）'],kind:[window.LANGUAGE_FAMILY,'场景与空间理解'],release:true,
      primary:'https://www.xiaopeng.com/news/company_news/5628.html',links:[['第二代 VLA 升级说明','https://www.xiaopeng.com/news/company_news/5591.html']],
      summary:'小鹏把具身系统分成任务规划、行动策略和实时控制。IRON VLM 负责理解人形机器人眼前的场景、声音与对话；第二代 VLA 的公开验证则以量产车辆为主。',
      question:'同一轮人机互动里，理解来访者的问题、决定转身方向与稳定足部姿态，发生在不同时间尺度。如何在一套系统中安排这些决策并传回执行反馈？',
      method:'公司公布的总体架构用 System 2 理解目标并规划，System 1 结合环境与身体状态选择行动，System 0 实施实时控制。IRON 将多模态理解、导航与操作策略、全身控制和运动监护接在一起。',
      nodes:[['理解人和场景','IRON VLM 整合视觉、声音和上下文，形成对当前交流对象与任务的多模态理解。'],['组织行为','总体目标向下传给行动策略。机器人版本涉及导航和操作；同一技术路线的第二代 VLA 在车辆上承担驾驶策略。'],['执行并反馈','传感器回传身体状态与接触信息，为关节控制和稳定行走提供依据。官方披露 IRON 使用三颗端侧图灵芯片支持大模型和全身控制。']],
      trials:[['人形机器人的证据','2026 年 11 月科技日展示了 IRON 的舞台互动、自然转身和步行。官方介绍了触觉与全身执行系统，未公布多任务操作基准或重复成功率。'],['车辆上的模型证据','第二代 VLA 的公开技术更新讨论多帧时序理解，以及条件变化下的辅助驾驶行为。车端测试与人形演示分别成立，公开资料没有给出同一检查点跨本体迁移的对照。','https://www.xiaopeng.com/news/company_news/5591.html']],
      insight:'读公司级架构时，要顺着证据找到具体模块。这里可观察的人形能力来自 IRON 的感知、策略与本体协作，车辆上的 VLA 统计则对应另一组硬件和任务。',
      platform:'小鹏 IRON 高阶通用人形机器人，以及使用第二代 VLA 的量产车辆。',brands:['XPENG（小鹏）'],tasks:[nav,'全身运动跟踪'],compute:'三颗端侧图灵芯片承担 IRON 的大模型与全身运动控制部署。',record:'小鹏于 2026 年 11 月 25 日公布总体架构和 IRON VLM。'
    }
  ];

  const rows = entries.map(entry => {
    const year = entry.year || 2026;
    const source = entry.figureSource || entry.project || entry.primary;
    const [methodFamily, methodTopic] = entry.kind;
    const paper = {
      id:entry.id, name:entry.name, title:entry.title, year, category:methodFamily, methodFamily, methodTopic,
      summary:entry.summary, method:entry.method, platform:entry.platform, brands:entry.brands,
      tasks:entry.tasks.join('、'), compute:entry.compute, result:entry.trials[0][1], record:entry.record,
      paper:entry.primary, project:entry.project, code:entry.code, sources:['企业模型'],
      resources:(entry.links || []).map(([label,url]) => ({label,url}))
    };
    const reading = {
      tldr:entry.summary, question:entry.question, methodIntro:entry.method, nodes:entry.nodes,
      diagramCaption:entry.nodes.map(([title]) => title).join(' → '), source:entry.primary,
      experiments:entry.trials.map(([title,text,url]) => ({title,text,sources:[['原文与实验说明',url || entry.primary]]})),
      insight:entry.insight, related:entry.related || []
    };
    if (entry.figure) {
      const [width,height,locator,caption] = entry.figure;
      reading.figure = {src:'assets/frameworks/company-cn-'+entry.id+'.webp',width,height,locator,caption,source,alt:entry.name+' · '+caption};
    }
    return {paper,reading,institution:{names:entry.org,source:entry.primary},tasks:entry.tasks,
      publication:{status:entry.venue ? '已发表' : entry.release ? '技术发布' : '预印本',
        venue:entry.venue || (entry.release ? entry.org[0] : 'arXiv'),year,
        format:entry.venue ? '会议论文' : entry.release ? '技术发布' : '技术报告',url:entry.primary}};
  });
  window.registerCompanyModels(rows);
})();
