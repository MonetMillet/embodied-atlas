(() => {
  'use strict';
  // Survey records keep the primary catalogue ID shared by the index, articles and demo links.
  const records = {
  "amp1": {
    "aliases": [
      "AMP1"
    ],
    "interface": "通过 Python 读取相机、发送带时间戳的末端路点和夹爪指令；辅助配置还能调用自动抓放。",
    "update": "主体实验冻结底座。练习分支跨回合保留程序和笔记。",
    "models": "训练：零样本主配置不做机器人训练、不用示范。推理：比较 13 个开闭源模型；RoboLab 公开最优配置为 Gemini 4 Argon，实机报告用 Claude Opus 5.5 high；小型开权重包括 Qwen3.6-35B-A3B、Qwen3.8-27B。",
    "data": "RoboLab-120 每项十个回合，主模型 1,200 次试验；另评 CaP-Gym 和 RoboDojo。真实机器人有三个机器人实例，12 项任务共 108 次，覆盖多配置。",
    "protocol": "论文 RoboLab-120 的 Gemini 4 Argon 成功率为 85.6%；同文真实机器人 Opus 5.5 为 104/108。持久记忆的另组实验有练习回合。",
    "training": "零样本主协议没有任务训练。",
    "inference": "闭源模型用 API；两款 Qwen 自托管用 H100，其他开放模型用 B200。仿真和工具节点 8×H100，真机工作站 2×RTX Pro 6000，总卡时未披露。",
    "reportedCost": "RoboLab-120 全回合中，Opus 5.5 平均约 1.39 美元/回合。附录 S7 按当时目录价分开计算输入、缓存读写及含思考的输出，不含软件和硬件执行成本。",
    "arxiv": "2611.09892",
    "doi": "10.48550/arXiv.2611.09892",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.09892v4"
      ],
      [
        "作者代码",
        "https://github.com/apple-aiml-research/ml-amp"
      ]
    ],
    "entry": {
      "name": "AMP1",
      "title": "On Agentic Manipulation Policies",
      "year": 2026,
      "category": "跨模型的直接操控与辅助原语对照",
      "summary": "通过 Python 读取相机、发送带时间戳的末端路点和夹爪指令；辅助配置还能调用自动抓放。",
      "method": "基本版暴露相机、代码、带时间的末端路点与夹爪。辅助版在相同模型和感知上加入自动 pick/place。较弱底座经辅助更强，四个原基础配置较强的模型则下降。另有在训练布局实践、把笔记和代码跨回合保留的扩展。",
      "platform": "RoboLab-120、CaP-Gym、RoboDojo 与三套真机",
      "question": "自动抓放原语对不同能力的模型是否都有帮助？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.09892"
      },
      "institutions": [
        "Apple"
      ],
      "institutionSource": "https://arxiv.org/html/2611.09892v4",
      "code": "https://github.com/apple-aiml-research/ml-amp",
      "project": "https://apple-aiml-research.github.io/ml-amp/"
    }
  },
  "auriga": {
    "aliases": [
      "Auriga"
    ],
    "interface": "发出工具请求或多步 Python 程序，在执行前检查轨迹预演，再把同一条轨迹交给受监控的控制器。",
    "update": "每次尝试更新任务假设、测量记录和程序；底座权重冻结。",
    "models": "训练：面向未见任务的冻结模型，不用特定任务策略或跨尝试技能微调。推理：主体为 gpt-6-astra，high。据原文，与 RoboProbe 是同模型但推理强度不同（后者 medium）。",
    "data": "RoboDojo 多种子官方提交，成本表统计 6,299 个可评分回合。另一组禁用或保留运动预演/证据记录的消融按作者选的子集，授权范围与完整评测分别披露。",
    "protocol": "表 4 五维平均 Score 64.00，成功率 57.74%；同文列出 RoboProbe 28.97/22.48%。来自两个系统的同型号底座对照，有不同运行循环与推理设置。",
    "training": "冻结高层，未训练任务策略。",
    "inference": "高层使用远程 VLM；仿真卡型和卡时未披露。表 11 平均每回合 18.8 分钟，其中包含机器人运动与模型等待。",
    "reportedCost": "表 11 每回合平均 47.5 次模型调用、5.63M 输入 token（85.4% 缓存命中）、18.3k 输出 token。仅报告用量。",
    "arxiv": "2611.01112",
    "doi": "10.48550/arXiv.2611.01112",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.01112"
      ],
      [
        "作者项目与补充材料",
        "https://auriga.stelledge.com/"
      ]
    ],
    "entry": {
      "name": "Auriga",
      "title": "Auriga Technical Report: A Task-Agnostic Agent Harness for Zero-Shot Embodied Manipulation",
      "year": 2026,
      "category": "动作预演、证据记录与物理执行准入",
      "summary": "发出工具请求或多步 Python 程序，在执行前检查轨迹预演，再把同一条轨迹交给受监控的控制器。",
      "method": "模型先提交任务计划、未决问题和关键假设。几何工具给出带可靠度的测量；模型预演路径，随后由同一执行入口执行缓存轨迹，每阶段按声明容差检查，偏离即停止并回传证据。记忆仅供当前回合复查，程序也需经相同入口执行。",
      "platform": "RoboDojo、RoboCasa365 仿真",
      "question": "已经能给出正确计划的模型，为什么仍会在动作落地时失败？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.01112"
      },
      "institutions": [
        "StellarEdge AI"
      ],
      "institutionSource": "https://arxiv.org/pdf/2611.01112",
      "project": "https://auriga.stelledge.com/"
    }
  },
  "justrua": {
    "aliases": [
      "JustRUA"
    ],
    "interface": "从局部历史和几何证据生成绝对末端位置与夹爪命令，在限定的运动步数后重新观察。",
    "update": "改变上下文、计算工具和动作时域，控制器与语言模型均保持冻结。",
    "models": "训练：不更新机器人策略，也不训练新的高层模型。推理：GPT-6 Astra medium 驱动模拟机器人；离线行为计数另用 GPT-6.1 Sol 审阅视频和日志。深度为预训练视觉模块从 RGB 的预测。",
    "data": "42 个 RoboDojo 任务；固定评测集 111 个仿真回合，首轮每项一个布局共 42 回合，用于行为及费用分析。另有模拟器真深度、示范和技能库变体，各自信息权限不同。",
    "protocol": "表 1 中 111 回合的官方 L3 子集 Score 为 29.7，保留历史并限制每段运动后为 38.0，完整设置为 50.3、成功率 43.3%。其中官方 L3 的分类成功率沿用完整评测，不能把其分项都解释成当前子集结果。",
    "training": "不训练机器人策略或新高层模型。",
    "inference": "Astra 远程推理；深度估计和仿真的本地卡型及卡时未披露。",
    "reportedCost": "首轮 42 回合按可缓存输入全部命中折算，完整设置均值下界为 12.53 美元/回合，只有完整历史时为 3.76 美元/回合。主结果分母为另一个 111 回合评测集。",
    "arxiv": "2611.16009",
    "doi": "10.48550/arXiv.2611.16009",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.16009"
      ],
      [
        "作者项目与补充材料",
        "https://zefanw.github.io/JustRUA/"
      ]
    ],
    "entry": {
      "name": "JustRUA",
      "title": "JustRUA: A Controlled Study of GPT-6 Robot-Use Agents",
      "year": 2026,
      "category": "直接位姿接口的受控消融",
      "summary": "从局部历史和几何证据生成绝对末端位置与夹爪命令，在限定的运动步数后重新观察。",
      "method": "在 RoboProbe L3 上逐次改变上下文、运动时长、几何证据与计算工具。模型先写绝对末端目标，一次运动至多 20 个控制步，下一次观测即可纠偏。夹爪状态摘要、RGB 预测深度及像素到坐标的计算使抓放目标更明确。最后一项同时取消模型决策上限。",
      "platform": "RoboDojo 仿真",
      "question": "保持模型固定时，动作执行多长、模型看到什么，会怎样改变零样本控制？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.16009"
      },
      "institutions": [
        "清华大学",
        "华中科技大学",
        "北京大学",
        "面壁智能",
        "腾讯"
      ],
      "institutionSource": "https://arxiv.org/html/2611.16009",
      "code": "https://github.com/ZefanW/JustRUA",
      "project": "https://zefanw.github.io/JustRUA/"
    }
  },
  "reins": {
    "aliases": [
      "Reins"
    ],
    "interface": "双臂共享 18 种工具。执行模型编排带条件的运动链，独立的视觉旁白持续观察。",
    "update": "当前回合根据旁白和执行回执更新动作计划；无任务专用参数更新。",
    "models": "训练：主体为零样本，未用任务专用机器人训练；数字孪生用于后续策略学习的设想与现有评测分开。推理：GPT-6.1 Sol（Ultrafast）、GPT-6 Astra、Claude Opus 5.5，均 high；对照旁白使用同型号实例。感知工具包括在 RGB-D 上运行的 SAM 3。",
    "data": "两只 6 自由度 AirBot Play，头部和两腕 RGB-D，五种实机任务为找杯中隐藏物、开关抽屉、叠毛巾、叠衬衫、清扫。每个测试条件 5 次，人工判定成功；抽屉与清扫指令附带抓取/姿态提示。",
    "protocol": "Sol 五任务共 22/25 成功。找杯任务为 Sol 完整 5/5、去旁白 2/5、去整个 harness 0/5；完整 Astra 4/5、Opus 2/5。各底座并未都覆盖五任务，旁白延时与服务 tier 同时影响动态任务。",
    "training": "主协议不做任务专用训练。",
    "inference": "闭源 VLM 使用远程服务；视觉旁白每秒采一帧。Sol 超快档返回需 1–6 秒，标准 Astra / Opus 需 3–40 秒；本地 SAM 3 卡型未披露。",
    "reportedCost": "原论文 PDF 图 2 按每个条件 5 回合报均值。Sol 完整条件每回合约：找杯 1.40、抽屉 4.87、毛巾 4.83、衬衫 15.51、清扫 8.23 美元。找杯去旁白 0.76、去整个 harness 2.66 美元/回合。附录 A 另报告不保留稳定缓存前缀时 actor 单次调用由 0.24 升至 0.85 美元。",
    "arxiv": "2611.16632",
    "doi": "10.48550/arXiv.2611.16632",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/pdf/2611.16632"
      ],
      [
        "作者项目与补充材料",
        "https://reins-robot.github.io/"
      ]
    ],
    "entry": {
      "name": "Reins",
      "title": "Reins: Frontier Multimodal Models Driving Real Robot Arms on Long-Horizon Tasks, Zero-Shot",
      "year": 2026,
      "category": "双臂实机的动作执行模型与异步视觉旁白",
      "summary": "双臂共享 18 种工具。执行模型编排带条件的运动链，独立的视觉旁白持续观察。",
      "method": "两只手臂共享 18 个感知与动作工具。执行模型可将若干运动串成有条件的动作链，任一步未达到接触或夹持条件就停下。相同底座的第二实例作为旁白，在执行模型思考和手臂运动时持续查看相机，把变化随下次调用结果返回。场景还可重建为仿真孪生。",
      "platform": "双 AirBot Play、头部及腕部 RGB-D",
      "question": "机械臂运动的时候，让另一个模型持续看场景，能否及时发现执行偏差？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.16632"
      },
      "institutions": [
        "麻省理工学院",
        "哈佛大学"
      ],
      "institutionSource": "https://arxiv.org/pdf/2611.16632",
      "brands": [
        "AIRBOT"
      ],
      "workTasks": [
        "铰接物操作",
        "柔性物操作",
        "工具与精细操作"
      ],
      "project": "https://reins-robot.github.io/"
    }
  },
  "roboprobe": {
    "aliases": [
      "RoboProbe L3",
      "L3 Inspect EEF",
      "RoboProbe",
      "RoboProbe / L3 Inspect EEF"
    ],
    "interface": "L3 Inspect EEF 每轮发送一个末端或夹爪请求，根据头部与腕部 RGB、本体状态继续决策。",
    "update": "零样本评测固定模型参数，按回合维护图像与文字历史。",
    "models": "训练：本研究未对模型做机器人后训练。推理：GPT-6 Astra、GPT-5.5、DeepSeek-Flash 在同一接口下运行，统一 medium 推理强度。DeepSeek 一行发表时以 deepseek-flash 标识，后来更新的在线别名不等同于论文采样快照。",
    "data": "主表为零样本；另设单条示范、交互历史实验。42 个 RoboDojo 仿真任务，每模型一个评测种子；Astra 与 GPT-5.5 各 2,100 回合，DeepSeek 420 回合。",
    "protocol": "表 1 的五维宏平均 Score / 成功率为 Astra 28.97 / 22.48%、GPT-5.5 1.13 / 0.88%、DeepSeek 2.99 / 1.92%。Astra 的逐回合总体成功计数为 472/2,100。",
    "training": "无机器人后训练。",
    "inference": "远程模型驱动非学习控制器；仿真硬件与服务端卡时未披露。",
    "reportedCost": "每回合最多 100 次模型调用。原文未报告全组实际 token 与金额。",
    "arxiv": "2609.24170",
    "doi": "10.48550/arXiv.2609.24170",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2609.24170v2"
      ],
      [
        "作者代码",
        "https://github.com/RoboProbe/RoboProbe"
      ]
    ],
    "entry": {
      "name": "RoboProbe",
      "title": "An Unexpected Robot Policy: Early Evaluations of GPT-6 Astra on RoboDojo and Beyond",
      "year": 2026,
      "category": "冻结模型直接输出末端位姿",
      "summary": "L3 Inspect EEF 每轮发送一个末端或夹爪请求，根据头部与腕部 RGB、本体状态继续决策。",
      "method": "比较不同动作接口。L3 由模型查看头部及腕部 RGB、读取本体状态，一轮发出一个末端或夹爪请求。非学习式运动规划与控制器执行并返回状态。保留最近两次观测图像，较旧历史用文本表示。作者另检验镜像相机、动作符号反转等扰动。",
      "platform": "RoboDojo 仿真",
      "question": "通用多模态模型在直接控制末端时，能从连续反馈中完成哪些操作？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2609.24170"
      },
      "institutions": [
        "RoboProbe",
        "RoboDojo",
        "香港大学",
        "清华大学",
        "加州大学伯克利分校",
        "普林斯顿大学",
        "麻省理工学院",
        "北京大学"
      ],
      "institutionSource": "https://arxiv.org/html/2609.24170v2",
      "code": "https://github.com/RoboProbe/RoboProbe",
      "project": "https://robodojo-benchmark.com/report/gpt-6-astra-eval"
    }
  },
  "acap": {
    "aliases": [
      "ACAP"
    ],
    "interface": "多个编程 Agent 分别控制不同运动组，主控根据任务耦合程度发出程序、委派或回收控制。",
    "update": "每个回合构建成员程序和通信上下文，每个新任务重新开始。",
    "models": "训练：冻结现有通用模型，各回合独立开启会话，不继承旧任务程序。推理：GPT-6 Astra，主控及单 Agent 基线 xhigh、成员 medium。与固定委派的比较保持角色推理档位相同；与单 Agent 的比较同时改变并行方式和成员推理强度。",
    "data": "Galaxea R1 Pro 与四套 AgileX PiPER/PiPER-X 配置，25 个任务/平台组合共 72 条覆盖试验；另在六任务上三种策略各做五次，共 90 次复测。发布的 162 条真机轨迹含感知、程序、消息和动作结果。",
    "protocol": "覆盖试验按任务均衡的用时指标比单 Agent 减少 28.2%，八个协作设置中 ACAP 比固定委派平均用时均更低。90 条复测的截断用时减少 29.4%。首组对未完成设置至少 30 分钟惩罚，复测则在 30 分钟截断。",
    "training": "不训练控制或编程模型。",
    "inference": "主控和成员异步访问 Astra。论文记录端到端墙钟时间，包含推理、等待、运动和恢复，未给服务端卡时。",
    "reportedCost": "论文公布分钟计的完成用时；异步的主控和成员各自发出请求，未披露完整 token 与货币金额。",
    "arxiv": "2611.31205",
    "doi": "10.48550/arXiv.2611.31205",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.31205"
      ]
    ],
    "entry": {
      "name": "ACAP",
      "title": "ACAP: Asynchronous Coding Agents for Efficient Robot Control",
      "year": 2026,
      "category": "异步编程 Agent 控制不同运动组",
      "summary": "多个编程 Agent 分别控制不同运动组，主控根据任务耦合程度发出程序、委派或回收控制。",
      "method": "每只机械臂或身体运动组各有持久的成员 Agent，各自读状态、写程序并执行。主 Agent 与协调角色共用会话，允许在手臂独立工作时并行，在任务耦合时临时收回控制；另设固定委派对照，使协调权的影响可观察。",
      "platform": "Galaxea R1 Pro、AgileX PiPER / PiPER-X",
      "question": "双臂何时可以独立并行，何时需要主控重新同步？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.31205"
      },
      "institutions": [
        "南洋理工大学",
        "牛津大学",
        "ACE Robotics"
      ],
      "institutionSource": "https://arxiv.org/html/2611.31205",
      "brands": [
        "Galaxea（星海图）",
        "AgileX（松灵）"
      ],
      "project": "https://projects.zxhezexin.com/acap"
    }
  },
  "agp": {
    "aliases": [
      "Agent as Policy",
      "AGP"
    ],
    "interface": "用相机、几何计算和 Python 程序控制机器人，根据物理反馈修订指令。",
    "update": "主配置改写程序及跨尝试经验；独立蒸馏分支更新学生语言参数，冻结视觉编码器。",
    "models": "冻结主配置是 Codex + GPT-6 Astra high；另测 Claude 等。推理还测试本地 Qwen3.8-Flash-Next。学生 Qwen3.6-35B-A3B 的 SFT 教师为 Astra，更新语言参数、冻结视觉编码器。",
    "teacher": "Astra 生成仿真成功轨迹，用于监督 Qwen3.6-35B-A3B；视觉编码器冻结。",
    "data": "机器人实验覆盖装配、搭积木、掷物及折叠等 8 个设置。蒸馏从 LIBERO 系列、RoboTwin、VLA-Arena、RoboCasa 的训练分割收集 5,658 条 Astra 成功轨迹；公开数据卡另标出采集与评测轨迹。",
    "protocol": "主真机实验八个配置中七个成功率 ≥80%。表 4 基座 Qwen3.6→学生在 VLA-Arena 为 0.8%→57.5%，RoboTwin 为 8.3%→62.3%；原生 Qwen3.8-Flash-Next 为 33.7%、48.0%。后者在单项真机四物装盒完成 5/5。",
    "training": "蒸馏分支采用 Slime，batch 64、上下文长至 65,536 token，取第 175 步检查点；训练卡型与时长未披露。",
    "inference": "Astra 使用托管服务，本地 Qwen 以 BF16 推理；未给卡型。",
    "reportedCost": "表 2 仅统计成功尝试。Astra high 双件装配 5/5、平均 3.30M token 和 4.47 美元/成功回合；表 1 的顺序折毛巾 5/5、平均 50.8 分钟和 24.14 美元/成功回合。表 5 四物装盒的 Astra 为 2.49 美元。",
    "arxiv": "2609.12541",
    "doi": "10.48550/arXiv.2609.12541",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2609.12541"
      ],
      [
        "作者公开的蒸馏数据",
        "https://huggingface.co/datasets/Agent-as-Policy/agent-as-policy-sim"
      ]
    ]
  },
  "cap-x": {
    "aliases": [
      "CaP-X",
      "CaP-Agent0",
      "CaP-RL",
      "CaP-Gym",
      "CaP-X / CaP-Agent0 / CaP-RL"
    ],
    "interface": "CaP-Agent0 写和调试操作代码，CaP-Gym 执行代码并返回图像、状态或奖励。",
    "update": "Agent0 修订代码和技能库；CaP-RL 用可验证仿真奖励对编程模型做 GRPO。",
    "models": "评测 12 款；包括 Gemini 3 Pro、GPT-5.2、Claude Opus 4.5、Qwen3-235B 等。RL 分支使用 Qwen2.5-Coder-7B-Instruct。",
    "data": "CaP-Agent0 冻结模型。CaP-RL 在举方块、叠方块、擦拭三任务从当前模型在线采程序，使用 S1 特权状态及仿真可验证奖励，GRPO 每任务 50 轮。",
    "protocol": "CaP-Bench 7 项、CaP-Bench++、LIBERO-PRO/BEHAVIOR 子集、Franka 和 AgiBot G1；RL 单臂真机每任务 25 次。",
    "training": "CaP-RL 用 Qwen2.5-Coder-7B 分任务做 GRPO，每任务 50 轮；总卡时未披露。",
    "inference": "代码生成、并行仿真与工具各有开销；核心仿真评测为每任务 100 次。",
    "reportedCost": "后续 RATs 附录在同一协议下测得 CaP-Agent0 约 1.6M token/任务（最多 10 轮）。CaP-X 原研究未披露统一账单或额外 RL 费用。",
    "arxiv": "2603.22435",
    "doi": "10.48550/arXiv.2603.22435",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2603.22435"
      ],
      [
        "CaP-Agent0 对照用量 · RATs 附录",
        "https://arxiv.org/html/2606.19419"
      ]
    ],
    "entry": {
      "name": "CaP-X",
      "title": "CaP-X: A Framework for Benchmarking and Improving Coding Agents for Robot Manipulation",
      "year": 2026,
      "category": "代码环境与可验证奖励的 RL 分支",
      "summary": "CaP-Agent0 写和调试操作代码，CaP-Gym 执行代码并返回图像、状态或奖励。",
      "method": "CaP-Agent0 写代码、比较操作前后的图像、修订程序和技能库；同一套 CaP-Gym 还能评估语言模型生成的程序，按执行奖励训练写代码的模型。",
      "platform": "CaP-Gym、LIBERO-PRO、Franka、AgiBot G1",
      "question": "同一套执行接口能否既衡量编程 Agent 的操作能力，又训练更小的代码策略？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2603.22435"
      },
      "institutions": [
        "加州大学伯克利分校",
        "NVIDIA",
        "斯坦福大学",
        "卡内基梅隆大学"
      ],
      "institutionSource": "https://arxiv.org/html/2603.22435",
      "brands": [
        "Franka Robotics",
        "AgiBot（智元）"
      ],
      "workTasks": [
        "抓取与放置",
        "堆叠与整理"
      ],
      "project": "https://capgym.github.io"
    }
  },
  "code-as-policies": {
    "aliases": [
      "Code as Policies"
    ],
    "interface": "生成调用感知、几何和控制 API 的 Python 策略，可以递归生成子函数。",
    "update": "生成或补全程序；语言模型与复用的机器人组件在实验中固定。",
    "models": "主模型 OpenAI Codex code-davinci-002。",
    "data": "无该实验的 LLM 微调；提示包含接口签名与手写输入/程序示例；感知和控制复用既有组件。",
    "protocol": "模拟桌面、实机桌面、白板绘图及移动操作；另有通用代码生成测试。",
    "training": "复用现有语言、感知和控制模型，无本任务微调。",
    "inference": "Codex 远程生成程序，本地执行感知和运动；卡型和总卡时未披露。",
    "reportedCost": "论文未披露历史 Codex 调用费用或完整程序生成用量。",
    "arxiv": "2209.07753",
    "doi": "10.48550/arXiv.2209.07753",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/abs/2209.07753"
      ],
      [
        "作者项目与补充材料",
        "https://code-as-policies.github.io/"
      ]
    ]
  },
  "openrua": {
    "aliases": [
      "OpenRUA",
      "OpenRUA (Chu et al.)"
    ],
    "interface": "在原生 ROS 2 工作空间读取相机、深度和文档，编写、调试并运行机器人客户端。",
    "update": "依据传感和运行反馈修改工作目录中的代码；没有目标任务微调。",
    "models": "训练：无机器人演示或任务微调，主策略冻结。推理：主配置为 Claude Code + Claude Opus 5；同一原生接口也评测 Codex + GPT-6 Astra，以及其他 Claude 模型及推理强度。",
    "data": "CaP-Bench 700 与 LIBERO-PRO 800 个仿真回合，合计 1,500 个供行为审计；另评 RoboCasa365。费用分析单选 LIBERO-PRO 的 LIBERO-10、200 回合/配置。",
    "protocol": "主配置在 CaP-Bench 与 LIBERO-PRO 分别为 99.0%、87.0%。有 752/1,500（50.13%）回合执行了由实时传感观测改变后续动作、循环或分支的自产程序。",
    "training": "无机器人演示训练或目标任务微调。",
    "inference": "通过 CLI 和订阅使用远程模型；未给仿真的全部 GPU 资源。",
    "reportedCost": "附录 F 表 11 把订阅用量按 2026-09-20 的分模型目录价折算。LIBERO-10 共 200 回合，Opus 5 high 平均 13.70 美元/回合；将包含失败在内的总支出除以成功数得 18.90 美元/成功。",
    "arxiv": "2610.02459",
    "doi": "10.48550/arXiv.2610.02459",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.02459"
      ]
    ],
    "entry": {
      "name": "OpenRUA",
      "title": "OpenRUA: Robot-Use Agents Are Zero-Shot Visuomotor Policies",
      "year": 2026,
      "category": "以原生 ROS 2 工作空间为操作接口",
      "summary": "在原生 ROS 2 工作空间读取相机、深度和文档，编写、调试并运行机器人客户端。",
      "method": "给 coding agent 原生工作目录、相机、深度、机器人文档与 ROS 2 接口。Agent 可把图像保存为文件，生成、调试运动客户端或把力反馈写入接触控制循环。轨迹审计区分只读取传感器与真正用观测调整动作。",
      "platform": "CaP-Bench、LIBERO-PRO、RoboCasa365 仿真",
      "question": "把真实机器人中间件开放给通用编程模型，它能否从反馈中建立闭环策略？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2610.02459"
      },
      "institutions": [
        "伦敦大学学院",
        "卡内基梅隆大学"
      ],
      "institutionSource": "https://arxiv.org/html/2610.02459",
      "code": "https://github.com/terminalworld/OpenRUA"
    }
  },
  "ora": {
    "aliases": [
      "ORA",
      "FastRUA",
      "ORA / FastRUA"
    ],
    "interface": "直接调用感知、抓取和运动规划工具，或执行组合多个动作与分支的 Python 程序。",
    "update": "零样本主系统保持模型参数固定，更新会话内程序与动作。另行接入已有模型权重做接口比较。",
    "models": "训练：v0.1 主表为预训练 DeepSeek-V4.1-Flash 零样本执行；另把 Qwen3.8-27B 和外部 PEAR 训练权重放进同一 ORA 系统作比较。推理：默认可调用 DeepSeek 官方 API，也支持自托管。",
    "data": "11 月 v0.1：LIBERO-Pro 800、RoboTwin 235、RoboLab 500、RoboDojo 198。10 月预览版另有 126 回合 RoboDojo 成本样本，与 11 月样本不可连算。",
    "protocol": "v0.1 在同批 RoboDojo 198 个案例中，计入超出原物理步数的成功为 39.9%，限步内 10.6%。RoboLab 的 500 个案例两种口径为 79.2%、67.0%。这组是仿真，另测 PEAR 权重也属于 ORA 的仿真系统测试。",
    "training": "v0.1 零样本主结果使用既有模型；对照还接入外部训练的 PEAR 权重。",
    "inference": "官方单机指南要求一张显存至少 32 GB 的 NVIDIA GPU 运行仿真及工具；整套大模型推理资源未披露。",
    "reportedCost": "10 月预览版另有 126 个 RoboDojo 回合。作者据请求长度重建缓存命中并按错峰目录价折算，中位 0.35、均值 0.39 美元/回合；全部开销除以成功数为 2.73 美元/成功。不含仿真、GPU 和 11 月 v0.1 主表。",
    "links": [
      [
        "报告与执行协议",
        "https://github.com/fast-rua/ORA"
      ],
      [
        "预览版成本附录",
        "https://freemty.github.io/ora/appendix/"
      ]
    ]
  },
  "pyrua-lean": {
    "aliases": [
      "PyRUA-Lean"
    ],
    "interface": "一个 Python cell 可以读取图像、组合工具、分支和重试，形成局部动作闭环。",
    "update": "主体的接口消融冻结模型；独立分支用 GRPO 更新 4B 编程策略的全部参数。",
    "models": "推理主比较用 GPT-6 Astra，Codex 作为运行时。后训练分支以 Qwen3.5-4B 基础权重直接做全参数 GRPO，训练用自有 Agent 循环、冻结 VLA 与 SAM 3；无监督热身、无教师轨迹。",
    "teacher": "4B 分支直接在线 GRPO，无教师演示或监督热身。",
    "data": "主接口实验在 LIBERO-PRO、RoboTwin 2.0、RoboCasa365 的 700 个模拟实例。GRPO 用 45 个 LIBERO-PRO 实例，每轮 16 个初态 ×8 次，30 轮共 3,840 回合；另有 655 个未训练实例。",
    "protocol": "700 实例的逐项调用与代码执行成功率分别 63.1%、71.7%。Qwen 4B 在 655 个未训练实例由 18.8% 至 44.1%。RGB-only RoboDojo 主体的首个自测种子为 42 任务、2,100 回合。",
    "training": "4B 全参数 GRPO 用单节点 8 张 GPU、约 12 小时，卡型未披露。",
    "inference": "主体 Astra 远程推理；VLA、SAM 3、仿真的额外卡时未分项。",
    "reportedCost": "表 2 仅在两配置均成功的相同实例统计：每回合平均调用 17.0→8.7，输入 788k→276k，按目录价 1.63→0.74 美元。另在 2,100 个 RoboDojo 全回合平均调用 25.7 次，750k 输入、9.0k 输出，按作者网关约 2.4 美元/回合，约 5,100 美元/种子。",
    "derivedCost": "按训练配置计算，8 张 GPU × 约 12 小时 ≈ 96 GPU 小时；未包含可单列的仿真及旁路视觉、VLA 服务。",
    "arxiv": "2610.01939",
    "doi": "10.48550/arXiv.2610.01939",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.01939"
      ],
      [
        "作者 RoboDojo 协议",
        "https://dagroup-pku.github.io/PyRUA-Lean/docs/robots/robodojo/"
      ]
    ]
  },
  "uni-robot-agent": {
    "aliases": [
      "uni-robot-agent",
      "OpenRUA (Yuan et al.)",
      "Unified Robot Agent"
    ],
    "interface": "调用跨平台相机、三角测量、移动、技能及结束判定工具，执行期间可异步规划。",
    "update": "高层权重冻结；每轮根据实际位移、误差和停止原因修订决策。",
    "models": "训练：主体为现成模型零样本，无额外机器人 SFT/RL。推理：Qwen3.8-Flash-Next、DeepSeek-V4.1-Flash 和 GPT-6 Astra；GLM-5.3-Flash 等列入探索性小样本评估。Astra 也参与一部分离线失败标注。",
    "data": "主配置每模型在 RoboDojo 42 任务测 252 回合；另做 Qwen 有深度的 2,700 回合布局抽样稳定性实验。真机 19 任务，用 D405 传感器深度。",
    "protocol": "同一 harness 无仿真真值深度：Qwen 31.39 Score /25.00% SR，DeepSeek 27.11/21.39%，GPT-6 Astra 51.90/46.67%。同一 Qwen 换 RoboProbe 为 1.90/0.83%。真机 Qwen 为加权总分 53.50/100。",
    "training": "主协议不做机器人 SFT 或 RL。",
    "inference": "通过远程模型服务执行；未披露服务端卡型与总卡时。异步效率来自有完整日志的实机流水线。",
    "reportedCost": "252 个回合按历史目录价回放，Qwen 1.09 美元/回合（37.67M tokens/回合），DeepSeek 0.94（48.76M tokens/回合），Astra 21.29（16.78M tokens/回合）。含可还原用量的重试，缺失 usage 的请求未估价；附录 C 的国内服务商价目归档于 2026-10-22 至 23。",
    "arxiv": "2611.01560",
    "doi": "10.48550/arXiv.2611.01560",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.01560"
      ],
      [
        "作者项目与补充材料",
        "https://openrua.ai/uni-robot-agent"
      ]
    ],
    "entry": {
      "name": "uni-robot-agent",
      "title": "Democratizing Robot-Use Agents: A Unified Harness with Open Models",
      "year": 2026,
      "category": "开放模型的跨平台共享工具",
      "summary": "调用跨平台相机、三角测量、移动、技能及结束判定工具，执行期间可异步规划。",
      "method": "将相机与多视角三角测量、运动、技能、结束判定做成跨环境工具。移动指令会报告实际位移误差和停止原因；后台任务与资源队列使独立推理与物理执行可重叠。仿真主条件允许 RGB、标定及本体观测，屏蔽真值深度与任务成功反馈。",
      "platform": "RoboDojo 仿真、配备 D405 的真机",
      "question": "共享同一套机器人接口，开放权重与闭源模型的零样本表现有何差异？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.01560"
      },
      "institutions": [
        "清华大学",
        "加州大学伯克利分校"
      ],
      "institutionSource": "https://arxiv.org/html/2611.01560",
      "project": "https://openrua.ai/uni-robot-agent"
    }
  },
  "astranomy": {
    "aliases": [
      "Astranomy"
    ],
    "interface": "同一模型可直接输出动作块、用工具编程，或监督 WAM 提案并改写末端目标。",
    "update": "冻结 Astra；WAM 提案来自在 DROID 上适配的既有策略。运行中更新会话或单次提案。",
    "models": "训练：研究中的 Astra 冻结；协调配置引入在 DROID 上微调过的 Cosmos3-Nano-Policy 作为 WAM 提案器。推理：三配置主要均为 GPT-6 Astra medium，Agentic 与 Orchestrated 使用 Codex。",
    "data": "同一套 RoboLab-120 每任务 5 个固定种子，共 600 回合/主配置；模拟器推理时暂停，控制频率 15 Hz。部分消融在 30 任务子集，不能与完整评测拼接。",
    "protocol": "RoboLab-120 成功率，直接 66.3%、编程 Agent 74.8%、协调 66.5%；提出可编辑动作提案在该协议下没有达到 Agentic 的观测均值。",
    "training": "Astra 冻结，WAM 复用在 DROID 上适配的 Cosmos3-Nano-Policy。",
    "inference": "NVIDIA L40S 运行仿真；Astra 远程推理，Direct 平均每次 18.56 秒，等待时暂停模拟器。",
    "reportedCost": "§4.2 以成功回合为分母，按发布时价格折算。直接策略为 160k token/1.96 美元，编程 Agent 为 30.9M/36.40 美元，协调配置为 11.0M/17.72 美元。三项均未摊入失败回合支出。",
    "links": [
      [
        "报告与执行协议",
        "https://research.nvidia.com/labs/srl/projects/astranomy/"
      ]
    ],
    "entry": {
      "name": "Astranomy",
      "title": "Astranomy: An Empirical Study of GPT-6 Astra as a native robot policy",
      "year": 2026,
      "category": "同一语言模型作为直接策略、编程 Agent 或动作监督器",
      "summary": "同一模型可直接输出动作块、用工具编程，或监督 WAM 提案并改写末端目标。",
      "method": "直接策略无上下文历史，按当前观测输出动作块；Agentic 配置保留会话并使用工具；Orchestrated 配置让 Astra 接受、缩短或修改另一模型的 15 步提案，也可改发末端目标。作者拆解动作表示、历史与几何反馈。",
      "platform": "RoboLab-120 仿真",
      "question": "同一个推理模型用作直接策略、编程智能体和动作监督器时，成功率与费用如何变化？",
      "publication": {
        "status": "已录用",
        "venue": "CoRL LBR",
        "year": 2026,
        "format": "Late Breaking Results",
        "url": "https://research.nvidia.com/labs/srl/projects/astranomy/"
      },
      "institutions": [
        "NVIDIA"
      ],
      "institutionSource": "https://research.nvidia.com/labs/srl/projects/astranomy/"
    }
  },
  "gemini-robotics-15": {
    "aliases": [
      "Gemini Robotics 1.5"
    ],
    "interface": "具身推理模型分解任务、调用工具；VLA 将语言子目标转成跨本体连续动作。",
    "update": "ER 与 VLA 分别接受具身推理、动作学习训练；部署时依据反馈修改计划。",
    "models": "Gemini Robotics-ER 1.5 与 Gemini Robotics 1.5 VLA。",
    "data": "属于自研基础模型训练。VLA 使用跨机器人操作数据与动作迁移，ER 接受具身推理训练；完整数据集清单及单任务样本数未披露。",
    "protocol": "技术报告 §5 的实机长程系统实验与多个机器人平台，另有独立评测 ER 的空间推理项目。",
    "training": "训练跨本体 VLA 与具身推理模型，技术报告未给联合训练卡时。",
    "inference": "ER 与私有 VLA 分别运行，未披露整条实机指令的 token 和卡时。",
    "reportedCost": "报告未公布 ER 与 VLA 联合运行的每任务金额。",
    "links": [
      [
        "报告与执行协议",
        "https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-1-5-Tech-Report.pdf"
      ]
    ]
  },
  "gemini-robotics-er-2": {
    "aliases": [
      "Gemini Robotics-ER 2",
      "Gemini Robotics ER 2 Preview",
      "Gemini Robotics ER 2"
    ],
    "interface": "用函数调用调度机器人技能与 VLA，可以异步协调多台机器人。",
    "update": "具身推理模型经过基础训练；在线阶段更新任务分配与下一步工具调用。",
    "models": "Gemini Robotics ER 2 Preview；机器人或 VLA 作为执行工具。",
    "data": "提供具身推理服务。公开模型页未披露可据以重训的完整数据配方，也未披露对应任务的定制 SFT 样本。",
    "protocol": "官方模型页比较空间感知、具身推理、机器人视频及 controlling real VLA 条目；后者 ER 2 为 60.0%，ER 1.6 为 48.6%。",
    "training": "公开模型页未披露基础训练硬件与卡时。",
    "inference": "托管的 ER 2 与机器人执行器分别消耗资源；逐回合的实际调用用量未披露。",
    "reportedCost": "官方 2026 年 12 月标准 API 目录价为每百万输入 token 1 美元、每百万输出 token 5 美元（含思考）。无逐任务实测用量或实付金额。",
    "links": [
      [
        "报告与执行协议",
        "https://deepmind.google/models/gemini-robotics/embodied-reasoning/"
      ],
      [
        "官方 API 目录价",
        "https://ai.google.dev/gemini-api/docs/pricing"
      ]
    ],
    "entry": {
      "name": "Gemini Robotics ER 2",
      "title": "Gemini Robotics ER 2",
      "year": 2026,
      "category": "跨机器人协调和异步具身推理",
      "summary": "用函数调用调度机器人技能与 VLA，可以异步协调多台机器人。",
      "method": "ER 模型在机器人执行中继续规划，通过函数接口编排现有技能和 VLA；可在多个机器人之间分配子任务。",
      "platform": "官方具身评测与真机 VLA 控制",
      "question": "独立的具身推理模型能否在多个执行器间分配任务，并跟踪物理执行进度？",
      "publication": {
        "status": "技术发布",
        "venue": "Google DeepMind",
        "year": 2026,
        "format": "官方模型发布",
        "url": "https://deepmind.google/models/gemini-robotics/embodied-reasoning/"
      },
      "institutions": [
        "Google DeepMind"
      ],
      "institutionSource": "https://deepmind.google/models/gemini-robotics/embodied-reasoning/",
      "sources": [
        "企业模型"
      ]
    }
  },
  "harness-vla": {
    "aliases": [
      "RPent",
      "Harness VLA",
      "Harness VLA / RPent"
    ],
    "interface": "在解析运动和带终止条件的 VLA 技能之间切换，将目标物体绑定到当前 RGB-D 观测。",
    "update": "语言模型和 VLA 检查点固定；探索阶段建立任务记忆，部署期间更新物体绑定与阶段状态。",
    "models": "Codex / GPT-5.5、Opus 4.7、GPT-6 Astra 等在线规划；Flash 配置含 Molmo2，局部执行可用冻结 π0.5。",
    "data": "高层无任务微调；任务与通用记忆源于之前的探索和反馈。低层使用已有检查点；RoboCasa365 用 seed 0 形成记忆，另取 5 个种子测试。",
    "protocol": "LIBERO-Pro、RoboCasa365、RoboTwin C2R 及双 Franka 真机；RoboCasa365 为 50 项、250 回合。",
    "training": "探索布局上建立记忆，执行使用冻结 VLA 检查点。",
    "inference": "LIBERO-Pro 中，高推理 Codex 与 Flash 平均为 529.23 和 56.17 秒/回合，均含工具与等待。",
    "reportedCost": "未披露记忆构建、在线高层规划和本地 VLA 推理的联合账单。",
    "arxiv": "2607.08448",
    "doi": "10.48550/arXiv.2607.08448",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2607.08448"
      ],
      [
        "作者项目与补充材料",
        "https://rpent.readthedocs.io/en/latest/rst_source/resources/harnessvla.html"
      ]
    ]
  },
  "inner-monologue": {
    "aliases": [
      "Inner Monologue"
    ],
    "interface": "把场景描述、对象清单和上一技能成败写回提示，规划器据此选择下一步技能。",
    "update": "每步更新语言上下文；预训练规划器及独立学习的底层技能保持固定。",
    "models": "桌面配置用 InstructGPT，移动厨房用 PaLM 540B；底层桌面抓放和厨房技能不同。",
    "data": "高层采用示例提示。仿真桌面抓放策略用 2 万条预收集演示；厨房技能复用约 6.8 万遥操作示范及 1.2 万成功自主轨迹。",
    "protocol": "仿真桌面、真实桌面及真实移动操作厨房；分别注入执行失败和场景扰动。",
    "training": "桌面与厨房技能独立学习；高层无任务微调，未披露完整训练卡时。",
    "inference": "语言推理、技能策略、视觉与部分人工反馈分别运行，未给端到端卡时。",
    "reportedCost": "未披露逐轮 token、历史模型费率或人工反馈用时。",
    "arxiv": "2207.05608",
    "links": [
      [
        "论文与执行协议",
        "https://proceedings.mlr.press/v205/huang23c.html"
      ],
      [
        "作者补充材料",
        "https://proceedings.mlr.press/v205/huang23c/huang23c-supp.pdf"
      ]
    ],
    "entry": {
      "name": "Inner Monologue",
      "title": "Inner Monologue: Embodied Reasoning through Planning with Language Models",
      "year": 2022,
      "category": "执行反馈与重新规划",
      "summary": "把场景描述、对象清单和上一技能成败写回提示，规划器据此选择下一步技能。",
      "method": "把已见物体、上一技能的成败及场景进度写回上下文，规划器可更正指令、重试或切换技能。不同配置使用人工、检测器或脚本反馈。",
      "platform": "仿真与真机桌面、移动操作厨房",
      "question": "将执行成败和场景反馈说给语言模型后，它还能否从旧计划中恢复？",
      "publication": {
        "status": "已发表",
        "venue": "CoRL",
        "year": 2022,
        "format": "会议论文",
        "url": "https://proceedings.mlr.press/v205/huang23c.html",
        "note": "CoRL 2022 会议论文，PMLR 第 205 卷于 2023 年出版。"
      },
      "institutions": [
        "Robotics at Google"
      ],
      "institutionSource": "https://innermonologue.github.io/",
      "brands": [
        "Google / Everyday Robots"
      ],
      "workTasks": [
        "抓取与放置",
        "移动操作"
      ],
      "project": "https://innermonologue.github.io/"
    }
  },
  "moma-llm": {
    "aliases": [
      "MoMa-LLM"
    ],
    "interface": "用房间、家具和物体组成的动态图生成寻找、导航、开门或开容器等动作。",
    "update": "随观测更新场景图与任务计划，两个语言模型保持冻结。",
    "models": "gpt-4-1106-preview 负责高层推理，gpt-3.5-turbo-1106 为房间分类。",
    "data": "使用预训练模型和既有运动模块，按场景在线构图；未做目标任务 LLM 微调。",
    "protocol": "iGibson 中的 Fetch 移动操作与真机交互式物体搜索。",
    "training": "使用预训练语言模型和既有运动模块。",
    "inference": "高层规划和房间分类调用两个不同的 GPT 端点，未披露各自完整 token 用量。",
    "reportedCost": "论文包含两个历史模型端点，但缺少按端点拆分的完整 token 与金额。",
    "arxiv": "2403.08605",
    "doi": "10.1109/LRA.2024.3441495",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2403.08605"
      ]
    ],
    "entry": {
      "name": "MoMa-LLM",
      "title": "Language-Grounded Dynamic Scene Graphs for Interactive Object Search with Mobile Manipulation",
      "year": 2024,
      "category": "移动操作与场景图规划",
      "summary": "用房间、家具和物体组成的动态图生成寻找、导航、开门或开容器等动作。",
      "method": "将观测累积成房间、家具和物体的动态图。LLM 读图的文本表示，决定去哪里、开哪个容器、再找什么；新观测会改变图和动作。",
      "platform": "iGibson Fetch 仿真与移动操作真机",
      "question": "机器人如何利用新发现的房间和容器逐步缩小物体搜索范围？",
      "publication": {
        "status": "已发表",
        "venue": "IEEE RA-L",
        "year": 2024,
        "format": "期刊论文",
        "url": "https://doi.org/10.1109/LRA.2024.3441495"
      },
      "institutions": [
        "弗赖堡大学",
        "丰田欧洲"
      ],
      "institutionSource": "https://arxiv.org/html/2403.08605",
      "project": "http://moma-llm.cs.uni-freiburg.de"
    }
  },
  "roboharness-zero": {
    "aliases": [
      "RoboHarness-Zero"
    ],
    "interface": "冻结的 VLA 默认执行；VLM 检测停滞后改指令，必要时用短程运动原语接管。",
    "update": "单独校准技能时长，在当前回合更新子阶段和恢复动作，VLA 与 VLM 均保持冻结。",
    "models": "训练：本文不更新 VLA 或 VLM 的权重。推理主组合为 GPT-6 Astra xhigh 监督 Xiaomi-Robotics-1；另测 GPT-6.1 Sol medium。跨策略测试包括冻结的 RLDX-1、WorldDreamer、GR00T N1.5、π₀.₅。",
    "data": "RoboCasa365 主表 50 任务 ×4 场景，共 200 个配对回合；另用每策略 65 个原子任务 ×15，共 975 条单独 rollout 做校准。72 条开发回合中有 10 条与评测初态及相机完全一致，论文另报剔除结果。",
    "protocol": "Xiaomi 单独 115/200（57.5%），加 Astra 141/200（70.5%），救回原先失败 37/85，同时损失原先成功的 11 次；加 Sol 为 126/200（63.0%）。剔除重叠的 10 条后为 108/190 对 134/190。",
    "training": "VLA 与 VLM 均冻结；每种执行策略另用 975 条回合校准。",
    "inference": "Xiaomi 以 20 Hz 执行每块 16 步的动作；平均回合墙钟时间约 87% 用于等待 VLM。两端合计卡时未披露。",
    "reportedCost": "Xiaomi 配置每回合约 71 次 VLM 请求；替换为 GR00T 或 π₀.₅ 后分别约 98 和 162 次。未披露可换算货币金额的完整输入、输出与缓存数据。",
    "arxiv": "2611.30550",
    "doi": "10.48550/arXiv.2611.30550",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.30550"
      ]
    ],
    "entry": {
      "name": "RoboHarness-Zero",
      "title": "Body and Soul: Decoupling Robotic Brain and Policy with RoboHarness-Zero",
      "year": 2026,
      "category": "监控冻结 VLA 并在停滞时接管",
      "summary": "冻结的 VLA 默认执行；VLM 检测停滞后改指令，必要时用短程运动原语接管。",
      "method": "默认让冻结 VLA 自行执行整条指令，VLM 根据当前任务子阶段判断是否停滞。先改写指令并交还给 VLA；仍失败时用通用动作原语短时接管，完成局部恢复后再交回。不同 VLA 使用同一套监督规则和单独测量的技能耗时配置。",
      "platform": "RoboCasa365 仿真",
      "question": "怎样让监督器只在基础策略遇到困难时接管，并衡量误干预的代价？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.30550"
      },
      "institutions": [
        "Polyadic Research Group",
        "香港中文大学（深圳）",
        "香港科技大学",
        "NVIDIA",
        "小红书 Dots Studio"
      ],
      "institutionSource": "https://arxiv.org/html/2611.30550",
      "code": "https://github.com/polyadic-research/roboharness0",
      "project": "https://odessey159.github.io/roboharness-zero/"
    }
  },
  "robotuse": {
    "aliases": [
      "RobotUse"
    ],
    "interface": "主 Agent 选择子目标；子 Agent 预览和修订抓取位姿，再调用感知与运动规划。",
    "update": "分层上下文只传回结果与约束；独立开发分支用失败轨迹修订跨回合操作手册。",
    "models": "训练：主体无 VLM 权重更新。推理：RoboLab 主实验为 Gemini 3.8 Flash；作者项目页的 RoboDojo 配对成本曲线为 Gemini 4 Carbon。感知及运动规划在本地执行。",
    "data": "RoboLab 40 个任务、3 个种子，共 120 回合/系统。playbook 修订另在开发目录多轮进行，有访问同一任务目录的经验；成本曲线另用 50 个配对 RoboDojo 回合。",
    "protocol": "RoboLab：RobotUse 54/120，CaP-X 46/120。相同模型、工具的单 Agent 为 40.8%，分层为 45.0%。RoboDojo 在每回合上限 0.75 美元时分层接口与直接 EEF 成功率分别为 46% 和 6%；1 美元上限时为 54% 和 22%。",
    "training": "不训练 VLM；跨回合修订操作手册的试验另计开发计算。",
    "inference": "RoboLab 中 RobotUse 平均每回合用时 1,880.51 秒，论文 API 成本排除本地感知与 GPU。",
    "reportedCost": "RoboLab 主实验共 120 回合，Gemini 3.8 Flash 平均 0.5110 美元、596.8k token、41.6 次调用/回合。同工具单 Agent 为 1.221 美元/回合。表 7 的 1.1984 美元/成功由三次运行分别求总支出与成功数之比后取平均。",
    "arxiv": "2610.04929",
    "doi": "10.48550/arXiv.2610.04929",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.04929"
      ],
      [
        "作者项目与补充材料",
        "https://robotuse-team.github.io/"
      ]
    ],
    "entry": {
      "name": "RobotUse",
      "title": "RobotUse: Allocating Computation, Context, and Decisions",
      "year": 2026,
      "category": "分层 Agent 与可修改的抓取几何",
      "summary": "主 Agent 选择子目标；子 Agent 预览和修订抓取位姿，再调用感知与运动规划。",
      "method": "主 Agent 选择子目标；子 Agent 依据视觉候选选择目标和抓取位姿、预览三维姿态、微调方向后执行。子任务结束后只回传结果和未解约束；跨回合 playbook 可通过对失败轨迹的复盘修订。不同实验分别考察动作粒度、上下文分工与跨回合修订。",
      "platform": "RoboLab、RoboDojo 仿真",
      "question": "高层目标、几何选择与执行反馈如何分工，才能用更少的上下文完成同一任务？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2610.04929"
      },
      "institutions": [
        "韩国科学技术院",
        "首尔大学"
      ],
      "institutionSource": "https://arxiv.org/html/2610.04929",
      "project": "https://robotuse-team.github.io/"
    }
  },
  "palm-saycan": {
    "aliases": [
      "PaLM-SayCan",
      "SayCan"
    ],
    "interface": "将语言模型给出的技能偏好与技能价值函数估计的可执行概率相乘，选一项技能执行。",
    "update": "高层语言模型以提示推理，底层技能策略和可供性价值函数单独训练。",
    "models": "PaLM 540B；底层技能策略与价值函数独立学习。",
    "data": "高层靠提示；Google 自有移动机械臂 10 台、11 个月采集约 6.8 万示范，另纳入约 1.2 万条筛选的自主成功轨迹。",
    "protocol": "真实办公室厨房，7 类共 101 条指令。",
    "training": "价值函数与技能策略使用真实机器人数据学习；未披露整项增量卡时。",
    "inference": "使用私有 PaLM 540B 及技能执行器；未披露每条指令语言 token。",
    "reportedCost": "报告未披露内部模型按指令的推理用量和费率，实机采集与技能训练的完整费用也未分项。",
    "arxiv": "2204.01691",
    "links": [
      [
        "论文与执行协议",
        "https://proceedings.mlr.press/v205/ichter23a.html"
      ],
      [
        "Google 研究发布",
        "https://research.google/blog/towards-helpful-robots-grounding-language-in-robotic-affordances/"
      ]
    ]
  },
  "skillharness": {
    "aliases": [
      "SkillHarness"
    ],
    "interface": "云端提出导航子目标或运动技能，机端按视觉事件和地形几何校验后切换控制器。",
    "update": "低层技能固定，开发日志用于修订与回放验证切换规则。",
    "models": "训练：独立训练的运动技能在对比中保持冻结，用执行日志离线修订并回放验证规则。推理：本地 Gemma 4-E2B 判断事件，云端 DeepSeek V4.1 Flash 非思考模式出提案。Qwen3.5-0.8B 仅参加 18 张开发图的机端选型。",
    "data": "Isaac Sim 消融每设置 50 条随机五段路线；真机每种地形数量各 10 次，还有五种技能组合下的结构化/非结构化路线。5 条仿真失败记录用于实机前修订规则。Guard/Gap 的参考观测保持分别另做 10 次真机测试。",
    "protocol": "同平台仿真预执行校验开启后为 45/50，对照 12/50。实机在 2、3、4、5 类地形四组中，开启校验均为 10/10，去掉校验分别 5/10、1/10、0/10、0/10。另表中的 MGDP、REAL 是模拟对照，不能直接解释成同平台收益。",
    "training": "五项运动技能独立训练后固定；五条仿真失败记录用于修订规则。",
    "inference": "机端 Gemma 和云端 DeepSeek 分工。18 张开发图上的 Gemma 中位延时 1.289 秒，Qwen 对照为 1.035 秒。",
    "reportedCost": "作者以 10,000 个未缓存输入 token 和 100 个输出 token 为一次示例请求，估计 DeepSeek 0.00234 美元、GPT-6.1 Sol 0.021 美元。两项均为单请求目录价情景，不含整条路线的实际云端调用或机端推理。",
    "arxiv": "2611.32186",
    "doi": "10.48550/arXiv.2611.32186",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.32186"
      ]
    ],
    "entry": {
      "name": "SkillHarness",
      "title": "SkillHarness: Execution-Aware Coordination with Plug-and-Play Skills for Long-Horizon Traversal",
      "year": 2026,
      "category": "足式机器人分阶段选择、校验与切换动作技能",
      "summary": "云端提出导航子目标或运动技能，机端按视觉事件和地形几何校验后切换控制器。",
      "method": "导航和五项独立技能共享明确的切换契约。机端视觉触发器决定继续移动、请求云端规划或在条件允许时暂停。云端提出子目标或技能；执行前再对当前几何、当前运动阶段及动作权限进行校验，过时提案可能被拒绝。机端低层控制持续运行。",
      "platform": "Isaac Sim、足式机器人多地形穿越",
      "question": "收到远端技能指令时，机器人该怎样判断它在当前身体状态下是否仍可执行？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.32186"
      },
      "institutions": [
        "复旦大学",
        "联想集团",
        "南洋理工大学",
        "上海交通大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.32186"
    }
  },
  "the-harness": {
    "aliases": [
      "The Harness"
    ],
    "interface": "语言模型生成编排感知、运动和冻结 VLA 的程序，并注册每个控制周期检查的事件条件。",
    "update": "在线构建程序与事件响应；高层模型和底层检查点保持固定。",
    "models": "所有语言角色均为 DeepSeek-V4.1-Flash；学习技能为公开 Simate-beta。",
    "data": "复用冻结检查点；同一冻结配置评估各任务，无该测试的新 LLM 微调。",
    "protocol": "RoboDojo 仿真表中 seed 0，成绩为 39.59 Score、33.54% 成功率；每回合约 3.3 次模型调用。",
    "training": "复用冻结的模型与技能检查点。",
    "inference": "事件守卫按本地控制时钟运行，语言服务低频调用，单回合平均约 3.3 次。",
    "reportedCost": "作者报告语言模型部分约 0.006 美元/回合；不含本地 VLA 推理和仿真器。",
    "links": [
      [
        "报告与执行协议",
        "https://web.eecs.umich.edu/~stellayu/publication/doc/2026harnessCoRLL.pdf"
      ],
      [
        "作者项目与补充材料",
        "https://web.eecs.umich.edu/~stellayu/publication/2026harnessCoRLL.html"
      ]
    ],
    "entry": {
      "name": "The Harness",
      "title": "The Harness: One Agent Harness for Anything that Acts",
      "year": 2026,
      "category": "按事件调用规划器的分层执行",
      "summary": "语言模型生成编排感知、运动和冻结 VLA 的程序，并注册每个控制周期检查的事件条件。",
      "method": "Agent 以代码编排感知、运动、冻结 VLA，还能写每控制周期检查的 guard。接触、停滞等事件在本地处理，必要时交回高层。",
      "platform": "RoboDojo 仿真",
      "question": "怎样把快速接触反馈留给本地程序，把需要推理的异常交给高层模型？",
      "publication": {
        "status": "已录用",
        "venue": "CoRL LBR",
        "year": 2026,
        "format": "Late Breaking Results",
        "url": "https://web.eecs.umich.edu/~stellayu/publication/2026harnessCoRLL.html"
      },
      "institutions": [
        "密歇根大学",
        "南洋理工大学",
        "洛桑联邦理工学院",
        "普林斯顿大学",
        "弗吉尼亚大学",
        "LMMs-Lab"
      ],
      "institutionSource": "https://web.eecs.umich.edu/~stellayu/publication/doc/2026harnessCoRLL.pdf",
      "project": "https://web.eecs.umich.edu/~stellayu/publication/2026harnessCoRLL.html"
    }
  },
  "aspire": {
    "aliases": [
      "ASPIRE"
    ],
    "interface": "生成、执行和修复技能程序，搜索候选代码路径，把验证通过的技能交给执行引擎。",
    "update": "更新技能代码与修复经验；主配置无需微调语言模型。",
    "models": "Claude Opus 5.5 是强配置；另测试不同能力的代码模型。",
    "data": "从练习环境及实机执行生成轨迹，验证成功的修复进入技能库；主实验更新代码，无需机器人 SFT 训练 LLM。",
    "protocol": "80 项 LIBERO-Pro、RoboSuite、BEHAVIOR-1K 子任务；真机机器人编程、魔方操作。",
    "training": "开发时反复运行仿真、验证修复后的程序；未给各平台的总卡时。",
    "inference": "不同基准分别评测冻结程序、在线按反馈生成代码和真机执行。",
    "reportedCost": "后续 RALLY 附录 B.4.1 表 20 汇总 ASPIRE（Claude Opus 5.5）在 LIBERO-Pro 的开发阶段 API 成本，列为 14.96 美元/任务。全部平台的总费用未披露。",
    "arxiv": "2607.00272",
    "doi": "10.48550/arXiv.2607.00272",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/abs/2607.00272"
      ],
      [
        "ASPIRE 开发费用 · RALLY 汇总表",
        "https://arxiv.org/html/2611.37676#A2.T20"
      ]
    ]
  },
  "dynaharness": {
    "aliases": [
      "DynaHarness"
    ],
    "interface": "慢层 VLM 出语义决定，快层根据触发条件、约束和恢复规则调用解析技能或 VLA。",
    "update": "主要通过失败归因与成对回放更新执行配置；学习型快层为单独诊断分支。",
    "models": "主要慢层 Qwen3-VL-4B，本地 4-bit；另作 Sonnet 5 等对照。冻结 VLA 与解析技能负责控制。",
    "data": "基于开发种子上的回放和相同初态的验证更新执行配置，另有学习型快层等诊断分支。未把主要改进归为 LLM 的 GRPO。",
    "protocol": "LIBERO、LIBERO-Pro、LIBERO-Plus、真机；冻结与后选择迁移需分开看。",
    "training": "以开发种子回放和成对验证修订执行配置；学习型快层为独立分支。",
    "inference": "表 23 的 20 个回合中，慢层平均调用 5.35 次/回合。本地 Qwen 的输入为 21,253 token/回合，带额外三轮脚手架的 Claude Code 为 444,102。",
    "reportedCost": "20 回合对照只给出了输入用量与调用次数。未公布涵盖输出、视觉工具和 VLA 的端到端费用。",
    "arxiv": "2609.40306",
    "doi": "10.48550/arXiv.2609.40306",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2609.40306"
      ]
    ],
    "entry": {
      "name": "DynaHarness",
      "title": "DynaHarness: A Dynamic Physical Harness for Self-Evolving Robot Agents",
      "year": 2026,
      "category": "快慢控制和失败归因",
      "summary": "慢层 VLM 出语义决定，快层根据触发条件、约束和恢复规则调用解析技能或 VLA。",
      "method": "慢层 VLM 在需要时给语义决定；快层负责触发、约束和恢复。它依据动作结果归因，在成对状态上检查修改是否有效，再保留通过验证的执行改动。",
      "platform": "LIBERO 系列与真机",
      "question": "怎样判断失败来自规划、约束还是执行，并验证一次修改真的有用？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2609.40306"
      },
      "institutions": [
        "南洋理工大学",
        "南京大学"
      ],
      "institutionSource": "https://arxiv.org/html/2609.40306",
      "project": "https://denghaoyuan123.github.io/Dynaharness_page/"
    }
  },
  "physicalrsi-10": {
    "aliases": [
      "Physical RSI 1.0",
      "PhysicalRSI 1.0"
    ],
    "interface": "执行层路由到代码技能、运动策略或稀疏记忆；修订层在相似场景检验候选版本。",
    "update": "跨轮继承通过评测的技能程序、路由与记忆；1.0 版本的主结果属于这套系统。",
    "models": "修订层由项目所称通用基础模型 F 生成程序，执行层作者明确集成 π₀.₅、带稀疏记忆的 π₀.₅ 和 code-policy。可访问的 1.0 主结果未提供足以唯一锁定修订模型快照的设置；它与另一份 PhysicalRSI-27B 权重报告分别统计。",
    "data": "从 RoboDojo 仿真中的任务、动作与成败轨迹收集候选修改依据，项目展示麻将、插接等控制过程。公开仓库区分候选技能、环境适配、评估证据和继承；各任务实际探索回合数未在项目主表给全。",
    "protocol": "作者 MMLab 主页的 RoboDojo-Sim 条目 Score 36.27；早期 9 月 28 日展示页图示约 36 分、31% 成功率。它衡量技能路由与运动策略组成的系统，未提供统一设置下单独语言模型的因果增益。",
    "training": "开发阶段测试候选程序和技能路由，未公布与全部候选对应的 GPU 数和卡时。",
    "inference": "执行层调用 π₀.₅、稀疏记忆策略或代码策略；公开说明未给整系统推理卡时。",
    "reportedCost": "1.0 项目未公布每任务的调用数、token 或候选探索、验收及部署的合计开销。",
    "links": [
      [
        "报告与执行协议",
        "https://mmlab.hk/research/PhysicalRSI"
      ],
      [
        "作者代码",
        "https://github.com/PhysicalRSI/PhysicalRSI"
      ]
    ],
    "entry": {
      "name": "PhysicalRSI 1.0",
      "title": "PhysicalRSI 1.0: Recursive Self-Harness for Scaling Embodied Skills",
      "year": 2026,
      "category": "依据仿真反馈递归改写技能与控制代码",
      "summary": "执行层路由到代码技能、运动策略或稀疏记忆；修订层在相似场景检验候选版本。",
      "method": "把执行与修订分成两层：执行层将当前观测和目标送入路由器，可调用编程技能、运动策略或稀疏记忆；修订层分析成功与失败轨迹，生成多个 harness 变体，将各变体与旧版本放在可比场景审查，继承表现合格的版本。借此把任务中形成的技能程序保存到下一轮。",
      "platform": "RoboDojo-Sim",
      "question": "操作经验怎样进入下一版技能系统，哪些代码改动值得保留？",
      "publication": {
        "status": "技术发布",
        "venue": "MMLab",
        "year": 2026,
        "format": "项目报告",
        "url": "https://mmlab.hk/research/PhysicalRSI"
      },
      "institutions": [
        "MMLab",
        "PhysicalRSI 团队"
      ],
      "institutionSource": "https://mmlab.hk/research/PhysicalRSI",
      "code": "https://github.com/PhysicalRSI/PhysicalRSI"
    }
  },
  "rally": {
    "aliases": [
      "RALLY"
    ],
    "interface": "Alice 构造挑战场景，Bob 在仿真中调试代码；部署时直接执行通过验证的程序。",
    "update": "对练期间改写策略代码，测试固定代码；语言模型权重保持冻结。",
    "models": "Claude Sonnet 5.5、Fable 5.2，另有 Opus 5.5、Haiku 5.5 与 GPT-6 Luna 的代码生成比较。",
    "data": "LIBERO 训练布局上先调试 Bob，Alice 生成新的练习变体；同一任务的测试扰动与调试分开。更新程序而非 LLM 权重。",
    "protocol": "LIBERO-Pro、Plus、MAX、RoboTwin 2.0、RoboDojo 子集及实机。",
    "training": "表 4 每任务最多 8 次初始调试、8 轮对练；优化程序代码，底座不做微调。",
    "inference": "RALLY-Bob 部署时直接运行冻结代码，不再调用 LLM。",
    "reportedCost": "原表 4 以 ASPIRE 作 Bob：Sonnet 5.5 加 Alice 为 $7.62/任务，Fable 5.2 单 Bob 为 $22.82/任务。两者是不同模型配置在同一开发协议的 API 成本。 独立的 RoboDojo RALLY-Bob 条件约 $15.21/任务用于开发，随后的 50 次部署不再调用 LLM。",
    "arxiv": "2611.37676",
    "doi": "10.48550/arXiv.2611.37676",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.37676"
      ]
    ],
    "entry": {
      "name": "RALLY",
      "title": "Structuring Robotic Harnesses Through Adversarial and Collaborative Play",
      "year": 2026,
      "category": "对练改进代码策略",
      "summary": "Alice 构造挑战场景，Bob 在仿真中调试代码；部署时直接执行通过验证的程序。",
      "method": "Alice 阅读 Bob 的策略并提出容易失败的场景或相关任务，Bob 在模拟器调试代码。用未见布局评估冻结的策略，可以单独测部署时是否仍需要 LLM。",
      "platform": "LIBERO、RoboTwin、RoboDojo 与实机",
      "question": "让一个模型专门给另一个模型的代码找难题，能否提高对新布局的适应性？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.37676"
      },
      "institutions": [
        "加州大学伯克利分校",
        "西蒙菲莎大学",
        "首尔大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.37676",
      "project": "https://rally-robot.github.io/"
    }
  },
  "rats": {
    "aliases": [
      "Playful-RATs",
      "RATs"
    ],
    "interface": "自主提出练习、编写操作程序，根据成败归档技能，下游任务检索和组合已有操作。",
    "update": "更新技能库中的代码与文字；语言模型权重保持固定。",
    "models": "主要自主游戏为 Gemini 3.1 Pro Preview；技能可接入其他代码策略。",
    "data": "在 LIBERO-PRO、MolmoSpaces 分别自主游戏 50 轮，数据来自自身执行与反馈。技能以代码/文本保存，未训练语言权重。",
    "protocol": "LIBERO-PRO、MolmoSpaces、RoboSuite 和实机迁移。",
    "training": "每环境自主游戏 50 轮，一次完整游戏约 3,000 万 token，主要用于编写、执行、验证与诊断。",
    "inference": "下游检索技能程序或描述；未公布全部测试卡时。",
    "reportedCost": "一次 50 轮自主游戏约 30M token；下游测试另计，未披露原模型账单。",
    "arxiv": "2606.19419",
    "doi": "10.48550/arXiv.2606.19419",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2606.19419"
      ],
      [
        "作者项目与补充材料",
        "https://playful-rats.github.io/"
      ]
    ],
    "entry": {
      "name": "RATs",
      "title": "Playful Agentic Robot Learning",
      "year": 2026,
      "category": "自主游戏与可检索技能库",
      "summary": "自主提出练习、编写操作程序，根据成败归档技能，下游任务检索和组合已有操作。",
      "method": "多个角色自己提出练习任务，写程序并执行，用成功验证与失败诊断把可复用操作沉淀为技能。面对下游指令时检索这些代码或描述。",
      "platform": "LIBERO-PRO、MolmoSpaces、RoboSuite 与真机",
      "question": "没有逐项指定练习任务时，智能体能否通过自主游戏建立可用的技能库？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2606.19419"
      },
      "institutions": [
        "加州大学伯克利分校",
        "Impossible Research"
      ],
      "institutionSource": "https://arxiv.org/html/2606.19419",
      "project": "https://playful-rats.github.io/"
    }
  },
  "seek": {
    "aliases": [
      "SEEK"
    ],
    "interface": "用相机观测绑定对象角色，调用可执行 Python 程序并保存动作与效果的证据。",
    "update": "探索时修订程序和知识库；评测复制固定快照，回合结束即丢弃本次临时修改。",
    "models": "训练：通过真实执行结果更新知识库，无权重更新或任务示范。推理：主底座 GPT-6 Astra xhigh，另有 GPT-6.2 Astra xhigh 及 Claude Opus 5.5 的独立测试。",
    "data": "RoboDojo 42 任务，每任务分别在十个布局进化后，于 50 个新布局评测，共 2,100 个单次回合；无继承对照用相同布局。6.2 版只测排除 Open 的 34 项，每项 5 个探索、10 个新布局。真机 Franka Panda 四任务各 5 个探索、10 个新布局。",
    "protocol": "GPT-6 Astra 42 任务的知识继承配置为 54.4 Score/48.0% SR，无继承 27.0/19.7%。6.2 的 34 项子集对比为 80.1/75.0% 对直接控制 49.6/40.7%。真实机器人四任务平均进度分 83.3 对 66.9。",
    "training": "每个任务用 5 或 10 个探索布局建立知识快照；无模型微调。",
    "inference": "远程推理；真机以 Panda 与两台 D435 的 RGB 观测执行，无深度图和物体状态真值。",
    "reportedCost": "6.2 配置的 340 个测试回合中，SEEK / 直接控制平均 14.1 / 63.2 次请求，真机为 34.4 / 52.2 次。均不含先期探索开销，缺少每次调用的 token 与金额。",
    "arxiv": "2611.33915",
    "doi": "10.48550/arXiv.2611.33915",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.33915"
      ]
    ],
    "entry": {
      "name": "SEEK",
      "title": "SEEK: Self-Evolution through Execution Knowledge for Agentic Robot Manipulation",
      "year": 2026,
      "category": "从执行效果积累证据与可重用程序",
      "summary": "用相机观测绑定对象角色，调用可执行 Python 程序并保存动作与效果的证据。",
      "method": "把跨次尝试的知识拆成带来源的动作–效果记录和可执行的 Python 程序。通过图像、标定与本体状态绑定物体角色，按执行反馈修订底层操作；程序版本保留哈希便于回滚。评测启动时复制学到的知识快照，本回合结束后丢弃临时改动。",
      "platform": "Franka Panda、RoboDojo",
      "question": "如何区分可迁移的执行知识与一次布局中的偶然成功？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.33915"
      },
      "institutions": [
        "南洋理工大学",
        "微软研究院",
        "新加坡国立大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.33915",
      "brands": [
        "Franka Robotics"
      ],
      "code": "https://github.com/ZeyangGuan/SEEK-Agentic-Robot-Manipulation",
      "project": "https://zeyangguan.github.io/SEEK-Agentic-Robot-Manipulation/"
    }
  },
  "simplevo": {
    "aliases": [
      "SimplEvo"
    ],
    "interface": "以工作记忆指导直接控制，记录完成条件、恢复策略和易误判的场景。",
    "update": "依据训练布局的轨迹修订有限长度的工作记忆，冻结后在新布局测试。",
    "models": "主要报告 GPT-6 Astra 直接控制；文字记忆、视觉回放和连续对话为不同配置。",
    "data": "只用训练布局的交互构建工作记忆；没有目标任务的 LLM 权重更新。",
    "protocol": "EBench 与 RoboDojo。RoboDojo 为每任务 15 个训练布局、50 个测试布局；在线适配和冻结测试分别统计。",
    "training": "在训练布局适配任务记忆；单列的在线适配为 630 个回合，平均 1.73M token/回合。",
    "inference": "RoboDojo 冻结测试 2,100 回合，平均 1.49M token/回合、2.23M token/成功，输入缓存率为 95.7%。",
    "reportedCost": "表 4 的文字记忆配置约 2.86M token/回合，来自四个 EBench 验证任务。未披露覆盖训练布局和冻结测试的货币金额。",
    "arxiv": "2611.11509",
    "doi": "10.48550/arXiv.2611.11509",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.11509"
      ]
    ],
    "entry": {
      "name": "SimplEvo",
      "title": "Review the Episodes, Refine the Lessons: Simple Memory Evolution for Embodied Agents",
      "year": 2026,
      "category": "任务记忆与跨回合自我修订",
      "summary": "以工作记忆指导直接控制，记录完成条件、恢复策略和易误判的场景。",
      "method": "Agent 先写下任务步骤，再根据训练回合的执行轨迹修订一份有长度上限的工作记忆，记录完成条件、恢复方法和容易误判的状态。进入测试后固定记忆。",
      "platform": "EBench 与 RoboDojo",
      "question": "只改一份短工作记忆，能否让固定模型把训练布局中的经验用于新布局？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.11509"
      },
      "institutions": [
        "上海人工智能实验室",
        "上海交通大学",
        "复旦大学",
        "浙江大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.11509"
    }
  },
  "agenticroborl": {
    "aliases": [
      "AgenticRoboRL"
    ],
    "interface": "在 RPent 中选择固定 VLA 技能，在 CaP-X 中生成可读状态的控制程序。",
    "update": "先以教师轨迹训练高层学生，再以同任务同初态的多轮轨迹强化学习；执行器冻结。",
    "models": "Qwen3.8-27B 教师；Qwen3.5-9B 学生。主比较保持感知模块、VLA、运动规划器固定。",
    "teacher": "Qwen3.8-27B 提供示范，经上下文重写与过滤后监督 Qwen3.5-9B。",
    "data": "LIBERO 教师与 RL 用初始状态 11–44，45–49 选模，1–10 测试。RPent 保留 40,047 个监督轮次，RL 每批 64 个任务–状态组 × 6 次；入选 checkpoint 前采 2,304 回合、26,052 条响应。CaP-X 用 26 个任务的 979 条成功轨迹、2,370 个目标轮次，RL 15 轮。",
    "protocol": "RPent 在 LIBERO-PRO 的 800 回合中，基础／SFT／SFT+RL 分别为 18.1%／65.1%／71.0%；无额外训练时 LIBERO-Plus 10,030 配置为 72.2%。CaP-X 为 2.7%／18.7%／28.5%。",
    "training": "RPent 训练运行 9 轮，入选模型对应 206 个 RL 优化步；未披露训练卡型与完整卡时。",
    "inference": "保持感知、运动规划器及 VLA 执行器固定，未给推理硬件总量。",
    "reportedCost": "论文披露训练与评测批次数，未给教师账单、训练金额或单回合推理费。",
    "arxiv": "2610.28589",
    "doi": "10.48550/arXiv.2610.28589",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.28589v2"
      ],
      [
        "作者代码",
        "https://github.com/xinxinliu-ai/AgenticRoboRL"
      ]
    ]
  },
  "captain": {
    "aliases": [
      "CaPtain"
    ],
    "interface": "生成 Python 调用 22 类感知、几何和受保护运动原语，执行后读取回执。",
    "update": "SFT 更新写代码的 4B 策略，再用可读仿真特权状态的 critic 做多轮 RL；部署移除 critic。",
    "models": "Qwen3.5-4B 学生；合成数据以 GPT-6 Astra 为主，还使用 GPT-6.1 Sol、GPT-6 Sol 和策略自身样本。",
    "teacher": "合成数据以 GPT-6 Astra 为主，另含 GPT-6.1 Sol、GPT-6 Sol 与策略自身样本。",
    "data": "SFT 混合数据 25,961 行、8.61 亿 token，含教师交互和辅助数据。主要 RL checkpoint 共 300 轮、76,800 回合、75 次策略更新。",
    "protocol": "留出 LIBERO 成功率 SFT 55.4%、RL 73.8%；另测 LIBERO-PRO 78.5%、SimplerEnv WidowX、CaP-Bench、RoboTwin、RoboDojo 以及经仿真适配的实体机器人。",
    "training": "8×H100 用于训练，另有 8 卡节点承担 rollout、感知与仿真。SFT 120 H100 卡时、RL 1,290 H100 卡时；critic 热身采样另记 16 GPU 卡时。",
    "inference": "LIBERO 平均每回合约 52 GPU 秒，感知服务单列。",
    "reportedCost": "作者以 2–4 美元/GPU 小时对 LIBERO 平均 52 GPU 秒/回合折算，推理约 0.03–0.06 美元/回合，不含感知服务、教师 API 或模型训练。",
    "derivedCost": "SFT 与 RL 两项合计 120 + 1,290 = 1,410 H100 卡时。critic 热身的 16 GPU 卡时另计。",
    "arxiv": "2610.40799",
    "doi": "10.48550/arXiv.2610.40799",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.40799v2"
      ]
    ]
  },
  "cortex": {
    "aliases": [
      "Cortex"
    ],
    "interface": "高层根据视觉与记忆选择规范技能、子任务和语言记忆，由低层 VLA 执行。",
    "update": "以重标数据监督训练高层；低层连续动作模型另做任务适配。",
    "models": "Qwen3-VL-8B-Instruct 高层；Qwen3-VL-235B 辅助重标开源数据；低层为针对任务适配的连续动作模型。",
    "teacher": "Qwen3-VL-235B 辅助重标开源机器人数据，监督 8B 高层模型。",
    "data": "整理超过 4,000 小时的长任务视频与记录，来源包括 AgibotWorld、Galaxea、BEHAVIOR-1K、RoboCerebra 和新增遥操作；另生成超过 30 小时仿真数据。高层训练累计约 1,420 万有效多模态样本。",
    "protocol": "开环高层分解、闭环 LIBERO-Long、RoboTwin 和长程实机任务；实机组合测试配适应过的低层执行器。",
    "training": "高层全参训练使用 32×A800 80 GB、DeepSpeed ZeRO-3 与 BF16；总时长未披露。4,000 小时指机器人数据。",
    "inference": "部署时高层模型与适配后的连续动作执行器配合运行，未披露完整卡时。",
    "reportedCost": "报告有 32×A800 的高层训练配置，缺少运行时长与标注模型费用，无法复算总价。",
    "arxiv": "2607.05377",
    "doi": "10.48550/arXiv.2607.05377",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2607.05377v1"
      ],
      [
        "作者项目与补充材料",
        "https://steinate.github.io/cortex.github.io"
      ]
    ],
    "entry": {
      "name": "Cortex",
      "title": "Cortex: A Bidirectionally Aligned Embodied Agent Framework for Long-horizon Manipulation",
      "year": 2026,
      "category": "分层 VLM 规划器的监督学习",
      "summary": "高层根据视觉与记忆选择规范技能、子任务和语言记忆，由低层 VLA 执行。",
      "method": "将 32 个规范技能与可达性、子任务边界编码到数据和接口；加强采样转折帧，训练高层预测当前技能、子任务和语言记忆，低层 VLA 执行。代表从已有机器人视频构建规划器监督的路线。",
      "platform": "LIBERO-Long、RoboTwin 与长程实机任务",
      "question": "怎样把长视频转为可供规划器学习的子任务边界、可达性与技能监督？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2607.05377"
      },
      "institutions": [
        "清华大学",
        "上海人工智能实验室",
        "北京大学",
        "中国科学技术大学"
      ],
      "institutionSource": "https://arxiv.org/html/2607.05377v1",
      "project": "https://steinate.github.io/cortex.github.io"
    }
  },
  "guava": {
    "aliases": [
      "Guava-4B",
      "Guava",
      "Guava / Guava-4B"
    ],
    "interface": "学生通过共享的视觉、抓取与操控工具生成推理和工具参数。",
    "update": "主模型蒸馏正常及人为扰动后的教师恢复决策；两项长程任务另做 GRPO。",
    "models": "GPT-5.4 教师；Qwen3.5-4B 学生。",
    "teacher": "GPT-5.4 生成正常决策及扰动恢复轨迹，监督 Qwen3.5-4B。",
    "data": "MuJoCo 中采集 2,268 条验证轨迹，其中 714 条为扰动分支。等量消融用同任务的正常轨迹替代分支。SFT 3 epoch；强化学习每 prompt 4 次采样，KL 系数 0.04。",
    "protocol": "自建仿真 15 题、每题 30 次，LIBERO-PRO 及 Franka Research 3 的 9 个实体任务；仿真／实体的学生总体成功率 87.1%／90.0%。两项 GRPO 试验单列。本文整体和实体条目报告 SFT 权重；GRPO 仅两项任务。",
    "training": "8×H100 80 GB，BF16；训练时长未披露。",
    "inference": "单张 RTX 5090 运行学生模型。",
    "reportedCost": "三个任务，每模型共 30 次试验。GPT-5.4 / Guava 平均每回合输出 2,389 / 795 token，调用 10.10 / 9.60 次；缺输入、缓存及教师采集全量。",
    "arxiv": "2606.18363",
    "doi": "10.48550/arXiv.2606.18363",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2606.18363v3"
      ],
      [
        "作者项目与补充材料",
        "https://guava-harness.github.io/"
      ]
    ],
    "entry": {
      "name": "Guava",
      "title": "Guava: Distilling Frontier VLMs into a Compact Agent through a Robotic Manipulation Harness",
      "year": 2026,
      "category": "受扰轨迹蒸馏与工具 GRPO",
      "summary": "学生通过共享的视觉、抓取与操控工具生成推理和工具参数。",
      "method": "用共享感知和操控工具收集教师轨迹，在成功轨迹中间故意制造掉物、抓空、位移或错误接近等扰动，再让教师恢复。学生先学习理由与工具参数，另在两个长程任务上按仿真成败做 GRPO。",
      "platform": "MuJoCo、LIBERO-PRO、Franka Research 3",
      "question": "把抓空、掉物等中途失败加入教师演示，会怎样影响小模型的恢复能力？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2606.18363"
      },
      "institutions": [
        "马里兰大学帕克分校",
        "伊利诺伊大学厄巴纳-香槟分校",
        "滑铁卢大学",
        "穆罕默德·本·扎耶德人工智能大学",
        "宾夕法尼亚大学",
        "Amazon FAR"
      ],
      "institutionSource": "https://arxiv.org/html/2606.18363v3",
      "brands": [
        "Franka Robotics"
      ],
      "workTasks": [
        "抓取与放置"
      ],
      "code": "https://github.com/hdacnw/guava-release",
      "project": "https://guava-harness.github.io/"
    }
  },
  "pear": {
    "aliases": [
      "PEAR",
      "RURL",
      "Robot-Use RL",
      "PEAR / RURL",
      "PEAR / Robot-Use RL"
    ],
    "interface": "根据相机、机器人状态和任务直接输出末端位姿，由逆运动学和控制器执行。",
    "update": "仿真终局奖励更新 27B 推理策略；不使用教师演示、外部技能库或训练实机轨迹。",
    "models": "Qwen3.8-27B 起训；GPT-6 Astra、GPT-6.1 Sol 为对照。",
    "teacher": "无教师示范。GPT-6 Astra、GPT-6.1 Sol 是评测对照模型。",
    "data": "仿真在线生成。先在 LIBERO 三套任务训 148 步，加入 Long 至第 225 步，再在 RoboDojo 两个双臂任务训练 115 步。每步筛选后保留 128 组 × 8 回合；训练回合平均 19.7 轮、约 94k token。",
    "protocol": "LIBERO 2,000 回合，另测 LIBERO-Plus、LIBERO-Pro、RoboDojo。未见过的实体双臂 YAM 上，两类对应任务合计 30 次，基础／仅 LIBERO／最终模型成功 0／7／18 次。",
    "training": "H100、H200、GB300 混合运行，作者报告约 50,000 H100 等效卡时；新版引擎 30,000 为作者预估。",
    "inference": "基础模型和训练后的模型在相同协议下测试；云端对照和真机推理用量未给出统一费用。",
    "reportedCost": "报告约 50,000 H100 等效卡时，没有该混合硬件训练运行的实际货币账单。",
    "arxiv": "2611.18562",
    "doi": "10.48550/arXiv.2611.18562",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.18562v2"
      ],
      [
        "作者代码",
        "https://github.com/mit-han-lab/pear"
      ]
    ]
  },
  "racap": {
    "aliases": [
      "RACaP"
    ],
    "interface": "VLM 按 ReAct 流程调用经过开发与验证的类型化技能，依据实时视觉反馈决策。",
    "update": "开发期修订技能、流程和经验；独立蒸馏实验用筛选的教师决策监督本地角色 LoRA。",
    "models": "演化期 GPT-5.6，受控基准评测 GPT-5.5；蒸馏教师 GPT-5.6-sol，本地学生 Qwen3-VL-8B-Instruct。",
    "teacher": "GPT-5.6-sol 产生蒸馏决策；开发期 GPT-5.6 和受控评测 GPT-5.5 另行报告。",
    "data": "Phase 2 开发含 32 项提案、596 个仿真回合；蒸馏从 24 条选定 LIBERO-90 轨迹筛出 54 条决策，另有 40 条未通过过滤，按角色训练 LoRA。",
    "protocol": "LIBERO-90、六套 LIBERO-PRO（180 回合）、LIBERO-Long（50 回合）、Robosuite。冻结的 Phase 2 在 LIBERO-PRO 成功 81/180；60 个配对回合另测本地蒸馏。",
    "training": "开发阶段 596 个仿真回合；角色 LoRA 的训练设备和时长未披露。",
    "inference": "单个 ReAct 决策平均用时，学生 0.750 秒，教师代理 9.895 秒。",
    "reportedCost": "LIBERO-PRO 上论文报告 Phase 1／2 分别 US$0.28／0.24 每回合，Phase 2 平均 15.9 次调用；开发表把自身 Phase 2 API 费列为未提供。该表的 US$62.55 与 US$74.43 属于 RATS 比较系统。",
    "arxiv": "2609.29394",
    "doi": "10.48550/arXiv.2609.29394",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2609.29394v1"
      ],
      [
        "作者代码",
        "https://github.com/Robo-Harness/racap"
      ]
    ],
    "entry": {
      "name": "RACaP",
      "title": "RACaP: Agentic Reasoning, Acting, and Coding as Policies for Evolvable Robot Learning",
      "year": 2026,
      "category": "可演化的技能接口与本地角色蒸馏",
      "summary": "VLM 按 ReAct 流程调用经过开发与验证的类型化技能，依据实时视觉反馈决策。",
      "method": "开发期根据回合反馈修改可复用的类型化技能、ReAct 流程和经验，在测试前冻结，线上根据视觉反馈选择工具。另以拒绝采样监督将决策蒸馏至本地角色适配器，检验决策延时和重复调用。主结果评估演化后技能接口，8B 角色蒸馏单独测时延。",
      "platform": "LIBERO-90、LIBERO-PRO、LIBERO-Long、Robosuite",
      "question": "技能程序的开发与在线推理解耦后，能否用本地模型承担高层决策？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2609.29394"
      },
      "institutions": [
        "香港中文大学",
        "香港科技大学（广州）",
        "Knowin AI"
      ],
      "institutionSource": "https://arxiv.org/html/2609.29394v1",
      "code": "https://github.com/Robo-Harness/racap"
    }
  },
  "roboharness-rl": {
    "aliases": [
      "RoboHarness-RL"
    ],
    "interface": "小 VLM 通过 LiteHarness 调用可组合的感知、几何和运动工具。",
    "update": "蒸馏教师成功回合后，按同一任务和初态分组做 GRPO，更新调用工具的学生策略。",
    "models": "GPT-6 Astra（高推理档）生成示范，Qwen3.5-9B 学生；感知工具含 SAM 3、Contact-GraspNet。",
    "teacher": "GPT-6 Astra 高推理档生成监督轨迹。",
    "data": "RoboTwin／LIBERO-Pro 分别收集 393／781 个成功教师回合，展开为 10,306／25,210 个监督样本。SFT 后各自在仿真中采集 25 轮并更新策略。",
    "protocol": "RoboTwin 2.0 每个条件 250 回合，SFT→RL 的 clean 成功率 31.2%→44.0%，randomized 为 26.4%→38.0%；LIBERO-Pro 8 套、800 回合，57.8%→73.3%。",
    "training": "单节点 8×H200。RoboTwin 的 SFT、RL 分别 39、415 H200 卡时，LIBERO-Pro 分别 84、415 H200 卡时；均不含评测。",
    "inference": "学生在 LiteHarness 内运行感知与规划工具，未给覆盖全部测评的卡时。",
    "reportedCost": "作者报告两个数据集各自的 SFT 与 RL 卡时，未给教师 API、失败采样、测试及总货币支出。",
    "derivedCost": "按附录表 A9 分项相加，RoboTwin 为 39 + 415 = 454 H200 卡时，LIBERO-Pro 为 84 + 415 = 499 H200 卡时；均已计入 8 张卡，未含评估。",
    "arxiv": "2611.32016",
    "doi": "10.48550/arXiv.2611.32016",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.32016v1"
      ],
      [
        "作者代码",
        "https://github.com/aim-uofa/RoboHarness-RL"
      ]
    ],
    "entry": {
      "name": "RoboHarness-RL",
      "title": "RoboHarness-RL: Agentic Reinforcement Learning for VLM-Based Robot Manipulation",
      "year": 2026,
      "category": "工具调用策略的示范蒸馏与 GRPO",
      "summary": "小 VLM 通过 LiteHarness 调用可组合的感知、几何和运动工具。",
      "method": "LiteHarness 给小 VLM 提供感知、规划和控制工具，通过层级记忆控制上下文。先蒸馏成功教师回合，再重建每个决策时的上下文，对同任务同初始化的完整轨迹做 GRPO。控制不用 VLA 或 WAM。",
      "platform": "RoboTwin 2.0、LIBERO-Pro",
      "question": "小模型能否通过多轮仿真奖励提高工具选择与参数化的准确度？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.32016"
      },
      "institutions": [
        "浙江大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.32016v1",
      "code": "https://github.com/aim-uofa/RoboHarness-RL"
    }
  },
  "roborsi": {
    "aliases": [
      "SenseNova-RoboRSI",
      "RoboRSI-27B",
      "SenseNova-RoboRSI-27B"
    ],
    "interface": "选择或截取 VLA 提案，也可以用代码直接指定、修正末端位姿。",
    "update": "教师执行后修订工具，同时筛选轨迹监督 27B 学生；VLA2Agent 增加动作终点监督。",
    "models": "Qwen3.8-27B 基础模型；GPT-6 Astra 示范；实体 Piper X 同时调用独立适配的 VLA。",
    "teacher": "GPT-6 Astra 产生交互示范，VLA 演示还用于生成精确终点监督。",
    "data": "27B 模型后训练使用仿真教师交互及从 VLA 演示提取的目标。全部训练轨迹或 token 总量未披露。374 个局部动作是终点预测评测集。Piper X 所用独立 VLA 的数据含另一任务的实机演示。",
    "protocol": "新 RoboDojo Agent 协议，发布版／Preview 得分 34.7／10.0；实体 Piper 放置为 6/10，Piper X 堆叠为 9/10。",
    "training": "27B 模型后训练的总卡数、训练时长和卡时未披露。",
    "inference": "官方本地推理示例使用四张支持 BF16 的 NVIDIA GPU；Piper X 还调用独立适配的 VLA。",
    "reportedCost": "作者估算每个可比动作目标 VLA2Agent 约 US$0.02，长交互采集约 US$0.50；计量单位是单个目标。教师 API 总账单与模型训练费用未披露。",
    "links": [
      [
        "报告与执行协议",
        "https://github.com/OpenSenseNova/SenseNova-RoboRSI/blob/main/docs/sensenova-roborsi-27b.md"
      ],
      [
        "作者模型权重",
        "https://huggingface.co/sensenova/SenseNova-RoboRSI-27B"
      ]
    ]
  },
  "show-harness": {
    "aliases": [
      "GUMI",
      "Show-Harness",
      "Show-Harness / GUMI"
    ],
    "interface": "共享语义动作由各本体解释器映射为实际运动，操作者或 VLM 可通过 GUMI 录制示范。",
    "update": "零样本前沿模型固定；轻量学生以 LoRA 监督学习语义动作 token。",
    "models": "默认闭源零样本端为 Gemini 3.1 Pro，另测 GPT 等；小模型例为 Qwen3.5-2B，本地部署用 RTX 5090。",
    "teacher": "GUMI 从人类操作及前沿 VLM 采集共享语义动作示范。",
    "data": "公开库含实体 Franka 101 回合与 AgileX 63 回合，以及 ManiSkill 100 回合与 RoboLab 130 回合。附录轻量微调配置使用约 7,900 个单臂样本。",
    "protocol": "Franka／AgileX 实机与 ManiSkill／RoboLab 仿真。主实体协议为五种物品 × 两种容器，默认每任务 10 次，两种物品作训练外测试。",
    "training": "Qwen3.5-2B 的一次 LoRA 微调在单张 H200 上用时少于两小时。",
    "inference": "本地学生部署在 RTX 5090；另测托管前沿 VLM。",
    "reportedCost": "作者给出一次轻量微调的设备和时长，未公开该次微调或全组模型的货币支出。",
    "derivedCost": "Qwen3.5-2B 的这一次微调少于 2 H200 卡时。",
    "arxiv": "2609.10522",
    "doi": "10.48550/arXiv.2609.10522",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2609.10522v1"
      ],
      [
        "作者代码",
        "https://github.com/showlab/Show-Harness"
      ]
    ],
    "entry": {
      "name": "Show-Harness",
      "title": "Show-Harness: Just a VLM Agent Can Play Robots",
      "year": 2026,
      "category": "共享语义动作空间的轻量模仿学习",
      "summary": "共享语义动作由各本体解释器映射为实际运动，操作者或 VLM 可通过 GUMI 录制示范。",
      "method": "各机器人解释器把同一离散语义动作映射为运动。人和前沿 VLM 都能用 GUMI 界面采演示；小模型以普通文本 token 预测动作，LoRA 监督训练即可使用同一执行器。",
      "platform": "Franka、AgileX、ManiSkill 与 RoboLab",
      "question": "机器人机械结构变化时，能否让人和语言模型继续使用同一套动作词汇？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2609.10522"
      },
      "institutions": [
        "新加坡国立大学 Show Lab"
      ],
      "institutionSource": "https://github.com/showlab/Show-Harness",
      "brands": [
        "Franka Robotics",
        "AgileX（松灵）"
      ],
      "code": "https://github.com/showlab/Show-Harness",
      "project": "https://showlab.github.io/Show-Harness"
    }
  },
  "zap": {
    "aliases": [
      "ZAP"
    ],
    "interface": "基于分割、三维位置和末端位姿工具形成闭环控制。",
    "update": "从自主采样与搜索中筛选成功轨迹，再做 SFT 和分阶段进度奖励的 GRPO；无外部教师。",
    "models": "Qwen3.6-27B；SAM 3.1 提供分割；实机对比 GPT-6 Astra（max）和 MolmoAct2。",
    "teacher": "无外部教师；监督数据来自自身策略筛选出的成功轨迹。",
    "data": "40 个双臂仿真练习任务；SFT 数据消融比较早期 455 条与延长采样后的约 3,900 条成功轨迹。每轮 RL 为每个任务 2 组 × 8，共 640 回合；机器人训练未用实体演示。",
    "protocol": "仿真 RoboLab-120；实体双臂 YAM 重建其中 10 题、每题 3 次，ZAP 和同接口 Astra 各成功 29/30；另测单臂 Franka 仿真迁移。",
    "training": "使用仿真采样、SFT 与 GRPO；训练 GPU 型号、数量和总时长未披露。",
    "inference": "模型部署在单张 B300，用 vLLM 和多 token 预测。",
    "reportedCost": "实体任务均值，ZAP 单张 B300 按 7.10 美元/卡时折算为 0.29±0.16 美元/任务，Astra 对照为 4.87±3.03 美元/任务。两者平均耗时分别为 146 和 397 秒；训练另计。",
    "arxiv": "2610.35817",
    "doi": "10.48550/arXiv.2610.35817",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.35817v3"
      ],
      [
        "作者项目与补充材料",
        "https://zero-real.github.io/"
      ]
    ]
  },
  "cleo": {
    "aliases": [
      "Cleo",
      "Cléo"
    ],
    "interface": "开发 Agent 重建仿真、编写教师并生成示范；真机执行实时学生策略。",
    "update": "开发阶段更新教师程序或强化学习策略，再用 BC/DAgger 训练学生。",
    "models": "作者列 GPT-6 Astra 或 Claude Opus 5.5；在线部署为单独的快速策略。",
    "teacher": "可用程序或 RL 构建仿真教师；合成示范与 DAgger 监督实时学生。",
    "data": "仿真教师可用程序或 RL；通过合成示范、BC 和 DAgger 补训练。作者在若干复杂例子另使用上下文参考视频或人的指导。",
    "protocol": "作者项目技术报告；实机抓放、反应式控制、精确插入、施力操作及多臂协作，无统一公共基准分母。",
    "training": "开发 Agent 重建仿真、构建教师并训练低层学生；整组训练卡时未披露。",
    "inference": "真机运行实时学生策略，部署控制不调用高层语言模型。",
    "reportedCost": "实机控制不调用高层 LLM。开发使用编码 Agent 和本地训练，缺少可还原全流程账单的用量。",
    "links": [
      [
        "报告与执行协议",
        "https://cleo.blog/"
      ]
    ],
    "entry": {
      "name": "Cléo",
      "title": "From Robot-Use To Robot-Dev Agents",
      "year": 2026,
      "category": "由 Agent 开发实时执行策略",
      "summary": "开发 Agent 重建仿真、编写教师并生成示范；真机执行实时学生策略。",
      "method": "编码 Agent 从实景观测重建仿真，在可见特权状态的仿真中开发教师，采集示范并训练实时学生。真机跑学生，用实机失败指导下轮仿真改进。",
      "platform": "真实机械臂、多臂协作与重建仿真",
      "question": "语言模型的开发能力能否转化成足以处理击球、插接等实时任务的低层策略？",
      "publication": {
        "status": "技术发布",
        "venue": "Cléo",
        "year": 2026,
        "format": "项目报告",
        "url": "https://cleo.blog/"
      },
      "institutions": [
        "加州大学伯克利分校",
        "卡内基梅隆大学",
        "Impossible Inc.（Magenta Labs）"
      ],
      "institutionSource": "https://cleo.blog/"
    }
  },
  "harbor": {
    "aliases": [
      "HARBOR"
    ],
    "interface": "多个开发 Agent 构建奖励、环境和训练流程，以轨迹或渲染检查验收各阶段。",
    "update": "开发阶段修订代码并训练 PPO、TD3 等低层策略；实机直接执行所得策略。",
    "models": "开发：主消融在 Claude Code 使用 Claude Opus 4.7，四路并行。训练：被优化对象是低层数值策略，算法实验包括 PPO、TD3 等；仿真器、任务规格、训练曲线与策略评价反馈给开发 Agent。推理：实机动作来自低层策略。",
    "data": "覆盖六个机器人学习基准；端到端比较在 IsaacLab、ManiSkill、Genesis、MJLab 各构建堆叠、抽屉、举箱、灵巧抓取四任务。实机迁移还使用用户提供的真机轨迹做系统辨识、人的反馈调随机化范围。",
    "protocol": "IsaacLab 四任务低层策略成功率范围 88.5%–100%。ManiSkill Push-Cube 的流程消融中五个阶段各测十次，HARBOR 阶段验收 48/50，裸 Agent 29/50；该指标衡量训练流程构建的可靠性。",
    "training": "在多种 GPU 仿真器训练低层策略。五个开发验收窗口耗时合计 44.1 分钟，另有低层训练，完整卡时未披露。",
    "inference": "实体机器人执行训练出的数值策略。",
    "reportedCost": "ManiSkill Push-Cube 这一切片的五个 profiler 阶段窗口合计：作者按混合模型价格估算 70.90 美元、28.07M 缓存读 tokens；裸 Agent 182.15 美元、82.77M。跨阶段空闲与编排除外，部分串行试验按四路计算放大；属于开发流程费用，不是执行机器人一次的费用。见表 3、附录 D.5。",
    "arxiv": "2606.08610",
    "doi": "10.48550/arXiv.2606.08610",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2606.08610"
      ],
      [
        "作者项目与补充材料",
        "https://supersglzc.github.io/harbor-rl/"
      ]
    ],
    "entry": {
      "name": "HARBOR",
      "title": "HARBOR: A Harness Framework for Agentic Robot Reinforcement Learning",
      "year": 2026,
      "category": "开发阶段的 Agent 辅助机器人强化学习（6 月）",
      "summary": "多个开发 Agent 构建奖励、环境和训练流程，以轨迹或渲染检查验收各阶段。",
      "method": "把训练低层控制策略的工作拆成可验收的阶段。协调 Agent 分派依赖和任务环境、奖励生成、算法接入与调参；专门子 Agent 在隔离上下文里并行试验。每阶段由可执行的渲染、轨迹或训练检查决定是否继续。部署控制由训练出的机器人策略承担。",
      "platform": "IsaacLab、ManiSkill、Genesis、MJLab 与真机",
      "question": "复杂的机器人强化学习工程任务，能否拆成有可执行验收条件的步骤？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2606.08610"
      },
      "institutions": [
        "达姆施塔特工业大学",
        "本田欧洲研究院",
        "哥伦比亚大学",
        "同济大学",
        "上海智能自主系统研究院",
        "维尔茨堡大学",
        "Hessian.AI"
      ],
      "institutionSource": "https://arxiv.org/html/2606.08610",
      "project": "https://supersglzc.github.io/harbor-rl/"
    }
  },
  "reset": {
    "aliases": [
      "RESET"
    ],
    "interface": "从一条实机示范重建任务，在仿真中迭代白盒技能图，最后把冻结代码部署到机器人。",
    "update": "更新场景资产与技能程序，测试时执行固定代码。",
    "models": "GPT-6 Astra 生成物体的 Blender 资产，SAM3 分割；Claude Code / Opus 5.5 迭代技能，MuJoCo 执行。",
    "data": "每个任务一条实机示范，用于建世界和只读判定器；人确认一次条件。无相应的语言模型权重微调。",
    "protocol": "8 项任务、4 款机器人；实机共 280 次测试，作者报平均成功率 80%。",
    "training": "开发阶段重建资产，在 MuJoCo 多次验证并修订技能；未给完整 GPU 卡时。",
    "inference": "实体机器人运行冻结技能代码，部署控制不调用 LLM。",
    "reportedCost": "实机运行冻结代码，不产生高层 LLM 调用。资产生成与技能修订涉及两款云模型，未披露分角色 token 与开发总额。",
    "arxiv": "2611.31894",
    "doi": "10.48550/arXiv.2611.31894",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.31894"
      ],
      [
        "作者项目与补充材料",
        "https://zainzh.github.io/RESET/"
      ]
    ],
    "entry": {
      "name": "RESET",
      "title": "RESET: One Demonstration, One Verified World, Self-Improved Skills Across Embodiments",
      "year": 2026,
      "category": "重建仿真与离线代码改进",
      "summary": "从一条实机示范重建任务，在仿真中迭代白盒技能图，最后把冻结代码部署到机器人。",
      "method": "一条实机演示确定接触任务与完成条件。Agent 重建场景、重放验证，依据各节点失败反馈修改白盒技能图；验证后冻结代码到真机执行。",
      "platform": "MuJoCo 与四款实体机器人",
      "question": "能否通过验证数字孪生和修复程序，从一条示范迁移到多种真实本体？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.31894"
      },
      "institutions": [
        "香港中文大学",
        "香港中文大学（深圳）",
        "南开大学",
        "香港科技大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.31894",
      "workTasks": [
        "插接与装配"
      ],
      "project": "https://zainzh.github.io/RESET/"
    }
  },
  "diffvl": {
    "aliases": [
      "DiffVL"
    ],
    "interface": "GPT-4 将语言目标编译为 DSL 约束；优化器求解每个阶段的工具和机器人动作轨迹。",
    "update": "任务损失经可微软体仿真反传至单次任务的动作序列；语言模型和通用策略参数均不更新。",
    "models": "GPT-4 少样本翻译，DSL，可微物理求解器，RRT/PD 与 Adam。",
    "data": "人工生成 SoftVL100 共100项、每项平均超过4阶段；作者估计约30分钟人工标注/项。",
    "protocol": "仿真软体操作，包括变形、移动、缠绕、折叠、切割；单阶段表1总 SR 0.88、平均3D IoU 0.557，多阶段另算。",
    "training": "无需针对任务训练语言模型；优化对象是每条具体动作轨迹。",
    "inference": "RTX 2080 对 80 步单阶段轨迹进行 300 次梯度迭代约需 10 分钟；优化器对照另有 500 次迭代设置。",
    "reportedCost": "披露单次轨迹求解时间；没有语言 API 金额或整项研究的货币支出。",
    "arxiv": "2312.06408",
    "doi": "10.48550/arXiv.2312.06408",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2312.06408v1"
      ],
      [
        "发表记录",
        "https://papers.nips.cc/paper_files/paper/2023/hash/5f5f7b6080dcadced61cf5d96f7c6dde-Abstract-Conference.html"
      ],
      [
        "论文 · 可微轨迹优化",
        "https://arxiv.org/abs/2312.06408"
      ]
    ],
    "entry": {
      "name": "DiffVL",
      "title": "DiffVL: Scaling Up Soft Body Manipulation using Vision-Language Driven Differentiable Physics",
      "year": 2023,
      "category": "语言程序驱动可微物理",
      "summary": "GPT-4 将语言目标编译为 DSL 约束；优化器求解每个阶段的工具和机器人动作轨迹。",
      "method": "GPT-4 将分阶段指令写成 DSL，指定工具初值、全程条件和终点条件。采样/运动规划完成工具初始化；沿可微软体模拟器累积可微损失，反向优化每阶段动作序列。梯度终点是轨迹，无语言模型或通用反馈策略的参数更新。",
      "platform": "SoftVL100 软体操作仿真",
      "question": "语言描述的多阶段软体操作，如何变成可以沿物理过程求导的轨迹目标？",
      "publication": {
        "status": "已发表",
        "venue": "NeurIPS",
        "year": 2023,
        "format": "会议论文",
        "url": "https://papers.nips.cc/paper_files/paper/2023/hash/5f5f7b6080dcadced61cf5d96f7c6dde-Abstract-Conference.html"
      },
      "institutions": [
        "加州大学圣迭戈分校",
        "清华大学",
        "Autodesk",
        "马萨诸塞大学阿默斯特分校",
        "MIT-IBM Watson AI Lab"
      ],
      "institutionSource": "https://arxiv.org/html/2312.06408v1",
      "project": "https://sites.google.com/view/diffvl/home"
    }
  },
  "dlo-lab": {
    "aliases": [
      "DLO-Lab"
    ],
    "interface": "VLM 提议抓点、分解任务并修订子目标；相关 Agent 实验调用 CMA-ES 搜索动作。",
    "update": "Agent 实验迭代候选动作及子计划；GD 的动作梯度与 SHAC/SAPO 的策略梯度只出现在独立对照中。",
    "models": "VLM、Taichi 可微线性形变体求解器、Genesis 耦合、CMA-ES及多个RL对照；论文未指明 VLM 版本。",
    "data": "程序化绳索/电缆等形变任务；材料系统辨识和模拟数据用于单列真机实验。",
    "protocol": "10项任务，其中8项固定时域作方法比较，Letter Art/Wiring-ring 作长程分解。另一个闭环反应策略真机 Wiring-ring 约58%，不能读作 agent 分解成功率。",
    "training": "独立比较包含 SHAC、SAPO 等策略学习方法；各任务所需训练时间不同。",
    "inference": "附录 D 在 L40S 上测仿真吞吐。附录 C.1 给出的量级为 GD 数分钟、采样优化约 1–2 小时、RL 数小时至数十小时。",
    "reportedCost": "未公布高层 VLM 调用金额与整项研究的总卡时。",
    "arxiv": "2606.04206",
    "doi": "10.48550/arXiv.2606.04206",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2606.04206v1"
      ],
      [
        "发表记录",
        "https://proceedings.mlr.press/v306/cao26w.html"
      ],
      [
        "附录 C.3–C.4 · VLM 与 CMA-ES",
        "https://arxiv.org/html/2606.04206v1#A3.SS4"
      ]
    ],
    "entry": {
      "name": "DLO-Lab",
      "title": "DLO-Lab: Benchmarking Deformable Linear Object Manipulations with Differentiable Physics",
      "year": 2026,
      "category": "线性形变体操作评测",
      "summary": "VLM 提议抓点、分解任务并修订子目标；相关 Agent 实验调用 CMA-ES 搜索动作。",
      "method": "正文§4.3：VLM 选抓点、提出分段奖励/时域/成功标准，见仿真轨迹后改计划。附录C.3（抓点）及C.4（Letter Art、Wiring-ring闭环分解）的优化器均为无梯度 CMA-ES。正文§5.1–5.2的独立对照中，GD 对动作求梯度，SHAC/SAPO 对策略求解析梯度；三组方法分别报告。",
      "platform": "Taichi、Genesis、绳索与线缆操作",
      "question": "可微求解器提供的梯度在哪些任务有帮助，VLM 的长程分解又实际使用哪种优化器？",
      "publication": {
        "status": "已发表",
        "venue": "ICML",
        "year": 2026,
        "format": "会议论文",
        "url": "https://proceedings.mlr.press/v306/cao26w.html"
      },
      "institutions": [
        "马萨诸塞大学阿默斯特分校"
      ],
      "institutionSource": "https://arxiv.org/html/2606.04206v1",
      "project": "https://dlo-lab-26.github.io/"
    }
  },
  "dreamplan": {
    "aliases": [
      "DreamPlan"
    ],
    "interface": "高层从图像选择抓放关键点与手臂，再调用固定原语。世界模型在开发阶段生成候选后果。",
    "update": "GPT-4o 评选想象结果，ORPO 据此更新 Qwen3-VL-8B 规划器；视频模型另学习动作条件分支。",
    "models": "Qwen3-VL-8B 规划器；冻结 CogVideoX-5B I2V 主干，学习 ControlNet 式动作条件分支；GPT-4o 偏好裁判，SAM2 估计物体掩码。",
    "teacher": "GPT-4o 对世界模型预测的执行结果给出偏好，供 ORPO 更新规划器。",
    "data": "零样本 VLM 驱动双臂收集探索交互。第四节记为2,056条训练轨迹，第三节另概述为数百个动作序列、约4小时机器人交互。两种计数单位的对应关系未说明。目标掩码预标，当前掩码用一次手工框初始化。",
    "protocol": "双 Franka FR3 真机，绳索拉直、折布、玩偶手臂复位各10个随机初态。每次评测只执行一次原语，按0、0.5、1评分。微调版三任务平均0.60，零样本同一8B为0.33；是含部分得分的平均分。",
    "training": "世界模型动作条件分支与规划器分别训练。作者报告约 4 小时机器人交互，未给全套 GPU 训练卡时。",
    "inference": "单张 RTX 5090 32 GB，规划器平均 1.12 秒/决策、15.14 TFLOPs；显式评估 4/8 段候选视频分别需 926.32/2,605.56 秒。",
    "reportedCost": "未给 GPT-4o 偏好标注的 token、API 金额或训练总卡时。约 4 小时对应实体机器人采集。",
    "arxiv": "2603.16860",
    "doi": "10.48550/arXiv.2603.16860",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2603.16860"
      ],
      [
        "arXiv 记录",
        "https://arxiv.org/abs/2603.16860"
      ],
      [
        "§III-C · ORPO 规划器",
        "https://arxiv.org/html/2603.16860v1#S3.SS3"
      ]
    ],
    "entry": {
      "name": "DreamPlan",
      "title": "DreamPlan: Efficient Reinforcement Fine-Tuning of Vision-Language Planners via Video World Models",
      "year": 2026,
      "category": "VLM 规划器、学得的视频动力学与高层偏好优化",
      "summary": "高层从图像选择抓放关键点与手臂，再调用固定原语。世界模型在开发阶段生成候选后果。",
      "method": "Qwen 按当前图像与目标图选择抓放关键点和手臂，由固定操作原语执行。世界模型预测各候选结果，GPT-4o 评选最佳候选。ORPO 对高层规划器的响应概率做偏好优化；没有物理回报沿动力学反传至低层 actor。部署时无需视频采样。",
      "platform": "双 Franka FR3、绳索与布料操作",
      "question": "能否把视频预测中的候选结果转为偏好数据，使规划器上线后直接选动作？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2603.16860"
      },
      "institutions": [
        "南加州大学",
        "Toyota Research Institute"
      ],
      "institutionSource": "https://arxiv.org/html/2603.16860",
      "brands": [
        "Franka Robotics"
      ],
      "workTasks": [
        "柔性物操作"
      ]
    }
  },
  "harnesswam": {
    "aliases": [
      "HarnessWAM"
    ],
    "interface": "上层 VLM 将任务图中的语义子目标绑定到 WAM 技能，依据进度与终止证据重试或切换。",
    "update": "高层权重固定、在线更新任务图；低层 WAM 在各基准数据上独立适配，另训练进度预测器。",
    "models": "Qwen3-VL-32B-Instruct 任务管理器，LingBot-VA 技能执行器，进度预测器。",
    "data": "在每个 benchmark 的训练数据上分别微调 WAM，各消融共用同一检查点；进度模型按 episode 划分训练/验证。",
    "protocol": "RoboMemArena 26项长程操作，全任务成功59.6%，子任务69.9%；相同 WAM 静态计划为47.9%、62.0%。RoboCerebra Ideal 全任务23.70%。",
    "training": "对各基准单独适配同一 WAM 架构，另训练进度预测器；未披露统一卡时。",
    "inference": "32B 高层管理器配合 WAM 执行器，按任务事件触发重规划。",
    "reportedCost": "高层按事件触发；未披露涵盖整次操作的货币费用。",
    "arxiv": "2608.09516",
    "doi": "10.48550/arXiv.2608.09516",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2608.09516v1"
      ],
      [
        "arXiv 记录",
        "https://arxiv.org/abs/2608.09516"
      ]
    ],
    "entry": {
      "name": "HarnessWAM",
      "title": "HarnessWAM: Bridging Prediction and Deliberation in World Action Models",
      "year": 2026,
      "category": "agent 编排已学习的 WAM 技能",
      "summary": "上层 VLM 将任务图中的语义子目标绑定到 WAM 技能，依据进度与终止证据重试或切换。",
      "method": "VLM 维护场景信念和任务图，将语义子目标投影到可执行技能；查看进度和边界证据，修改任务状态、重试或恢复。技能内由 WAM 输出动作块；未见跨离散编排/物理转移的任务回报反传。",
      "platform": "RoboMemArena、RoboCerebra",
      "question": "世界动作模型执行局部技能时，高层如何判断一段技能已结束或需要重试？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2608.09516"
      },
      "institutions": [
        "中国科学院自动化研究所",
        "中国科学院大学",
        "引望智能技术",
        "北京理工大学",
        "武汉人工智能研究院"
      ],
      "institutionSource": "https://arxiv.org/html/2608.09516v1"
    }
  },
  "interactvla": {
    "aliases": [
      "InteractVLA"
    ],
    "interface": "Agent 指定末端目标、朝向和夹爪状态；冻结动作专家接受可微控制引导。",
    "update": "软对齐损失回传至测试时的去噪动作变量，模型权重保持冻结；RSI 分支跨尝试修订目标。",
    "models": "冻结 MR-0；在线/部分 RSI 使用 GPT-6.1 Sol，RoboDojo 与 RoboCasa365 的 RSI 使用 GPT-6 Astra。",
    "data": "仿真中沿用已有策略，分别测试轨迹参考、离线 Sol 位姿和在线闭环位姿；RSI 允许多次尝试。另为四项真机任务各采 50 条示范，用于各组共享的 MR-0 基座。",
    "protocol": "LIBERO-Plus 在线 Sol+VLA 93.1%→98.3%；RoboDojo 18.0%→26.0%。多尝试 RSI 分别为 99.4%、48.62%，RoboCasa365 为 89.4%；Dexmal 四项真机另报任务评分及时间。",
    "training": "真机四项任务各采 50 条示范，先训练各对照共享的 MR-0 基座。接入高层 Agent 后，推理引导冻结策略权重，梯度更新本次候选动作。",
    "inference": "计算开销来自推理时对去噪变量求梯度和远程 VLM 规划；未给系统总卡时。",
    "reportedCost": "图 7 以全部 RSI 尝试的 token、端到端时间和环境步相对 Agent+VLA 归一化。真机 Move Cube 的 67.5 秒是平均执行时间。",
    "arxiv": "2611.22584",
    "doi": "10.48550/arXiv.2611.22584",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.22584v1"
      ],
      [
        "作者项目与补充材料",
        "https://lingwupro.github.io/InteractVLA/"
      ]
    ]
  },
  "jil": {
    "aliases": [
      "Judgment-in-the-Loop",
      "JiL"
    ],
    "interface": "WAM 预测动作及继续执行的成功概率，必要时由 GPT 接管并恢复。",
    "update": "终局成败训练判断 LoRA 和预测头；成功恢复片段继续监督独立动作专家。",
    "models": "Fast-WAM、LingBot-VA，另测 Kairos；GPT-6 Astra 获取 RGB-D 并调用操作原语。",
    "data": "判断、校准、恢复收集、测试使用不相交场景种子；一次巩固各仿真任务50条、各物理任务25条，恢复/自主成功/旧示范按1:1:2混合。",
    "protocol": "表1同为30% agent 预算，Fast-WAM 双系统 RoboTwin 2.0 全部为74.5%，LIBERO-Plus 为81.4%；原基座39.8%、51.5%。前者平均 Clean/Random，含接管。",
    "training": "作者为下游流程报告单张 A800，以 TD 和流匹配分别训练判断器与恢复行为。",
    "inference": "Fast-WAM 中判断器有 13M 可训练参数，每动作块增加 1.6 ms；不含远端 GPT 调用。",
    "reportedCost": "披露接管比例与每个动作块的附加延迟，未披露接管时的总 API 费用。",
    "arxiv": "2611.30188",
    "doi": "10.48550/arXiv.2611.30188",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.30188v1"
      ],
      [
        "arXiv 记录",
        "https://arxiv.org/abs/2611.30188"
      ]
    ],
    "entry": {
      "name": "JiL",
      "title": "Calibrating World Action Models: From Adaptive System 2 Takeover to Self-Evolution",
      "year": 2026,
      "category": "通用 agent 与 WAM 接管、修复",
      "summary": "WAM 预测动作及继续执行的成功概率，必要时由 GPT 接管并恢复。",
      "method": "WAM 提议动作，判断 token 预测当前策略继续执行的成功概率，低置信时 GPT 接管，恢复后归还。终局成败经交叉拟合 TD 训练判断 LoRA/预测头；之后成功恢复片段经流匹配训练独立动作专家。无任务回报经世界状态转移对 agent 反传。",
      "platform": "RoboTwin 2.0、LIBERO-Plus 与真机",
      "question": "在固定调用预算下，如何找出值得求助的瞬间，并将恢复行为学回策略？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.30188"
      },
      "institutions": [
        "中南大学",
        "ACE Robotics",
        "悉尼大学",
        "加州大学圣迭戈分校"
      ],
      "institutionSource": "https://arxiv.org/html/2611.30188v1"
    }
  },
  "objectives-as-policies": {
    "aliases": [
      "Objectives as Policies"
    ],
    "interface": "VLM 编写带阶段条件的代价程序，部署时 MPPI 在数字孪生中采样动作序列。",
    "update": "开发阶段修订代价代码，控制阶段滚动更新候选轨迹；未沿接触转移反向传播。",
    "models": "GPT-5.6-sol 编写与修订代价程序；下层物理仿真与 MPC。",
    "data": "来自场景重建、仿真执行统计与物体状态等反馈。修订的是每任务的代价代码，没有报告训练该 LLM 权重。",
    "protocol": "接触操作与真机展示；四个固定仿真场景各做 10 次，未提供反馈的自审 26/40，最多 5 轮修订后 39/40。",
    "training": "开发期用仿真回执修订 VLM 生成的代价程序；未训练 LLM 权重。",
    "inference": "一次 MPPI 规划批次包含 1,000 条候选、每条 600 个物理步；未披露累计 GPU 卡时。",
    "reportedCost": "论文未给训练外开发调用的完整输入、缓存和输出用量，也未给累计的仿真规划卡时。",
    "arxiv": "2611.18298",
    "doi": "10.48550/arXiv.2611.18298",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.18298v1"
      ]
    ],
    "entry": {
      "name": "Objectives as Policies",
      "title": "Objectives as Policies: Vision-Language Model Cost Programs for Contact-Rich Manipulation",
      "year": 2026,
      "category": "Agent 生成代价程序，数字孪生内采样规划",
      "summary": "VLM 编写带阶段条件的代价程序，部署时 MPPI 在数字孪生中采样动作序列。",
      "method": "VLM 把任务写成有阶段条件的代价程序，根据孪生中的试错修订。部署时滚动预测控制对动作序列做 MPPI 采样，选取控制，正文明确无须对接触动力学求导。",
      "platform": "接触操作仿真与真机",
      "question": "接触丰富任务的控制意图，能否写成可在数字孪生内检验和修订的代价函数？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.18298"
      },
      "institutions": [
        "伊利诺伊大学芝加哥分校"
      ],
      "institutionSource": "https://arxiv.org/html/2611.18298v1",
      "project": "https://zihaolu001.github.io/oap-project/"
    }
  },
  "rekep": {
    "aliases": [
      "ReKep"
    ],
    "interface": "VLM 围绕带编号的三维关键点生成 Python 约束，求解器据此规划末端子目标和路径。",
    "update": "随观测更新关键点、子目标与轨迹；无任务特定的语言模型或动作策略训练。",
    "models": "DINOv2 关键点、GPT-4o 生成程序、双退火/SLSQP求解器。",
    "data": "零样本任务指定，不需针对各测试任务提供演示；机器人观测与关键点跟踪用于在线执行。",
    "protocol": "真机单/双臂操作，包含带扰动任务；折叠等设置区分策略可行性和给定可行策略的执行成功率。",
    "training": "无需测试任务的专门训练或示范。",
    "inference": "第一次全局加局部求解约 1 秒；之后局部求解约 10 Hz，此为数值优化循环频率。",
    "reportedCost": "论文给出轨迹求解速度，未披露完整运行卡时或 GPT 调用账单。",
    "arxiv": "2409.01652",
    "doi": "10.48550/arXiv.2409.01652",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2409.01652"
      ],
      [
        "作者项目与补充材料",
        "https://rekep-robot.github.io/"
      ]
    ],
    "entry": {
      "name": "ReKep",
      "title": "ReKep: Spatio-Temporal Reasoning of Relational Keypoint Constraints for Robotic Manipulation",
      "year": 2024,
      "category": "VLM 输出几何约束，数值求解轨迹",
      "summary": "VLM 围绕带编号的三维关键点生成 Python 约束，求解器据此规划末端子目标和路径。",
      "method": "根据带编号的3D关键点生成阶段子目标和路径约束（Python代价函数）。双退火作全局搜索、SLSQP作局部优化，更新末端子目标/轨迹，随关键点观测重新规划；没有学得的状态转移模型向 actor 或 VLM 反传。",
      "platform": "单臂与双臂真机",
      "question": "如何将自然语言任务转成物体关键点之间可计算、可在线修订的空间关系？",
      "publication": {
        "status": "已发表",
        "venue": "CoRL",
        "year": 2024,
        "format": "会议论文",
        "url": "https://proceedings.mlr.press/v270/huang25g.html",
        "note": "CoRL 2024 会议论文，PMLR 第 270 卷于 2025 年出版。"
      },
      "institutions": [
        "斯坦福大学",
        "哥伦比亚大学"
      ],
      "institutionSource": "https://arxiv.org/html/2409.01652",
      "workTasks": [
        "抓取与放置"
      ],
      "project": "https://rekep-robot.github.io/"
    }
  },
  "voxposer": {
    "aliases": [
      "VoxPoser"
    ],
    "interface": "LLM 生成三维可供性与避障价值图，滚动规划器据此产生末端轨迹。",
    "update": "在线更新价值图和动作；推动实验另从真实交互学习动力学。",
    "models": "GPT-4 API 生成程序，外接视觉与跟踪模块。",
    "data": "通用语言模型只用提示样例。推动实验单独研究用在线交互学习动力学；其余任务可用已有几何先验。",
    "protocol": "真实桌面操作、不同指令与扰动；另测需要推理物体动力学的推动任务。",
    "training": "使用提示示例；推动实验另设在线交互学习动力学的分支。",
    "inference": "VLM 代码生成、三维建图与候选动作评估分别消耗计算，未披露整组卡时。",
    "reportedCost": "未披露 GPT-4 调用的完整计费明细；在线学习动力学的实验单列。",
    "links": [
      [
        "报告与执行协议",
        "https://proceedings.mlr.press/v229/huang23b.html"
      ],
      [
        "作者项目与补充材料",
        "https://voxposer.github.io/"
      ]
    ]
  },
  "world-action-agent": {
    "aliases": [
      "World Action Agent",
      "WAA"
    ],
    "interface": "主 Agent 与想象子 Agent 在点云中预演目标位姿，用 IK 和运动规划验证可达性和碰撞。",
    "update": "根据几何预演修订动作和技能库；独立分支以监督学习蒸馏主 Agent 的工具调用。",
    "models": "Gemini 3.7 Flash 运行主/子 agent；另以 Qwen3.5-9B LoRA 蒸馏主 agent，子 agent 与 grounding 仍用 Gemini。",
    "teacher": "用 Gemini 主 Agent 的成功工具调用监督 Qwen3.5-9B。",
    "data": "技能库只从 LIBERO-90 演进；小模型另用112个成功 LIBERO-Pro episode、1,774次主 agent 工具调用，二者训练数据不同。",
    "protocol": "装载固定技能的 WAA 在 LIBERO-Pro 得75.6%；小模型另训的域外测试从1.7%到43.3%；另测 robosuite。",
    "training": "小模型 LoRA 使用 4×H20 训练 9.5 小时，范围仅含主 Agent 蒸馏。",
    "inference": "主配置使用远程 Gemini 运行主/子 Agent；局部蒸馏后的子 Agent 和视觉定位仍由 Gemini 完成。",
    "reportedCost": "表2作者报告每回合平均0.1996美元、31.05次模型调用、150.47秒、193.62k输入和5.45k输出 token；Show-Harness 同表0.5021美元。",
    "derivedCost": "仅主 Agent 的 LoRA 蒸馏为 4×9.5 = 38 H20 卡时。",
    "arxiv": "2609.29964",
    "doi": "10.48550/arXiv.2609.29964",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2609.29964v1"
      ],
      [
        "arXiv 记录",
        "https://arxiv.org/abs/2609.29964"
      ]
    ],
    "entry": {
      "name": "World Action Agent",
      "title": "World Action Agent: Harnessing VLMs for Robot Manipulation via World Action Rehearsal",
      "year": 2026,
      "category": "agent 视觉预演",
      "summary": "主 Agent 与想象子 Agent 在点云中预演目标位姿，用 IK 和运动规划验证可达性和碰撞。",
      "method": "在渲染或重建的点云内，主 agent 与 Imagination Agent 预览透明机械臂目标位姿，调用 IK/cuRobo 检查可达与碰撞，再修订并执行。预览反馈通过新提示返回；Qwen 学习使用工具时有监督损失，没有任务回报沿物体动力学反传。",
      "platform": "LIBERO 系列与 robosuite",
      "question": "在提交动作之前进行几何预演，能否降低抓取姿态和可达性错误？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2609.29964"
      },
      "institutions": [
        "香港科技大学（广州）",
        "香港中文大学",
        "Knowin AI"
      ],
      "institutionSource": "https://arxiv.org/html/2609.29964v1"
    }
  },
  "roboescape": {
    "aliases": [
      "RoboEscape"
    ],
    "interface": "被测模型使用导航、观测与操作接口，在单次连续尝试中逐步打开房间机关。",
    "update": "基准验证房间可解性并对冻结模型计分，不更新被测模型。",
    "models": "11 款模型，包括 GPT-6.2 Sol/Astra、DeepSeek-V4.1-Flash、LongCat-2.5、Gemini 4 Neon；Qwen3.8-27B 本地，其余经 API。",
    "data": "基准生成与求解器验证；测试 Agent 直接运行。单房间 20 关，多房间 80 关；不同模型的覆盖量有别。",
    "protocol": "RoboEscape / Isaac Sim，总计 560 次计分尝试；11 款均测 Basic，4 款测全 100 关。",
    "training": "基准评测不更新被测智能体；关卡先用求解器验证可解性。",
    "inference": "Qwen3.8-27B 以 vLLM BF16 自托管，其余模型经 API；未披露各配置总卡时。",
    "reportedCost": "作者在 20 个固定多房间关卡用 11 月目录价折算每次尝试的平均开销。Sol 约 28 美元，Astra 46 美元，DeepSeek 高峰/闲时 3.7/1.8 美元，LongCat 4.4 美元。DeepSeek 输入缓存读取占 98%。",
    "arxiv": "2612.02012",
    "doi": "10.48550/arXiv.2612.02012",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2612.02012"
      ]
    ],
    "entry": {
      "name": "RoboEscape",
      "title": "RoboEscape: Generating Verifiable Escape Rooms for Long-Horizon Robot-Use Agents",
      "year": 2026,
      "category": "移动操作长程基准",
      "summary": "被测模型使用导航、观测与操作接口，在单次连续尝试中逐步打开房间机关。",
      "method": "生成含线索、机械机关和不可逆错误的房间，用符号计划与 Isaac Sim 验证可解性。模型在单次连续尝试中观察、导航、操作联动机制。",
      "platform": "Isaac Sim 多房间移动操作",
      "question": "包含线索和不可逆错误的连续任务，怎样衡量智能体的长期规划和物理执行？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2612.02012"
      },
      "institutions": [
        "复旦大学",
        "清华大学",
        "美团"
      ],
      "institutionSource": "https://arxiv.org/html/2612.02012",
      "code": "https://github.com/FudanCVL/roboescape",
      "project": "https://FudanCVL.github.io/robotics/roboescape/"
    }
  },
  "robotworld": {
    "aliases": [
      "RobotWorld"
    ],
    "interface": "被测模型通过各本体的原生传感和动作工具控制，隐藏判定器计算任务成败。",
    "update": "标准协议固定五个被测模型及动作预算，评测过程无训练。",
    "models": "训练：纯评测，不更新模型。推理：2026 年 10 月原论文的五模型是 GPT-6 Astra、Claude Opus 5.5、Kimi K3、DeepSeek V4.1 Flash、Gemini 3.8 Flash。11 月项目页有不同 CLI 配置，不替换这里的原始数。",
    "data": "84 个选定任务，每模型每任务一次，共 420 次；受物理步数与非动作调用双重上限约束。各模型的费用对齐整段记录，可能含评分截止后继续运行的部分。",
    "protocol": "GPT-6 Astra、Claude Opus 5.5、Kimi K3、DeepSeek V4.1 Flash 与 Gemini 3.8 Flash 分别完成 16、13、2、1、1 项；每个模型均测试 84 项，每项一次。",
    "training": "标准评测不训练模型。",
    "inference": "五模型各测 84 题。附录给累计墙钟时间，各模型、模拟器的合计 GPU 卡时未披露。",
    "reportedCost": "附录表 14 按历史目录价核算 84 项任务总量，含失败。DeepSeek 为 907M token / 34.49 美元；Kimi K3 仅 57 项有有效用量，按均值外推为 2.00B token / 624.09 美元；Astra 约 941M token / 9,913 美元。",
    "arxiv": "2610.10409",
    "doi": "10.48550/arXiv.2610.10409",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2610.10409"
      ],
      [
        "作者项目与补充材料",
        "https://robotworldai.github.io/"
      ]
    ],
    "entry": {
      "name": "RobotWorld",
      "title": "RobotWorld: Benchmarking Multimodal Agents for Robot Use Across Diverse Tasks and Embodiments",
      "year": 2026,
      "category": "跨具身的直接工具控制基准",
      "summary": "被测模型通过各本体的原生传感和动作工具控制，隐藏判定器计算任务成败。",
      "method": "让固定多模态 Agent 用原生观测与动作接口闭环控制，在 18 类平台和 20 个既有环境评测操控、移动操作、运动控制、驾驶及空中控制。主论文禁止环境侧代码控制，辅助计算和图像查看按任务授权；隐藏可执行判定器计成败。",
      "platform": "跨 18 类本体、20 个环境的仿真基准",
      "question": "一种通用智能体跨机械臂、移动机器人和飞行器时，哪些控制能力可以迁移？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2610.10409",
        "note": "作者在项目页以 RobotWorld 团队署名，论文列出逐位研究者。"
      },
      "institutions": [
        "RobotWorld 团队"
      ],
      "institutionSource": "https://robotworldai.github.io/",
      "code": "https://github.com/robotworldai/robotworld",
      "project": "https://robotworldai.github.io/"
    }
  },
  "ruibench": {
    "aliases": [
      "RUIBench",
      "RUIKit",
      "RUIBench / RUIKit"
    ],
    "interface": "比较不同动作层级与单步、程序式交互，在共用感知、控制与计分环境下运行。",
    "update": "主体固定前沿模型、切换接口；另按固定接口独立训练 12 个小模型 LoRA。",
    "models": "Claude Code / Opus 5.5；Codex / GPT-6 Astra；Qwen3.5-4B 学生、Qwen3.8-Max 示教。",
    "teacher": "固定接口的 300 条轨迹中，30% 取自 Qwen3.8-Max 成功回合，70% 来自脚本。",
    "data": "每个固定接口 300 条训练轨迹，30% 来自 Qwen3.8-Max 成功回合，70% 来自脚本；分别微调 12 个 LoRA，RUI-Free 无专属数据。",
    "protocol": "30 项、五套任务、13 个接口；每个前沿 Agent 1,950 个仿真回合。另有真机验证。",
    "training": "不同固定接口独立训练 12 个 LoRA；姿态单步接口训练约 400 美元，按作者的 2.68 美元/H200 卡时估价。",
    "inference": "前沿模型使用 API，本地 Qwen 推理按相同 H200 单价估算。",
    "reportedCost": "表 3 单步姿态：Claude $1.19、Codex $1.58、微调 Qwen 约 $0.56/测试回合。Qwen 的 $0.56 是本地 GPU 估值，训练 $0.4K 另计。",
    "derivedCost": "作者将姿态单步接口的训练金额取整至约 400 美元，按 2.68 美元/H200 卡时反推约 149 卡时。",
    "arxiv": "2611.31115",
    "doi": "10.48550/arXiv.2611.31115",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.31115"
      ],
      [
        "作者代码",
        "https://github.com/showlab/RUIBench"
      ]
    ],
    "entry": {
      "name": "RUIBench",
      "title": "RUIBench: What Makes a Good Robot-Use Interface?",
      "year": 2026,
      "category": "动作接口与程序接口的对照",
      "summary": "比较不同动作层级与单步、程序式交互，在共用感知、控制与计分环境下运行。",
      "method": "固定模型和环境，只换可以发出的命令及每次调用可以组合的动作数；同时对每种固定接口训练小模型，看接口会否改变其可学性。",
      "platform": "五套任务的仿真评测与真机验证",
      "question": "在同一机器人和感知条件下，哪种接口有利于现成模型执行，又容易被小模型学习？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.31115"
      },
      "institutions": [
        "新加坡国立大学 Show Lab"
      ],
      "institutionSource": "https://github.com/showlab/RUIBench",
      "code": "https://github.com/showlab/RUIBench",
      "project": "https://showlab.github.io/RUIBench"
    }
  },
  "toward-agentic-robotics": {
    "aliases": [
      "Toward Agentic Robotics"
    ],
    "interface": "比较代码、操作原语和 VLA 等动作接口，以及离线编程、失败求助和全在线调用。",
    "update": "高层模型权重固定，开发回合修订程序；低层执行使用已有检查点及基准适配版。",
    "models": "Gemini 3.8 Flash、Claude Sonnet/Opus 5.5 为主，另含 GPT-6 Astra、Gemini 4 Argon、两种本地 Qwen3.6 等；冻结 π0.5 等多个执行器。",
    "data": "使用开发回合生成并选择代码；复用已有 VLA 检查点与不同基准的适配版本。该研究的程序进化不更新 LLM。",
    "protocol": "RoboMME、LIBERO/PRO、RoboDojo、RoboCasa365、RoboTwin 2.0、ManiSkill3、VLABench、SimplerEnv；另有 YAM 验证。",
    "training": "复用既有 VLA 与基准适配检查点。开发和评测合计涉及 489,380 条核心 rollout；未分离出预训练成本。",
    "inference": "有日志的批次合计 12,103 H100 卡时和 35.8B token。计入早期批次后，作者估整项研究超过 28,000 H100 卡时与 42B token。",
    "reportedCost": "作者按目录价核算，有完整日志的批次约 95,600 美元；含早期批次的全研究估算超过 120,000 美元。两数仅计 VLM API，GPU 与实机另计。",
    "arxiv": "2611.34778",
    "doi": "10.48550/arXiv.2611.34778",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.34778"
      ]
    ],
    "entry": {
      "name": "Toward Agentic Robotics",
      "title": "Toward Agentic Robotics: A Large-Scale Study of Harness Design for Robot-Use Agents",
      "year": 2026,
      "category": "多种机器人接口的系统对照",
      "summary": "比较代码、操作原语和 VLA 等动作接口，以及离线编程、失败求助和全在线调用。",
      "method": "从 VLM 或既有 VLA 出发，对照程序形态、动作层级、感知工具和调用时机。设计包含离线生成后冻结、失败时求助及全在线。",
      "platform": "八类仿真平台与 YAM 真机",
      "question": "当模型、感知与动作接口同时影响结果时，如何通过大规模对照分离它们的贡献？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.34778"
      },
      "institutions": [
        "Google",
        "埃默里大学",
        "南加州大学",
        "佛罗里达大学",
        "芝加哥大学",
        "加州大学圣巴巴拉分校",
        "俄亥俄州立大学",
        "阿拉巴马大学伯明翰分校"
      ],
      "institutionSource": "https://arxiv.org/html/2611.34778",
      "brands": [
        "I2RT"
      ],
      "code": "https://github.com/google-research/x-as-policies"
    }
  },
  "gr-mg": {
    "aliases": [
      "GR-MG"
    ],
    "interface": "控制策略反馈任务进度，图像生成器提出视觉目标，目标条件策略据此输出动作。",
    "update": "两个模块分别训练，进度反馈在执行时连接二者。",
    "models": "进度条件图像编辑扩散、文本+目标图像的控制策略，策略初始化自 GR-1 式 Ego4D 视频预训练。",
    "data": "带文字但没动作的人类活动视频，无文字但有动作的机器人轨迹，及完整标注数据。",
    "protocol": "CALVIN ABC→D 五步链平均完成数4.04（比较值3.35，单位为任务数）；真实机械臂58种任务，常规78.1%、泛化60.6%。",
    "training": "使用部分标注数据分别训练编辑扩散与动作策略；未披露完整卡型和时长。",
    "inference": "视觉目标生成器与目标条件策略按进度交替执行；未披露总推理卡时。",
    "reportedCost": "未披露整套训练或单回合推理的货币金额。",
    "arxiv": "2408.14368",
    "doi": "10.1109/LRA.2025.3526436",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2408.14368"
      ],
      [
        "作者项目与补充材料",
        "https://gr-mg.github.io/"
      ]
    ],
    "entry": {
      "name": "GR-MG",
      "title": "GR-MG: Leveraging Partially Annotated Data via Multi-Modal Goal-Conditioned Policy",
      "year": 2024,
      "category": "进度引导视觉目标与控制",
      "summary": "控制策略反馈任务进度，图像生成器提出视觉目标，目标条件策略据此输出动作。",
      "method": "策略回传估计进度以更新下一张目标图；训练时用真实未来帧分别优化图像扩散去噪损失和多模态动作策略。原文明确两模块独立训练，因而运行时反馈并非任务损失可微地穿过二者。",
      "platform": "CALVIN 与真实机械臂",
      "question": "如何利用缺少动作或语言标签的数据共同学习视觉目标与控制策略？",
      "publication": {
        "status": "已发表",
        "venue": "IEEE RA-L",
        "year": 2025,
        "format": "期刊论文",
        "url": "https://doi.org/10.1109/LRA.2025.3526436",
        "note": "2024 年公开预印本，IEEE RA-L 于 2025 年 2 月出版。"
      },
      "institutions": [
        "中国科学院自动化研究所",
        "中国科学院大学",
        "字节跳动"
      ],
      "institutionSource": "https://arxiv.org/html/2408.14368",
      "code": "https://github.com/bytedance/GR-MG",
      "project": "https://gr-mg.github.io/"
    }
  },
  "objmimic": {
    "aliases": [
      "ObjMimic",
      "对象轨迹跟踪"
    ],
    "interface": "低层 actor 接收物体六自由度参考轨迹，输出连续控制动作。",
    "update": "通过接触世界模型反传想象回报至 actor；黑盒仿真的有限差分检验梯度方向，可靠性不足时接 critic。",
    "models": "接触世界模型 CP-WM 约 2.7M 参数，连续 actor 约 1.4M 参数，另有几何接触图与可靠性预测头。",
    "data": "ManiSkill3+Panda，595件物体；程序化生成器最多100k轨迹，主比较10k程序轨迹加来自 DexYCB、HO3D 等数据的视频训练轨迹。五套视频过滤后共5.8k，含留出评测。",
    "protocol": "在新轨迹、新物体、留出的接触组合与视频参考轨迹上测试成功率，并核对策略梯度方向。另有实体机器人实验。",
    "training": "8 卡节点，达到 S* 共用 207 GPU 卡时，包括采集、探测与训练。S* 为 PPO-Sim 最终成功率的 80%，达到同一阈值所需卡时约为 PPO-Sim 的 1/10.2。",
    "inference": "低层 actor 约 1.4M 参数，接触世界模型约 2.7M；未披露单次实体执行的金额。",
    "reportedCost": "论文披露达到特定训练阈值的 GPU 小时，未披露整套货币支出。",
    "derivedCost": "以 2% 的常规步启动双向探针、每次另做两步，额外仿真步数约为常规采集的 4%。",
    "arxiv": "2611.39343",
    "doi": "10.48550/arXiv.2611.39343",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2611.39343v1"
      ],
      [
        "arXiv 记录",
        "https://arxiv.org/abs/2611.39343"
      ],
      [
        "§III-D · 连续策略更新",
        "https://arxiv.org/html/2611.39343v1#S3.SS4"
      ]
    ],
    "entry": {
      "name": "ObjMimic",
      "title": "Amortizing Object-Trajectory Tracking with a Differentiable Contact World Model",
      "year": 2026,
      "category": "可微接触动力学与轨迹跟踪",
      "summary": "低层 actor 接收物体六自由度参考轨迹，输出连续控制动作。",
      "method": "黑盒接触仿真在同一状态执行 a±0.05u，比较模型 JVP 和模拟器对物体运动、奖励的有限差分；方向余弦>0.5且两个分支同接触模式时给可靠标签。ρ 预测每步继续想象的概率，否则接 critic；回报经可微接触模型更新 actor。目标是6DoF物体参考轨迹，没有发出语言子目标的 planner。",
      "platform": "ManiSkill3、Panda 与实机",
      "question": "学习模型的接触梯度何时足以训练连续策略，何时应提前截断想象轨迹？",
      "publication": {
        "status": "预印本",
        "venue": "arXiv",
        "year": 2026,
        "format": "预印本",
        "url": "https://arxiv.org/abs/2611.39343"
      },
      "institutions": [
        "纽约大学"
      ],
      "institutionSource": "https://arxiv.org/html/2611.39343v1"
    }
  },
  "robodreamer": {
    "aliases": [
      "RoboDreamer"
    ],
    "interface": "将语言成分组合成视频计划，再用逆动力学预测机器人动作。",
    "update": "分别学习视频扩散与逆动力学；生成阶段的去噪引导作用于视频。",
    "models": "T5-XXL 文本编码、视频扩散 U-Net、多模态条件、逆动力学解码。",
    "data": "RT-1 约70k示范、约500种任务用于视频生成；动作执行在另一套 RLBench 实验评价。",
    "protocol": "6个所测 RLBench 任务平均49.3%，同文 UniPi 对照41.0%；视频生成的人评/FVD为独立指标。",
    "training": "附录 A.1 的视频扩散模型使用约 100 张 V100，batch 256；未给总训练时长。",
    "inference": "以逆动力学将视频计划转换为机器人动作，未披露每次执行的完整卡时。",
    "reportedCost": "披露训练设备规模，未给完整运行金额。",
    "arxiv": "2404.12377",
    "doi": "10.48550/arXiv.2404.12377",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2404.12377"
      ],
      [
        "发表记录",
        "https://proceedings.mlr.press/v235/zhou24f.html"
      ]
    ],
    "entry": {
      "name": "RoboDreamer",
      "title": "RoboDreamer: Learning Compositional World Models for Robot Imagination",
      "year": 2024,
      "category": "组合式视频世界模型控制机械臂",
      "summary": "将语言成分组合成视频计划，再用逆动力学预测机器人动作。",
      "method": "语言指令被分解成可组合成分，以组合扩散生成视频计划，再由逆动力学模型预测可执行动作。扩散中的得分引导影响生成视频，不等于任务奖励沿物理转移更新执行策略。",
      "platform": "RT-1 视频、RLBench 操作仿真",
      "question": "如何复用训练中见过的语义成分，为新的指令组合生成可执行视频计划？",
      "publication": {
        "status": "已发表",
        "venue": "ICML",
        "year": 2024,
        "format": "会议论文",
        "url": "https://proceedings.mlr.press/v235/zhou24f.html"
      },
      "institutions": [
        "香港科技大学",
        "麻省理工学院",
        "加州大学圣迭戈分校",
        "Google Research",
        "马萨诸塞大学阿默斯特分校",
        "MIT-IBM Watson AI Lab"
      ],
      "institutionSource": "https://arxiv.org/html/2404.12377",
      "project": "https://robovideo.github.io/"
    }
  },
  "supermimic": {
    "aliases": [
      "SuperMimic"
    ],
    "interface": "用连续低层策略跟踪人体动作参考，输出人形关节控制。",
    "update": "在物理仿真中学习共享动力学，沿短程想象反传跟踪误差以更新低层控制策略。",
    "models": "学习的共享动力学模型与连续人体动作跟踪策略。",
    "data": "仿真交互状态转移及人体参考动作。动作库从 1 到 264 小时，部署 Unitree G1。",
    "protocol": "Unitree G1 执行全身参考动作。确定性仿真中两张 H100 训练 9.8 小时达到零失败；实体展示单列。",
    "training": "1×H100 训练约 3 小时超过 SONIC 归一化回报；2×H100 训练 9.8 小时在确定性仿真达到零失败。",
    "inference": "Unitree G1 运行已训练低层策略；真机展示与仿真成功率分开记录。",
    "reportedCost": "作者报告两组达到不同性能目标的计算量，未披露对应货币支出和实机费用。",
    "derivedCost": "双卡配置合计 2×9.8 = 19.6 H100 卡时；单卡 3 小时对应另一性能目标。",
    "arxiv": "2610.28480",
    "doi": "10.48550/arXiv.2610.28480",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/abs/2610.28480"
      ],
      [
        "作者项目与补充材料",
        "https://supermimic.github.io/"
      ]
    ]
  },
  "susie": {
    "aliases": [
      "SuSIE"
    ],
    "interface": "图像编辑模型提出视觉子目标，图像目标条件策略在闭环中生成实际动作。",
    "update": "图像编辑与动作控制模型分别接受监督训练。",
    "models": "InstructPix2Pix 预训练图像编辑模型、图像目标条件的扩散动作策略。",
    "data": "CALVIN 的机器人 play 数据、BridgeData V2 真实操作数据，配合预训练图像编辑模型；有语言注释的轨迹可用于学习生成语义子目标。",
    "protocol": "CALVIN ABC→D 五指令全成率26%；另测真实机械臂跨物体、跨场景任务。",
    "training": "图像编辑模型用 TPU v4-64 微调 17 小时（40k 步），动作策略用 TPU v4-8 训练 15 小时（445k 步）。",
    "inference": "图像编辑模型生成子目标，再运行目标条件策略；未给完整部署卡时。",
    "reportedCost": "报告分别给出两段微调所用的 TPU 规格和时长；预训练基础模型另计，未披露对应货币账单。",
    "arxiv": "2310.10639",
    "doi": "10.48550/arXiv.2310.10639",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2310.10639"
      ],
      [
        "发表记录",
        "https://proceedings.iclr.cc/paper_files/paper/2024/hash/8ea50bf458f6070548b11babbe0bf89b-Abstract-Conference.html"
      ]
    ]
  },
  "unipi": {
    "aliases": [
      "UniPi"
    ],
    "interface": "在语言条件下生成视频计划，通过逆动力学将相邻图像映射为七维动作。",
    "update": "训练层级视频扩散与独立逆动力学模型，测试引导作用在视频采样上。",
    "models": "T5-XXL 文本编码，模拟任务使用各1.7B参数的首帧条件视频扩散模型与时间超分模型，另训练逆动力学网络。",
    "data": "组合方块任务使用脚本产生的200k视频，按语言指令70/30划分；多环境实验也用脚本生成200k视频；现实视频实验另用了预训练视频模型。",
    "protocol": "仿真方块放置/空间关系测试以及10种训练任务到3种未见任务的迁移；现实机器人部分另报告生成视频计划，不代表同协议真机控制成功率。",
    "training": "首帧条件视频生成和时间超分使用 256 个 TPU v4 芯片；每个扩散模型训练 200 万步、batch 2,048。总芯片小时未披露。",
    "inference": "逆动力学从视频计划生成动作；未给单回合完整推理用量。",
    "reportedCost": "没有完整训练或单回合推理金额。",
    "arxiv": "2302.00111",
    "doi": "10.48550/arXiv.2302.00111",
    "links": [
      [
        "论文与执行协议",
        "https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf"
      ],
      [
        "arXiv 记录",
        "https://arxiv.org/abs/2302.00111"
      ]
    ],
    "entry": {
      "name": "UniPi",
      "title": "Learning Universal Policies via Text-Guided Video Generation",
      "year": 2023,
      "category": "视频计划与逆动力学",
      "summary": "在语言条件下生成视频计划，通过逆动力学将相邻图像映射为七维动作。",
      "method": "从初始帧和语言生成分层视频计划，独立训练的逆动力学模型将相邻帧映射为七维动作。测试时可以通过图像先验引导视频采样；梯度作用于生成过程，没有真实任务回报沿动作条件动力学反传至策略或语言 agent。",
      "platform": "语言条件的方块操作等仿真环境",
      "question": "直接生成期望发生的视频，能够在多大程度上替代显式的动作空间规划？",
      "publication": {
        "status": "已发表",
        "venue": "NeurIPS",
        "year": 2023,
        "format": "会议论文",
        "url": "https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf"
      },
      "institutions": [
        "麻省理工学院",
        "Google DeepMind",
        "加州大学伯克利分校",
        "佐治亚理工学院",
        "阿尔伯塔大学"
      ],
      "institutionSource": "https://proceedings.neurips.cc/paper_files/paper/2023/file/1d5b9233ad716a43be5c0d3023cb82d0-Paper-Conference.pdf",
      "project": "https://universal-policy.github.io/"
    }
  },
  "wmpo": {
    "aliases": [
      "World Model-based Policy Optimization",
      "WMPO"
    ],
    "interface": "视频世界模型接收动作并产生模拟观测，奖励模型给分，VLA 采样离散动作 token。",
    "update": "GRPO 以组内优势更新 VLA 的动作概率；策略梯度来自对数似然。",
    "models": "OpenVLA-OFT 改为并行离散动作 token，视频扩散世界模型、视频奖励模型。",
    "data": "OXE预训练世界模型；在策略行为数据微调。MimicGen 每任务300条示范作策略 SFT，另比128或1,280条真实环境产生的策略轨迹，真实环境在仿真实验指任务模拟器。",
    "protocol": "MimicGen 四项精细操作，每任务128个初态；另有真机操作实验。",
    "training": "OpenVLA-OFT 的监督微调用 8×H100，世界模型训练与后续策略优化用 32×H100；未披露可换算总卡时的统一时长。",
    "inference": "VLA 在仿真及真机评测中执行动作，单回合部署费用未披露。",
    "reportedCost": "作者报告不同阶段的设备数量，未提供统一时长或实际货币支出。",
    "arxiv": "2511.09515",
    "doi": "10.48550/arXiv.2511.09515",
    "links": [
      [
        "论文与执行协议",
        "https://arxiv.org/html/2511.09515"
      ],
      [
        "发表记录",
        "https://openreview.net/pdf?id=qE2FyvRvuF"
      ]
    ]
  }
};
  window.ROBOT_USE_RECORDS = records;
  const present = new Set(window.PAPERS.map(paper => paper.id));
  for (const [id, record] of Object.entries(records)) {
    const entry = record.entry;
    if (!entry || present.has(id)) continue;
    const {name, title, year, category, summary, method, platform, question, publication,
      institutions, institutionSource, code, project, brands, workTasks, sources} = entry;
    const source = record.links[0][1];
    window.PAPERS.push({
      id, name, title, year, category, summary, method, platform, paper:source, project, code,
      brands:brands || [], sources:sources || [], tasks:record.data, result:record.protocol,
      resources:record.links.slice(1).map(([label,url]) => ({label,url}))
    });
    window.INSTITUTIONS[id] = {names:institutions, source:institutionSource};
    window.PUBLICATIONS[id] = publication;
    window.WORK_TASKS[id] = workTasks || [];
    if (window.READINGS) {
      window.READINGS[id] = {
        tldr:summary, question, methodIntro:method, source,
        nodes:[['执行接口',record.interface],['更新对象',record.update]],
        diagramCaption:'按论文中的执行接口和更新对象整理。'
      };
    }
  }
})();
