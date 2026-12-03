(() => {
  'use strict';
  // Each figure is an optimized copy of the cited figure in the authors' paper.
  const studies = [
    {
      "id": "wam-cache",
      "name": "WAM-Cache",
      "title": "WAM-Cache: Staleness-Bounded KV Reuse for Efficient World Action Models",
      "arxiv": "2610.11401",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "跨动作块缓存与复用",
      "section": "WAM 免训练加速",
      "institutions": [
        "浙江大学",
        "新加坡科技研究局（A*STAR）"
      ],
      "summary": "重算预算优先给动作关注、画面变化大或长时间未刷新的区域，其余位置沿用此前的视觉 KV。",
      "question": "模型看了新的一帧，哪些旧的视觉键值仍能用于下一次动作预测？",
      "nodes": [
        [
          "估计价值",
          "通过动作交叉注意力估计每个区域对控制的重要性，结合新旧观察的差异评估意外变化。"
        ],
        [
          "限制陈旧度",
          "为缓存位置记录年龄，优先刷新已接近上限的键值，避免一个区域被反复遗漏。"
        ]
      ],
      "tasks": "Fast-WAM 在 LIBERO 四套件、RoboTwin 2.0 和 AIRBOT Play 上测试。真机任务是把胡萝卜放入碗中和堆叠方块，各 20 次。",
      "result": "视觉预填充 FLOPs 下降 32%–42%，仿真成功率降低 0.7–1.8 个百分点，真机平均成功率降低 2.5 个百分点。",
      "insight": "这里节省的是视觉预填充算量。真实动作速度还受动作生成、通信和控制器影响。",
      "platform": "AIRBOT Play；LIBERO、RoboTwin 2.0",
      "compute": "RTX PRO 6000 Blackwell，BF16。真机基础策略先以每项任务 100 条示范适配，缓存机制部署时冻结权重。",
      "figure": {
        "src": "assets/frameworks/tf-2610.11401.webp",
        "width": 804,
        "height": 442,
        "locator": "图 1",
        "source": "https://arxiv.org/html/2610.11401v1#S1.F1",
        "caption": "三种信号共同决定当轮需要刷新的视觉位置；刷新后的 KV 与沿用的 KV 一起供动作专家查询。",
        "alt": "WAM-Cache，三种信号共同决定当轮需要刷新的视觉位置；刷新后的 KV 与沿用的 KV 一起供动作专家查询。"
      },
      "methodIntro": "对 Fast-WAM 来说，高代价的一步是把视觉条件写入多层 KV。机器人每执行一段动作，下一次规划都要重新决定让哪些位置参与这次写入。",
      "brands": [
        "AIRBOT"
      ],
      "realTasks": [
        "抓取与放置"
      ],
      "project": "https://dingkai0302.github.io/wam-cache/"
    },
    {
      "id": "c3ache",
      "name": "C³ache",
      "title": "C³ache: Accelerating World Action Models with Cross Inference Chunk Cache",
      "arxiv": "2606.08962",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "跨动作块缓存与复用",
      "section": "WAM 免训练加速",
      "institutions": [
        "乔治梅森大学",
        "中佛罗里达大学"
      ],
      "summary": "C³ache 缓存相邻动作块在相同去噪步的网络残差，让下一块跳过部分主干计算。",
      "question": "机器人每执行一段动作就重新去噪，相邻两次规划中哪些中间量可以直接共享？",
      "nodes": [
        [
          "对齐去噪步",
          "将缓存按扩散时间步索引。新动作块来到第 k 步时，读取上一动作块第 k 步的残差。"
        ],
        [
          "刷新缓存",
          "在选定的步段复用中间量，按调度恢复完整前向并更新缓存。步段长度决定节省多少推理时间。"
        ]
      ],
      "tasks": "以 Fast-WAM 为基础策略，使用 LIBERO 和 RoboTwin 2.0 的 Clean、Randomized 设置比较墙钟延迟与任务成功率。",
      "result": "LIBERO 最高达到 2.5× 加速且成功率持平。RoboTwin 最高 1.8×，成功率下降约 1 个百分点。",
      "insight": "跨动作块和同一块内部的缓存沿不同时间轴取值，比较缓存跨度时需要同时看清这两个轴。",
      "platform": "LIBERO、RoboTwin 2.0 仿真",
      "compute": "单张 A100 80GB 上测量推理时间。",
      "figure": {
        "src": "assets/frameworks/tf-2606.08962.webp",
        "width": 1209,
        "height": 507,
        "locator": "图 1",
        "source": "https://arxiv.org/html/2606.08962v1#S1.F1",
        "caption": "跨动作块按同一去噪时间步取用残差，右侧展示不同缓存设置的速度与任务表现。",
        "alt": "C³ache，跨动作块按同一去噪时间步取用残差，右侧展示不同缓存设置的速度与任务表现。"
      },
      "methodIntro": "把多次决策排成一张表，横轴是连续动作块，纵轴是单个动作块内的去噪步。该方法沿横轴寻找可以搬到下一列的计算结果。",
      "publication": {
        "venue": "CoRL",
        "year": 2026,
        "format": "Poster",
        "url": "https://openreview.net/forum?id=T3IOHvur0R",
        "status": "已录用"
      }
    },
    {
      "id": "sparse-wam",
      "name": "Sparse-WAM",
      "title": "Sparse-WAM: Accelerating World Action Models via Action-Guided Sparse Imagination",
      "arxiv": "2609.38984",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "动作引导的视觉裁剪",
      "section": "WAM 免训练加速",
      "institutions": [
        "南京大学",
        "香港科技大学",
        "哈尔滨工业大学",
        "洛桑联邦理工学院"
      ],
      "summary": "Sparse-WAM 根据动作对未来画面的关注程度保留局部区域，并用少量跨帧共享位置维系空间上下文。",
      "question": "同时生成动作和未来画面时，哪些未来帧区域值得保留密集计算？",
      "nodes": [
        [
          "保留动作相关位置",
          "从动作到未来视觉的注意力中选出每帧关键位置，再加入跨帧共享的空间锚点。"
        ],
        [
          "降低稀疏开销",
          "Pilot 引擎简化打分与 token 打包，并在相邻去噪步复用选择结果，降低稀疏调度本身的代价。"
        ]
      ],
      "tasks": "实验覆盖 FastWAM-Joint、Cosmos 3 Nano 和 Edge，使用 LIBERO、LIBERO-Plus、RoboLab-120 及 AgileX Cobot Magic 真机。 真机三项是收纳物体、叠杯和电池装配。",
      "result": "RTX 4090 相对 dense eager，FastWAM-Joint 在 LIBERO 约 2.0×，Cosmos 3 Edge 在 RoboLab-120 约 1.8×。",
      "insight": "与同样优化过的密集后端对比，Edge 的收益约为 1.56×。基线的内核实现会改变实际加速比。",
      "platform": "AgileX Cobot Magic；LIBERO、RoboLab-120",
      "compute": "主加速结果在 RTX 4090 上测得，包含 Pilot 调度成本。",
      "figure": {
        "src": "assets/frameworks/tf-2609.38984.webp",
        "width": 1600,
        "height": 900,
        "locator": "图 3",
        "source": "https://arxiv.org/html/2609.38984v2#S4.F3",
        "caption": "动作对未来帧的注意力决定保留位置；选择结果可以在后续稀疏去噪中复用。",
        "alt": "Sparse-WAM，动作对未来帧的注意力决定保留位置；选择结果可以在后续稀疏去噪中复用。"
      },
      "methodIntro": "模型要共同去噪未来视频和机器人动作。未来视频包含大量背景位置，模型花在这些位置上的计算与它们对当前动作的影响未必成比例。",
      "brands": [
        "AgileX（松灵）"
      ],
      "realTasks": [
        "分类与收纳",
        "抓取与放置",
        "插接与装配"
      ],
      "project": "https://rockylix.github.io/Sparse-WAM.github.io/"
    },
    {
      "id": "mars-wam",
      "name": "MARS",
      "title": "MARS: Systematic Multi-Level Acceleration for World Action Models",
      "arxiv": "2610.17141",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "多层级推理加速",
      "section": "WAM 免训练加速",
      "institutions": [
        "北京大学",
        "悉尼科技大学",
        "利物浦大学"
      ],
      "summary": "MARS 把动作敏感性用作三个粒度的决策依据，分别压缩注意力计算、扩散迭代和跨查询的视觉计算。",
      "question": "能否分别利用注意力层、去噪步和相邻控制查询中的冗余，缩短一次完整动作请求？",
      "nodes": [
        [
          "压缩单次查询",
          "跳过对动作影响小的注意力计算，并依据运动精细程度调整扩散采样。"
        ],
        [
          "验证跨查询预测",
          "暂时复用上次规划预测的未来视觉表示，将其与新观察在线核对，必要时恢复计算。"
        ]
      ],
      "tasks": "在 LIBERO、LIBERO-PRO、RoboCasa 以及 Franka Panda 真机抓放中比较；论文考察 Cosmos Policy、Fast-WAM、LingBot-VA 和 π0.5。",
      "result": "各基准最佳设置分别达到 4.00×、3.94× 和 2.10× 端到端加速。",
      "insight": "三项最高值来自不同模型及任务设置，同时观察相应成功率才能判断哪些压缩强度适合部署。",
      "platform": "Franka Panda；LIBERO、LIBERO-PRO、RoboCasa",
      "compute": "部署时沿用已有模型权重。在线验证和失败后回退计入完整方法。",
      "figure": {
        "src": "assets/frameworks/tf-2610.17141.webp",
        "width": 1129,
        "height": 382,
        "locator": "图 3",
        "source": "https://arxiv.org/html/2610.17141v1#S3.F3",
        "caption": "三个子模块分别作用于 Transformer 注意力、扩散采样和连续策略查询。",
        "alt": "MARS，三个子模块分别作用于 Transformer 注意力、扩散采样和连续策略查询。"
      },
      "methodIntro": "论文从一次动作请求的实际耗时出发，分别测量 Transformer、扩散更新和连续请求之间的重复工作。",
      "brands": [
        "Franka Robotics"
      ],
      "realTasks": [
        "抓取与放置"
      ],
      "code": "https://github.com/PKU-VaLuE-Lab/MARS"
    },
    {
      "id": "cf-prune",
      "name": "CF-Prune",
      "title": "Complementary Future Token Pruning for World Action Models",
      "arxiv": "2610.19957",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "动作引导的视觉裁剪",
      "section": "WAM 免训练加速",
      "institutions": [
        "首尔大学",
        "韩国科学技术院（KAIST）",
        "Dnotitia"
      ],
      "summary": "CF-Prune 结合指令与动作注意力筛选未来视觉 token，在动作需要精细控制时恢复密集计算。",
      "question": "未来画面有些细节影响视频观感，有些左右控制动作，怎样在第一次去噪时就区分两者？",
      "nodes": [
        [
          "融合互补线索",
          "第一轮去噪中提取指令与动作对未来位置的注意力，选取两者共同提供的信息。"
        ],
        [
          "按阶段调整",
          "通过熵信号识别精细操作阶段，在需要准确对齐的片段保留密集未来表示。"
        ]
      ],
      "tasks": "评测包含 RoboLab、RoboCasa 仿真，以及 Panda 真机按下急停按钮、抓放和堆叠任务。",
      "result": "裁剪 35% 时，仿真平均加速 1.19–1.27×。裁剪 50% 时达到 1.29–1.33×，总体成功率与基线相差至多 1 个百分点。",
      "insight": "精细阶段恢复完整计算，为保留接触附近的视觉线索留出了预算。",
      "platform": "Franka Panda；RoboLab、RoboCasa",
      "compute": "裁剪器直接作用于预训练策略。真机使用经过任务适配的基础权重。",
      "figure": {
        "src": "assets/frameworks/tf-2610.19957.webp",
        "width": 1264,
        "height": 434,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2610.19957v1#S3.F2",
        "caption": "CF-Prune 在初始去噪阶段结合语言和动作线索，并在精细阶段恢复密集未来 token。",
        "alt": "CF-Prune，CF-Prune 在初始去噪阶段结合语言和动作线索，并在精细阶段恢复密集未来 token。"
      },
      "methodIntro": "生成未来画面时，机械臂要对准的物体往往只占画面的一小部分。CF-Prune 通过策略内部已有的注意力识别这些位置。",
      "brands": [
        "Franka Robotics"
      ],
      "realTasks": [
        "抓取与放置"
      ]
    },
    {
      "id": "wamachine",
      "name": "WAMachine",
      "title": "Efficient World Action Model Inference with Adaptive Intermediate States",
      "arxiv": "2609.34608",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "多层级推理加速",
      "section": "WAM 免训练加速",
      "institutions": [
        "厦门大学",
        "清华大学智能产业研究院",
        "北京大学",
        "中国科学院计算技术研究所",
        "阿里巴巴"
      ],
      "summary": "WAMachine 将上次生成轨迹映射到新规划窗口，利用执行间隙提前计算，收到相机画面后更新预计算结果。",
      "question": "模型在机械臂执行前一段动作时可以提前算什么，又怎样在真实观测到达后校正？",
      "nodes": [
        [
          "重排轨迹与条件",
          "按规划窗口的移动对齐旧轨迹，提前计算候选中间状态，再将其与最新观测重新关联。"
        ],
        [
          "探测与补算",
          "对可复用的 Transformer 残差做缩放修正，通过少量探测决定何处恢复完整计算。"
        ]
      ],
      "tasks": "Cosmos Policy、Fast-WAM-IDM 在 LIBERO 各以 6,000 回合比较原版和加速版。Motus 在 RoboTwin 2.0 上评测 2,000 回合。",
      "result": "从收到观测到输出动作缩短 1.47–3.05×，每次重规划的 GPU 加速为 2.23–3.27×，成功率相对保留 96.69%–99.54%。",
      "insight": "观测到动作的延迟刻画控制器实际等待多久，提前计算还能改变 GPU 工作在整个控制周期里的分布。",
      "platform": "LIBERO、RoboTwin 2.0 仿真",
      "compute": "策略在 A100 80GB 上运行，Motus 另用渲染 GPU。完整系统使用 CUDA Graphs。",
      "figure": {
        "src": "assets/frameworks/tf-2609.34608.webp",
        "width": 1569,
        "height": 612,
        "locator": "图 3",
        "source": "https://arxiv.org/html/2609.34608v1#S3.F3",
        "caption": "轨迹重映射、观测重绑定和中间状态复用分别作用于相邻两次重规划之间和内部。",
        "alt": "WAMachine，轨迹重映射、观测重绑定和中间状态复用分别作用于相邻两次重规划之间和内部。"
      },
      "methodIntro": "重规划窗口前移后，旧计划中的一部分未来仍然落在新窗口内。系统从这些重合部分取得初值，再用新观测校验。"
    },
    {
      "id": "vla-cache",
      "name": "VLA-Cache",
      "title": "VLA-Cache: Efficient Vision-Language-Action Manipulation via Adaptive Token Caching",
      "arxiv": "2502.02175",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉缓存与刷新",
      "section": "VLA 免训练加速",
      "institutions": [
        "悉尼大学",
        "上海交通大学"
      ],
      "summary": "VLA-Cache 找出跨帧稳定区域，保护与指令密切相关的位置，再按不同网络层的注意力分布复用视觉 KV。",
      "question": "机械臂移动时，相邻两张相机画面的大部分像素都未变化，哪些视觉表示可以直接沿用？",
      "nodes": [
        [
          "寻找稳定区域",
          "比较同一空间位置的新旧图块，选择外观足够稳定的候选。"
        ],
        [
          "保护任务目标",
          "排除与当前指令高度相关的位置。不同层采用不同复用比例，保留对控制敏感的更新。"
        ]
      ],
      "tasks": "作者在 LIBERO、SIMPLER 和真实 Kinova Jaco2 上验证，并在多种视觉语言动作架构上测试兼容性。 Jaco2 的四项任务分别为提锅、放方块、放香肠和擦桌子。",
      "result": "模型推理最高加速约 1.7×，实际控制频率约提升 15%。 在 Jaco2 的四项任务中，平均成功率为 84.6%，原模型为 82.1%。",
      "insight": "机器人整机还需要拍摄、通信和执行动作，因此网络推理的加速与控制频率有不同量级。",
      "platform": "Kinova Jaco2；LIBERO、SIMPLER",
      "compute": "仿真实验使用单张 RTX 4090，缓存沿用既有基础策略。",
      "figure": {
        "src": "assets/frameworks/tf-2502.02175.webp",
        "width": 1217,
        "height": 518,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2502.02175v2#S3.F2",
        "caption": "动态筛选先识别稳定但与任务关系较弱的位置，随后对不同解码层应用相应的缓存比例。",
        "alt": "VLA-Cache，动态筛选先识别稳定但与任务关系较弱的位置，随后对不同解码层应用相应的缓存比例。"
      },
      "methodIntro": "相邻帧相同坐标的图块既可能是静止背景，也可能是尚未被触碰的任务目标。两者外观都稳定，对控制的意义却不相同。",
      "brands": [
        "Kinova"
      ],
      "realTasks": [
        "抓取与放置",
        "工具与精细操作"
      ],
      "project": "https://vla-cache.github.io/",
      "publication": {
        "venue": "NeurIPS",
        "year": 2025,
        "format": "主会论文",
        "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/f062da1973ac9ac61fc6d44dd7fa309f-Abstract-Conference.html",
        "status": "已发表"
      }
    },
    {
      "id": "specprune-vla",
      "name": "SpecPrune-VLA",
      "title": "SpecPrune-VLA: Accelerating Vision-Language-Action Models via Action-Aware Self-Speculative Pruning",
      "arxiv": "2509.05614",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉重要性与裁剪",
      "section": "VLA 免训练加速",
      "institutions": [
        "上海交通大学",
        "上海创智学院",
        "无问芯穹"
      ],
      "summary": "SpecPrune-VLA 先以动作块为单位筛选图像位置，再在网络内部按当前注意力裁剪，并依机器人运动状态调整预算。",
      "question": "一轮抓取由大幅接近和精细对准组成，两段控制是否应保留相同数量的视觉输入？",
      "nodes": [
        [
          "动作块级预选",
          "沿用历史上下文为当前视觉 token 估计重要性，减少进入后续处理的位置数。"
        ],
        [
          "层内细化",
          "在模型内部利用新注意力动态裁剪，按照动作的粗细程度调节保留力度。"
        ]
      ],
      "tasks": "论文在 OpenVLA-OFT、DB-OFT 和 CogACT 上评估，覆盖 LIBERO、SIMPLER 和 Flexiv Rizon 4 真机。 四项真机任务涉及抓放、试管转移、取杯和多个方块。",
      "result": "作者报告仿真最高约 1.57×，真机约 1.70×。A800 上与相同 FlashAttention 后端比较时，约为 1.32×。",
      "insight": "稀疏注意力实现和参考后端都会影响速度，同后端结果有助于估算纯粹的裁剪收益。",
      "platform": "Flexiv Rizon 4；LIBERO、SIMPLER",
      "compute": "主实验使用 A800 80GB，另测 RTX 3090 和 RTX 4090。",
      "figure": {
        "src": "assets/frameworks/tf-2509.05614.webp",
        "width": 1600,
        "height": 728,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2509.05614v4#S0.F2",
        "caption": "动作感知控制器结合全局与局部信息，在每个动作块及网络层内调整视觉 token。",
        "alt": "SpecPrune-VLA，动作感知控制器结合全局与局部信息，在每个动作块及网络层内调整视觉 token。"
      },
      "methodIntro": "同一控制时刻内，模型逐层形成更具体的任务表示；不同控制时刻之间，又能看到机械臂运动幅度的变化。两类信号可在不同阶段使用。",
      "brands": [
        "Flexiv（非夕）"
      ],
      "realTasks": [
        "抓取与放置"
      ],
      "code": "https://github.com/alexwhz-sjtu/SpecPrune-VLA",
      "publication": {
        "venue": "ICML",
        "year": 2026,
        "format": "主会论文",
        "url": "https://proceedings.mlr.press/v306/wang26jj.html",
        "status": "已发表"
      }
    },
    {
      "id": "safe-pruner",
      "name": "SAFE-Pruner",
      "title": "SAFE-Pruner: Semantic Attention–Guided Future-Aware Token Pruning for Efficient Vision-Language-Action Manipulation",
      "arxiv": "2605.29662",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉重要性与裁剪",
      "section": "VLA 免训练加速",
      "institutions": [
        "清华大学深圳国际研究生院",
        "GigaAI"
      ],
      "summary": "SAFE-Pruner 从最近一个完整计算的关键帧读取深层注意力，估计当前帧哪些位置应一路保留。",
      "question": "当前浅层还没显露的重要物体，怎样在进入深层之前就得到保护？",
      "nodes": [
        [
          "保存深层参照",
          "在关键帧上记录深层语义注意力，作为后续控制时刻的空间参照。"
        ],
        [
          "感知漂移并刷新",
          "用当前帧判断参照是否过期。漂移明显时更新关键帧，否则复用历史深层线索指导早期裁剪。"
        ]
      ],
      "tasks": "评测覆盖 LIBERO、SIMPLER 与 Astribot S1 真机的抓取、投掷和收纳，比较 OpenVLA 系列、CogACT 与 π0.5。",
      "result": "计入关键帧刷新和筛选开销后，VLM 主干最高约 1.89× 加速。",
      "insight": "报告的计时范围为视觉语言主干。保存历史注意力也占用一定显存。",
      "platform": "Astribot S1；LIBERO、SIMPLER",
      "compute": "RTX 4090；推理时运行关键帧判定。",
      "figure": {
        "src": "assets/frameworks/tf-2605.29662.webp",
        "width": 1517,
        "height": 756,
        "locator": "图 4",
        "source": "https://arxiv.org/html/2605.29662v3#S3.F4",
        "caption": "关键帧提供完整深层注意力，非关键帧用这份参照预测深层重要性。",
        "alt": "SAFE-Pruner，关键帧提供完整深层注意力，非关键帧用这份参照预测深层重要性。"
      },
      "methodIntro": "浅层裁剪一旦丢弃某个位置，深层就无法再给它打分。作者把之前时刻完成过的深层前向作为参照。",
      "brands": [
        "Astribot（星尘智能）"
      ],
      "realTasks": [
        "抓取与放置",
        "分类与收纳"
      ],
      "project": "https://msssl.github.io/SAFE-Pruner/",
      "publication": {
        "venue": "ECCV",
        "year": 2026,
        "format": "主会论文",
        "url": "https://doi.org/10.1007/978-3-032-37362-5_9",
        "status": "已发表"
      }
    },
    {
      "id": "vla-pruner",
      "name": "VLA-Pruner",
      "title": "Bridging the Semantic-Action Gap in Visual Token Pruning for Efficient VLA Inference",
      "arxiv": "2511.16449",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉重要性与裁剪",
      "section": "VLA 免训练加速",
      "institutions": [
        "上海交通大学",
        "中国科学技术大学",
        "哈尔滨工业大学（深圳）",
        "北京智源人工智能研究院"
      ],
      "summary": "VLA-Pruner 合并语言语义和动作解码产生的重要性，再去除选中位置之间的重复信息。",
      "question": "指令强调目标物体，动作预测还需要手爪和接触边缘。怎样让两种需求都参与裁剪？",
      "nodes": [
        [
          "获得两种信号",
          "预填充注意力衡量语义相关性，经过时间平滑的解码注意力反映近期动作关注的位置。"
        ],
        [
          "融合后去冗余",
          "先将两类位置的证据合并，再按冗余程度筛选，避免把预算重复分配给相似区域。"
        ]
      ],
      "tasks": "OpenVLA 系列在 LIBERO 和 SIMPLER 仿真中测试。真机 xArm 6 执行叠罐、用杯倾倒、放方块和放瓶子，每项 100 次。",
      "result": "各实验设置中最高加速约 1.99×。真机部分单独评估了裁剪 75% 视觉 token 的策略。",
      "insight": "执行时留下的视觉区域取决于指令和动作这两类证据的互补程度。",
      "platform": "UFACTORY xArm 6；LIBERO、SIMPLER",
      "compute": "作者实现支持冻结策略的推理时裁剪。",
      "figure": {
        "src": "assets/frameworks/tf-2511.16449.webp",
        "width": 378,
        "height": 319,
        "locator": "图 3",
        "source": "https://arxiv.org/html/2511.16449v5#S4.F3",
        "caption": "视觉预算有限时，先保留语义和动作显著位置，再去除候选之间的冗余。",
        "alt": "VLA-Pruner，视觉预算有限时，先保留语义和动作显著位置，再去除候选之间的冗余。"
      },
      "methodIntro": "描述目标和执行操作动用的视觉证据部分重合。论文分别观察预填充与动作解码阶段的注意力分布，以这两份信号共同编制预算。",
      "brands": [
        "UFACTORY"
      ],
      "realTasks": [
        "抓取与放置",
        "倾倒与备餐"
      ],
      "code": "https://github.com/MINT-SJTU/VLA-Pruner"
    },
    {
      "id": "iaprune",
      "name": "IAprune / VLA-IAP",
      "title": "Training-Free Interaction-Aligned Visual Token Pruning for Efficient Embodied Manipulation",
      "arxiv": "2603.22991",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉重要性与裁剪",
      "section": "VLA 免训练加速",
      "institutions": [
        "香港科技大学",
        "澳门大学",
        "华南师范大学",
        "香港中文大学",
        "北京科技大学",
        "国防科技大学"
      ],
      "summary": "IAprune 依据语义与视觉运动的空间一致性设定每帧预算，再以几何残差补入欠覆盖的边缘。",
      "question": "任务目标和正在运动的区域尚未对齐时，怎样避免过早裁掉接触点？",
      "nodes": [
        [
          "先定覆盖范围",
          "比较指令相关区域与运动区域的一致程度，决定采用保守或激进的预算。"
        ],
        [
          "再定具体位置",
          "在预算内按连续分数排序，以边界和几何证据替换低优先级位置，保持序列长度。"
        ]
      ],
      "tasks": "新版以四种策略在 LIBERO、VLABench、CALVIN 及真机上评估。VLA-IAP 是该工作的早期名称。",
      "result": "LIBERO 上与未裁剪策略同为 97.1% 平均成功率，推理加速 1.54×。真机最高 1.48×。",
      "insight": "几何校正重新分配固定预算中的位置，对回合早期还未接触物体的阶段尤其关键。",
      "platform": "自研双臂机械臂；LIBERO、VLABench、CALVIN",
      "compute": "真机使用 π0.5 和单张 A100，双臂各为七自由度。每次预测 50 步，先执行 20 步再观察。",
      "figure": {
        "src": "assets/frameworks/tf-2603.22991.webp",
        "width": 1600,
        "height": 804,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2603.22991v2#S3.F2",
        "caption": "语义与运动的空间一致性控制每帧预算，几何修正在既定预算内补充边界。",
        "alt": "IAprune / VLA-IAP，语义与运动的空间一致性控制每帧预算，几何修正在既定预算内补充边界。"
      },
      "methodIntro": "抓取早期，运动最明显的区域通常在手臂附近，目标物体可能仍静止。因此每帧既要决定留多少位置，也要决定留哪几个。",
      "realTasks": [
        "双臂协作与交接"
      ],
      "project": "https://chengjt1999.github.io/VLA-IAP.github.io/"
    },
    {
      "id": "tvcache",
      "name": "TVCache",
      "title": "Text-Vision Synergistic Token Caching: A Training-Free Framework for Efficient Vision-Language-Action Inference",
      "arxiv": "2609.34319",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉缓存与刷新",
      "section": "VLA 免训练加速",
      "institutions": [
        "南方科技大学",
        "新加坡国立大学"
      ],
      "summary": "TVCache 以视觉和文本关注区域的一致性筛选注意力头，再从更能区分位置重要性的层读取缓存信号。",
      "question": "并非所有注意力头或网络层都能识别机器人该看的对象，怎样选择可靠的缓存决策信号？",
      "nodes": [
        [
          "筛选注意力头",
          "选取视觉、语言信息对齐的注意力头，弱化任务无关头对缓存排名的干扰。"
        ],
        [
          "选择网络层",
          "用熵差估计层的区分能力，在选出的层次上生成 token 保留决策。"
        ]
      ],
      "tasks": "在 LIBERO、CALVIN 和四种 VLA 上验证。真机 Franka Research 3 执行放水壶、收梨、挂杯子和放鸭子后盖锅盖，每项测试 50 次。",
      "result": "作者报告 FLOPs 最多缩减至约 1/2.45；保留 12.5% token 的配置比 VLA-Cache 高 14.5 个成功率百分点。",
      "insight": "FLOPs 衡量算法工作量。显存读写、缓存索引和推理后端共同决定端到端延迟。",
      "platform": "Franka Research 3；LIBERO、CALVIN",
      "compute": "无需新增策略训练，推理时统计头与层的注意力特征。",
      "figure": {
        "src": "assets/frameworks/tf-2609.34319.webp",
        "width": 1600,
        "height": 650,
        "locator": "图 3",
        "source": "https://arxiv.org/html/2609.34319v1#S3.F3",
        "caption": "文本–视觉协同选择注意力头与层，筛出的信号用于更新或复用视觉 token。",
        "alt": "TVCache，文本–视觉协同选择注意力头与层，筛出的信号用于更新或复用视觉 token。"
      },
      "methodIntro": "用哪一层、哪一个头的注意力去判断位置价值，会改变相同视觉预算能覆盖的信息。TVCache 把信号来源单独纳入选择。",
      "brands": [
        "Franka Robotics"
      ],
      "realTasks": [
        "抓取与放置",
        "分类与收纳",
        "按序与记忆"
      ]
    },
    {
      "id": "triage",
      "name": "TRIAGE",
      "title": "TRIAGE: Efficient Vision-Language-Action Inference Needs Both Reuse and Pruning",
      "arxiv": "2610.34519",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉缓存与刷新",
      "section": "VLA 免训练加速",
      "institutions": [
        "首尔大学",
        "卡内基梅隆大学"
      ],
      "summary": "TRIAGE 用浅层特征变化和缓存年龄估计有效性，优先重算重要且失效的位置，复用有效位置并删除其余位置。",
      "question": "视觉 token 的三个选择是重算、复用和删除。哪个选择能在固定预算内保住控制信息？",
      "nodes": [
        [
          "检测失效",
          "比较浅层 value 表示的漂移，并考虑上次更新距今多久，区分有效与陈旧缓存。"
        ],
        [
          "使用固定预算",
          "优先重算同时重要且过期的位置，把其余位置分配给低成本复用或直接裁剪。"
        ]
      ],
      "tasks": "在 LIBERO、SimplerEnv 上测试 OpenVLA 与 OpenVLA-OFT，并测量边缘设备的预填充延迟。",
      "result": "Jetson AGX Orin 上预填充延迟最高下降 48%，平均任务成功率与密集基线相差在 3 个百分点以内。",
      "insight": "结果对应一次视觉预填充。不同基础模型需要独立校准判定缓存有效性的阈值。",
      "platform": "LIBERO、SimplerEnv 仿真",
      "compute": "部署测量包含 Jetson AGX Orin，按基础模型校准阈值。",
      "figure": {
        "src": "assets/frameworks/tf-2610.34519.webp",
        "width": 848,
        "height": 216,
        "locator": "图 3",
        "source": "https://arxiv.org/html/2610.34519v1#S3.F3",
        "caption": "重要性与有效性共同决定每个位置重算、沿用缓存或删除，昂贵的重算受固定预算约束。",
        "alt": "TRIAGE，重要性与有效性共同决定每个位置重算、沿用缓存或删除，昂贵的重算受固定预算约束。"
      },
      "methodIntro": "画面上重要的位置可能已经缓存准确，而一个变化剧烈的位置也可能与任务无关。有效性与重要性因此需要分别判断。"
    },
    {
      "id": "gate-not-cache",
      "name": "The Gate, Not the Cache",
      "title": "The Gate, Not the Cache: Gate Provenance Bounds the Closed-Loop Reliability of Training-Free VLA Token Skipping",
      "arxiv": "2608.00391",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "视觉缓存与刷新",
      "section": "VLA 免训练加速",
      "institutions": [
        "香港科技大学（广州）",
        "深圳理工大学",
        "深信服",
        "清华大学"
      ],
      "summary": "在机器人执行动作块的间隙，完整运行一次模型，为下一轮提供来自全部视觉位置的门控信号和 KV。",
      "question": "如果下一轮重要性来自上轮已删减的信息，连续控制会不会逐渐对遗漏的区域失去感知？",
      "nodes": [
        [
          "拆开门控与操作",
          "在相同回合中分别比较缓存复用、直接删除，以及门控由完整还是加速前向产生。"
        ],
        [
          "利用动作执行空隙",
          "每个动作块执行时无条件刷新一次，下一次请求据此筛选 token，避免连续依赖不完整的打分。"
        ]
      ],
      "tasks": "实验覆盖四套 LIBERO、四项 SIMPLER 任务和 AgileX Piper 真机，另在 LIBERO-Object 上专门分析高跳过率。",
      "result": "跳过 90% token 时，自身门控的复用与删除成功率为 68% 和 31%；完整刷新后均回到 98%，密集基线为 100%。",
      "insight": "真机和仿真测得服务延迟缩短 18%–22%。刷新利用控制空隙，仍然会消耗 GPU 工作量。",
      "platform": "AgileX Piper；LIBERO、SIMPLER",
      "compute": "额外的完整前向安排在动作执行窗口内。",
      "figure": {
        "src": "assets/frameworks/tf-2608.00391.webp",
        "width": 1572,
        "height": 582,
        "locator": "图 4",
        "source": "https://arxiv.org/html/2608.00391v1#S4.F4",
        "caption": "完整前向与机械臂执行动作在时间上重叠，下一次控制查询使用刷新后的打分和 KV。",
        "alt": "The Gate, Not the Cache，完整前向与机械臂执行动作在时间上重叠，下一次控制查询使用刷新后的打分和 KV。"
      },
      "methodIntro": "当一次加速前向还负责产生下一次的筛选条件，被跳过的位置就很难在下次重新获得高分。论文用受控回合追踪这种连续误差。",
      "brands": [
        "AgileX（松灵）"
      ]
    },
    {
      "id": "efficientvla",
      "name": "EfficientVLA",
      "title": "EfficientVLA: Training-Free Acceleration and Compression for Vision-Language-Action Models",
      "arxiv": "2506.10100",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "多层级推理加速",
      "section": "VLA 免训练加速",
      "institutions": [
        "上海交通大学",
        "哈尔滨工业大学",
        "西安交通大学",
        "电子科技大学",
        "Anyverse Dynamics"
      ],
      "summary": "EfficientVLA 分别削减冗余语言层、选择兼具相关性与多样性的视觉位置，并复用动作头的中间特征。",
      "question": "当语言主干、视觉输入和扩散动作头都有冗余时，只压缩其中一个模块能解决多少延迟？",
      "nodes": [
        [
          "压缩语言与视觉",
          "先分析语言层的冗余，再保留兼顾指令相关性和空间多样性的视觉 token。"
        ],
        [
          "复用动作特征",
          "根据扩散步之间的特征相似性复用动作模块计算，与前两项改动共同降低整体成本。"
        ]
      ],
      "tasks": "以 CogACT 为基础，在 SIMPLER 的 Google Robot 视觉匹配和外观变体设置中比较压缩前后的任务表现。",
      "result": "组合方法最高获得 1.93× 推理加速，所需 FLOPs 为原版的 28.9%。",
      "insight": "这里的 Google Robot 是仿真本体，数字反映三种压缩手段的合并收益。",
      "platform": "SIMPLER 仿真",
      "compute": "先离线分析层冗余，部署时冻结基础模型。",
      "figure": {
        "src": "assets/frameworks/tf-2506.10100.webp",
        "width": 1550,
        "height": 600,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2506.10100v1#S3.F2",
        "caption": "语言层裁剪、视觉位置筛选和扩散动作头特征缓存构成三个独立的压缩位置。",
        "alt": "EfficientVLA，语言层裁剪、视觉位置筛选和扩散动作头特征缓存构成三个独立的压缩位置。"
      },
      "methodIntro": "CogACT 的一次动作请求先经视觉语言处理，再经过多轮动作去噪。缩短一段计算后，别的模块可能很快成为新的耗时来源。",
      "institutionSource": "https://proceedings.neurips.cc/paper_files/paper/2025/file/3a2ef31a1e45908901adc0ca853a8faf-Paper-Conference.pdf",
      "code": "https://github.com/YantaiYang-05/EfficientVLA",
      "publication": {
        "venue": "NeurIPS",
        "year": 2025,
        "format": "主会论文",
        "url": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/3a2ef31a1e45908901adc0ca853a8faf-Abstract-Conference.html",
        "status": "已发表"
      }
    },
    {
      "id": "fbfm",
      "name": "FBFM",
      "title": "FBFM: A Training-Free Asynchronous Feedback Mechanism for Flow-Matching in World-Action Models Execution",
      "arxiv": "2607.29235",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "闭环反馈与生成引导",
      "section": "WAM 推理时引导",
      "institutions": [
        "DeepCybo",
        "中关村学院",
        "中关村人工智能研究院",
        "北京大学",
        "北京理工大学",
        "清华大学"
      ],
      "summary": "FBFM 把已经提交的动作和实际观测写成约束，在流匹配采样过程中纠正剩余轨迹。",
      "question": "新观测已经到达，而模型还在生成未来动作，该怎样把刚刚发生的偏差反馈给采样器？",
      "nodes": [
        [
          "对齐已执行部分",
          "将此前已提交执行的动作与真实到达的视觉状态配对，形成两个端点条件。"
        ],
        [
          "修正生成方向",
          "通过向量–雅可比积把端点误差传回采样轨迹，更新尚未执行的生成部分，保持模型权重固定。"
        ]
      ],
      "tasks": "在 DreamZero 与 LingBot-VA 上验证。RoboTwin 2.0 采用 42 项任务，LIBERO 涵盖四套件，另用离线真机观测诊断视觉预测。",
      "result": "RoboTwin 按任务等权平均提升约 3 个成功率百分点，LIBERO 合并回合后约提升 0.6 个百分点。",
      "insight": "论文以受控伪异步时钟比较反馈机制，真实观测材料用于离线预测分析。",
      "platform": "LIBERO、RoboTwin 2.0；真机离线观测",
      "compute": "推理时求向量–雅可比积，需为反传保留部分采样状态。",
      "figure": {
        "src": "assets/frameworks/tf-2607.29235.webp",
        "width": 1600,
        "height": 900,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2607.29235v1#S3.F2",
        "caption": "联合生成 WAM 中，已执行动作与对应观测共同约束状态–动作流的后续生成。",
        "alt": "FBFM，联合生成 WAM 中，已执行动作与对应观测共同约束状态–动作流的后续生成。"
      },
      "methodIntro": "预测生成和动作执行可以部分重叠，但在旧动作尚未全部执行时，采样器只能获得不完整的新反馈。FBFM 从这个时间差构建跨块约束。"
    },
    {
      "id": "geobon",
      "name": "GeoBoN / Gated GeoBoN",
      "title": "Test-Time Scaling for World Action Models via Zero-Shot Geometric Verification",
      "arxiv": "2607.17454",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "推理时搜索与验证",
      "section": "WAM 推理时引导",
      "institutions": [
        "密歇根大学",
        "NVIDIA"
      ],
      "summary": "GeoBoN 利用多视角几何一致性给候选未来排序，门控版根据动作与预测运动的一致性决定何时追加采样。",
      "question": "模型能想象多种动作后果，几个相机看到的三维场景是否一致，能否帮助选出更可靠的动作？",
      "nodes": [
        [
          "生成并核验候选",
          "将一个视角的深度重投影到另一视角，度量候选轨迹的多相机一致性。几何信息来自 VGGT-Ω 或模型自带深度。"
        ],
        [
          "按需增加采样",
          "先生成单个候选，动作与场景运动不相符时才追加候选并重新排序。"
        ]
      ],
      "tasks": "评测包括 Cosmos Policy、X-WAM、LingBot-VA、Motus，覆盖 RoboCasa、LIBERO-Long 及 RoboTwin 2.0。",
      "result": "跨配置统计，门控版在 26.2% 的决策点触发额外采样，得到总是追加采样方案 74.8% 的成功率增益。",
      "insight": "这是以额外推理换取成功率的方法。门控减少多候选的开销，评估时应和单次采样及常开多候选分别比较。",
      "platform": "LIBERO-Long、RoboTwin 2.0、RoboCasa 仿真",
      "compute": "使用 H200 与 RTX PRO 6000 节点，增加候选时同时增加生成和几何评估开销。",
      "figure": {
        "src": "assets/frameworks/tf-2607.17454.webp",
        "width": 1600,
        "height": 545,
        "locator": "图 1",
        "source": "https://arxiv.org/html/2607.17454v1#S1.F1",
        "caption": "运动门控先检查首个未来，再按需增加候选并用跨视角深度重投影的一致性排序。",
        "alt": "GeoBoN / Gated GeoBoN，运动门控先检查首个未来，再按需增加候选并用跨视角深度重投影的一致性排序。"
      },
      "methodIntro": "同一个候选动作会同时给出多个相机视角的未来图像。这些图像应当能解释为相同的三维场景，因而提供了独立于策略分数的核验信号。",
      "pubNote": "作者将此预印本标为 CVPR 2026 EAI Workshop 工作的扩展版。"
    },
    {
      "id": "completion-aware-guidance",
      "name": "Completion Aware Guidance",
      "title": "Completion Aware Guidance for World Action Models",
      "arxiv": "2610.01559",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "闭环反馈与生成引导",
      "section": "WAM 推理时引导",
      "institutions": [
        "首尔大学",
        "韩国科学技术院（KAIST）"
      ],
      "summary": "CAG 在采样时加强与当前预测相关的指令成分，促使短动作块包含推动任务阶段完成的转变。",
      "question": "机器人反复做出看似合理的小动作，为什么有时始终跨不过完成任务所需的状态转变？",
      "nodes": [
        [
          "定位指令成分",
          "跨选定去噪层汇总视频与动作查询对每个指令 token 的注意力，估计当下预测所依赖的语言内容。"
        ],
        [
          "调节条件强度",
          "沿交叉注意力通道调节这些 token 的键和值，让采样器更强调阶段完成所需的变化。"
        ]
      ],
      "tasks": "以 DreamZero 和 Fast-WAM 在 RoboTwin 2.0 子集及零样本仿真任务上验证，并单独统计想象中缺少阶段完成转变的比例。",
      "result": "RoboTwin 子集平均成功率从 64.4% 提升到 70.0%，零样本仿真从 69% 提升到 75%；代表性场景的不完整想象由 79% 降到 40%。",
      "insight": "画面符合物理直觉和动作能推动目标进展是两个不同的判断，后者正是该方法调节的对象。",
      "platform": "RoboTwin 2.0 与零样本仿真",
      "compute": "推理时调节语言条件，沿用 DreamZero、Fast-WAM 权重。",
      "figure": {
        "src": "assets/frameworks/tf-2610.01559.webp",
        "width": 1142,
        "height": 397,
        "locator": "图 1",
        "source": "https://arxiv.org/html/2610.01559v2#S1.F1",
        "caption": "原策略反复生成未跨越目标状态的片段；加强相关指令条件后，生成结果包含阶段完成转变。",
        "alt": "Completion Aware Guidance，原策略反复生成未跨越目标状态的片段；加强相关指令条件后，生成结果包含阶段完成转变。"
      },
      "methodIntro": "短动作块容易一再产生「继续接近」的合理画面，却迟迟不生成真正完成一个阶段的转变。CAG 沿采样器已有的语言条件通路介入。"
    },
    {
      "id": "wa-lqr",
      "name": "WA-LQR",
      "title": "Steering Robustness into World Action Models via Mechanistic Interpretability and Optimal Control",
      "arxiv": "2607.14943",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "冻结主干与离线辨识",
      "section": "WAM 推理时引导",
      "institutions": [
        "佐治亚理工学院"
      ],
      "summary": "WA-LQR 从轨迹中辨识局部激活动力学，再用低维线性二次调节器引导冻结世界动作模型应对扰动。",
      "question": "摄像机或夹爪起点发生偏移时，冻结的策略内部是否存在可直接校正的低维方向？",
      "nodes": [
        [
          "离线辨识",
          "比较成功与失败轨迹的激活，找到可区分扰动表现的方向，并拟合局部线性动态。"
        ],
        [
          "反馈干预",
          "以降阶 LQR 选择小幅内部修正，测试这些方向能否跨任务改善扰动下的控制。"
        ]
      ],
      "tasks": "在 LIBERO-10 中扰动相机、夹爪初始位置和视觉输入，比较 Cosmos Policy、DiT4DiT 和 LingBot-VA。",
      "result": "Cosmos Policy 与 DiT4DiT 表现出可迁移的激活引导效果；LingBot-VA 中可分方向较弱，干预收益相应较小。",
      "insight": "本条归入冻结主干方法，离线系统辨识和诊断分类器均涉及拟合。",
      "platform": "LIBERO-10 扰动仿真",
      "compute": "除采集参考轨迹外，还需拟合局部动力学与降阶反馈器。",
      "figure": {
        "src": "assets/frameworks/tf-2607.14943.webp",
        "width": 1212,
        "height": 617,
        "locator": "图 1",
        "source": "https://arxiv.org/html/2607.14943v1#S0.F1",
        "caption": "LIBERO-10 实例对照。相机、夹爪和观测噪声扰动下，作者比较了添加反馈引导前后的动作结果。",
        "alt": "WA-LQR，LIBERO-10 实例对照。相机、夹爪和观测噪声扰动下，作者比较了添加反馈引导前后的动作结果。"
      },
      "methodIntro": "许多控制错误先表现在内部激活的变化方向上。作者先分析这些方向是否跨任务共享，再将可预测的部分写为反馈控制问题。"
    },
    {
      "id": "eventful-transformers",
      "name": "Eventful Transformers",
      "title": "Eventful Transformers: Leveraging Temporal Redundancy in Vision Transformers",
      "arxiv": "2308.13494",
      "methodFamily": "视频生成与推理加速",
      "methodTopic": "视频表征的增量计算",
      "section": "视频与世界模型技术来源",
      "institutions": [
        "威斯康星大学麦迪逊分校"
      ],
      "summary": "Eventful Transformers 逐帧比较 token，保存旧状态，使视觉主干只重算变化较大的位置。",
      "question": "视频里只有少数区域发生变化时，可以只更新视觉 Transformer 的一部分状态吗？",
      "nodes": [
        [
          "捕捉变化",
          "在各处理阶段设置门控，将当前输入与缓存表示比较，按变化幅度挑选待更新位置。"
        ],
        [
          "增量更新",
          "把更新位置的新值合并回缓存，对注意力等算子作相应的增量计算，持续维护整帧表征。"
        ]
      ],
      "tasks": "在 ImageNet VID 视频目标检测与 EPIC-Kitchens-100 等视觉任务上，比较任务精度和计算量。",
      "result": "论文展示了多种约 2–4× 算量节省的工作点，具体精度与预算取决于任务。",
      "insight": "这项工作为跨帧视觉复用提供了技术来源，评测指标属于检测和视频理解。",
      "platform": "视频检测与视频理解",
      "compute": "使用预训练视觉模型，无需为事件式推理重新训练主干。",
      "figure": {
        "src": "assets/frameworks/tf-2308.13494.webp",
        "width": 804,
        "height": 285,
        "locator": "图 4",
        "source": "https://arxiv.org/html/2308.13494v1#S4.F4",
        "caption": "Transformer 块内部用 token 门控与增量注意力只传播跨帧发生的变化。",
        "alt": "Eventful Transformers，Transformer 块内部用 token 门控与增量注意力只传播跨帧发生的变化。"
      },
      "methodIntro": "逐帧运行视觉模型时，静止区域会反复产生相近的特征。增量计算的难点在于更新局部输入后，仍能正确维护与其他位置的注意力关系。",
      "project": "https://wisionlab.com/project/eventful-transformers/",
      "publication": {
        "venue": "ICCV",
        "year": 2023,
        "format": "主会论文",
        "url": "https://openaccess.thecvf.com/content/ICCV2023/html/Dutson_Eventful_Transformers_Leveraging_Temporal_Redundancy_in_Vision_Transformers_ICCV_2023_paper.html",
        "status": "已发表"
      }
    },
    {
      "id": "teacache",
      "name": "TeaCache",
      "title": "Timestep Embedding Tells: It’s Time to Cache for Video Diffusion Model",
      "arxiv": "2411.19108",
      "methodFamily": "视频生成与推理加速",
      "methodTopic": "扩散去噪缓存",
      "section": "视频与世界模型技术来源",
      "institutions": [
        "中国科学院大学",
        "阿里巴巴",
        "中国科学院自动化研究所",
        "复旦大学",
        "南洋理工大学"
      ],
      "summary": "TeaCache 使用受时间步调制的输入变化估计深层网络输出漂移，在累积变化达到阈值时刷新。",
      "question": "如何在还没有跑完整个去噪网络时，提前判断这一步是否值得重算？",
      "nodes": [
        [
          "寻找廉价代理",
          "比较相邻去噪步的时间嵌入调制输入，利用离线标定好的映射估计深层输出变化幅度。"
        ],
        [
          "累计后刷新",
          "小变化时使用缓存残差；累积估计超过阈值后进行完整前向，重置累计量。"
        ]
      ],
      "tasks": "论文在多种视频扩散模型上评估生成速度与 VBench 质量，包括 Open-Sora-Plan。",
      "result": "Open-Sora-Plan 设置最高加速 4.41×，作者报告对应 VBench 分数变化约 −0.07%。",
      "insight": "这里衡量生成视频的质量，为世界动作模型选缓存阈值时还需观察动作误差和任务完成率。",
      "platform": "视频扩散生成",
      "compute": "需为模型配置输入变化到输出漂移的标定关系。",
      "figure": {
        "src": "assets/frameworks/tf-2411.19108.webp",
        "width": 773,
        "height": 243,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2411.19108v2#S0.F2",
        "caption": "固定间隔与随时间嵌入变化调整刷新间隔的两种缓存调度对照。",
        "alt": "TeaCache，固定间隔与随时间嵌入变化调整刷新间隔的两种缓存调度对照。"
      },
      "methodIntro": "每步都运行完整去噪网络才能知道真实输出差异，这样无法用差异来决定是否省略本步。作者寻找在网络入口即可取得的变化指标。",
      "project": "https://liewfeng.github.io/TeaCache",
      "publication": {
        "venue": "CVPR",
        "year": 2025,
        "format": "主会论文",
        "url": "https://openaccess.thecvf.com/content/CVPR2025/html/Liu_Timestep_Embedding_Tells_Its_Time_to_Cache_for_Video_Diffusion_CVPR_2025_paper.html",
        "status": "已发表"
      }
    },
    {
      "id": "dicache",
      "name": "DiCache",
      "title": "DiCache: Let Diffusion Model Determine Its Own Cache",
      "arxiv": "2508.17356",
      "methodFamily": "视频生成与推理加速",
      "methodTopic": "扩散去噪缓存",
      "section": "视频与世界模型技术来源",
      "institutions": [
        "上海交通大学",
        "中国科学技术大学",
        "复旦大学",
        "上海创智学院",
        "上海人工智能实验室",
        "香港中文大学",
        "CPII（InnoHK）"
      ],
      "summary": "DiCache 用当前网络的浅层计算探测轨迹变化，并依据该轨迹调整深层缓存的复用与补偿。",
      "question": "同一个时间步差异对不同画面的影响不同，缓存能否随当前样本自身的轨迹调整？",
      "nodes": [
        [
          "浅层探测",
          "先运行少量网络块，获取当前去噪步真实发生的特征变化。"
        ],
        [
          "轨迹对齐",
          "把浅层变化与历史轨迹作比较，据此判断深层缓存能否复用，并校正复用结果。"
        ]
      ],
      "tasks": "评测覆盖 Wan 2.1、HunyuanVideo、FLUX 等生成模型，比较端到端推理时间与图像、视频生成质量。",
      "result": "作者报告多个模型与预算下的加速和质量权衡，使用浅层探测降低粗略跳步造成的累积误差。",
      "insight": "模型自己提供探测信号，也意味着每次复用仍有浅层探测开销。",
      "platform": "图像与视频扩散生成",
      "compute": "推理时保留浅层探测计算，按模型和预算设置复用阈值。",
      "figure": {
        "src": "assets/frameworks/tf-2508.17356.webp",
        "width": 1139,
        "height": 974,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2508.17356v2#S3.F2",
        "caption": "在线浅层探测决定刷新时机，动态轨迹对齐用多步缓存估计当前深层特征。",
        "alt": "DiCache，在线浅层探测决定刷新时机，动态轨迹对齐用多步缓存估计当前深层特征。"
      },
      "methodIntro": "浅层与深层特征可能沿相似方向演化。只运行浅层就能取得当前样本的轨迹观测，据此估计深层缓存逐渐积累了多大误差。",
      "project": "https://bujiazi.github.io/dicache.github.io/",
      "code": "https://github.com/Bujiazi/DiCache",
      "publication": {
        "venue": "ICLR",
        "year": 2026,
        "format": "主会论文",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/78288ef33b18a351c3cd679dc9a15c8d-Abstract-Conference.html",
        "status": "已发表"
      }
    },
    {
      "id": "worldcache-heterogeneous",
      "name": "WorldCache · 异质 Token",
      "title": "WorldCache: Accelerating World Models for Free via Heterogeneous Token Caching",
      "arxiv": "2603.06331",
      "methodFamily": "世界模型与预测规划",
      "methodTopic": "预测世界模型的缓存",
      "section": "视频与世界模型技术来源",
      "institutions": [
        "中国科学院计算技术研究所",
        "中国科学院大学",
        "苏黎世联邦理工学院",
        "纽约市立大学城市学院",
        "慕尼黑工业大学",
        "福州大学",
        "厦门数据智能研究院"
      ],
      "summary": "该版 WorldCache 按轨迹曲率区分不同 token，通过困难位置的累积漂移决定是否重新计算。",
      "question": "少量变化剧烈的 token 可能决定整个预测何时失真，怎样避免全局平均值掩盖它们？",
      "nodes": [
        [
          "分类预测",
          "根据局部非线性程度为 token 选择不同预测规则，平滑位置可较长时间复用，难以预测的位置采用更谨慎的估计。"
        ],
        [
          "难点触发刷新",
          "让误差敏感位置主导是否恢复密集计算，减少均值指标对局部异常的掩盖。"
        ]
      ],
      "tasks": "在 Voyager、Aether、LingBot-World 上比较长时场景生成质量、推理延迟与可视结果。",
      "result": "作者报告最高 3.7× 端到端加速，生成质量整体保持在基线约 98% 的水平。",
      "insight": "与另一篇同名 WorldCache 可通过作者、arXiv 编号和技术路线区分。本篇关注 token 间的动态差异。",
      "platform": "多模态预测世界模型",
      "compute": "无需微调世界模型，在线计算 token 曲率与缓存更新判据。",
      "figure": {
        "src": "assets/frameworks/tf-2603.06331.webp",
        "width": 1598,
        "height": 734,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2603.06331v2#S1.F2",
        "caption": "不同 token 采用不同预测规则，困难 token 的变化为全局重算提供信号。",
        "alt": "WorldCache · 异质 Token，不同 token 采用不同预测规则，困难 token 的变化为全局重算提供信号。"
      },
      "methodIntro": "多模态世界模型同时描述固定背景、运动物体与不同感知模态。各位置变化速度不一，全局平均漂移容易掩盖局部失真。",
      "code": "https://github.com/FofGofx/WorldCache",
      "publication": {
        "venue": "ICML",
        "year": 2026,
        "format": "主会论文",
        "url": "https://proceedings.mlr.press/v306/feng26d.html",
        "status": "已发表"
      }
    },
    {
      "id": "worldcache-content",
      "name": "WorldCache · 内容感知",
      "title": "WorldCache: Content-Aware Caching for Accelerated Video World Models",
      "arxiv": "2603.22286",
      "methodFamily": "世界模型与预测规划",
      "methodTopic": "预测世界模型的缓存",
      "section": "视频与世界模型技术来源",
      "institutions": [
        "穆罕默德·本·扎耶德人工智能大学",
        "林雪平大学"
      ],
      "summary": "该版 WorldCache 以内容、运动和显著区域的变化控制刷新，并对缓存特征做空间对齐与融合。",
      "question": "场景移动后，如何防止沿用旧特征时把物体轮廓留在错误位置？",
      "nodes": [
        [
          "感知场景变化",
          "依据运动和感知显著性调节缓存阈值，使关键区域的漂移能及时触发更新。"
        ],
        [
          "对齐缓存特征",
          "结合空间运动对旧特征进行变形与融合，补偿物体或视角移动造成的位置偏差。"
        ]
      ],
      "tasks": "在 Cosmos-Predict2.5、Wan 2.1 及 DreamDojo 等生成模型上比较。其中 Cosmos-Predict2.5-2B 使用 PAI-Bench。",
      "result": "Cosmos-Predict2.5-2B 在 PAI-Bench 的代表配置加速 2.3×，保留约 99.4% 的基线生成质量。",
      "insight": "本篇 WorldCache 侧重空间对齐与内容变化。质量百分比对应生成评测指标。",
      "platform": "视频世界模型与动作条件生成",
      "compute": "作者在 H200 上报告推理性能，运动估计和缓存处理纳入方法开销。",
      "figure": {
        "src": "assets/frameworks/tf-2603.22286.webp",
        "width": 1600,
        "height": 665,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2603.22286v1#S3.F2",
        "caption": "运动感知的刷新判定与对缓存状态的空间补偿共同控制复用误差。",
        "alt": "WorldCache · 内容感知，运动感知的刷新判定与对缓存状态的空间补偿共同控制复用误差。"
      },
      "methodIntro": "一个向右移动的目标，即使外观一致，其深层特征也应当随位置迁移。作者用这个例子解释为何简单照搬上一去噪步的结果会留下残影。",
      "project": "https://umair1221.github.io/World-Cache/",
      "code": "https://github.com/umair1221/WorldCache",
      "publication": {
        "venue": "ECCV",
        "year": 2026,
        "format": "主会论文",
        "url": "https://doi.org/10.1007/978-3-032-37624-4_22",
        "status": "已发表"
      }
    },
    {
      "id": "x-cache",
      "name": "X-Cache",
      "title": "X-Cache: Cross-Chunk Block Caching for Few-Step Autoregressive World Models Inference",
      "arxiv": "2604.20289",
      "methodFamily": "世界模型与预测规划",
      "methodTopic": "预测世界模型的缓存",
      "section": "视频与世界模型技术来源",
      "institutions": [
        "小鹏汽车"
      ],
      "summary": "X-Cache 跨连续视频块复用 Transformer 块的计算差值，并保护影响后续长程生成的 KV 写入。",
      "question": "自回归世界模型每次只做少数去噪步，还可从哪里获得足够的复用机会？",
      "nodes": [
        [
          "跨视频块复用",
          "比较相邻视频块在相同计算阶段的块级变化，用漂移指标决定是否可跳过更新。"
        ],
        [
          "保护长期记忆",
          "对会写入后续自回归上下文的 KV 使用完整计算，防止一次近似长期污染后续生成。"
        ]
      ],
      "tasks": "以自动驾驶世界模型 X-World 为主要设置，评估少步视频生成的墙钟时间、视觉质量和场景一致性。",
      "result": "代表设置跳过约 71% 的网络块计算，达到约 2.6× 墙钟加速。",
      "insight": "块级跳过率与端到端时间的换算受到剩余计算及缓存管理开销影响；验证对象为驾驶场景预测。",
      "platform": "X-World 自动驾驶场景预测",
      "compute": "为自回归长期 KV 更新保留密集前向，其他块按漂移门控。",
      "figure": {
        "src": "assets/frameworks/tf-2604.20289.webp",
        "width": 1320,
        "height": 1020,
        "locator": "图 2",
        "source": "https://arxiv.org/html/2604.20289v2#S2.F2",
        "caption": "连续视频块之间复用网络块的变化，在写入持久 KV 时保留完整计算。",
        "alt": "X-Cache，连续视频块之间复用网络块的变化，在写入持久 KV 时保留完整计算。"
      },
      "methodIntro": "少步自回归生成器在块内的去噪步很少，但连续视频块调用同一组网络块。每个块产生的长期记忆又会影响后面许多帧。",
      "project": "https://x-cache-1.github.io/"
    }
  ];

  const existingIds = new Set((window.PAPERS || []).map(paper => paper.id));
  for (const study of studies) {
    const {id, arxiv, methodFamily, methodTopic} = study;
    const paperUrl = 'https://arxiv.org/abs/' + arxiv;
    const year = Number('20' + arxiv.slice(0, 2));
    if (window.PAPERS && !existingIds.has(id)) {
      window.PAPERS.push({
        id, name: study.name, title: study.title, year, methodFamily, methodTopic,
        category: methodTopic, sources: ['免训练方法专题'],
        platform: study.platform, compute: study.compute, brands: study.brands || [],
        summary: study.summary, method: study.methodIntro,
        tasks: study.tasks, result: study.result, paper: paperUrl,
        project: study.project || '', code: study.code || ''
      });
      existingIds.add(id);
    }
    if (window.READINGS) {
      window.READINGS[id] = {
        question: study.question, tldr: study.summary, methodIntro: study.methodIntro, nodes: study.nodes,
        figure: study.figure, diagramCaption: study.figure.caption,
        source: paperUrl, insight: study.insight
      };
    }
    if (window.PUBLICATIONS) {
      window.PUBLICATIONS[id] = study.publication || {
        status: '预印本', venue: 'arXiv', year, format: '预印本', url: paperUrl,
        note: study.pubNote || ''
      };
    }
    if (window.INSTITUTIONS) {
      window.INSTITUTIONS[id] = {names: study.institutions, source: study.institutionSource || 'https://arxiv.org/pdf/' + arxiv};
    }
    if (window.WORK_TASKS && study.realTasks) window.WORK_TASKS[id] = study.realTasks;
  }
})();
