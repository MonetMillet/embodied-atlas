(() => {
  'use strict';

  // Public GitHub REST repository metadata, retrieved on the date shown.
  const date = '2026-11-29';
  window.REPO_STARS = {
    'fast-wam': {count: 1676, repo: 'https://github.com/yuantianyuan01/FastWAM', date, note: 'Fast-WAM 官方代码'},
    pi05: {count: 14794, repo: 'https://github.com/Physical-Intelligence/openpi', date, note: 'openpi 是 π₀、π₀-FAST、π₀.₅ 等模型的共享仓库，星数按整个仓库统计。'},
    openvla: {count: 7363, repo: 'https://github.com/openvla/openvla', date, note: 'OpenVLA 原版官方仓库'},
    octo: {count: 1859, repo: 'https://github.com/octo-models/octo', date, note: 'Octo 官方代码'},
    'cosmos-policy': {count: 900, repo: 'https://github.com/NVlabs/cosmos-policy', date, note: 'Cosmos Policy 官方代码'},
    dreamzero: {count: 2788, repo: 'https://github.com/dreamzero0/dreamzero', date, note: 'DreamZero 官方代码'},
    supermimic: {count: 2127, repo: 'https://github.com/HybridRobotics/supermimic', date: '2026-11-30', note: 'SuperMimic 官方实现'},
    sonic: {count: 3964, repo: 'https://github.com/NVlabs/GR00T-WholeBodyControl', date: '2026-11-30', note: '星数按含 SONIC 的 GR00T Whole-Body Control 共享仓库统计。'},
    beyondmimic: {count: 2441, repo: 'https://github.com/HybridRobotics/whole_body_tracking', date: '2026-11-30', note: '作者发布的全身运动跟踪代码。'}
  };
  if (!window.READINGS) return;

  const fast = 'https://arxiv.org/html/2603.16666';
  const pi = 'https://arxiv.org/html/2504.16054';
  const cosmos = 'https://arxiv.org/html/2601.16163';
  const dream = 'https://arxiv.org/html/2602.15922';
  const openvla = 'https://arxiv.org/html/2406.09246v2';
  const octo = 'https://arxiv.org/html/2405.12213v2';

  Object.assign(window.READINGS.openvla, {
    methodIntro: '给定桌面图像和“把茄子放进锅里”的指令，OpenVLA 把下一步机械臂控制写成一串可由语言模型预测的动作词元。约 97 万条 Open X-Embodiment 机器人轨迹把物体名称、空间位置和抓放动作联系起来。',
    nodes: [
      ['结合语义和空间细节', '同一张相机图像交给 DINOv2 和 SigLIP 编码。两种视觉特征按图像块拼接、投影到语言模型的输入空间，随后与任务指令一起进入 Llama 2 7B。'],
      ['把动作映射到词表', '每个动作维度按训练数据第 1 至第 99 百分位划成 256 个区间。模型依次预测末端位置、旋转和夹爪状态对应的词元，部署时按目标数据集的动作范围转换成控制指令。'],
      ['少量目标数据适配', '换机械臂、相机视角或指令分布后，可用目标平台的示范做 LoRA 微调，在骨干上学习低秩参数。训练集中机器人动作分布的差异，通过各自的归一化和反归一化参数处理。']
    ],
    experiments: [
      {
        title: '两种机器人上的直接执行',
        text: '作者在 WidowX 上测 17 项任务，每项 10 次；在 Google Robot 上测 12 项任务，每项 5 次。两套试验的评价尺度不同，因此对照同一行的策略更有解释力。',
        table: {caption: '原论文附录 B，直接部署的实物评测', columns: ['平台及评分', 'OpenVLA', 'RT-2-X'], rows: [
          ['WidowX，部分完成可得半分', '70.6%', '50.6%'], ['Google Robot，完整成功率', '85.0%', '78.3%']
        ]}, sources: [['原文附录 B · 逐任务结果', openvla]]
      },
      {
        title: '换到 Franka 后，哪些能力更容易复用',
        text: '在目标机器人示范上微调后，OpenVLA 在需要按指令从多个对象中选择目标的任务上表现突出。对操作单一、定位精度要求高的任务，作者同时报告了从头训练的 Diffusion Policy 的优势。这组比较把语言理解和精细执行对成绩的影响分开。',
        sources: [['作者项目 · 新机器人适配实验', 'https://openvla.github.io/']]
      }
    ]
  });

  Object.assign(window.READINGS.octo, {
    methodIntro: '同一句“把物体放进容器”，在一台机器人上可能只有外部相机，在另一台上还可观测腕部或接触力。Octo 用模块化 Transformer 接收语言或目标图像，在约 80 万条跨机器人轨迹上训练扩散策略，让目标平台可以更换输入和动作接口。',
    nodes: [
      ['为不同传感器分配输入模块', '任务指令或目标图像、相机观测等分别被编码成词元。不同数据集缺少某种输入时，模型用掩码屏蔽对应位置，从而能在异质数据上共享同一个骨干。'],
      ['读出当前该怎样动', '专门的读出词元汇集当前时刻及此前的任务与观测信息。扩散动作头用这个表示生成一段连续动作，能表达从不同方向接近同一物体的多种合理方案。'],
      ['给新机器人增加接口', '微调时可新增力矩观测的编码模块，或换成输出关节位置的动作头。新接口与预训练骨干一起在目标任务示范上适配。']
    ],
    experiments: [
      {
        title: '新物体、新场景和新技能',
        text: '作者在 WidowX 的 BridgeV2 设置中逐步改变任务条件。预训练分布内成功 17/20 次，换新物体仍成功 16/20 次，换新环境降至 8/20 次，未见技能为 1/20。相近动作可以迁移到新物体，翻转或精确插接等新行为的难度明显更高。',
        sources: [['原文附录 F · WidowX 零样本分项', octo]]
      },
      {
        title: '六项新任务采用同一种微调配方',
        text: '每个目标设置提供约 100 条示范，包括精密插销、放置咖啡胶囊和双臂拔笔帽等任务。使用 Octo 初始化的平均成功率为 72%，从头训练的 ResNet + Transformer 基线为 20%。其中插销任务还引入力矩观测，双臂设置使用关节控制，考验跨平台适配能力。',
        sources: [['原文表 I · 每项微调结果', octo], ['作者项目 · 九套实物测试设置', 'https://octo-models.github.io/']]
      }
    ]
  });

  Object.assign(window.READINGS['fast-wam'], {
    methodIntro: '机械臂叠毛巾时，训练录像里有布角抬起、移动和落下的全过程。Fast-WAM 用这些画面训练视觉表征，执行时则把相机刚拍到的布面编码一次，直接生成接下来的一段双臂动作。作者专门构造了三个对照，检验视频监督和现场生成未来画面各自贡献多少。',
    nodes: [
      ['给同一帧两种监督', 'Wan2.2-5B 视频骨干编码多相机观测，1B 动作专家建模动作。视频端与动作端以相同的当前帧和语言指令为条件，分别学习未来视频和连续动作的流匹配目标。'],
      ['限定动作能看到的信息', '未来视觉词元和动作词元都能读取当前帧。注意力掩码禁止动作读取未来视觉，也禁止当前帧反向读取未来。训练录像中的布角最终落点只能通过学习目标改善表征。'],
      ['部署时复用当前帧特征', '视频骨干前向编码当前图像一次。动作专家在该视觉条件下反复去噪，最终给出 32 步动作。原文默认动作去噪 10 步，视觉编码次数和动作采样步数属于两个不同的计算环节。']
    ],
    experiments: [
      {
        title: '在同一模型家族里比较推理路径',
        text: 'Joint 在推理时联合去噪未来视频和动作，IDM 先预测未来再据此生成动作。最后一组保留 Fast-WAM 的结构和推理流程，只移除训练时的视频预测损失。LIBERO 的四套任务共评 2,000 次，RoboTwin 2.0 在干净及随机场景分别测试。',
        table: {caption: '原论文表 1、表 2，仿真任务成功率', columns: ['模型', 'LIBERO 均值', 'RoboTwin 干净', 'RoboTwin 随机'], rows: [
          ['Fast-WAM', '97.6%', '91.88%', '91.78%'], ['Joint', '98.5%', '90.84%', '90.32%'], ['IDM', '98.0%', '91.16%', '91.34%'], ['移除视频监督', '93.5%', '82.76%', '84.80%']
        ]},
        sources: [['论文表 1、表 2 · 受控比较', fast]]
      },
      {
        title: '真机叠毛巾与单次预测耗时',
        text: 'Galaxea R1 Lite 的叠毛巾实验使用约 60 小时遥操作示范，同时记录完整折叠和完成所需时间。按作者图 4 读取，Fast-WAM 的成功率约为 75%，用时约 152 秒，移除视频监督后成功率为 10%。单块预测在同一张 RTX 5090D V2 上分别耗时 190 毫秒（Fast-WAM）和 810 毫秒（IDM）。',
        sources: [['项目页 · 真机视频与时延图', 'https://yuantianyuan01.github.io/FastWAM/']]
      }
    ]
  });

  Object.assign(window.READINGS.pi05, {
    methodIntro: '把陌生厨房里的餐具收到水槽，需要先判断“现在该拿哪件东西”，还要知道怎样移动底盘、把手伸到杯子旁边。π₀.₅ 将中间步骤写成自然语言，让同一个模型能在新的房间重新选择步骤，并把选中的步骤变成连续动作。',
    nodes: [
      ['把高层意图写进训练样本', '家庭遥操作和多种机器人示范提供动作。物体定位、图文问答和带子任务标签的场景补充语义监督，操作员还通过口头指令示范在当前场面应选哪个步骤。'],
      ['先学离散动作，再接入连续控制', '预训练用 FAST 将动作离散化，与文本等目标一起训练 28 万步。后训练加入随机初始化的流匹配动作专家，在 8 万步中联合学习语言预测和连续动作段。'],
      ['同一套模型分两层执行', '高层从前后及腕部四路画面判断下一项子任务，例如“拿起杯子”。低层读取前视与腕部画面，按子任务生成双臂、夹爪、升降机构和底盘的控制目标，控制器以 50 Hz 跟踪。']
    ],
    experiments: [
      {
        title: '进入三户训练中未见过的家庭',
        text: '作者在三户真实家庭的厨房和卧室测试收餐具、收抽屉物品和收衣物。每种任务与环境组合约 10 次，常见一次持续 2–5 分钟。评分按完成步骤累计，例如把一半餐具放进水槽可以得到约一半进度。图 7 中各任务的平均进度约为 65%–95%。',
        sources: [['论文图 7 · 家庭试验及评分规则', pi], ['作者发布 · 家庭录像', 'https://www.pi.website/blog/pi05']]
      },
      {
        title: '场景多样性和语言知识分别贡献什么',
        text: '在搭建的测试房间中，作者把移动操作数据的采集地点从 3 个逐级增加到 104 个，每组以相同步数接触相同数量的不同样本。地点增多时，四项家务的平均进度总体上升。另一组消融表明，网络图文数据的增益尤其体现在选对陌生类别的物体。选物准确率和把物体放到目标位置的成功率各自评分。',
        sources: [['论文图 8–11 · 地点数和数据来源消融', pi]]
      }
    ]
  });

  Object.assign(window.READINGS['cosmos-policy'], {
    methodIntro: '双臂撑开自封袋时，夹爪到达预定位置并不保证袋口已经张开。Cosmos Policy 将动作、下一时刻可能看到的场景，以及离任务完成还有多远，都写进视频模型的潜在序列，让同一套表示支持直接控制和候选动作比较。',
    nodes: [
      ['把动作编码为潜在帧', '作者从 Cosmos-Predict2-2B 出发，把本体状态、动作块和价值数值编码进潜在帧序列，与多视角图像共同训练，沿用原视频模型的扩散架构。'],
      ['用示范训练直接策略', '给定当前图像、状态和指令，模型同时预测动作、未来观测及价值。直接控制并行解码这些量，机器人只执行动作部分。'],
      ['让规划模型学会预测失手', '示范主要覆盖成功轨迹。作者另用策略在真机上的 648 条成败轨迹更新世界模型与价值预测。部署时由原始策略提出候选动作，更新后的模型推演每个候选会到达什么状态，再用预计回报排序。']
    ],
    experiments: [
      {
        title: '直接策略在仿真与 ALOHA 上的表现',
        text: '不启用候选搜索时，模型在 LIBERO 四套任务上的平均成功率为 98.5%，在 RoboCasa 的 24 项厨房任务上为 67.1%。在 ALOHA 双臂真机上，四项任务共提供 185 条示范，每种策略执行 101 次测试。四项平均完成度为 93.6/100，分数按各项任务完成的步骤计算。',
        sources: [['论文表 1、表 2 与图 4', cosmos], ['作者项目 · 双臂任务示例', 'https://research.nvidia.com/labs/cosmos-lab/cosmos-policy/']]
      },
      {
        title: '什么情况下值得额外搜索',
        text: '作者另外构造较困难的糖果入碗和糖果装袋初态。规划模型对备选动作推演后，能识别诸如抓住拉链后又滑脱的后果。两项任务相对直接策略平均增加 12.5 个完成度百分点。代价是单个动作块从单 H100 约 0.95 秒，增加到八个候选并行使用八张卡约 4.9 秒。',
        sources: [['论文图 6、图 7 · 失手预测与规划对照', cosmos]]
      }
    ],
    mediaIntro: '装袋视频中可以分别观察两只夹爪是否稳住袋身和滑块，以及糖果进入袋口前袋子是否已经撑开。这几处接触状态也是作者比较直接策略和规划模型时重点检查的环节。'
  });

  Object.assign(window.READINGS.dreamzero, {
    methodIntro: '给机器人一条没练过的指令，例如“取下模特头上的帽子”，它需要想象物体会怎样移动，并且在手伸过去之后根据真实接触情况改动作。DreamZero 以 Wan2.1-I2V-14B 为起点，将视频和控制联合建模，再把随动作返回的现场图像写回上下文。',
    nodes: [
      ['按时间分块表示现场', '多视角视频经过视觉编码器，语言指令和本体状态各自提供条件。自回归扩散 Transformer 按时间块建模，每块包含将要发生的视觉变化和对应动作。'],
      ['同步生成视觉与动作', '训练时模型在干净的历史观测条件下，对同一块中的未来视频和动作一起去噪。两个解码器分别给出未来画面与控制命令，动作由机器人实际执行。'],
      ['用真实观测修正下一块', '动作执行与后续计算异步进行，新的相机画面写入键值缓存。下一块预测因此能看到夹爪到底有没有抓住帽子，即使先前生成的画面预期成功，也可随观测调整。']
    ],
    experiments: [
      {
        title: '两种机器人的未见任务评测',
        text: 'AgiBot G1 在 10 项未见任务上每项测试 8 次，平均任务进度为 39.5%。DROID-Franka 另测 20 项未见任务，每项两次。表中两列分别回答完成了多少步骤、以及从头到尾做成了多少次。',
        table: {caption: 'DROID-Franka 未见任务，40 次真机试验', columns: ['模型', '平均任务进度', '完整成功率'], rows: [
          ['DreamZero', '49%', '22.5%'], ['GR00T N1.6', '31%', '12.5%'], ['π₀.₅', '33%', '7.5%']
        ]},
        sources: [['论文图 9 · 跨任务评测', dream], ['作者逐次试验录像', 'https://dreamzero0.github.io/evals_gallery/']]
      },
      {
        title: '另一台机器人或人的视频怎样参与学习',
        text: '作者为九项任务分别采集 YAM 双臂和第一视角人类示范，每种来源各 72 段，合计时长分别约 20 分钟和 12 分钟。这些片段只用于视频预测，AgiBot 自身的数据继续提供视频与动作的联合监督。实验由此检验跨本体视频能否帮助 AgiBot 完成新动作。',
        sources: [['论文图 11 · 跨本体视频迁移', dream]]
      },
      {
        title: '推理频率的测量条件',
        text: '高速版本 DreamZero-Flash 专门训练少步采样，结合双 GB200 的并行执行，作者报告约 150 毫秒生成一个块，即约 7 Hz 的更新频率。这项测量说明现场更新可以有多快。未见任务评测使用各自的模型与采样配置。',
        sources: [['论文表 1 · 推理加速分解', dream], ['DreamZero 作者项目', 'https://dreamzero0.github.io/']]
      }
    ]
  });
})();
