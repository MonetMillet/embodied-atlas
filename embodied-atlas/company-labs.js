window.registerCompanyModels([
  {
    "paper": {
      "id": "roborsi",
      "name": "SenseNova-RoboRSI-27B",
      "title": "SenseNova-RoboRSI-27B: Integrating VLA and Code as Policy Through Model–Harness Co-Evolution",
      "year": 2026,
      "category": "策略与技能生成",
      "methodFamily": "Robot Use Agent · 机器人操作智能体",
      "methodTopic": "智能体后训练",
      "summary": "27B 模型一边检查 VLA 提议的轨迹，一边写代码指定夹爪终点。在纯仿真具身后训练后，同一组权重在两台真实机械臂上分别完成归盘 6/10 次、叠块 9/10 次。",
      "method": "训练和部署共用 RoboRSI Harness。教师和学生都能看到工具执行后的新画面，轨迹也保留了模型介入和改动作的时刻。",
      "platform": "松灵 AgileX Piper、Piper X",
      "compute": "27B 开放权重；具身后训练使用仿真交互及示范终点，代码与基准复现脚本见官方仓库。",
      "tasks": "RoboDojo 采用 seed 0、layout 0，按任务进度计分。硬件测试中，Piper 归盘仅开放代码控制，Piper X 叠块同时开放 VLA 和代码控制。",
      "result": "相同 RoboDojo 设置下，Preview 的平均进度分为 10.0，正式版为 34.7。两项物理试验各十次，同一模型分别完成 6 次和 9 次。",
      "paper": "https://github.com/OpenSenseNova/SenseNova-RoboRSI/blob/main/docs/sensenova-roborsi-27b.md",
      "project": "https://huggingface.co/blog/sensenova/roborsi",
      "code": "https://github.com/OpenSenseNova/SenseNova-RoboRSI",
      "brands": [
        "AgileX（松灵）"
      ],
      "resources": [],
      "paperLabel": "官方技术说明"
    },
    "reading": {
      "tldr": "27B 模型一边检查 VLA 提议的轨迹，一边写代码指定夹爪终点。在纯仿真具身后训练后，同一组权重在两台真实机械臂上分别完成归盘 6/10 次、叠块 9/10 次。",
      "question": "有了抓取策略，机器人怎样决定何时让它继续、何时停下来自己修正？Preview 依赖预先提供的任务技能。正式版把相机、状态和通用运动接口交给同一模型，由它决定每一步的控制方式。",
      "methodIntro": "训练和部署共用 RoboRSI Harness。教师和学生都能看到工具执行后的新画面，轨迹也保留了模型介入和改动作的时刻。",
      "nodes": [
        [
          "让策略先给提案",
          "模型可以执行 VLA 提案的一段，读取新画面后再决定是否继续。接触物体后的偏移由后续观测反映。"
        ],
        [
          "用代码校正局部动作",
          "已经抓住但没有放准时，模型可指定新的末端位置并保持夹持。作者的叠碗案例中，它向右修正 2 厘米后再松手。"
        ],
        [
          "补上终点监督",
          "除了较长的教师交互轨迹，还从已有示范提取局部动作终点。374 个仿真动作上的可解析预测，中位位置误差从 119.7 毫米降至 51.6 毫米。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-roborsi.webp",
        "source": "https://github.com/OpenSenseNova/SenseNova-RoboRSI/blob/main/docs/sensenova-roborsi-27b.md",
        "locator": "作者项目图",
        "width": 1350,
        "height": 759,
        "caption": "模型与工具共同迭代，教师示范和学生试运行交替产生训练轨迹。",
        "alt": "SenseNova-RoboRSI-27B。模型与工具共同迭代，教师示范和学生试运行交替产生训练轨迹。"
      },
      "diagramCaption": "模型与工具共同迭代，教师示范和学生试运行交替产生训练轨迹。",
      "insight": "比较两台机器人时要同时看任务和工具权限。叠块的 9/10 衡量整套闭环在这项任务上的表现，不能从中单独估算 VLA 的贡献。",
      "source": "https://github.com/OpenSenseNova/SenseNova-RoboRSI/blob/main/docs/sensenova-roborsi-27b.md",
      "related": [
        [
          "pear",
          "同样把仿真中学到的推理带到真机。PEAR 直接给出末端目标位姿，可以与 RoboRSI 检查并修改策略轨迹的流程对读。"
        ],
        [
          "captain",
          "两者都让模型用代码控制机械臂。CaPtain 用能读取仿真状态的价值模型判断每次程序调用的贡献。"
        ]
      ]
    },
    "institution": {
      "names": [
        "商汤科技（SenseTime）"
      ],
      "source": "https://huggingface.co/blog/sensenova/roborsi"
    },
    "publication": {
      "status": "技术发布",
      "venue": "SenseNova",
      "year": 2026,
      "url": "https://github.com/OpenSenseNova/SenseNova-RoboRSI/blob/main/docs/sensenova-roborsi-27b.md",
      "format": "模型发布"
    },
    "tasks": [
      "抓取与放置",
      "推移与重排"
    ]
  },
  {
    "paper": {
      "id": "lingbot-vla-2",
      "name": "LingBot-VLA 2.0",
      "title": "From Foundation to Application: Improving VLA Models in Practice",
      "year": 2026,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "2.0 将双臂策略扩展到全身控制。约六万小时数据覆盖人类第一视角视频和 20 种机器人配置，项目给出了两个真实双臂平台及长程移动操作的独立成绩。",
      "method": "训练同时用语言和多相机观测预测动作，并以未来视觉特征为辅助信号。模型在新平台上仍通过该平台的动作通道控制机器人。",
      "platform": "AgileX Cobot Magic、Galaxea R1 Pro、Astribot S1 等",
      "compute": "约 5 万小时机器人轨迹和 1 万小时人类视频。官方提供 6B 权重及 RoboTwin 评测代码。",
      "tasks": "GM-100 同时报告进度和整项成功率。RoboTwin 2.0 另在仿真中分别报告 Clean 和 Randomized 成功率。",
      "result": "AgileX Cobot Magic 的任务成功率由 1.0 的 30.0% 升至 34.4%；Galaxea R1 Pro 上两代均为 15.6%，其进度分从 32.7 增至 34.6。S1 冰箱分拣的域内与域外成功率分别为 60.0% 和 13.3%。",
      "paper": "https://arxiv.org/abs/2607.06403",
      "project": "https://technology.robbyant.com/lingbot-vla-v2",
      "code": "https://github.com/Robbyant/lingbot-vla-v2",
      "brands": [
        "AgileX（松灵）",
        "Galaxea（星海图）",
        "Astribot（星尘智能）"
      ],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/robbyant/lingbot-vla-v2"
        }
      ]
    },
    "reading": {
      "tldr": "2.0 将双臂策略扩展到全身控制。约六万小时数据覆盖人类第一视角视频和 20 种机器人配置，项目给出了两个真实双臂平台及长程移动操作的独立成绩。",
      "question": "双臂策略移到带底盘、腰部或灵巧手的机器人上，动作维数和可见视角都随之改变。通用策略需要同时表达移动与操作，并理解一次动作将怎样改变画面。",
      "methodIntro": "训练同时用语言和多相机观测预测动作，并以未来视觉特征为辅助信号。模型在新平台上仍通过该平台的动作通道控制机器人。",
      "nodes": [
        [
          "统一动作表示",
          "把手臂、头、腰、底盘和灵巧手的自由度映射到统一表示，训练时按本体保留相应控制量。"
        ],
        [
          "用未来补充当前观测",
          "视频表征模型提供未来场景的语义目标，深度模型提供几何线索。辅助预测把动作后的变化带入训练。"
        ],
        [
          "分平台考察长任务",
          "固定双臂实验使用 GM-100；移动任务让机器人走到冰箱或灶台前继续操作，额外考察移动后重新对齐的能力。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-lingbot-vla-2.webp",
        "source": "https://arxiv.org/html/2607.06403v1#S0.F1",
        "locator": "图 1",
        "width": 1350,
        "height": 550,
        "caption": "多本体轨迹、人类视频以及未来状态辅助预测如何进入预训练。",
        "alt": "LingBot-VLA 2.0。多本体轨迹、人类视频以及未来状态辅助预测如何进入预训练。"
      },
      "diagramCaption": "多本体轨迹、人类视频以及未来状态辅助预测如何进入预训练。",
      "insight": "R1 Pro 上策略推进了更多步骤，完整成功率却持平。这解释了作者为什么为长程任务同时保留两个指标。",
      "source": "https://arxiv.org/html/2607.06403v1",
      "related": [
        [
          "lingbot-vla",
          "回看初代怎样用深度表征蒸馏训练双臂策略，再看 2.0 怎样把动作表示扩展到移动与全身控制。"
        ],
        [
          "lingbot-touch",
          "2.0 扩展可控制的本体和关节，Touch 关注物体接触之后，看三类触觉信号怎样成为策略的新输入。"
        ]
      ]
    },
    "institution": {
      "names": [
        "Robbyant（蚂蚁灵波）"
      ],
      "source": "https://technology.robbyant.com/lingbot-vla-v2"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.06403",
      "format": "技术报告"
    },
    "tasks": [
      "移动与导航",
      "分类与收纳",
      "工具与精细操作"
    ]
  },
  {
    "paper": {
      "id": "lingbot-touch",
      "name": "LingBot-Touch",
      "title": "Learning Heterogeneous Tactile Representation for General Dexterous Manipulation",
      "year": 2026,
      "category": "感知与控制",
      "methodFamily": "机器人策略与控制",
      "methodTopic": "感知与控制",
      "summary": "LingBot-Touch 将三类触觉信号转换成共享的触觉 token。扩散策略、π0.5 或 LingBot-VLA 可以在输出动作前读取这些 token，利用相机难以看见的接触信息。",
      "method": "模型先独立学习触觉，再将编码结果接到下游策略。训练的核心是从邻近的空间位置和前后时刻推断被遮住的触觉表示。",
      "platform": "磁、压阻和视触觉传感器；多个操作平台",
      "compute": "作者仓库提供推理代码、输入格式说明与训练后编码器。",
      "tasks": "论文分别测试触觉理解和带接触的操作，并在仿真与多个真机平台评估将编码器接入控制策略的效果。",
      "result": "作者在多种下游策略上报告加入触觉后的收益，并发布 Tiny、Small 等检查点、传感器输入适配和推理示例。",
      "paper": "https://arxiv.org/abs/2611.12806",
      "project": "https://technology.robbyant.com/lingbot-touch",
      "code": "https://github.com/Robbyant/lingbot-touch",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/robbyant/lingbot-touch"
        }
      ]
    },
    "reading": {
      "tldr": "LingBot-Touch 将三类触觉信号转换成共享的触觉 token。扩散策略、π0.5 或 LingBot-VLA 可以在输出动作前读取这些 token，利用相机难以看见的接触信息。",
      "question": "被手指遮住的物体是否已经滑动？磁传感器、压阻传感器和视触觉传感器给出的原始读数差异很大；作者想让同一个策略接口利用它们记录的接触变化。",
      "methodIntro": "模型先独立学习触觉，再将编码结果接到下游策略。训练的核心是从邻近的空间位置和前后时刻推断被遮住的触觉表示。",
      "nodes": [
        [
          "对齐接触位置",
          "输入接口同时描述触点位置、时间和传感器信号，让共享 Transformer 能处理不同排列与采样形式。"
        ],
        [
          "在潜空间预测",
          "JEPA 目标用可见上下文预测目标区域的内部表征，训练时可把不同传感器的数据放进同一编码器。"
        ],
        [
          "把触觉交给控制策略",
          "部署端输出紧凑触觉 token。策略在视觉和机器人状态之外读取它们，动作仍由原来的扩散或 VLA 输出头生成。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-lingbot-touch.webp",
        "source": "https://github.com/Robbyant/lingbot-touch",
        "locator": "作者项目图",
        "width": 1350,
        "height": 850,
        "caption": "异构触觉输入经共享编码器得到可供下游策略读取的表示。",
        "alt": "LingBot-Touch。异构触觉输入经共享编码器得到可供下游策略读取的表示。"
      },
      "diagramCaption": "异构触觉输入经共享编码器得到可供下游策略读取的表示。",
      "insight": "跨传感器的共享表示解决输入问题；判断具体任务受益多少，需对照相同控制策略和相同触觉硬件。",
      "source": "https://github.com/Robbyant/lingbot-touch",
      "related": [
        [
          "lingbot-vla-2",
          "从接触感知转向全身控制，可以比较触觉 token 与跨本体动作表示分别向策略提供什么信息。"
        ],
        [
          "lingbot-vla",
          "LingBot-VLA 是作者接入触觉的策略之一。初代论文说明了接触前如何利用相机深度表征判断空间关系。"
        ]
      ]
    },
    "institution": {
      "names": [
        "Robbyant（蚂蚁灵波）"
      ],
      "source": "https://technology.robbyant.com/lingbot-touch"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2611.12806",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "gr-2",
      "name": "GR-2（ByteDance）",
      "title": "GR-2: A Generative Video-Language-Action Model with Web-Scale Knowledge for Robot Manipulation",
      "year": 2024,
      "category": "预测与动作生成",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "预测与动作生成",
      "summary": "GR-2 先从 3,800 万个互联网片段学习未来画面，再在机器人轨迹上联合学习画面与动作。在作者的百余项真机多任务设置中，平均成功率为 97.7%。",
      "method": "两阶段共用生成式序列模型。进入机器人数据阶段后，视频任务继续提供监督，使动作读出能利用预训练学到的物体运动规律。",
      "platform": "作者真机桌面操作平台",
      "compute": "3,800 万个互联网视频片段，超过 500 亿个预训练 token，后续使用有动作标签的机器人轨迹。",
      "tasks": "作者在真机上测试超过 100 个任务，另设未见环境、视觉背景和操作的泛化测试。",
      "result": "97.7% 对应论文多任务实验。各类分布外条件在项目页单独列出，可与本体、任务和训练任务重合度一起查阅。",
      "paper": "https://arxiv.org/abs/2410.06158",
      "project": "https://gr2-manipulation.github.io/",
      "code": "",
      "brands": [],
      "resources": []
    },
    "reading": {
      "tldr": "GR-2 先从 3,800 万个互联网片段学习未来画面，再在机器人轨迹上联合学习画面与动作。在作者的百余项真机多任务设置中，平均成功率为 97.7%。",
      "question": "没有动作标签的互联网视频，能否教会策略预测操作后果？作者把海量视频预训练和小得多的机器人轨迹放在两个阶段。",
      "methodIntro": "两阶段共用生成式序列模型。进入机器人数据阶段后，视频任务继续提供监督，使动作读出能利用预训练学到的物体运动规律。",
      "nodes": [
        [
          "先学视频演化",
          "将视频编码成 token，在互联网片段上训练预测未来内容，累计训练语料超过 500 亿 token。"
        ],
        [
          "把动作与视觉对齐",
          "机器人轨迹为同一段画面补上执行动作。模型一面预测后续图像，一面学习当前应输出的控制量。"
        ],
        [
          "按场景变化比较",
          "评测把熟悉任务、干扰物、新背景、新环境和新的操作组合拆开，观察换条件后哪些能力保留。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-gr-2.webp",
        "source": "https://arxiv.org/html/2410.06158v1#S1.F1",
        "locator": "图 1",
        "width": 1350,
        "height": 937,
        "caption": "视频预训练及在机器人轨迹上增加动作监督的两个阶段。",
        "alt": "GR-2（ByteDance）。视频预训练及在机器人轨迹上增加动作监督的两个阶段。"
      },
      "diagramCaption": "视频预训练及在机器人轨迹上增加动作监督的两个阶段。",
      "insight": "这项实验把视频规模和实际控制联系起来。要判断陌生环境表现，应读对应泛化分组及失败情况。",
      "source": "https://arxiv.org/html/2410.06158v1",
      "related": [
        [
          "gr-1",
          "GR-1 已在同一模型中预测未来画面和动作。沿着这条路线可以看清 GR-2 扩大视频预训练规模的出发点。"
        ],
        [
          "gr-3",
          "GR-2 借视频学习画面如何变化，GR-3 又加入带人体动作的 VR 记录，可对照两代模型各自获得的运动监督。"
        ]
      ]
    },
    "institution": {
      "names": [
        "字节跳动 Seed"
      ],
      "source": "https://gr2-manipulation.github.io/"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2024,
      "url": "https://arxiv.org/abs/2410.06158",
      "format": "技术报告"
    },
    "tasks": [
      "抓取与放置"
    ]
  },
  {
    "paper": {
      "id": "gr-3",
      "name": "GR-3（ByteDance Seed）",
      "title": "GR-3 Technical Report",
      "year": 2025,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "GR-3 结合图文、人类 VR 操作和真机遥操作数据，在 ByteMini 等平台测试双臂操作与移动。项目展示了整理衣物等长程任务，也单独比较了物体、场景和指令泛化。",
      "method": "把网络图文的语义监督保留在训练中，再用人类轨迹与机器人轨迹让动作专家学习在具体观测下控制双臂。",
      "platform": "字节 ByteMini 双臂移动机器人等",
      "compute": "图文联合训练、人类 VR 轨迹和真实机器人示范。",
      "tasks": "技术报告在真实机器人上与 π0 比较，分别改变物体、环境和指令；长程展示另包括双臂挂衣与移动操作。",
      "result": "报告在多项真机任务中观察到相对 π0 的提升。项目的挂衣视频可查看从拿起衣物到整理的阶段衔接。",
      "paper": "https://arxiv.org/abs/2507.15493",
      "project": "https://seed.bytedance.com/en/GR3/",
      "code": "",
      "brands": [
        "ByteDance（字节跳动）"
      ],
      "resources": []
    },
    "reading": {
      "tldr": "GR-3 结合图文、人类 VR 操作和真机遥操作数据，在 ByteMini 等平台测试双臂操作与移动。项目展示了整理衣物等长程任务，也单独比较了物体、场景和指令泛化。",
      "question": "陌生物体和抽象指令主要考验语义理解，挂衣服还要求移动底盘、双手相互配合。作者让不同来源的数据分别提供语义、运动和控制监督。",
      "methodIntro": "把网络图文的语义监督保留在训练中，再用人类轨迹与机器人轨迹让动作专家学习在具体观测下控制双臂。",
      "nodes": [
        [
          "保留语言与视觉对齐",
          "混合训练图文和动作样本，使策略在看见新物体或抽象指令时仍能利用预训练表征。"
        ],
        [
          "用 VR 补充运动样例",
          "人类示范提供较容易收集的任务运动轨迹。作者研究少量这类数据是否足以适配新的环境与摆放。"
        ],
        [
          "用机器人轨迹校准执行",
          "模仿真机动作使生成轨迹适配双臂或移动底盘。衣物的折叠与悬挂要求模型根据变形后的观测继续决策。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-gr-3.webp",
        "source": "https://arxiv.org/pdf/2507.15493",
        "locator": "作者架构图",
        "width": 1350,
        "height": 306,
        "caption": "作者给出的语言、视觉和动作模型结构。",
        "alt": "GR-3（ByteDance Seed）。作者给出的语言、视觉和动作模型结构。"
      },
      "diagramCaption": "作者给出的语言、视觉和动作模型结构。",
      "insight": "新物体识别和柔性物体控制需要不同能力，单一演示不能代替相同初始条件下的多次比较。",
      "source": "https://arxiv.org/pdf/2507.15493",
      "related": [
        [
          "gr-2",
          "回到上一代的未来画面预测和真机多任务实验，再看引入 VR 与移动平台后，GR-3 的数据和测试怎样变化。"
        ],
        [
          "gr-dexter",
          "两者都靠遥操作补充动作示范。GR-Dexter 将问题收窄到双手手指控制，分别测量新物体和新指令的影响。"
        ],
        [
          "gr-rl",
          "GR-3 用多来源数据扩展技能范围，GR-RL 展示如何筛掉停滞示范、调整采样噪声，让策略学好穿带这一项精细动作。"
        ]
      ]
    },
    "institution": {
      "names": [
        "字节跳动 Seed"
      ],
      "source": "https://seed.bytedance.com/en/GR3/"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2025,
      "url": "https://arxiv.org/abs/2507.15493",
      "format": "技术报告"
    },
    "tasks": [
      "柔性物操作",
      "移动与导航"
    ]
  },
  {
    "paper": {
      "id": "gr-dexter",
      "name": "GR-Dexter",
      "title": "GR-Dexter Technical Report",
      "year": 2025,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "GR-Dexter 将 4B VLA、双手遥操作系统和每只 21 自由度的 ByteDexter V2 联合设计。作者分别测了固定布局、未见物体和未见指令。",
      "method": "模型沿用 GR-3 的混合 Transformer。每次结合语言、相机和机器人状态生成一个动作片段，同时驱动两臂和手指。",
      "platform": "字节 ByteDexter V2 双灵巧手平台",
      "compute": "4B 策略；固定底座双臂配每手 21 自由度的 ByteDexter V2。",
      "tasks": "同域布局比较单用遥操作的 plain-VLA 和完整模型。抓放泛化另对未见物体、未见指令分别算成功率。",
      "result": "熟悉布局的成功率为 96% 和 97%；完整模型在未见物体和未见指令上分别为 85% 和 83%。",
      "paper": "https://arxiv.org/abs/2512.24210",
      "project": "https://byte-dexter.github.io/gr-dexter/",
      "code": "",
      "brands": [
        "ByteDance（字节跳动）"
      ],
      "resources": [],
      "record": "预印本首版于 2025 年 12 月公开，作者项目页提供 2026 年 1 月的技术报告。"
    },
    "reading": {
      "tldr": "GR-Dexter 将 4B VLA、双手遥操作系统和每只 21 自由度的 ByteDexter V2 联合设计。作者分别测了固定布局、未见物体和未见指令。",
      "question": "从夹爪换成五指手后，抓住工具、拇指按开关、另一只手扶住物体都需要精细协调；手指本身还会遮挡目标。怎样为这样高维的动作策略取得可靠示范？",
      "methodIntro": "模型沿用 GR-3 的混合 Transformer。每次结合语言、相机和机器人状态生成一个动作片段，同时驱动两臂和手指。",
      "nodes": [
        [
          "采集高维真机动作",
          "双手遥操作系统将操作者动作映射到真实手部，让训练数据记录实际接触与遮挡。"
        ],
        [
          "筛选跨本体示范",
          "在同一训练配方中混合本机示范、图文及筛选过的其他机器人轨迹；比较去掉跨本体数据后的抓取误差。"
        ],
        [
          "按泛化因素测试",
          "熟悉布局先检查是否损失基本能力，再分别变换物体和语言指令。吸尘器与面包夹展示多指抓握在连续操作中的用途。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-gr-dexter.webp",
        "source": "https://byte-dexter.github.io/gr-dexter/",
        "locator": "作者项目图",
        "width": 500,
        "height": 489,
        "caption": "项目页展示本机遥操作、跨本体动作和视觉语言数据的训练组成。",
        "alt": "GR-Dexter。项目页展示本机遥操作、跨本体动作和视觉语言数据的训练组成。"
      },
      "diagramCaption": "项目页展示本机遥操作、跨本体动作和视觉语言数据的训练组成。",
      "insight": "熟悉布局的两者很接近。跨本体数据的作用应结合泛化测试以及移除该数据的消融一起看。",
      "source": "https://byte-dexter.github.io/gr-dexter/",
      "related": [
        [
          "gr-3",
          "比较双灵巧手与移动双臂平台各自需要怎样的遥操作示范，以及作者如何检验指令跨场景泛化。"
        ],
        [
          "gr-rl",
          "前者从跨本体示范学习手指协调，后者在穿带中按任务反馈改进精细控制，可对照两种处理接触难题的办法。"
        ]
      ]
    },
    "institution": {
      "names": [
        "字节跳动 Seed"
      ],
      "source": "https://byte-dexter.github.io/gr-dexter/"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2025,
      "url": "https://arxiv.org/abs/2512.24210",
      "format": "技术报告"
    },
    "tasks": [
      "抓取与放置",
      "工具与精细操作"
    ]
  },
  {
    "paper": {
      "id": "xiaomi-robotics-0",
      "name": "Xiaomi-Robotics-0",
      "title": "Xiaomi-Robotics-0: An Open-Sourced Vision-Language-Action Model with Real-Time Execution",
      "year": 2026,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "小米把动作预测分成视觉语言表征训练和连续控制训练，再让策略按已执行动作续写轨迹，使双臂能够在推理期间持续工作。",
      "method": "训练时使模型见过一部分已经确定的动作前缀，部署时将它和新的预测片段按实际执行时间对齐。",
      "platform": "双臂操作平台，实测拆解和柔性物体整理",
      "compute": "预训练时图文与机器人轨迹按 1∶6 配比；官方公开推理、后训练代码与检查点。",
      "tasks": "仿真覆盖 LIBERO、CALVIN 与 SimplerEnv。实机使用需要双臂协调的乐高拆解与折叠毛巾任务，另考察连续执行的速度与流畅度。",
      "result": "论文在实机上展示消费级 GPU 的持续执行；图 5 给出时间轴，可以直接查看新动作预测如何避开已经执行的部分。",
      "paper": "https://arxiv.org/abs/2602.12684",
      "project": "https://robotics.xiaomi.com/xiaomi-robotics-0.html",
      "code": "https://github.com/XiaomiRobotics/Xiaomi-Robotics-0",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/XiaomiRobotics/xiaomi-robotics-0"
        }
      ]
    },
    "reading": {
      "tldr": "小米把动作预测分成视觉语言表征训练和连续控制训练，再让策略按已执行动作续写轨迹，使双臂能够在推理期间持续工作。",
      "question": "机器人执行上一段动作时，策略已经在计算下一段。若新轨迹仍从旧的观测时刻起步，两段拼接处就会停顿或跳动。怎样把推理延迟纳入策略训练？",
      "methodIntro": "训练时使模型见过一部分已经确定的动作前缀，部署时将它和新的预测片段按实际执行时间对齐。",
      "nodes": [
        [
          "先让视觉语言主干读懂动作",
          "在图文和机器人轨迹上共同训练 VLM，机器人分支先学习区分候选动作，保留图文语义能力。"
        ],
        [
          "学习连续轨迹",
          "冻结这一阶段得到的 VLM，再训练以其表征为条件的扩散 Transformer，用流匹配生成连续动作块。"
        ],
        [
          "对齐相邻动作块",
          "异步后训练给模型干净的动作前缀和待去噪的后缀。部署时承接当前正在执行的前缀，以观测到的时间差拼接新输出。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-xiaomi-robotics-0.webp",
        "source": "https://arxiv.org/html/2602.12684v2#S2.F3",
        "locator": "图 3",
        "width": 970,
        "height": 460,
        "caption": "从候选动作监督到连续动作生成，再到含已知前缀的异步后训练。",
        "alt": "Xiaomi-Robotics-0。从候选动作监督到连续动作生成，再到含已知前缀的异步后训练。"
      },
      "diagramCaption": "从候选动作监督到连续动作生成，再到含已知前缀的异步后训练。",
      "insight": "任务成功和吞吐量描述不同现象。机器人端有效吞吐还取决于推理与执行的重叠程度、动作时域和控制频率。",
      "source": "https://arxiv.org/html/2602.12684v2",
      "related": [
        [
          "xiaomi-robotics-1",
          "从初代解决相邻动作块衔接的问题，转到 XR-1 如何用大规模 UMI 轨迹和指令对齐扩展模型的任务范围。"
        ]
      ]
    },
    "institution": {
      "names": [
        "小米机器人"
      ],
      "source": "https://robotics.xiaomi.com/xiaomi-robotics-0.html"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2602.12684",
      "format": "技术报告"
    },
    "tasks": [
      "柔性物操作",
      "双臂协作与交接"
    ]
  },
  {
    "paper": {
      "id": "xiaomi-robotics-1",
      "name": "Xiaomi-Robotics-1",
      "title": "Xiaomi-Robotics-1: Scaling Vision-Language-Action Models with over 100K Hours of Real-World Trajectories",
      "year": 2026,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "XR-1 用超过 10 万小时 UMI 真机操作轨迹预训练，再对齐本体与命令式语言。在 RoboCasa365 仿真中成功率为 57.4%，作者另外评估了未见真实环境和少量数据微调。",
      "method": "给短轨迹自动标注前后状态变化，将语言与操作效果配对。后训练再用具体机器人的轨迹校准执行方式。",
      "platform": "真实移动操作平台与 UMI 数据采集设备",
      "compute": "超过 10 万小时 UMI 预训练轨迹；约 1 万小时后训练数据。模型、训练资源和检查点见作者项目。",
      "tasks": "对照不同数据量和模型规模。仿真报告 RoboCasa365 成功率与 RoboDojo 进度分；实机评估未见环境的移动操作和新任务适配。",
      "result": "RoboCasa365 成功率为 57.4%，论文所列此前最好成绩为 46.6%。RoboDojo 平均得分为 20.07，此前对照为 13.07。",
      "paper": "https://arxiv.org/abs/2607.15330",
      "project": "https://robotics.xiaomi.com/xiaomi-robotics-1.html",
      "code": "https://github.com/XiaomiRobotics/Xiaomi-Robotics-1",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/XiaomiRobotics/xiaomi-robotics-1"
        }
      ]
    },
    "reading": {
      "tldr": "XR-1 用超过 10 万小时 UMI 真机操作轨迹预训练，再对齐本体与命令式语言。在 RoboCasa365 仿真中成功率为 57.4%，作者另外评估了未见真实环境和少量数据微调。",
      "question": "拿手持 UMI 采到的动作来自不同的人和场景，执行机器人接收的却是具体关节或末端控制量。作者研究怎样把大规模手持轨迹迁移到移动操作平台。",
      "methodIntro": "给短轨迹自动标注前后状态变化，将语言与操作效果配对。后训练再用具体机器人的轨迹校准执行方式。",
      "nodes": [
        [
          "把状态变化写成监督",
          "自动标注描述人做了什么、场景怎样改变，减少超大规模示范逐段手工写指令的成本。"
        ],
        [
          "用双专家生成动作",
          "VLM 编码图像及指令，动作专家读取观测、语言的缓存表示与机器人状态，通过流匹配输出连续动作片段。"
        ],
        [
          "对齐本体与指令",
          "后训练引入本体动作、人在部署时真正会说的祈使句。作者分别考察直接泛化和少量目标示范微调。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-xiaomi-robotics-1.webp",
        "source": "https://arxiv.org/html/2607.15330v2#S2.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 514,
        "caption": "视觉语言主干向连续动作专家提供观测与指令表征。",
        "alt": "Xiaomi-Robotics-1。视觉语言主干向连续动作专家提供观测与指令表征。"
      },
      "diagramCaption": "视觉语言主干向连续动作专家提供观测与指令表征。",
      "insight": "20.07 是 RoboDojo 的进度分。跨任务适配是否省数据，应看同一真实任务随微调样本量变化的曲线。",
      "source": "https://arxiv.org/html/2607.15330v2",
      "related": [
        [
          "xiaomi-robotics-0",
          "初代直接解释了异步推理时，机械臂已经执行的动作怎样约束下一段轨迹，适合补读两代动作生成器的差异。"
        ],
        [
          "xiaomi-robotics-u0",
          "XR-1 依靠真实 UMI 轨迹预训练。U0 测试的是另一种数据来源，即生成新的操作场景和视频来训练策略。"
        ]
      ]
    },
    "institution": {
      "names": [
        "小米机器人"
      ],
      "source": "https://robotics.xiaomi.com/xiaomi-robotics-1.html"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.15330",
      "format": "技术报告"
    },
    "tasks": [
      "移动与导航",
      "抓取与放置"
    ]
  },
  {
    "paper": {
      "id": "xiaomi-robotics-u0",
      "name": "Xiaomi-Robotics-U0",
      "title": "Xiaomi-Robotics-U0: Unified Embodied Synthesis with World Foundation Model",
      "year": 2026,
      "category": "数据生成",
      "methodFamily": "世界模型与预测规划",
      "methodTopic": "数据生成",
      "summary": "38B 的 U0 将多视角场景、具身迁移和视频预测统一成自回归生成任务。其生成数据用于训练 π0.5 后，论文真机分布外测试的成功率由 36.9% 升至 63.2%。",
      "method": "将视觉内容离散化，使文字、图像与操作过程可以在同一序列中预测。训练从单步编辑扩展到子任务和视觉子目标交织的连续生成。",
      "platform": "下游 π0.5 真实操作平台，多视角机器人场景",
      "compute": "38B 自回归世界模型；项目提供模型和 FlashAR 加速实现。",
      "tasks": "生成本身通过多视角场景、具身迁移及 World Arena 视频任务评估。控制实验固定下游策略，对比加入生成数据前后的分布外成功率。",
      "result": "在论文选取的分布外物理任务上，π0.5 由 36.9% 提高到 63.2%，绝对增加 26.3 个百分点。",
      "paper": "https://arxiv.org/abs/2607.11643",
      "project": "https://robotics.xiaomi.com/xiaomi-robotics-u0.html",
      "code": "https://github.com/XiaomiRobotics/Xiaomi-Robotics-U0",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/XiaomiRobotics/xiaomi-robotics-u0"
        }
      ]
    },
    "reading": {
      "tldr": "38B 的 U0 将多视角场景、具身迁移和视频预测统一成自回归生成任务。其生成数据用于训练 π0.5 后，论文真机分布外测试的成功率由 36.9% 升至 63.2%。",
      "question": "为了让机器人在新厨房里也能工作，需要改变场景，又要维持多个摄像头看见的是同一台机器人、同一次操作。普通图像编辑很难同时满足这两点。",
      "methodIntro": "将视觉内容离散化，使文字、图像与操作过程可以在同一序列中预测。训练从单步编辑扩展到子任务和视觉子目标交织的连续生成。",
      "nodes": [
        [
          "先学习可控编辑",
          "构造不同本体、环境与视角的单步任务。编辑场景时，数据同时约束机器人姿态和操作状态。"
        ],
        [
          "扩展到连续操作",
          "按时间连接子任务、子目标和视频帧；多帧率样本让模型处理不同时间尺度，保留多个视角的几何对应。"
        ],
        [
          "用生成数据训练策略",
          "把生成或迁移后的具身场景加入下游策略训练，通过真实环境中 π0.5 的闭环成功率验证其价值。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-xiaomi-robotics-u0.webp",
        "source": "https://arxiv.org/html/2607.11643v1#S2.F3",
        "locator": "图 3",
        "width": 900,
        "height": 402,
        "caption": "统一词表下的多模态自回归生成与加速推理结构。",
        "alt": "Xiaomi-Robotics-U0。统一词表下的多模态自回归生成与加速推理结构。"
      },
      "diagramCaption": "统一词表下的多模态自回归生成与加速推理结构。",
      "insight": "执行动作的是经过数据增强的 π0.5。U0 的 38B 参数属于生成模型，不能直接代入下游策略的控制延迟。",
      "source": "https://arxiv.org/html/2607.11643v1",
      "related": [
        [
          "pi05",
          "π0.5 是 U0 合成数据实验中的下游策略。先了解它如何从子任务生成连续动作，再读加入合成样本后的真机成功率。"
        ],
        [
          "xiaomi-robotics-1",
          "把 U0 对合成样本在新环境中是否有用的实验，与 XR-1 用真实 UMI 操作轨迹预训练后的迁移实验放在一起读。"
        ]
      ]
    },
    "institution": {
      "names": [
        "小米机器人"
      ],
      "source": "https://robotics.xiaomi.com/xiaomi-robotics-u0.html"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.11643",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "rynn-unify",
      "name": "RynnUnify",
      "title": "RynnUnify: Towards Unified Embodied Brain",
      "year": 2026,
      "category": "预测与动作生成",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "预测与动作生成",
      "summary": "RynnUnify 让 16B 模型交替生成语言和未来画面，再分别扩展为可调用视频预测的推理器和能执行动作的世界动作模型。三个真机任务平均成功率为 46.7%。",
      "method": "自回归语言推理器和整流流视频生成器通过联合注意力交换信息；预测下一段时可同时保留场景参考帧和最近一段运动历史。",
      "platform": "RoboCasa365 仿真和三项真实机器人操作",
      "compute": "16B 统一模型；作者另外发布推理与 RoboCasa WAM 检查点。",
      "tasks": "Rynn-VP 测长程视觉规划，Rynn-GEU 测预见性推理；RoboCasa365 选取 20 个组合任务，另有三项真实操作。",
      "result": "Rynn-VP 总分比 Cosmos 3 Nano 高 9.75 分；有选择地调用预测较直接推理高 6.0 分（Rynn-GEU）。控制扩展在 20 个仿真任务上成功 51.5%，三项真机平均 46.7%。",
      "paper": "https://arxiv.org/abs/2610.32965",
      "project": "https://alibaba-damo-academy.github.io/RynnUnify.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnUnify",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnunify"
        }
      ]
    },
    "reading": {
      "tldr": "RynnUnify 让 16B 模型交替生成语言和未来画面，再分别扩展为可调用视频预测的推理器和能执行动作的世界动作模型。三个真机任务平均成功率为 46.7%。",
      "question": "完成多步任务时，有些决定仅靠当前画面就能做，有些必须先设想打开容器之后会看见什么。模型能否自己选择何时预测视频，再用预测辅助接下来的推理？",
      "methodIntro": "自回归语言推理器和整流流视频生成器通过联合注意力交换信息；预测下一段时可同时保留场景参考帧和最近一段运动历史。",
      "nodes": [
        [
          "保留长程视觉参照",
          "固定场景记忆提供持续的位置和外观线索，短时间前缀延续最近动作，减少连续片段间的状态漂移。"
        ],
        [
          "学会选择何时预测",
          "以强化学习训练推理器，在没有直接观测到中间结果时调用视频预测，再依据估计的后续状态回答问题。"
        ],
        [
          "从预见结果到控制",
          "世界动作扩展把理解和未来预测连接到机器人动作。该扩展单独接受闭环评估，和视觉规划任务共用基础模型。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynn-unify.webp",
        "source": "https://arxiv.org/html/2610.32965v2#S2.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 615,
        "caption": "联合注意力连接推理器和视频生成器，历史记忆支持连续片段。",
        "alt": "RynnUnify。联合注意力连接推理器和视频生成器，历史记忆支持连续片段。"
      },
      "diagramCaption": "联合注意力连接推理器和视频生成器，历史记忆支持连续片段。",
      "insight": "规划分数和行动成功率回答不同问题。实际控制数字来自世界动作扩展，原始理解模型的问答表现单独报告。",
      "source": "https://arxiv.org/html/2610.32965v2",
      "related": [
        [
          "rynnbrain-11",
          "比较两种中间表示。RynnUnify 用预测画面辅助推理，RynnBrain 1.1 则显式给出接触点与三维定位结果。"
        ],
        [
          "rynnvla-002",
          "两项工作都预测动作和未来画面。RynnVLA-002 将两者构造成互逆的训练任务，便于理解 RynnUnify 在此之外引入语言推理的作用。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnUnify.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2610.32965",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "rynnbrain",
      "name": "RynnBrain",
      "title": "RynnBrain: Open Embodied Foundation Models",
      "year": 2026,
      "category": "任务规划",
      "methodFamily": window.LANGUAGE_FAMILY,
      "methodTopic": "场景与空间理解",
      "summary": "RynnBrain 从图像、视频和语言学习定位、物理推理与规划。初代公开了 2B、8B、30B-A3B 三种基础规模，以及面向导航、计划、动作和空间推理的专用分支。",
      "method": "基础模型共享视觉输入与语言解码接口，再通过后训练将能力导向不同输出，使下游任务可以选择所需的接口。",
      "platform": "第一视角理解、空间定位、导航及操作评测",
      "compute": "2B、8B 和 30B-A3B MoE 基础规模，以及 CoP、Nav、Plan、VLA 后训练分支。",
      "tasks": "作者在 20 个具身基准和 8 个通用视觉理解基准上评估，并分别列出导航、计划和 VLA 的下游实验。",
      "result": "原文表 5 比较空间推理，表 6 比较导航，表 8 比较 VLA；可以沿着同一骨干比较不同专用分支。",
      "paper": "https://arxiv.org/abs/2602.14979",
      "project": "https://alibaba-damo-academy.github.io/RynnBrain.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnBrain",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnbrain"
        }
      ]
    },
    "reading": {
      "tldr": "RynnBrain 从图像、视频和语言学习定位、物理推理与规划。初代公开了 2B、8B、30B-A3B 三种基础规模，以及面向导航、计划、动作和空间推理的专用分支。",
      "question": "同一段第一视角视频里，机器人既可能被问到杯子在哪里，也可能需要根据杯子移动过的路径规划下一步。一个基础模型怎样保留空间与时间关系？",
      "methodIntro": "基础模型共享视觉输入与语言解码接口，再通过后训练将能力导向不同输出，使下游任务可以选择所需的接口。",
      "nodes": [
        [
          "编码第一视角观测",
          "输入可为单帧、多视角或视频；训练目标包含物体、地点和沿时间变化的空间参照。"
        ],
        [
          "以坐标支持推理",
          "CoP 分支将空间定位结果放入推理过程，让后续语言判断能引用具体的画面位置。"
        ],
        [
          "按输出适配任务",
          "Nav 面向导航，Plan 生成计划，VLA 接机器人动作。论文针对不同分支设置各自的评测。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnbrain.webp",
        "source": "https://arxiv.org/html/2602.14979v1#S2.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 759,
        "caption": "多种视觉输入共享解码器，再映射到定位、语言和任务输出。",
        "alt": "RynnBrain。多种视觉输入共享解码器，再映射到定位、语言和任务输出。"
      },
      "diagramCaption": "多种视觉输入共享解码器，再映射到定位、语言和任务输出。",
      "insight": "阅读模型卡时要先定位版本和任务后缀。基础模型的空间问答成绩与 VLA 分支部署到机械臂后的效果应各自查阅。",
      "source": "https://arxiv.org/html/2602.14979v1",
      "related": [
        [
          "rynnbrain-11",
          "初代用坐标支撑空间推理，1.1 将接口推进到接触点与三维定位，还给出了统一动作空间的跨平台实验。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnBrain.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2602.14979",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "rynnbrain-11",
      "name": "RynnBrain 1.1",
      "title": "RynnBrain 1.1: Towards More Capable and Generalizable Embodied Foundation Model",
      "year": 2026,
      "category": "任务规划",
      "methodFamily": window.LANGUAGE_FAMILY,
      "methodTopic": "场景与空间理解",
      "summary": "RynnBrain 1.1 在全系列增加接触点预测，2B、9B 另支持原生三维定位。动作分支用统一动作空间在 G1、Astribot S1 与天机–舞肌平台上验证。",
      "method": "视觉语言模型首先学会描述场景几何，再以流匹配训练动作分支，将多相机观测、机器人状态、指令及含噪动作放入同一序列。",
      "platform": "Unitree G1、Astribot S1、天机–舞肌",
      "compute": "2B、9B 与 122B-A10B 三种规模；作者提供权重和使用示例。",
      "tasks": "认知实验以 VSI-Bench、MMSI、RefSpatial-Bench 等比较理解和定位；实机又覆盖全身、双臂和灵巧操作。",
      "result": "作者在三项空间基准上报告 122B-A10B 居所比较模型之首。在真机实验里，用 RynnBrain 初始化策略优于文中 Qwen 初始化对照，联合训练进一步提高报告指标。",
      "paper": "https://arxiv.org/abs/2607.17977",
      "project": "https://alibaba-damo-academy.github.io/RynnBrain",
      "code": "https://github.com/alibaba-damo-academy/RynnBrain",
      "brands": [
        "Unitree（宇树）",
        "Astribot（星尘智能）",
        "Tianji（天机智能）"
      ],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnbrain-11"
        }
      ]
    },
    "reading": {
      "tldr": "RynnBrain 1.1 在全系列增加接触点预测，2B、9B 另支持原生三维定位。动作分支用统一动作空间在 G1、Astribot S1 与天机–舞肌平台上验证。",
      "question": "把物体框出来，距离决定机械臂应该按哪里、从哪个方向接近仍有一步。1.1 将接触点与三维定位直接放进了模型的监督目标。",
      "methodIntro": "视觉语言模型首先学会描述场景几何，再以流匹配训练动作分支，将多相机观测、机器人状态、指令及含噪动作放入同一序列。",
      "nodes": [
        [
          "让几何结果可读",
          "除了文本和区域定位，模型输出点、轨迹、接触信息等，使动作训练前就能监督空间理解。"
        ],
        [
          "让不同本体共享动作接口",
          "把各机器人的自由度放入统一动作空间。训练和推理按本体屏蔽无效维度，保留平台真正能执行的动作。"
        ],
        [
          "从骨干质量追踪实机收益",
          "替换视觉语言初始化，再比较单任务训练与跨任务、跨本体联合训练，观察进度分和整项成功率。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnbrain-11.webp",
        "source": "https://arxiv.org/html/2607.17977v2#S2.F2",
        "locator": "图 2",
        "width": 1070,
        "height": 565,
        "caption": "模型从多种视觉输入生成文本、空间点、轨迹和接触信息。",
        "alt": "RynnBrain 1.1。模型从多种视觉输入生成文本、空间点、轨迹和接触信息。"
      },
      "diagramCaption": "模型从多种视觉输入生成文本、空间点、轨迹和接触信息。",
      "insight": "122B-A10B 的认知基准和真实机器人上的 VLA 比较分别对应不同模型配置；初代模型页可查看接口演进。",
      "source": "https://arxiv.org/html/2607.17977v2",
      "related": [
        [
          "rynnbrain",
          "回看初代定位、规划与动作分支的分工，可以判断 1.1 的提升来自新增几何监督还是动作接口扩展。"
        ],
        [
          "rynn-unify",
          "RynnBrain 1.1 显式输出几何位置，RynnUnify 让模型生成未来画面。两篇并读能看清行动前可以预测哪类信息。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnBrain"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.17977",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "rynnvla-001",
      "name": "RynnVLA-001",
      "title": "RynnVLA-001: Using Human Demonstrations to Improve Robot Manipulation",
      "year": 2025,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "RynnVLA-001 将 1,200 万段第一视角视频用于生成式预训练，随后加入人体关键点轨迹目标，最后用 ActionVAE 压缩动作片段并适配机器人。",
      "method": "三阶段依次缩短视频与动作监督之间的距离，每一阶段增加更贴近实际控制量的信息。",
      "platform": "机器人操作真机和 CALVIN 仿真",
      "compute": "1,200 万段第一视角操作视频；另有带关键点与实际机器人动作的训练阶段。",
      "tasks": "原文表 1 将三项操作逐项列出，表 2 拆分单目标、多目标和干扰设置，表 3、4 在相同下游训练方案下替换预训练初始化。",
      "result": "在抓放积木、草莓和把笔插入笔筒三类任务中，各条件平均成功率为 90.6%，同表 π0 为 70.4%。首次尝试即成功的 SR@1 分别为 56.7% 和 56.3%。",
      "paper": "https://arxiv.org/abs/2509.15212",
      "project": "",
      "code": "https://github.com/alibaba-damo-academy/RynnVLA-001",
      "brands": [],
      "resources": []
    },
    "reading": {
      "tldr": "RynnVLA-001 将 1,200 万段第一视角视频用于生成式预训练，随后加入人体关键点轨迹目标，最后用 ActionVAE 压缩动作片段并适配机器人。",
      "question": "人类操作视频没有机器人关节指令。若预训练只学到画面外观，怎样使这批视频真正为机器人动作学习提供起点？",
      "methodIntro": "三阶段依次缩短视频与动作监督之间的距离，每一阶段增加更贴近实际控制量的信息。",
      "nodes": [
        [
          "从头一帧预测后续画面",
          "给定第一视角起始画面和指令，训练模型生成操作后的场景；这一阶段利用人类示范的规模。"
        ],
        [
          "并行预测关键点轨迹",
          "除了生成 RGB 帧，模型还需追踪身体关键点将怎样移动，使运动方向和时序成为显式监督。"
        ],
        [
          "压缩再解码机器人动作",
          "用轻量 VAE 把连续动作块映射为紧凑表示。下游微调学习预测这些表示，再还原成平台能执行的轨迹。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnvla-001.webp",
        "source": "https://arxiv.org/html/2509.15212v1#S3.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 657,
        "caption": "人类视频生成预训练、轨迹监督和机器人动作微调三个阶段。",
        "alt": "RynnVLA-001。人类视频生成预训练、轨迹监督和机器人动作微调三个阶段。"
      },
      "diagramCaption": "人类视频生成预训练、轨迹监督和机器人动作微调三个阶段。",
      "insight": "多次尝试下的总体成功率优势在首次尝试指标上明显缩小。将原文的 Average 与 SR@1 对照读，能看到重试机会对结果的影响。",
      "source": "https://arxiv.org/html/2509.15212v1",
      "related": [
        [
          "rynnvla-002",
          "001 先学未来画面和人体关键点，再适配机器人动作。002 进一步用动作约束未来画面，把预测关系变成双向。"
        ],
        [
          "gr-2",
          "两篇都利用大规模非机器人视频。可对照 GR-2 的未来帧预训练与 RynnVLA-001 额外引入的人体关键点轨迹。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室"
      ],
      "source": "https://arxiv.org/abs/2509.15212"
    },
    "publication": {
      "status": "已录用",
      "venue": "ICRA",
      "year": 2026,
      "url": "https://lengsicong.github.io/",
      "format": ""
    },
    "tasks": [
      "抓取与放置",
      "插接与装配"
    ]
  },
  {
    "paper": {
      "id": "rynnvla-002",
      "name": "RynnVLA-002",
      "title": "RynnVLA-002: A Unified Vision-Language-Action and World Model",
      "year": 2025,
      "category": "预测与动作生成",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "预测与动作生成",
      "summary": "RynnVLA-002 联合学习从画面选动作、从动作预测未来画面。在论文的无大规模机器人数据预训练设置下，LIBERO 平均成功率为 97.4%，另有 SO100 真机任务。",
      "method": "在同一段轨迹上改变条件和预测目标，使动作任务及世界模型任务都参与共享表征的训练。",
      "platform": "SO100 真实机械臂；LIBERO 仿真",
      "compute": "官方提供 VLA 和动作条件世界模型检查点，二者输入输出不同。",
      "tasks": "LIBERO 的四个套件对应仿真。真机分别要求把积木放入圈内、把草莓放入杯中，各自改变目标数量和干扰物。",
      "result": "积木任务的三个条件依次为 90%、90%、80%；草莓任务依次为 80%、80%、50%。两者的干扰条件差距在汇总平均时容易被掩盖。",
      "paper": "https://arxiv.org/abs/2511.17502",
      "project": "",
      "code": "https://github.com/alibaba-damo-academy/RynnVLA-002",
      "brands": [],
      "resources": []
    },
    "reading": {
      "tldr": "RynnVLA-002 联合学习从画面选动作、从动作预测未来画面。在论文的无大规模机器人数据预训练设置下，LIBERO 平均成功率为 97.4%，另有 SO100 真机任务。",
      "question": "图像到动作和动作到图像是同一段机器人轨迹的两个方向。把两类样本放在同一框架训练，是否能让视觉表征更敏感地捕捉动作后果？",
      "methodIntro": "在同一段轨迹上改变条件和预测目标，使动作任务及世界模型任务都参与共享表征的训练。",
      "nodes": [
        [
          "把动作作为预测目标",
          "给定图像与任务指令，VLA 学习生成后续动作。论文比较离散表示和连续动作读出的差别。"
        ],
        [
          "把动作作为视频条件",
          "反过来，将已知动作与当前视觉一起输入，预测它对下一状态的影响。只学一侧任务的模型构成消融对照。"
        ],
        [
          "按干扰程度拆开测试",
          "在 SO100 上分别测单目标、多目标、带干扰物；相同训练模型会因对象及干扰条件不同产生明显差距。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnvla-002.webp",
        "source": "https://arxiv.org/html/2511.17502v3#S2.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 621,
        "caption": "同一套数据用于 VLA 动作生成和动作条件图像预测。",
        "alt": "RynnVLA-002。同一套数据用于 VLA 动作生成和动作条件图像预测。"
      },
      "diagramCaption": "同一套数据用于 VLA 动作生成和动作条件图像预测。",
      "insight": "报告中的无机器人数据预训练限定的是论文表中的训练口径。SO100 两类操作的泛化幅度需单独读表。",
      "source": "https://arxiv.org/html/2511.17502v3",
      "related": [
        [
          "rynnvla-001",
          "追溯第一代如何从第一视角视频过渡到机器人控制，尤其可比较 ActionVAE 压缩与第二代的双向预测任务。"
        ],
        [
          "rynn-unify",
          "RynnVLA-002 通过双向训练把视频和动作对齐，RynnUnify 则让推理过程决定什么时候调用未来画面预测。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室"
      ],
      "source": "https://arxiv.org/abs/2511.17502"
    },
    "publication": {
      "status": "已录用",
      "venue": "NeurIPS",
      "year": 2026,
      "url": "https://kyonhuang.top/",
      "format": ""
    },
    "tasks": [
      "抓取与放置"
    ]
  },
  {
    "paper": {
      "id": "rynnvla-latent",
      "name": "RynnVLA-Latent",
      "title": "RynnVLA-Latent: Scaling Robotic Manipulation Foundation Models with 3D-Grounded Latent Actions",
      "year": 2026,
      "category": "模型与预训练",
      "methodFamily": "VLA · 视觉语言动作模型",
      "methodTopic": "模型与预训练",
      "summary": "RynnLAM 从画面变化中提取以三维运动为依据的潜在动作。RynnVLA-Latent 用这些标签预训练，再将动作专家适配到真实机器人的控制空间。",
      "method": "关键是从大批没有原生机器人指令的视频构造训练目标，同时压低相机移动、纹理变化等与执行无关的信息。",
      "platform": "Marvin-WUJI 灵巧双臂、Astribot S1 移动操作平台",
      "compute": "约 3.01 万小时异构视频，生成 7.4552 亿个潜在动作描述；公开 2B 与 4B 模型。",
      "tasks": "仿真分别测 LIBERO、LIBERO-Plus、VLABench 和 RoboTwin 2.0。六项实机任务分布在 Marvin-WUJI 与 Astribot S1，涉及放盘、擦拭、取盘等。",
      "result": "4B 策略在 LIBERO 上为 98.8%，未经该变体专门适配在 LIBERO-Plus 上为 84.7%，RoboTwin 2.0 平均 88.6%。实机各任务成绩另列。",
      "paper": "https://arxiv.org/abs/2610.34356",
      "project": "https://alibaba-damo-academy.github.io/RynnVLA-Latent.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnVLA-Latent",
      "brands": [
        "Astribot（星尘智能）"
      ],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnvla-latent"
        }
      ]
    },
    "reading": {
      "tldr": "RynnLAM 从画面变化中提取以三维运动为依据的潜在动作。RynnVLA-Latent 用这些标签预训练，再将动作专家适配到真实机器人的控制空间。",
      "question": "人手、灵巧手和夹爪的控制量不兼容，视频本身有时还跟着相机一起动。能否从这些轨迹中恢复一个三者都用得上的动作学习目标？",
      "methodIntro": "关键是从大批没有原生机器人指令的视频构造训练目标，同时压低相机移动、纹理变化等与执行无关的信息。",
      "nodes": [
        [
          "区分相机运动与操作运动",
          "RynnLAM 联合预测未来特征残差和补偿相机运动后的三维流，使潜变量更能表示手和物体的相对运动。"
        ],
        [
          "将多来源视频转成动作语料",
          "给人类、机器人和仿真视频统一打潜在动作标签；VLA 从多视角画面及语言经流匹配预测一段潜在动作。"
        ],
        [
          "切换到真实动作空间",
          "在目标本体上用带动作标签的示范后训练，让同一套骨干和动作专家输出实际控制量。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnvla-latent.webp",
        "source": "https://arxiv.org/html/2610.34356v2#S3.F4",
        "locator": "图 4",
        "width": 1350,
        "height": 389,
        "caption": "用 RynnLAM 标注视频，再把潜在动作预训练迁移到本体动作空间。",
        "alt": "RynnVLA-Latent。用 RynnLAM 标注视频，再把潜在动作预训练迁移到本体动作空间。"
      },
      "diagramCaption": "用 RynnLAM 标注视频，再把潜在动作预训练迁移到本体动作空间。",
      "insight": "潜在动作降低了预训练对控制标签的要求，部署仍依赖针对目标本体的动作对齐。仿真基准之间的样本和难度也不同。",
      "source": "https://arxiv.org/html/2610.34356v2",
      "related": [
        [
          "rynnworld-latent",
          "同一类三维潜在动作有两种用途。前者借它给人类视频补动作标签，后者把它作为条件生成新的机器人视频。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室",
        "香港具身智能实验室",
        "香港中文大学"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnVLA-Latent.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2610.34356",
      "format": "技术报告"
    },
    "tasks": [
      "工具与精细操作",
      "双臂协作与交接"
    ]
  },
  {
    "paper": {
      "id": "rynnworld-latent",
      "name": "RynnWorld-Latent",
      "title": "RynnWorld-Latent: A Cross-Embodiment World Model Conditioned on Universal Latent Actions",
      "year": 2026,
      "category": "数据生成",
      "methodFamily": "世界模型与预测规划",
      "methodTopic": "数据生成",
      "summary": "RynnWorld-Latent 接收三维潜在动作，生成受控的后续视频。它既能把源视频中的运动转移到新机器人场景，也能在虚拟环境记录遥操作示范。",
      "method": "这一模型与 RynnVLA-Latent 共用 RynnLAM 表示，学习方向相反：给定动作和起始画面，输出动作造成的视觉变化。",
      "platform": "Marvin-WUJI 与 Astribot S1，另有 LIBERO 系列仿真",
      "compute": "23 个数据集，共约 5.535 亿帧；数据来自人类操作、机器人与仿真。",
      "tasks": "作者比较相同起始画面、不同动作指令下的生成，也测真实录制视频的预测误差。下游闭环实验再比较真示范与混合示范训练的策略。",
      "result": "在 Marvin-WUJI 录制视频上，完整模型的 LPIPS 为 0.12，改为纯文本条件后为 0.18；Astribot S1 上分别为 0.34 和 0.40。原文表 4 单列物理任务的成功率。",
      "paper": "https://arxiv.org/abs/2610.36791",
      "project": "https://alibaba-damo-academy.github.io/RynnWorld-Latent.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnWorld-Latent",
      "brands": [
        "Astribot（星尘智能）"
      ],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/Alibaba-DAMO-Academy/RynnWorld-Latent"
        }
      ]
    },
    "reading": {
      "tldr": "RynnWorld-Latent 接收三维潜在动作，生成受控的后续视频。它既能把源视频中的运动转移到新机器人场景，也能在虚拟环境记录遥操作示范。",
      "question": "能否保留人类视频里的动作，同时把初始画面换成目标机器人，让它成为策略可用的机器人示范？核心难点是让生成的视频真正服从动作条件。",
      "methodIntro": "这一模型与 RynnVLA-Latent 共用 RynnLAM 表示，学习方向相反：给定动作和起始画面，输出动作造成的视觉变化。",
      "nodes": [
        [
          "提取运动并编辑首帧",
          "从源视频恢复潜在动作，把第一帧中的手或机器人替换为目标本体，保留要完成的任务关系。"
        ],
        [
          "全局和逐帧注入动作",
          "视频 Transformer 通过全局 token 获取整段动作，再用局部分支将动作与对应时刻的视觉潜变量对齐。"
        ],
        [
          "构造可训练的示范",
          "运动重定向和逆运动学生成伪动作标签；另一条路线直接记录数字遥操作的命令与同步生成的视频。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnworld-latent.webp",
        "source": "https://arxiv.org/html/2610.36791v1#S3.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 753,
        "caption": "从原始视频提取运动、重绘本体并生成带伪动作标签的新轨迹。",
        "alt": "RynnWorld-Latent。从原始视频提取运动、重绘本体并生成带伪动作标签的新轨迹。"
      },
      "diagramCaption": "从原始视频提取运动、重绘本体并生成带伪动作标签的新轨迹。",
      "insight": "较低的 LPIPS 衡量图像接近程度。用同一起点更换动作、再验证用生成数据训练的策略，才涉及可控性和学习价值。",
      "source": "https://arxiv.org/html/2610.36791v1",
      "related": [
        [
          "rynnvla-latent",
          "回看潜在动作如何从相机运动与物体运动中提取，以及把这种表征译成实体机器人控制量还需要什么数据。"
        ],
        [
          "rynnworld-teleop",
          "两者都能生产虚拟示范。对照从源视频提取三维动作，与让操作者实时提供手部骨架两种采集流程。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室",
        "香港具身智能实验室",
        "香港中文大学"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnWorld-Latent.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2610.36791",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "rynnworld-4d",
      "name": "RynnWorld-4D",
      "title": "RynnWorld-4D: 4D Embodied World Models for Robotic Manipulation",
      "year": 2026,
      "category": "预测与动作生成",
      "methodFamily": "WAM · 世界动作模型",
      "methodTopic": "预测与动作生成",
      "summary": "RynnWorld-4D 从一帧 RGB-D 和语言指令，同时预测未来彩色图像、深度与光流。动作头还能直接读取模型内部表征，省去闭环控制时逐步生成视频的开销。",
      "method": "三条扩散分支分别处理外观、几何和运动，通过跨模态注意力和按帧的三维位置编码保持对应。",
      "platform": "真实双臂灵巧操作平台",
      "compute": "Rynn4DDataset 1.0 超过 2.544 亿帧，包含人类第一视角与机器人操作，深度和光流来自伪标注。",
      "tasks": "实机评测针对精度或时间协调要求较高的双臂灵巧操作；消融分别保留 RGB、RGB 与深度、RGB 与光流，比较各组动作执行效果。",
      "result": "作者报告完整模型在真机多项操作中优于单模态对照。原文把视觉预测的质量和动作成功情况分别列出。",
      "paper": "https://arxiv.org/abs/2607.06559",
      "project": "https://alibaba-damo-academy.github.io/RynnWorld-4D.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnWorld-4D",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/Alibaba-DAMO-Academy/RynnWorld-4D"
        }
      ]
    },
    "reading": {
      "tldr": "RynnWorld-4D 从一帧 RGB-D 和语言指令，同时预测未来彩色图像、深度与光流。动作头还能直接读取模型内部表征，省去闭环控制时逐步生成视频的开销。",
      "question": "从单一 RGB 视频推断物体将往哪里走，容易忽略手与物体的前后距离。未来深度和光流若与彩色视频一起预测，是否更利于机器人双手协作？",
      "methodIntro": "三条扩散分支分别处理外观、几何和运动，通过跨模态注意力和按帧的三维位置编码保持对应。",
      "nodes": [
        [
          "构造同步监督",
          "从具身视频生成深度与光流伪标签，与同一时刻的 RGB 帧对齐。这样模型能见到动作中的遮挡与物体位移。"
        ],
        [
          "共同生成三个未来量",
          "统一去噪过程中允许三条分支交互，例如物体外观发生变化时，深度与运动分支也必须给出相容的估计。"
        ],
        [
          "把中间特征交给动作头",
          "逆动力学头在一次前向计算里读取 4D 表征，预测该执行的动作；闭环策略无需先完整采样未来视频。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnworld-4d.webp",
        "source": "https://arxiv.org/html/2607.06559v2#S3.F4",
        "locator": "图 4",
        "width": 759,
        "height": 516,
        "caption": "训练时同步预测外观、深度和光流，执行时由逆动力学头读特征。",
        "alt": "RynnWorld-4D。训练时同步预测外观、深度和光流，执行时由逆动力学头读特征。"
      },
      "diagramCaption": "训练时同步预测外观、深度和光流，执行时由逆动力学头读特征。",
      "insight": "方法有两个出口：三条生成分支用于预测，逆动力学头用于执行。控制时延取决于后者实际走的路径。",
      "source": "https://arxiv.org/html/2607.06559v2",
      "related": [
        [
          "rynnworld-latent",
          "4D 显式预测色彩、深度和光流，Latent 以可迁移的动作编码生成视频。可比较两种表征能支持的下游控制。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室",
        "香港具身智能实验室",
        "香港中文大学"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnWorld-4D.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.06559",
      "format": "技术报告"
    },
    "tasks": []
  },
  {
    "paper": {
      "id": "rynnworld-teleop",
      "name": "RynnWorld-Teleop",
      "title": "RynnWorld-Teleop: An Action-Conditioned World Model for Digital Teleoperation",
      "year": 2026,
      "category": "数据生成",
      "methodFamily": "世界模型与预测规划",
      "methodTopic": "数据生成",
      "summary": "RynnWorld-Teleop 把操作者手部姿态转换为骨架条件，从一张参考图实时生成机器人视角。只用合成示范的 Diffusion Policy 在四项真机任务上平均成功 54.29%。",
      "method": "动作输入和生成视频同步记录；从人到机器人的动作重定向提供策略所需的标签。生成器本身通过真实数据学习机器人外观与运动。",
      "platform": "真实双臂操作，另有数字遥操作生成环境",
      "compute": "生成器域适配含真实机器人视频；交互生成的 40+ FPS 在 H100 上测得。",
      "tasks": "四项真机任务为双物体抓取、推块、双手抬起和盖盒盖，每项连续试验 35 次。表 3 设真示范、合成示范、颜色增强及混合数据对照。",
      "result": "Diffusion Policy 用 300 条合成示范平均为 54.29%，用 300 条真示范为 78.57%，各加 300 条颜色增强或生成示范后分别为 83.57% 和 84.29%。",
      "paper": "https://arxiv.org/abs/2607.06558",
      "project": "https://alibaba-damo-academy.github.io/RynnWorld-Teleop.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnWorld-Teleop",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/Alibaba-DAMO-Academy/RynnWorld-Teleop"
        }
      ]
    },
    "reading": {
      "tldr": "RynnWorld-Teleop 把操作者手部姿态转换为骨架条件，从一张参考图实时生成机器人视角。只用合成示范的 Diffusion Policy 在四项真机任务上平均成功 54.29%。",
      "question": "采一条示范通常需要操作者和机器人同时到场。若人在生成环境里给动作、立即看到动作造成的结果，记录的轨迹能否用于训练物理策略？",
      "methodIntro": "动作输入和生成视频同步记录；从人到机器人的动作重定向提供策略所需的标签。生成器本身通过真实数据学习机器人外观与运动。",
      "nodes": [
        [
          "编码带深度的手骨架",
          "把手部姿态渲染成深度感知的骨架视频，既保留关节走向，也保留靠近或远离相机的信息。"
        ],
        [
          "分阶段学习，再做流式蒸馏",
          "视频扩散 Transformer 先学人类动作，再对齐机器人视角。蒸馏后的因果模型响应持续输入，单张 H100 上作者报告超过 40 FPS。"
        ],
        [
          "记录并重放训练对",
          "同步保存姿态和生成帧，将标签重定向到目标本体，用于行为克隆；最终让训练出的策略在物理机器人上执行。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnworld-teleop.webp",
        "source": "https://arxiv.org/html/2607.06558v3#S3.F3",
        "locator": "图 3",
        "width": 680,
        "height": 217,
        "caption": "骨架条件、分阶段训练和面向交互的流式生成过程。",
        "alt": "RynnWorld-Teleop。骨架条件、分阶段训练和面向交互的流式生成过程。"
      },
      "diagramCaption": "骨架条件、分阶段训练和面向交互的流式生成过程。",
      "insight": "与普通颜色增强对比，四项平均差距为 0.72 个百分点。纯合成下游训练与生成器训练所需的机器人数据是两个不同的数据口径。",
      "source": "https://arxiv.org/html/2607.06558v3",
      "related": [
        [
          "rynnworld-latent",
          "比较两种视频控制信号。Teleop 用操作者当前的手部姿态，Latent 可以复用源视频里的运动并替换机器人场景。"
        ],
        [
          "rynnworld-4d",
          "Teleop 将生成的画面录成训练示范，4D 则让动作头直接读取预测模型的中间特征，展示了视频模型进入策略训练的两种方式。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室",
        "香港具身智能实验室",
        "香港中文大学",
        "蚂蚁集团"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnWorld-Teleop.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2607.06558",
      "format": "技术报告"
    },
    "tasks": [
      "抓取与放置",
      "双臂协作与交接",
      "推移与重排"
    ]
  },
  {
    "paper": {
      "id": "rynnvalue",
      "name": "RynnValue",
      "title": "RynnValue: Scaling Robotic Value Foundation Models with Temporal Distance",
      "year": 2026,
      "category": "策略学习与迁移",
      "methodFamily": window.LANGUAGE_FAMILY,
      "methodTopic": "任务推理与执行评估",
      "summary": "RynnValue 用距离语言目标还需多少时间作为监督，从轨迹时间戳构建价值标签。训练后的模型可用于提供稠密奖励、筛选示范或在推理时引导已有策略。",
      "method": "模型在 RynnBrain 的视觉语言表示上训练两个预测头，估计到达语言子目标还需多久，以及相邻观测之间的进度变化。重采样、打乱顺序和注意力隔离使估计更依赖画面中的任务状态。",
      "platform": "真实双臂任务，含递送、入抽屉与双臂交接等",
      "compute": "超过 7,000 小时异构数据，约 300 万段指令条件片段；公开 4B、8B 及分位数版本。",
      "tasks": "RBM-EVAL-OOD 比较预测与真实排序的 Kendall τa。另在真实操作中分别跑在线 RL、离线 RL、数据筛选及推理引导实验。",
      "result": "域外排序相关为 0.704，偏好监督对照为 0.655。对应文中各自基线，在线 RL 成功率由 52.5% 到 72.5%，离线由 63.8% 到 82.5%。",
      "paper": "https://arxiv.org/abs/2608.09853",
      "project": "https://alibaba-damo-academy.github.io/RynnValue.github.io",
      "code": "https://github.com/alibaba-damo-academy/RynnValue",
      "brands": [],
      "resources": [
        {
          "label": "官方模型权重",
          "url": "https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnvalue"
        }
      ]
    },
    "reading": {
      "tldr": "RynnValue 用距离语言目标还需多少时间作为监督，从轨迹时间戳构建价值标签。训练后的模型可用于提供稠密奖励、筛选示范或在推理时引导已有策略。",
      "question": "抓住了锅铲却把它放回桌面，画面时间往前走，任务进度却倒退了。怎样在没有人工偏好排序的条件下，让价值模型对这类回退也敏感？",
      "methodIntro": "目标量是到给定子目标所需的时间。通过重采样、打乱顺序和注意力隔离，训练抑制简单按帧序或单调进度打分的捷径。",
      "nodes": [
        [
          "从时间戳构造目标",
          "把长示范切成带语言目标的片段，根据帧位置、终点与帧率计算剩余时间，省去逐对标注偏好。"
        ],
        [
          "改变顺序检验进度",
          "随机抽帧、重排时序并隔离价值位置可访问的信息，迫使模型从画面与指令估计状态。"
        ],
        [
          "给策略提供反馈",
          "相邻状态价值差可变成稠密奖励。同一模型还能筛选训练样本，或在推理期为候选动作提供引导。"
        ]
      ],
      "figure": {
        "src": "assets/frameworks/company-labs-rynnvalue.webp",
        "source": "https://arxiv.org/html/2608.09853v2#S3.F2",
        "locator": "图 2",
        "width": 1350,
        "height": 494,
        "caption": "时间距离标签与价值隔离注意力的联合训练。",
        "alt": "RynnValue。时间距离标签与价值隔离注意力的联合训练。"
      },
      "diagramCaption": "时间距离标签与价值隔离注意力的联合训练。",
      "insight": "这两组提升来自不同学习协议。评价价值模型时既要看排序，又要看把评分接入策略后能否提高整项任务成功率。",
      "source": "https://arxiv.org/html/2608.09853v2",
      "related": [
        [
          "rynn-unify",
          "设想未来与评价进度是两个问题。RynnUnify 生成候选未来画面，RynnValue 用当前状态离语言目标的时间距离来评分。"
        ],
        [
          "hil-serl",
          "HIL-SERL 让人接管即将失败的动作，并把纠正放入经验池。可对照 RynnValue 利用轨迹进度给策略提供反馈的做法。"
        ]
      ]
    },
    "institution": {
      "names": [
        "阿里巴巴达摩院",
        "湖畔实验室"
      ],
      "source": "https://alibaba-damo-academy.github.io/RynnValue.github.io"
    },
    "publication": {
      "status": "预印本",
      "venue": "arXiv",
      "year": 2026,
      "url": "https://arxiv.org/abs/2608.09853",
      "format": "技术报告"
    },
    "tasks": [
      "抓取与放置",
      "双臂协作与交接"
    ]
  }
]);
