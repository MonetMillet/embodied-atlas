(() => {
  const VLA = 'VLA · 视觉语言动作模型';
  const WAM = 'WAM · 世界动作模型';
  const policy = '机器人策略与控制';
  const world = '世界模型与预测规划';
  const models = [
    {
      intro:'π0 把语义理解和连续控制放进同一个模型：主干告诉动作专家当前看见和听见了什么，后者负责生成手臂与夹爪随时间变化的控制量。',
      id:'pi0',name:'π0',title:'A Vision-Language-Action Flow Model for General Robot Control',year:2024,org:'Physical Intelligence',
      kind:[VLA,'模型与预训练'],platform:'单臂、双臂和移动操作平台',tags:['柔性物操作','双臂协作与交接','抓取与放置'],
      pub:{status:'已发表',venue:'RSS',year:2025,format:'会议论文',url:'https://www.roboticsproceedings.org/rss21/p010.html'},
      url:'https://www.pi.website/blog/pi0',report:'https://arxiv.org/html/2410.24164v1',code:'https://github.com/Physical-Intelligence/openpi',
      figure:{src:'assets/frameworks/company-global-pi0.webp',source:'https://arxiv.org/html/2410.24164v1',locator:'论文图 1',width:1500,height:844,caption:'预训练视觉语言模型与动作专家结合，并用跨本体数据学习操作。图右给出直接执行与专项适配两种方式。'},
      related:[['pi0-fast','另一条动作表示路线将连续轨迹压缩成离散 token。'],['pi05','后续模型更强调开放家庭中的场景与任务泛化。']],
      summary:'在预训练视觉语言模型上增加连续动作专家，用流匹配学习一小段运动轨迹。模型可以直接执行熟悉技能，也可在少量专项数据上适配复杂任务。',
      question:'知道“把衣服叠好”这句话的含义后，怎样让两只手以足够高的频率，生成协调且连续的动作？',
      steps:[['视觉语言主干建立条件','相机图像和语言经过预训练主干形成上下文；机器人自身状态为动作生成提供当前起点。'],['从噪声生成整段轨迹','动作专家用条件流匹配学习噪声动作块到示范动作块的速度场。推理通过若干积分步得到连续控制序列。'],['多本体预训练与专项训练','不同机器人共享上游语义和动作学习经验。复杂多阶段行为可以用高质量目标任务数据后训练，再按新观测滚动生成动作块。']],
      compute:'论文使用超过一万小时机器人数据预训练；不同硬件的控制频率可达 50 Hz。控制指令频率与模型推理调用频率要分别理解。',
      trial:'评测区分开箱即用的基础策略、对新任务的适配与长时程专项训练。移动平台从烘干机取出衣物、运至桌面再折叠是其中的长序列案例。',
      result:'作者在多种实体机器人上展示衣物折叠、桌面整理和物体装箱，并与专用策略及既有通用策略按任务进行比较。',
      insight:'折衣全流程体现了适配后的能力；比较零样本策略时，应回到报告中明确使用基础检查点的任务组。'
    },
    {
      intro:'这里的压缩沿时间轴发生。快速改变的动作保留更多系数，平滑动作只需少数系数，解码后的指令仍以机器原有的采样频率执行。',
      id:'pi0-fast',orgs:['Physical Intelligence','加州大学伯克利分校','斯坦福大学'],name:'π0-FAST',title:'FAST: Efficient Action Tokenization for Vision-Language-Action Models',year:2025,org:'Physical Intelligence',
      kind:[VLA,'模型与预训练'],platform:'多种操作臂，包含 DROID 的真机环境',tags:['抓取与放置','柔性物操作','工具与精细操作'],
      pub:{status:'已发表',venue:'RSS',year:2025,format:'会议论文',url:'https://roboticsproceedings.org/rss21/p012.html'},
      url:'https://www.pi.website/research/fast',report:'https://arxiv.org/html/2501.09747v1',code:'https://github.com/Physical-Intelligence/openpi',links:[['官方通用动作分词器','https://huggingface.co/physical-intelligence/fast']],
      figure:{src:'assets/frameworks/company-global-fast.webp',source:'https://arxiv.org/html/2501.09747v1',locator:'论文图 2',width:1067,height:1005,caption:'作者并列介绍用压缩动作 token 训练的自回归策略，以及逐时刻分桶在高频轨迹上的冗余。'},
      related:[['pi0','对照同系列的连续流匹配动作专家。']],
      summary:'把一段连续动作先变换到频域，再压缩成少量 token。π0-FAST 预测这些 token，解码后仍能恢复高频机械臂控制序列。',
      question:'如果相邻 50 个时刻的关节角几乎相同，模型为什么还要为每一个时刻单独预测一个离散值？',
      steps:[['沿时间轴分解运动','对每个动作维度做离散余弦变换，将连续的平滑运动集中表示在少量频率系数上。'],['压缩与建模','量化并排序系数，再用字节对编码压缩重复模式；视觉语言模型对压缩后的离散序列做下一个 token 预测。'],['还原物理控制量','预测得到完整动作块后，依次做词元解码、系数重建和逆变换，交给机器人以原控制频率执行。']],
      compute:'团队报告典型动作块约 30–60 个 token，相比其逐时刻离散表示约压缩 10 倍。论文比较中自回归模型训练约快 5 倍。',
      trial:'研究在高频灵巧控制和跨平台机器人数据上比较逐维离散化、FAST 自回归和连续动作模型。DROID 实验考察在新环境按语言进行操作。',
      result:'压缩后的自回归模型能达到与流匹配策略相近的灵巧任务表现。连续逐 token 解码仍有成本，官方报告该版本推理慢于 π0。',
      insight:'训练提速、动作 token 压缩率和在线推理时间是三个指标。推理端必须计入整个动作块的自回归解码。'
    },
    {
      intro:'模型学的是从示范到现场动作的映射。操作者可以只给出目标行为的视频，部署时无需重复训练一个专项检查点。',
      figure:{src:'assets/frameworks/company-global-skild-s1.webp',source:'https://skild.ai/blogs/s1#fig-seq',locator:'官方交互图 2',width:770,height:489,caption:'示范画面的序列进入上下文后，策略在当前本体和场景生成自己的动作。原图可回放这一过程。'},
      id:'skild-s1',name:'Skild S1',title:'Introducing S1: In-Context Learning for Robotics',year:2026,org:'Skild AI',
      kind:[policy,'策略学习与迁移'],platform:'真实操作机器人与跨视角示范',tags:['抓取与放置','倾倒与备餐','插接与装配','按序与记忆'],
      url:'https://skild.ai/blogs/s1',links:[['后续研究 · 实体自博弈','https://skild.ai/blogs/physical-self-play']],related:[['skild-brain','了解同团队跨本体控制路线。'],['gen-15','横向比较机器人示范进入上下文的两种训练设计。']],
      summary:'用一段示范视频说明任务，让固定权重的策略在当前机器、环境和视角下推断意图，尝试新的基本技能或组合出长任务。',
      question:'示范者和执行机器人面对不同的场景，策略如何判断视频中的哪些动作是目标、哪些只是演示环境的偶然细节？',
      steps:[['从示范识别目标','预训练时用上下文中的示范指定任务。示范与目标回合可以来自不同场景、视角甚至本体，迫使策略根据动作后果寻找对应关系。'],['根据现场更新进度','推理时将视频与当前机器人观测共同作为条件；随着执行推进，策略需要判断哪个子步骤已经完成和下一次接触应发生在哪里。'],['冻结权重测试新任务','操作端只提供示范，不为每个新任务训练专用权重。团队分别检查新基本技能和熟悉技能的新组合。']],
      compute:'在受控比较中，作者让示范提示策略和语言条件策略使用相同训练数据与计算预算，数据规模从 1,000 到 100,000 小时。',
      trial:'公司展示此前未直接训练的移栽、煎饼、手冲咖啡和组套任务。每项任务由一段示范指定；长序列含几十个操作步骤。',
      result:'发布报告列出最长约 10 分钟的真机案例，并在单独的控制实验中分析多样化数据和提示方式的影响。长视频自身只证明所示回合。',
      insight:'零梯度适配仍然有输入成本：必须给出任务示范。比较语言条件策略时，应注明示范时长、视角及是否记录了动作状态。'
    },
    {
      intro:'两只夹爪的空间位姿是跨机器的公共接口，视频则提供新机器在三维场景里的视觉参照。联合训练把这两种信息对齐。',
      figure:{src:'assets/frameworks/company-global-dream1.webp',source:'https://dreamlabs.ai/research/dream-1/assets/wam.html',locator:'官方交互图 · 世界动作模型',width:980,height:655,caption:'过去画面、指令和机械臂状态进入同一世界动作模型，同时去噪未来视频与动作，机器人执行动作后用实拍反馈继续。'},
      id:'dream-1', name:'Dream-1', title:'Dream-1: A World Action Model for Unseen Robots', year:2026, org:'Dream Labs',
      kind:[WAM,'预测与动作生成'], platform:'双臂平行夹爪机器人，包括 YAM 与 PR2', brands:['I2RT','Willow Garage'], tags:['双臂协作与交接','抓取与放置'],
      url:'https://dreamlabs.ai/research/dream-1/', related:[['dreamzero','前作使用少量目标本体数据适配；Dream-1 检验共用末端动作空间的零样本迁移。']],
      summary:'把头部与双腕相机中的未来画面和双手动作一起预测，使同一模型可以指挥训练时没见过的双臂夹爪。',
      question:'换一台连杆长度、关节数或相机位置不同的机器人，同一条折叠、搬运指令怎样落到新机器上？',
      steps:[['统一视觉输入','头部相机记录全场，两台腕部相机给出夹爪附近的细节。不同机器在视频里呈现为不同形状，联合学习视频与动作让模型在同一空间中观察它们。'],['换用共享的末端坐标','原生支持的平台可以使用关节动作。新平台可以接收左右夹爪的位姿及开合目标，由本机逆运动学求出对应关节指令。'],['分段执行与适配','一次接口调用返回 1.6 秒动作。离开熟悉的工作空间时，关节极限、逆运动学误差和视角都影响实际表现；团队也报告了少示范本体适配。']],
      compute:'发布页给出 Dream-1 与较轻的 Dream-1-flash 服务，并说明单次返回的动作时长。发布评测没有用调用时长折算训练算力。',
      trial:'仿真覆盖 27 个未见本体。每个本体 300 回合，其中 150 回合测试 50 项指令任务，另 150 回合测试 150 个未见任务。',
      result:'四个真机平台的零样本结果以各自对应的旧检查点在 YAM 上的成绩归一化。OpenYAM 只参加未见任务部分。PR2 等新机器另有公开视频。',
      insight:'比较柱高前要先看参照值。归一化成绩衡量相对 YAM 的迁移损失，不能直接读成真机绝对成功率。'
    },
    {
      intro:'这一代改变了训练条件的粒度。把“要实现什么目标”和“这段执行质量如何”一并送入策略，使同一份混合数据能支持更有针对性的控制。',
      id:'pi07', name:'π0.7', title:'A Steerable Generalist Robotic Foundation Model with Emergent Capabilities', year:2026, org:'Physical Intelligence',
      kind:[VLA,'模型与预训练'], platform:'多种双臂操作平台', tags:['柔性物操作','倾倒与备餐','工具与精细操作'],
      pub:{status:'已录用',venue:'CoRL',year:2026,format:'口头报告',url:'https://openreview.net/forum?id=5XKFwWrW0v'},
      url:'https://www.pi.website/blog/pi07', report:'https://www.pi.website/download/pi07.pdf', links:[['部署接口与使用方式','https://www.pi.website/blog/api-beta']], related:[['pi05','π0.5 研究新环境中的通用操作。'],['pi06-recap','RECAP 把真机经验用于强化学习，π0.7 进一步检验一个通用策略能否复用这些能力。']],
      summary:'用子任务、目标图像和执行质量共同指定动作，使一个策略能组合已有技能，并在相同任务上选择不同的执行方式。',
      question:'混合专家示范、失败回合和自主采集数据后，策略如何知道测试时该模仿哪一种行为？',
      steps:[['描述任务与执行方式','训练样本除了语言指令，还可带子任务、目标图、回合速度和质量等条件。这样，相同目标下的优质执行和错误片段具有不同上下文。'],['从当前观测构造子目标','部署时可以让轻量世界模型生成子目标图。例如给定衣物与桌面，它展示期望的中间布局，补足自然语言很难说清的位置。'],['统一执行多种技能','策略依据当前相机画面、机器人状态与指定条件连续输出动作。比较语言提示和视觉子目标时，可以检验哪个环节改善了任务组合。']],
      compute:'训练汇集多本体机器人示范、人类数据和策略自主运行的回合。公开报告区分数据来源、质量标签及世界模型提供的目标图。',
      trial:'团队分别用未见厨房操作、跨本体折衣和咖啡制作等任务检验组合、迁移及熟练程度。报告按任务给出进度、成功率或吞吐。',
      result:'作者展示在缺少该任务本体示范的机器人上折衣，以及通用策略直接操作咖啡设备。与专项策略的速度与可靠性比较针对报告中的指定任务。',
      insight:'新厨房、新指令和新本体分别改变了不同变量。复核折衣迁移时，应问缺少的是目标本体的折衣数据，还是所有折衣经验。'
    },
    {
      intro:'主干负责解释指令与图像，动作专家把这种解释转换为可执行的短时轨迹，本体专用投影处理不同机器的动作维数。',
      id:'groot-n17',name:'GR00T N1.7',title:'NVIDIA Isaac GR00T N1.7-3B',year:2026,org:'NVIDIA',
      kind:[VLA,'模型与预训练'],platform:'多本体操作，包括实验室真机与仿真人形平台',tags:['抓取与放置','分类与收纳','双臂协作与交接'],
      url:'https://huggingface.co/nvidia/GR00T-N1.7-3B',code:'https://github.com/NVIDIA/Isaac-GR00T',links:[['N1.7 任务权重与版本说明','https://huggingface.co/nvidia/GR00T-N1.7-ApplePnP-V1']],related:[['groot-2','对比开放 N1.7 的动作专家与 GR00T 2 的世界动作模型。']],
      summary:'以 Cosmos-Reason2-2B 编码图像和语言，再通过流匹配动作专家，把与本体有关的状态解码为一段连续控制量。',
      question:'通用的视觉语言表示怎样服务于关节数、相机与夹爪各不相同的机器人？',
      steps:[['表征场景与语言','Cosmos-Reason2-2B 主干读入视图及指令。预训练视觉语言表示提供语义上下文，动作模块另行接收本体状态。'],['按本体编解码','各本体专用的轻量投影负责转换动作与速度预测，中央扩散 Transformer 在共享空间内通过流匹配生成动作块。'],['为目标机器后训练','使用本机的真实或合成示范适配策略。比较部署速度时须固定相机数、去噪步数、硬件与运行后端。']],
      compute:'开放 3B 级模型权重。模型卡列出人类、机器人及合成数据，并提供单相机、4 次去噪条件下的逐模块耗时。',
      trial:'模型卡列出 24 项 RoboCasa 仿真任务与 24 项 Digital Cousin 仿真任务。新物体打包和多机器人交接由实验室观察员评估。',
      result:'在 H100 80GB 上，单相机、4 步推理从 PyTorch eager 的 85.8 ms 降到完整 TensorRT 管线的 27.9 ms。两项均为端到端推理耗时。',
      insight:'11.7 Hz 与 35.9 Hz 描述同一输入条件下每秒可完成的策略调用数，一次调用本身会产生多个动作。'
    },
    {
      intro:'核心实验把学习拆成两步：先积累跨环境的人类经验，再用固定的任务数据指定一种机器人行为。评测改用未出现过的家庭。',
      id:'helix-25',name:'Helix 2.5',title:'Zero-Shot 30-Home Generalization',year:2026,org:'Figure',
      kind:[VLA,'模型与预训练'],platform:'Figure 人形机器人，30 个未见家庭',brands:['Figure'],tags:['柔性物操作','分类与收纳','移动与导航'],
      url:'https://www.figure.ai/news/helix-2-5-zero-shot-30-home-generalization', links:[['作者图 1 · Index 预训练对成功率的影响','https://images.ctfassets.net/qx5k8y1u9drj/1uDWoFB8Pp4tABoKweAD5R/c9c8db99e1ca737eb5ed1275926bfbac/ZeroShotSuccess__2_.png']],related:[['helix-02','前代在熟悉环境展示连续全身控制，这一代专门测量新住宅的迁移。']],
      summary:'先用 Index 人类活动数据预训练，再分别适配收玩具、叠毛巾与铺床。30 个评测家庭在部署前均未贡献场地适配数据。',
      question:'能在自己的训练场地铺好床的人形策略，换了房间尺度、床高和床品以后，还能继续完成整项工作吗？',
      steps:[['跨环境学习人类行为','Index 预训练覆盖多样的人类操作。作者固定行为适配数据、结构与评测，只改变有无这段预训练。'],['按行为适配','同一预训练模型分别形成三项行为的检查点。每项行为在 30 个家庭使用固定版本，评测回合不参与挑选检查点。'],['以完整任务验收','收玩具要求把散落的 13–15 个玩具全部放入篮子，毛巾须整批叠放，铺床须摆正枕头和被角并拉平被面。']],
      compute:'团队在四个嵌套的 Index 子集上控制模型和下游训练不变，预训练数据跨 8 倍规模，检验动作预测损失随规模的变化。',
      trial:'评测对象预先留出，任务标准在评测前确定。部署阶段不使用对应住宅的数据，也不为新物品微调。',
      result:'Figure 的固定条件对照中，加入 Index 预训练后零样本成功率由 9% 升至 56%。该对照检验的是预训练带来的迁移收益。',
      insight:'三项任务共享预训练基础，但每项行为有自己的适配检查点。30 户零样本指目标住宅与评测物体。'
    },
    {
      intro:'这套系统把语义任务、全身关节参考及接触控制放在三个时间尺度上，避免每一个平衡修正都要等待语义模型重新推理。',
      id:'helix-02',name:'Helix 02',title:'Full-Body Autonomy',year:2026,org:'Figure',
      kind:[VLA,'策略优化与控制'],platform:'Figure 03',brands:['Figure'],tags:['移动与导航','双臂协作与交接','分类与收纳','铰接物操作'],
      url:'https://www.figure.ai/news/helix-02',related:[['helix-25','同系列后续版本检验陌生住宅泛化。']],
      summary:'三层网络把自然语言目标、全身关节目标与高频平衡控制接在一起，让 Figure 03 在走动时继续双手操作。',
      question:'人形机器人端着碗转身时，哪一层决定去哪里，哪一层负责在脚步变化时把碗端稳？',
      steps:[['理解场景与目标','System 2 解释语言与场景，将长任务压成连续的语义目标，例如走向洗碗机并取出碗。'],['协调视触觉与全身动作','System 1 利用头部和掌部视觉、触觉和本体感知，以 200 Hz 产生全身关节目标。掌部相机能看清头部视角被手掌挡住的位置。'],['高频跟踪身体姿态','System 0 从人类动作学习运动先验，以 1 kHz 协调平衡与接触，使手臂、躯干和脚共同跟踪上层目标。']],
      compute:'200 Hz 与 1 kHz 分属动作策略和底层控制。发布材料描述学习人体运动与机器人数据的用途，未给出可复算的总训练卡时。',
      trial:'整段厨房演示把步行、开洗碗机、搬运餐具和返回取物串为一个约四分钟的连续任务。',
      result:'Figure 将该段连续自主录像拆为 61 个移动操作动作，期间没有重置或人工接管。它记录一次长序列中的动作数量。',
      insight:'判断全身控制的贡献可以观察转身、改变站位和双手搬运是否连续。跨家庭的重复测试另见 Helix 2.5。'
    },
    {
      intro:'同一模型有两条适配路径：一种在上下文内读示范，另一种用极少次数的梯度更新改变权重。作者分别报告这两类实验。',
      id:'gen-15',name:'GEN-1.5',title:'Embodied Foundation Models Are One-Shot Learners',year:2026,org:'Generalist AI',
      kind:[policy,'策略学习与迁移'],platform:'真机操作平台及仿真示范提示',tags:['工具与精细操作','铰接物操作','抓取与放置'],
      url:'https://generalistai.com/blog/gen-1.5',related:[['gen-1','前代主要比较重复执行可靠性，本工作考察少样本适配。']],
      summary:'把一段 3–12 秒的示范直接放进上下文，真机即可尝试模仿。另一种模式用几分钟数据做少量梯度更新。',
      question:'如果希望机器人下一刻就尝试一个新动作，需要重新训练，还是给它看一遍就够了？',
      steps:[['保留最近的操作历史','多模态模型读取最多 30 秒视频、语言、本体和其他传感器信息，生成 100 Hz 动作轨迹。示范与当前目标环境共同构成条件。'],['把示范当作提示','将一段短示范放入上下文后固定模型权重。文中分别展示打开拉链、旋开盖子，以及用仿真示范提示真实机器的行为。'],['用少量数据更新','若选择参数适配，则从约 1–5 分钟示范抽取序列，执行 1–10 步梯度更新。该路径与零更新的上下文模仿分别评测。']],
      compute:'作者给出的输入窗口为 30 秒，动作轨迹频率为 100 Hz。少步训练的示范约 1–5 分钟，约合 10–50 个样例。',
      trial:'发布页并列示范提示与真机执行，另用留出任务评估小数据梯度适配。使用畚箕将积木转移入碗等行为另以案例呈现。',
      result:'在团队报告的一个留出任务上，用一分钟数据、一次梯度更新达到 66.5% 成功率。这一数字属于参数更新实验。',
      insight:'一次示范是输入了一个例子，一次梯度更新是改变了一次权重。两种少样本机制应分别核对。'
    },
    {
      intro:'基础模型先看人如何操作世界。到目标平台后，机器自己的少量示范将这些交互知识与实际手部、夹爪和相机连接起来。',
      id:'gen-1',name:'GEN-1',title:'Scaling Embodied Foundation Models to Mastery',year:2026,org:'Generalist AI',
      kind:[policy,'策略学习与迁移'],platform:'多种末端执行器的真实操作台',tags:['柔性物操作','插接与装配','抓取与放置'],
      url:'https://generalistai.com/blog/gen-1',links:[['后续实验 · 不同末端执行器','https://generalistai.com/blog/towards-machines-with-a-thousand-hands']],
      summary:'用人佩戴低成本设备得到的大规模操作经验预训练，再以少量任务机器人数据适配，衡量长时间作业的可靠性与吞吐。',
      question:'模型做成一次折衣后，能否在一小时内持续执行，并从偏离示范的状态中自行恢复？',
      steps:[['采集人类操作','预训练数据来自人穿戴采集设备执行的大量日常活动。GEN-1 发布时的数据规模约 50 万小时，团队说明该阶段没有机器人示范。'],['把能力移到机器人','在预训练基础上加入任务示范、后训练与经验学习。展示的专项结果通常约用一小时目标机器人数据。'],['连续运行','让机器人长时间自主执行，除单次成败外同时统计连续完成次数、用时与故障恢复。不同末端执行器还需与其动作接口适配。']],
      compute:'约 50 万小时是人类交互预训练数据，约 1 小时指每个展示结果的目标机器人数据，两者分别承担预训练与适配。',
      trial:'公开了零件配套、折 T 恤、吸尘器维护及装积木等真机长期运行记录，配有完整或加速视频。',
      result:'作者报告折 T 恤连续 86 次、积木打包连续超过 1,800 次。选定任务的平均成功率为 99%，其比较对象为 64%。',
      insight:'连续成功长度对重复作业很有价值，但对试验起点和重置方式敏感。要按相同任务与录像协议比较。'
    },
    {
      intro:'机器人本地运行策略，集中式训练负责积累多模态知识。团队用只在后训练阶段引入的机器人检验两者能否接上。',
      id:'gemini-on-device-2',name:'Gemini Robotics On-Device 2',title:'Gemini Robotics On-Device 2 Model Card',year:2026,org:'Google DeepMind',
      kind:[VLA,'模型与预训练'],platform:'SO-101 与 Dexmate',brands:['SO-101','Dexmate'],tags:['抓取与放置'],
      url:'https://deepmind.google/models/model-cards/gemini-robotics-on-device-2/',related:[['gemini-robotics-25','比较端侧策略与 Gemini Robotics 通用模型系列的部署目标。']],
      summary:'将视觉、语言和机器人状态映射到动作，在本地运行，并用新本体每项任务的示范时数检验适配速度。',
      question:'在机器人本地作出动作决策，同时换用预训练阶段没有出现的平台，少量目标本体示范能带来多少改善？',
      steps:[['多模态预训练','模型卡列出图像、文本、机器人传感与动作数据，训练前执行去重和质量筛选。训练使用 TPU、JAX 与 Pathways。'],['在新平台后训练','SO-101 与 Dexmate 在后训练时引入。分别改变每任务示范数据量，画出一代与二代模型各自的学习曲线。'],['把策略部署在本地','机器人端接收图像和指令、输出动作。模型卡发布渠道为 Trusted Testers，适用硬件与接入方式以官方材料为准。']],
      compute:'卡片披露 TPU 训练软件栈、图像与机器人数据类型；比较图横轴是平均每个任务的示范小时数。',
      trial:'作者在仿真和真机评估场景、动作与指令泛化。新本体曲线分别报告 SO-101 和 Dexmate。',
      result:'曲线右端，SO-101 上二代与一代为 53.3% 和 6.7%，Dexmate 上为 75.6% 和 33.3%。比较应在同一平台、同一数据预算下进行。',
      insight:'本地运行描述推理部署，预训练仍在 TPU 集群上完成。新平台结果也包含该平台的后训练数据。'
    },
    {
      intro:'识别现场状态是动作规划的上游环节。放大局部画面、判断单位和读数之后，模型才有条件给任务系统一个可用的判断。',
      id:'gemini-er-16',name:'Gemini Robotics-ER 1.6',title:'Enhanced Embodied Reasoning for Real-World Robotics Tasks',year:2026,org:'Google DeepMind',
      kind:[window.LANGUAGE_FAMILY,'场景与空间理解'],platform:'Boston Dynamics Spot 巡检场景',brands:['Boston Dynamics'],tags:['工具与精细操作'],
      url:'https://deepmind.google/blog/gemini-robotics-er-1-6/',links:[['官方模型卡','https://deepmind.google/models/model-cards/gemini-robotics-er-1-6/']],
      summary:'机器人从现场图像读取仪表和判断任务状态。模型可调用视觉工具放大或处理局部区域，再根据细节作答。',
      question:'巡检机器人拍到了表盘，怎样判断指针位置、读出单位，并把答案可靠地交给上层任务？',
      steps:[['获取现场图像','使用机器人摄像头或已有图像作为视觉上下文，语言问题指定读数、空间关系或任务完成条件。'],['主动查看细节','启用 agentic vision 时，模型能对图像作进一步处理后再推理。仪表的细刻度与单位是这一步直接影响的证据。'],['返回判断','给上层软件提交读数、指向或任务状态，由巡检流程决定后续操作。模型卡将其定位为具身推理模型。']],
      compute:'官方区分普通推理与启用 agentic vision 的配置，两者的仪表读数结果分别列出。',
      trial:'仪表读数评测在相同题目上对照 ER 1.5、Gemini 3.0 Flash、ER 1.6 以及带视觉工具的 ER 1.6。',
      result:'读数成功率依次为 23%、67%、86%、93%。Spot 是巡检应用实例，这组百分比计量读数任务。',
      insight:'一个系统可以读对仪表，但行走、云台定位与抵达巡检点还要由机器人系统完成。'
    },
    {
      intro:'先做视频预测，再求能产生这些画面的动作。两步之间是否匹配，决定了视频里的成功能否迁移到真实物体上。',
      id:'1xwm-neo',name:'1X World Model · NEO',title:'From Video to Action: A New Way Robots Learn',year:2026,org:'1X',
      kind:[WAM,'预测与动作生成'],platform:'1X NEO',brands:['1X'],tags:['抓取与放置','工具与精细操作','倾倒与备餐'],
      url:'https://www.1x.tech/discover/world-model-self-learning',related:[['dreamzero','比较视频与动作联合建模和先生成视频再反推动作。']],
      summary:'先让 14B 视频模型想象 NEO 按指令行动的样子，再用逆动力学模型把相邻画面还原为可执行的关节动作。',
      question:'生成视频里的手看起来抓到了东西，真实手指能否在同一时刻到达同一位置？',
      steps:[['让视频模型熟悉第一人称操作','从预训练视频生成模型出发，先用约 900 小时人类第一视角视频中间训练，再用约 70 小时 NEO 数据适配机器外形和运动。'],['从画面推算动作','逆动力学模型学习从前后帧估计动作序列。团队使用逆推结果与真值动作的动态时间规整距离来筛选视频模型检查点。'],['执行或比较候选','同一指令可以生成多条未来，选择一个候选再由真机执行。作者在抽纸任务上单独考察 1 至 8 个候选的效果。']],
      compute:'视频骨干为 14B，900 小时与 70 小时分别为中间训练和本体微调数据。多候选实验另有测试时生成开销。',
      trial:'每项分布内和分布外任务执行 30 次。中间训练与提示增强的真机消融在同一机器人上每条件做 30 次，关闭测试时过滤。',
      result:'投放、抽纸与擦洗等例子展示视频预测和真机执行。擦盘消融中，同时具备第一人称中间训练和提示增强的版本才得到非零成功率。',
      insight:'像素里完成接触并不保证物理上够得到。单目深度误差可能让手在实机上提前停下或越过目标。'
    },
    {
      intro:'同一目标可以对应不同身体动作。分层结构将跨本体共享的目标表达与高频跟踪结合，训练数据同时覆盖多种机器人与扰动。',
      id:'skild-brain',name:'Skild Brain',title:'Building the General-Purpose Robotic Brain',year:2025,org:'Skild AI',
      kind:[policy,'策略学习与迁移'],platform:'四足、人形、固定机械臂与移动操作平台',tags:['移动与导航','抓取与放置'],
      url:'https://skild.ai/blogs/building-the-general-purpose-robotic-brain',links:[['本体变化与适应演示','https://skild.ai/blogs/omni-bodied'],['2026 年的实体自博弈实验','https://skild.ai/blogs/physical-self-play']],
      summary:'较慢的导航与操作策略给出目标，较快的执行策略把目标翻译为具体机器能执行的关节和力矩命令。',
      question:'腿长、关节数和可用末端都在变化时，如何保留导航与操作知识，同时允许底层运动随本体调整？',
      steps:[['学习跨本体经验','公司把仿真、人类行为视频与机器人交互结合，用于学习运动以及人与物体如何交互。公开材料覆盖四足、人形和机械臂。'],['在不同频率控制','低频策略给出导航与操作动作目标。高频策略结合当前本体状态，将目标实现为关节角或电机力矩。'],['在扰动中观察适应','改变负载、地形或身体约束后观察控制器能否稳定运动。后续研究还在仿真中让策略与过往版本自博弈。']],
      compute:'后续足球实验累计 140 个仿真年，使用 NVIDIA Isaac Sim。这个数字描述模拟经验长度。',
      trial:'官方分别展示跨本体的行走、导航与操作，以及仿真人形足球策略迁移到真机后的行为。',
      result:'足球实验以进球为目标，对手来自该策略近期的历史版本，迁移后展示带球和对抗。公司公开了动作案例，未列跨本体各任务统一的逐次成功表。',
      insight:'跨本体控制与足球后训练对应不同实验。分析通用性时应优先比较相同目标在不同身体上的表现。'
    },
    {
      intro:'建模对象是彼此影响的一组机器人。既要保留每台车的时序，也要表示谁正在占用附近的通道，因此论文比较了四种时空编码。',
      figure:{src:'assets/frameworks/company-global-deepfleet.webp',source:'https://arxiv.org/html/2508.08574v3',locator:'论文图 7 · RC 架构',width:1430,height:482,caption:'机器人中心模型把邻域内的环境对象编码为上下文，解码器自回归地预测目标机器人的动作。'},
      id:'amazon-deepfleet',name:'DeepFleet',title:'Multi-Agent Foundation Models for Mobile Robots',year:2025,org:'Amazon Robotics',
      kind:[world,'预测与规划'],platform:'Amazon 仓库移动机器人车队',brands:['Amazon Robotics'],tags:['移动与导航'],
      pub:{status:'预印本',venue:'arXiv',year:2025,format:'预印本',url:'https://arxiv.org/abs/2508.08574',presentationUrl:'https://zhourobotics.github.io/fm-mrs/',note:'IROS 2026 的 FM-MRS 工作坊将 DeepFleet 列为邀请报告。'},
      url:'https://www.amazon.science/blog/amazon-builds-first-foundation-model-for-multirobot-coordination',report:'https://arxiv.org/abs/2508.08574',
      summary:'利用仓库机器人的位置、目标与交互历史预测未来车流。论文比较了以单台机器人、整块楼面、图像和图结构为核心的四种表示。',
      question:'纵横交错的车流里，怎样提前识别局部排队，以及一台车的减速向哪些邻车扩散？',
      steps:[['把运营日志变成时序样本','记录车队的位置、目标、载货状态和交互，构成既含时间因果又含空间邻接的预测问题。'],['比较四种表示','RC 聚焦一台车和邻居，RF 以交叉注意力联系机器人与楼面，IF 以多通道图像编码全场，GF 用图网络表达空间关系并用注意力处理时间。'],['对照未来轨迹','模型给出未来车流，使用真实日志中的后续轨迹评估。预测可为调度器提供拥堵信息，实际分配任务是另一项决策。']],
      compute:'训练数据取自全球仓库中数十万台机器人。论文改变数据量和模型规模，研究多种架构能否持续受益于更多运营记录。',
      trial:'轨迹预测用动态时间规整距离衡量位置、速度和装卸事件，另以拥堵延迟误差衡量通行时间预测。',
      result:'作者发现，强调局部相互作用且支持异步状态更新的 RC 与 GF 前景较好。论文报告预测指标，适合与同一日志切分和预测时域下的模型比较。',
      insight:'虽然数据来自实体车队，离线预测一条路线的延误与在线改变调度后的仓库吞吐仍是两种实验。'
    },
    {
      intro:'多样的人类数据负责泛化，公司内部的定向试验负责发现并修正可重复的错误，再用留出家庭检验两者能否合在一起。',
      id:'sunday-act2',name:'ACT-2 Preview',title:'Generalizing Reliability',year:2026,org:'Sunday Robotics',
      kind:[policy,'策略学习与迁移'],platform:'Sunday Memo 家用移动双臂机器人',brands:['Sunday Robotics'],tags:['柔性物操作','分类与收纳','双臂协作与交接'],
      url:'https://www.sunday.ai/blog/act-2-preview',links:[['ACT-1 与 Skill Capture Gloves','https://www.sunday.ai/technology']],
      summary:'用传感手套采集多样的人类操作，再在公司内部的 Memo 上反复改进叠衣，把同一检查点带到未见家庭检验。',
      question:'在研发场地解决一次折叠失败后，这项改进能否转移到另一张床、另一堆衣服和完全不同的家庭？',
      steps:[['建立多样的感知基础','人在自然场所佩戴采集设备操作，预训练积累不同衣物、起点、表面和视角下的物理经验。'],['在内部机器修正失误','团队在自有 Memo 上根据失败集中补数据、后训练并复测，使专项行为变可靠。发布页没有披露全部优化器与网络配置。'],['在留出家庭检查','评测使用固定权重、统一分级标准，目标家庭和实物衣物不提供示范。另评估折痕对齐、外露袖口和堆叠稳定性。']],
      compute:'本次披露重点是预训练数据多样性、后训练迭代与家庭留出协议。5 星折叠评分与任务成败单独统计。',
      trial:'任务覆盖常见可折衣物，起点包括衣堆和篮筐，允许不同床边站位。袜子等不属于该评测分布。',
      result:'785 次尝试完成 778 次，对应 99.1%。在这 778 次已完成折叠中，平均质量为 4.72/5，98.3% 获四星或五星。',
      insight:'99.1% 的分母是全部尝试；98.3% 的分母是已完成的折叠。两项合看才能了解可靠性和成品质量。'
    },
    {
      intro:'这条路线同时设计训练数据的采集设备和目标灵巧手。两端的几何与接触信号越一致，模型需要额外学习的映射越少。',
      id:'gene-265',name:'GENE-26.5',title:'Advancing Robotic Manipulation to Human Level',year:2026,org:'Genesis AI',
      kind:[policy,'感知与控制'],platform:'Genesis 拟人灵巧手',brands:['Genesis AI'],tags:['工具与精细操作','双臂协作与交接'],
      url:'https://www.prnewswire.com/news-releases/genesis-ai-unveils-gene-26-5--the-first-ai-brain-to-enable-robots-with-human-level-physical-manipulation-capabilities-302763638.html',links:[['官方连续实拍 · 弹钢琴','https://www.youtube.com/watch?v=OWVLDTvH1Hk'],['官方实拍合集','https://www.youtube.com/watch?v=6K_bGH54ltI']],
      summary:'为采集手套与机器人手设计相近的手部形态，用电子皮肤记录接触，把人手的指间协调经验用于灵巧操作。',
      question:'人手示范丰富，却与机械手的运动学、触觉和观察角度不同。硬件共同设计可以缩小哪些差距？',
      steps:[['在真实活动中记录手部数据','人戴带触觉传感的采集手套工作，记录手部动作及接触信息，覆盖纯视频难以区分的按压与持握。'],['让手与手套相互对应','公司设计拟人机械手，使动作和接触信号更易从演示者映射到机器人。模型面向多种传感与动作信息学习操作。'],['在实体手上验证','逐指按键要求时序控制，拿取与操作器物则同时依赖手形及接触稳定性。官网视频按具体技能展示。']],
      compute:'公司披露自有采集手套、灵巧手与数据引擎，发布资料没有给出足以还原训练成本的设备数和时长。',
      trial:'官方提供以正常速度播放的钢琴操作及任务合集，可以逐帧观察手指独立运动、按键节奏与物体接触。',
      result:'这些真机片段展示了具体动作。发布所称的灵巧水平缺乏可与人类或其他模型在同一试验协议下换算的总体分数。',
      insight:'硬件相似性既是方法优势，也决定适配边界。阅读时应区分“该机械手复现了动作”和“任意灵巧手都能迁移”。'
    },
    {
      intro:'从过去的视觉和本体状态出发，模型输出带时间信息的未来全身轨迹。遥操作系统、跨本体训练和动作跟踪共同决定最终表现。',
      id:'atlas-lbm',name:'Atlas LBM',title:'Large Behavior Models and Atlas Find New Footing',year:2025,org:'Toyota Research Institute',orgs:['Toyota Research Institute','Boston Dynamics'],
      kind:[policy,'策略学习与迁移'],platform:'Boston Dynamics Atlas 与 Atlas Manipulation Test Stand',brands:['Boston Dynamics'],tags:['移动与导航','抓取与放置','分类与收纳'],
      url:'https://bostondynamics.com/blog/large-behavior-models-atlas-find-new-footing/',
      figure:{src:'assets/frameworks/company-global-atlas.webp',locator:'官方策略架构图',width:1024,height:372,caption:'图像、本体感知与语言进入扩散 Transformer，模型输出 Atlas 全身控制所用的轨迹。'},
      summary:'把视图、本体感知和子任务指令送入流匹配策略，生成 Atlas 的全身轨迹，使弯腰、转身与双手取放能共同发生。',
      question:'机器人必须迈步才能够到低货架时，怎样让身体协调和双手操作共同服从一个任务目标？',
      steps:[['遥操作采集','借助 VR 接口和已有模型预测控制器收集全身示范，在 Atlas、上半身测试台及 TRI Ramen 数据间共享多任务经验。'],['生成全身轨迹','450M 参数的扩散 Transformer 通过流匹配学习。输入包含视觉、历史本体状态和任务语言，策略以 30 Hz 控制全身。'],['从反馈中恢复','训练时加入掉落零件、盖子意外合上等扰动后的纠正示范。控制器依据新观测继续取放，而非重放固定轨迹。']],
      compute:'约 450M 参数、30 Hz 是这套 Atlas 策略的模型及控制设置。作者还研究了调整预测轨迹时间标记对实际执行速度的影响。',
      trial:'Spot 工作间视频包含三个子任务：放置机器狗的腿部、把面板放入低层箱，以及转身转移剩余零件。',
      result:'同一个语言条件策略贯穿视频，三个子任务分别以高层语言提示启动。报告还展示了部分任务将执行加快到约 1.5–2 倍时的效果。',
      insight:'端到端录像支持全身动作的连续性。子任务提示由外部传入，因此录像不能单独证明机器人自主分解了整项工作。'
    },
    {
      intro:'世界模型充当规划与执行共同读取的现场描述。它在落箱之前推演多个候选，落箱之后用传感器回读修正预测。',
      id:'dexterity-foresight',name:'Foresight',title:'Introducing Foresight',year:2026,org:'Dexterity',
      kind:[world,'预测与规划'],platform:'Dexterity 物流机械臂与 Mech 装车系统',brands:['Dexterity'],tags:['抓取与放置','分类与收纳'],
      url:'https://dexterity.ai/blog/foresight',links:[['Mech 整机与执行系统','https://dexterity.ai/mech/']],
      summary:'把传感器与机器人状态维护成可向前推演的现场状态，让装车规划器在搬动箱子前比较堆放密度、稳定性与可达性。',
      question:'下一箱该放在哪里，才能保持眼前的箱墙稳定，又给随后到达的未知货物留下空间？',
      steps:[['维护有物理约束的状态','模型融合多模态传感数据、自身状态和已执行动作的结果，持续更新环境并表示不确定性。'],['向前推演候选放置','对多个落点模拟动作后果，比较箱体稳定性、空间利用率、双臂可达性与后续操作的可行性。'],['与执行并行','机械臂执行当前动作时，系统已经推演下一次放置。新传感读数到来后再校正当前状态并选择后续策略。']],
      compute:'团队称训练经验来自生产中逾一亿次自主动作为基础的数据；未提供按物体类型划分的试验次数。',
      trial:'发布以卡车装箱说明模型的应用。箱子的重量、尺寸和到达次序变化，实际优化同时兼顾堆叠、碰撞与双臂协同。',
      result:'Dexterity 报告装车规划模块平均用不到 400 ms 决定一次落点。它测量候选评估与决策，不含整次机械臂搬运周期。',
      insight:'验证这种世界模型时，除推理时间还需要观察最终装载密度、箱墙稳定性和长期运行故障。'
    }
  ];

  window.registerCompanyModels(models.map(model => {
    const [methodFamily,methodTopic] = model.kind;
    const paper = {
      id:model.id, name:model.name, title:model.title, year:model.year,
      methodFamily, methodTopic, methodFocus:methodTopic, category:methodTopic,
      platform:model.platform, summary:model.summary, method:model.steps.map(step=>step[1]).join(' '),
      compute:model.compute, tasks:model.trial, result:model.result,
      paper:model.report || model.url, project:model.url, code:model.code || '',
      paperLabel:model.pub?.venue==='RSS'?'原始论文':model.report?'技术报告':'官方发布', brands:model.brands || [],
      sources:['企业模型'], resources:(model.links || []).map(([label,url])=>({label,url})),
      hardwareNote:model.platform, hardwareEvidence:[{label:'作者实验记录',url:model.url}]
    };
    const reading = {
      tldr:model.summary, question:model.question, methodIntro:model.intro,
      nodes:model.steps, diagramCaption:model.steps.map(step=>step[0]).join(' → '),
      source:model.url, experiments:[
        {title:'实验设置',text:model.trial,sources:[['作者评测说明',model.url]]},
        {title:'结果与度量',text:model.result,sources:[['原始结果',model.report || model.url]]}
      ], insight:model.insight, related:model.related || []
    };
    if(model.figure)reading.figure={source:model.url,...model.figure};
    return {paper,reading,tasks:model.tags,institution:{names:model.orgs || [model.org],source:model.url},
      publication:model.pub || {status:'技术发布',venue:model.org,year:model.year,format:model.report?'技术报告':'官方发布',url:model.report || model.url}};
  }));

  if (!window.READINGS) return;
  const connections = {
    'pi05':[['pi0','第一代用流匹配动作块学习多本体操作。'],['pi07','比较目标图、执行质量条件与开放环境泛化。']],
    'pi06-recap':[['pi07','将针对专项任务的经验与单一通用策略在相同工作上的表现对照。']],
    'groot-2':[['groot-n17','对照前一代本体适配器与流匹配动作专家。']],
    'gemini-robotics-15':[['gemini-er-16','具身推理模型后来在工业仪表、任务状态判断上如何评测。'],['gemini-on-device-2','与在本体上直接运行的动作模型比较。']],
    'gemini-robotics-25':[['gemini-on-device-2','端侧部署的硬件约束和新本体适配曲线。'],['gemini-er-16','追溯工业巡检中的具身推理分工。']],
    'dreamzero':[['dream-1','对照少量目标机器示范适配与零样本本体迁移的不同要求。'],['1xwm-neo','比较联合产生视频与动作、从视频逆推动作两种方法。']],
    'cosmos-policy':[['1xwm-neo','两项工作都利用视频生成先验，动作表示与评估方式不同。']]
  };
  for (const [id, additions] of Object.entries(connections)) {
    const reading=window.READINGS[id];
    if (reading) reading.related=[...(reading.related || []),...additions];
  }

  const gemini=window.READINGS['gemini-robotics-25'];
  if (gemini) {
    const source='https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/';
    gemini.experiments=[
      {title:'精细操作能否跨过接触阶段',text:'Google 对照 2 与 2.5 的逐任务成功率。合上黑色工具箱从 0% 到 93%，用扫帚扫进簸箕从 0% 到 52%，包装电饭煲从 0% 到 40%。这三项都要求模型在与物体发生接触后继续调整动作。',sources:[['多步接触任务原图',source]]},
      {title:'柔性物体与灵巧工具',text:'逐任务结果还包含解开蝴蝶结（0% 到 70%）、挂起开衫（0% 到 62%）和用夹子包装糕点（5% 到 100%）。任务、初始状态和成功条件各不相同，直接比较同一行两个版本最有意义。',sources:[['灵巧操作逐任务图表',source]]},
      {title:'生产线配料试点',text:'在德国和匈牙利的汽车生产现场，Apptronik Apollo 2 从散装料箱取出金属支架，再放入排序容器。ER 模型跟踪流程，动作模型控制双手。官方报告该试点成功率 96%，未列分厂试验次数。',sources:[['Google 与合作方的真机记录',source]]}
    ];
  }
})();
