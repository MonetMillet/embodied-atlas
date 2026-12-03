window.PAPERS = [
  {
    "id": "pear",
    "name": "PEAR / Robot-Use RL",
    "title": "Training Reasoning Models in Simulation to Natively Use Real Robots",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "双臂 YAM",
    "summary": "27B 推理模型在仿真中尝试操作，通过成败奖励学习从相机观测直接给出末端目标位姿，部署时交由逆运动学执行。",
    "compute": "LIBERO 与 RoboDojo 两阶段训练实际使用约 5 万 H100 等效卡时。新版引擎约 3 万卡时是作者估算。单 GB300 量化吞吐为 747 token/s，正式评测使用 BF16。",
    "tasks": "真实 YAM 抓取 10 种物体各 2 次，在 5 个布局中排块各 2 次。仿真训练见过两种技能，未用真机示范。",
    "result": "30 次实测中，基础模型成功 0 次，仅 LIBERO 训练成功 7 次，两阶段训练成功 18 次（抓取 12/20，排块 6/10）。另在 RoboDojo 54 种设置中成功 21/540，370 次耗尽上下文。",
    "paper": "https://arxiv.org/html/2611.18562v2",
    "project": "https://mit-han-lab.github.io/pear-blog/",
    "code": "https://github.com/mit-han-lab/pear",
    "sources": [
      "扩展综述"
    ],
    "method": "机器人每轮提供多视角图像、状态和历史。Qwen3.8-27B 选择末端位姿，LIBERO 上先做 225 步 RL，再在两项 RoboDojo 任务做 115 步。绘画和化学实验另属定性演示。",
    "record": "FastRUA 在同一 ORA 框架的 RoboLab-120 仿真中比较了基础权重 52.5%（240 回合）与 PEAR 权重 61.9%（239 回合）。",
    "resources": [
      {
        "label": "外部采用 · ORA 实测",
        "url": "https://github.com/fast-rua/ORA#new-in-v01"
      }
    ],
    "brands": [
      "I2RT"
    ],
    "hardwareNote": "使用双臂 I2RT YAM 进行抓取和积木摆放；30 次独立真机测试集中在这两项技能。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.18562v2"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "captain",
    "name": "CaPtain",
    "title": "CaPtain: A Pipeline for Post-Training Code-as-Policy Robot Agents",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "Astrabot XR1",
    "summary": "让 4B 模型反复写 Python 操作机器人，在仿真中用能看见环境状态的价值模型判断每轮程序调用的贡献。",
    "compute": "监督微调用 120 H100 卡时，强化学习用约 1,290 H100 卡时（含重启）。LIBERO 中八回合共享一张 GPU，感知服务另计。",
    "tasks": "在 XR1 的粗略仿真中适配后，作者展示把黄块放上木盘、按颜色与形状把蓝块放进矩形托盘。",
    "result": "真机只披露两个成功案例。LIBERO-PRO 的三套短任务为 78.5%（600 回合），四套任务为 68.6%（800 回合），要求正确报告完成时为 58.9%。",
    "paper": "https://arxiv.org/html/2610.40799v1",
    "project": "https://waltstephen.github.io/captain/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "22 项低层接口涵盖感知、测量及运动。模型读取执行回执再修改程序。训练阶段的价值函数使用仿真状态，部署仅保留策略和控制接口。",
    "record": "项目公开代码、数据和权重。PEAR 将其列为相关的多轮代码策略。",
    "resources": [
      {
        "label": "PEAR 文献定位",
        "url": "https://arxiv.org/html/2611.18562v2#S2"
      }
    ],
    "brands": [
      "Astrabot"
    ],
    "hardwareNote": "论文 §4 将真实双臂平台标为 Astrabot XR1。两个真机案例与 LIBERO 的仿真回合分别统计。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2610.40799v1"
      }
    ]
  },
  {
    "id": "agenticroborl",
    "name": "AgenticRoboRL",
    "title": "AgenticRoboRL: Bringing Coding-Agent Post-Training to Agentic Robotics",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "仿真 · LIBERO",
    "summary": "训练一个 9B 上层规划器选择技能或编写程序，在会执行动作的底层模块保持冻结时比较两种接口。",
    "compute": "RPent 官方配置为单节点 8 个 GPU 进程。监督阶段 626 步，RL 检查点使用 2,304 个回合与 206 个优化步。具体 GPU 型号、总卡时未给出。",
    "tasks": "RPent 接口在 LIBERO-PRO 全部 800 回合评估，CaP-X 代码接口在另一个子集评测。两组均为仿真。",
    "result": "RPent 上基础、监督微调、再做 RL 分别为 18.1%、65.1%、71.0%。同一检查点在 LIBERO-Plus 为 72.2%。CaP-X 子集从 2.7% 提高到 28.5%。",
    "paper": "https://arxiv.org/html/2610.28589v2",
    "project": "https://xinxinliu-ai.github.io/AgenticRoboRL/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "规划器先模仿教师的成功轨迹，再在同一起点进行分组优化。RPent 执行冻结的 VLA 技能，CaP-X 负责运行生成的代码。",
    "record": "CaPtain 对照其冻结 VLA 接口，PEAR 亦列入同期工作。",
    "resources": [
      {
        "label": "官方训练配置",
        "url": "https://github.com/xinxinliu-ai/AgenticRoboRL/blob/main/harnesses/rpent_libero/harness.yaml"
      },
      {
        "label": "CaPtain 对照",
        "url": "https://arxiv.org/html/2610.40799v1"
      }
    ],
    "brands": [],
    "hardwareNote": "此条可核实的策略评测限于仿真。训练数据及仿真模型的品牌不计入实机。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2610.28589v2"
      }
    ]
  },
  {
    "id": "zap",
    "name": "ZAP",
    "title": "Pretraining Knows What, Simulation Teaches How: Compositional Generalization for Agentic Robotics",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "双臂 YAM",
    "summary": "让模型调用分割和深度几何工具输出夹爪位姿，在 40 个仿真任务中收集自己的成功轨迹，再做监督微调和强化学习。",
    "compute": "秩 64 LoRA，每批 640 个仿真回合，训练卡数与总时长未披露。单 B300 推理，真机任务平均 146±83 秒，按论文价格约 0.29 美元。",
    "tasks": "在双臂 YAM 上重建十项桌面任务，每项三次。训练中的仿真平台也使用 YAM。空中交接与下棋另有视频。",
    "result": "ZAP 和相同接口下的 GPT-6 Astra 均成功 29/30，未训练的 Qwen 为 5/30。Franka 的跨本体验证属于仿真。",
    "paper": "https://arxiv.org/html/2610.35817v3",
    "project": "https://zero-real.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "模型用 SAM 3.1 定位目标，结合深度图控制抓取。先用短程 GRPO 与前缀搜索收集自身成功案例，再交替进行监督训练和策略改进。",
    "record": "公开版本为 2026 年 11 月 v3，项目提供视频。PEAR 讨论了这条工具辅助训练路线。",
    "resources": [
      {
        "label": "PEAR 文献定位",
        "url": "https://arxiv.org/html/2611.18562v2#S2"
      }
    ],
    "brands": [
      "I2RT"
    ],
    "hardwareNote": "原文的实机装置为双臂 YAM。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2610.35817v3"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "agp",
    "name": "AGP",
    "title": "Agent as Policy for Robotic Manipulation",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "I2RT YAM",
    "summary": "多模态编码 Agent 观察图像、编写运动程序并调用机器人执行，根据反馈纠错。加速版通过合并动作和复用几何估计减少推理调用。",
    "compute": "原版顺序叠衣的成功回合平均 50.8 分钟、24.14 美元。加速版的五种配置成功回合平均 3.6 至 17.1 分钟、1.69 至 7.52 美元。两组账单按论文当时价格，仅计成功回合。",
    "tasks": "零件装配、照图搭积木、调整骰子朝向、将物体投进碗和双臂叠毛巾。v4 另设四物体装箱实验。",
    "result": "原版四对装配 8/10、六块搭塔 9/10，顺序/同时叠衣为 5/5、3/5。加速版四对装配、金字塔、两塔与骰子均为 5/5，投掷 4/5。两版的任务与分母分别统计。",
    "paper": "https://arxiv.org/html/2609.12541v4",
    "project": "https://agent-as-policy-2026.github.io/",
    "code": "https://github.com/agent-as-policy-2026/agent-as-policy",
    "sources": [
      "低算力专题",
      "扩展综述"
    ],
    "method": "每次观察腕部深度、顶视图与机械臂状态后编写运动程序。滑落、抓空或几何偏差会触发新的观察与修复。加速版复用已有几何估计。",
    "record": "作者公开逐次录像及预算记录。v4 另在四物体装箱比较托管 Astra 与本地 Qwen，两者均为 5/5，本地 GPU 未披露。",
    "resources": [
      {
        "label": "逐次结果",
        "url": "https://agent-as-policy-2026.github.io/results.html"
      }
    ],
    "brands": [
      "I2RT"
    ],
    "hardwareNote": "原文的实机装置为I2RT YAM。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2609.12541v4"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "aspire",
    "name": "ASPIRE",
    "title": "ASPIRE: Agentic /Skills Discovery for Robotics",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "双臂 YAM",
    "summary": "编码 Agent 借助视觉标注、碰撞与执行反馈搜索修复程序，把验证过的操作保存为下一任务能调用的技能。",
    "compute": "算力主要花在程序开发和试错。举罐任务找到首个成功程序的消耗从 6,194 万降至 658 万 token，未公布托管 GPU 型号或卡时。",
    "tasks": "比较有无仿真技能时，机器人将碗放到盘子上、举起罐子或开推抽屉。另有双臂解魔方案例。",
    "result": "每项各测 20 次。放碗两组均为 20/20，举罐从 13/20 提高至 19/20，抽屉从 0/20 提高至 11/20。",
    "paper": "https://arxiv.org/html/2607.00272v2",
    "project": "https://research.nvidia.com/labs/gear/aspire/",
    "code": "https://github.com/NVlabs/ASPIRE",
    "sources": [
      "扩展综述"
    ],
    "method": "执行引擎报告轨迹、抓取和碰撞信息，编码智能体同时搜索多个修复方案，只有经过验证的程序才进入可调用的技能库。",
    "record": "NVIDIA GEAR 公开了技能库、试验记录与演示。",
    "resources": [],
    "brands": [
      "I2RT"
    ],
    "hardwareNote": "原文的实机装置为双臂 YAM。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2607.00272v2"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "pyrua-lean",
    "name": "PyRUA-Lean",
    "title": "Fewer Tokens, Better Action: GPT-6 Astra Robot Agents with 14% Higher Success Rate but 65% Fewer Tokens",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "仿真 · LIBERO / RoboTwin / RoboCasa",
    "summary": "用有状态的代码一次编排多个机器人动作，由模型决定何时请求新图像，减少每步调用工具产生的上下文开销。",
    "compute": "主对照采用相同的托管模型和调用预算。4B 分支用 8 卡训练约 12 小时，共 3,840 回合，卡型未披露。",
    "tasks": "在 LIBERO-Pro、RoboTwin 2.0 与 RoboCasa365 合计 700 个仿真实例比较逐项工具调用与代码模式。",
    "result": "成功率从 63.1% 提高到 71.7%，相差 8.6 个百分点。输入 token 减少 65% 的统计限于两种方式均成功的场景。",
    "paper": "https://arxiv.org/html/2610.01939v2",
    "project": "",
    "code": "https://github.com/DAGroup-PKU/PyRUA-Lean",
    "sources": [
      "扩展综述"
    ],
    "method": "两种运行模式共用相同模型、原语与调用上限。代码模式通过变量保存状态，在程序内合并几何运算并选择下一次观测。",
    "record": "项目公布了原语、调用限制和轻量模型配置，PEAR 将其列入相关工作。",
    "resources": [
      {
        "label": "PEAR 相关工作",
        "url": "https://arxiv.org/html/2611.18562v2#S2"
      }
    ],
    "brands": [],
    "hardwareNote": "此条可核实的策略评测限于仿真。训练数据及仿真模型的品牌不计入实机。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2610.01939v2"
      }
    ]
  },
  {
    "id": "ora",
    "name": "ORA",
    "title": "ORA: Open Robot-Use Agents",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "桌面机械臂 · RoboLab 仿真",
    "summary": "为机器人建立可重放的工具与 Python 执行接口，固定环境和预算后可替换语言模型，直接比较权重与运行框架各自的收益。",
    "compute": "完整仿真配置示例要求单张至少 32 GB 的 NVIDIA GPU，语言模型可远程调用。项目未公布含模型服务的端到端卡时。",
    "tasks": "RoboLab-120 每项计划两回合。另在桌面机械臂上拉抽屉、把糖果放进盒子，操作者逐动作确认。",
    "result": "仿真基础模型为 5.4%，接入 ORA 后为 52.5%（240 回合），同框架换 PEAR 为 61.9%（239 回合）。两项真机演示没有批量成功率。",
    "paper": "https://fastrua.ai/blog/2026-11-code-mode/#harness-and-model",
    "project": "https://haoailab.com/blogs/ora/",
    "code": "https://github.com/fast-rua/ORA#new-in-v01",
    "sources": [
      "扩展综述"
    ],
    "method": "运行框架记录每次动作、观测和终止原因，支持工具模式和多动作代码模式。固定框架后才能把性能差异归到被比较的模型权重。",
    "record": "该条目是 FastRUA 公开的框架与技术报告。v0.1 于 2026 年 11 月发布。",
    "resources": [
      {
        "label": "逐回合演示",
        "url": "https://fastrua.ai/ora/gallery/"
      }
    ],
    "paperLabel": "技术报告",
    "brands": [],
    "hardwareNote": "作者在真实桌面机械臂上展示读表和棋盘任务，未注明厂商。RoboLab 中各机器人配置属于仿真评测。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://fastrua.ai/blog/2026-11-code-mode/#harness-and-model"
      },
      {
        "label": "作者博客 · 真实机械臂",
        "url": "https://haoailab.com/blogs/ora/"
      }
    ]
  },
  {
    "id": "code-as-policies",
    "name": "Code as Policies",
    "title": "Code as Policies: Language Model Programs for Embodied Control",
    "year": 2022,
    "category": "推理模型直接操作机器人",
    "platform": "UR5e · Everyday Robots",
    "summary": "给语言模型少量程序示例，让它递归编写辅助函数，把空间关系、循环和条件判断转换成感知 API 与机器人控制调用。",
    "compute": "使用托管 Codex 模型和现成的控制接口，目标任务没有单独训练策略。未公开部署硬件和全流程延迟。",
    "tasks": "UR5e 画图并用吸盘抓放物体，Everyday Robots 单臂在办公厨房移动、取物。",
    "result": "真机以执行录像为证。未见指令、未见属性的长链任务 80% 来自桌面仿真，每任务测 50 次。",
    "paper": "https://arxiv.org/abs/2209.07753",
    "project": "https://code-as-policies.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "提示示范把自然语言映射到 Python。由程序负责分支、循环和坐标计算，预先提供的感知模块和底层控制器完成识别与轨迹跟踪。",
    "record": "ICRA 2023。VoxPoser 沿用递归程序提示，并用动作原语版 CaP 作真机对照。",
    "resources": [
      {
        "label": "ICRA 发表记录",
        "url": "https://doi.org/10.1109/ICRA48891.2023.10160591"
      },
      {
        "label": "VoxPoser 后续对照",
        "url": "https://proceedings.mlr.press/v229/huang23b.html"
      }
    ],
    "brands": [
      "Universal Robots",
      "Google / Everyday Robots"
    ],
    "hardwareNote": "桌面操作采用 UR5e，移动操作使用 Everyday Robots 平台。两种硬件执行不同示例。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2209.07753"
      }
    ]
  },
  {
    "id": "groot-2",
    "name": "GR00T 2",
    "title": "GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "Tianji Dexter · YAM · Unitree G1",
    "summary": "同一视频—动作基座进行跨本体训练，用真实接触回合精炼动作，再让上层 Agent 检查长任务、调用技能和恢复现场。",
    "compute": "通用预训练使用 1,024 张 GB300，总卡时未公布。Dexter 单任务 LoRA 用单张 RTX 5090 约 30 分钟，三视角动作块中位 153 ms。",
    "tasks": "Dexter 评测少样本适配，另在四类接触任务比较后训练。YAM 从随机零件布局完成三项组装，每项 100 次。",
    "result": "筛选后的 Dexter-50 在 0/1/5 条示范条件下为 40%/71%/95%。独立 71 项盲评的零样本结果为 49.8%。带纠错和 Agent 的 YAM 三项各成功 98、97、97 次。",
    "paper": "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf",
    "project": "https://research.nvidia.com/labs/gear/gr00t-2/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "扩散 Transformer 先学习单视角视频，再联合生成多视角视频和本体动作。接触阶段用真机奖励做 GRPO 和成功轨迹自模仿，上层智能体用代码恢复现场。",
    "record": "来源为 NVIDIA 2026 年 11 月白皮书。作者对 N2 的早期预告与 N1.7 仓库另列为相关资料。",
    "resources": [
      {
        "label": "真机组装视频（MP4）",
        "url": "https://research.nvidia.com/labs/gear/gr00t-2/assets/video/agentic_assembly_plane.mp4"
      },
      {
        "label": "N2 预告",
        "url": "https://nvidianews.nvidia.com/news/nvidia-expands-open-model-families-to-power-the-next-wave-of-agentic-physical-and-healthcare-ai"
      },
      {
        "label": "N1.7 仓库",
        "url": "https://github.com/NVIDIA/Isaac-GR00T"
      }
    ],
    "paperLabel": "白皮书",
    "brands": [
      "I2RT",
      "Tianji（天机智能）",
      "Unitree（宇树）"
    ],
    "hardwareNote": "实物平台包括 I2RT YAM、采用天机机械臂的 Dexter，以及 Unitree G1。Dexter 的灵巧手包含 Sharpa 等不同配置，Franka 数据出现在训练集。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf"
      },
      {
        "label": "作者项目 · Dexter 与 YAM",
        "url": "https://research.nvidia.com/labs/gear/gr00t-2/"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "palm-saycan",
    "name": "PaLM-SayCan",
    "title": "Do As I Can, Not As I Say: Grounding Language in Robotic Affordances",
    "year": 2022,
    "category": "大模型规划与多机器人协作",
    "platform": "Everyday Robots 移动机械臂",
    "summary": "让 PaLM 给出语言上合理的下一步，再乘上当前状态下低层技能成功的估计值，从预先配置的技能库选择动作。",
    "compute": "低层 RL 用 16 枚 TPU v3 约 100 小时，另有两组各 3,000 个 CPU worker。行为克隆用 16 枚 TPU v3 约 27 小时。",
    "tasks": "移动机械臂在训练布局厨房和真实办公厨房执行七类、共 101 条语言指令，计划与实际执行由人工分别评定。",
    "result": "训练布局中计划和执行为 84%/74%，办公厨房为 81%/60%。训练技能的数据另由 10 台机器人历时 11 个月收集。",
    "paper": "https://say-can.github.io/assets/palm_saycan.pdf",
    "project": "https://say-can.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "在每个决策点，540B PaLM 评估候选技能在语言上的合理性，低层技能估计当前可执行性。两者乘积最高的技能先执行，再重新规划。",
    "record": "作者论文及 CoRL 论文集均可查。",
    "resources": [
      {
        "label": "CoRL 论文集",
        "url": "https://proceedings.mlr.press/v205/ichter23a.html"
      }
    ],
    "brands": [
      "Google / Everyday Robots"
    ],
    "hardwareNote": "原文的实机装置为Everyday Robots 移动机械臂。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://say-can.github.io/assets/palm_saycan.pdf"
      }
    ]
  },
  {
    "id": "voxposer",
    "name": "VoxPoser",
    "title": "VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models",
    "year": 2023,
    "category": "大模型规划与多机器人协作",
    "platform": "Franka Panda",
    "summary": "把模型给出的可接近区、避让区与末端方向转成三维体素约束。轨迹规划器执行首个航点，再根据新观测重规划。",
    "compute": "GPT-4 通过 API 生成程序，主评测无需训练任务专用策略。相机 20 Hz，轨迹重规划 5 Hz，云端卡数未披露。",
    "tasks": "移动避障、摆餐桌、关抽屉、开瓶、扫垃圾，在静态与加入外部扰动时每方法每任务各测 10 次。",
    "result": "VoxPoser 静态成功 44/50，扰动下为 35/50。相同条件的动作原语基线分别为 12/50、0/50。",
    "paper": "https://proceedings.mlr.press/v229/huang23b.html",
    "project": "https://voxposer.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "RGB-D 检测与跟踪结果被转成三维价值图。模型生成约束程序，对接近目标、保持距离以及末端朝向分别评分。",
    "record": "CoRL 2023。后续 Robotic Visual Instruction 在 CVPR 2025 论文中采用其为真机对照。",
    "resources": [
      {
        "label": "CVPR 后续对照",
        "url": "https://openaccess.thecvf.com/content/CVPR2025/papers/Li_Robotic_Visual_Instruction_CVPR_2025_paper.pdf"
      }
    ],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为Franka Panda。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v229/huang23b.html"
      }
    ]
  },
  {
    "id": "gemini-robotics-15",
    "name": "Gemini Robotics 1.5",
    "title": "Gemini Robotics 1.5: Pushing the Frontier of Generalist Robots with Advanced Embodied Reasoning, Thinking, and Motion Transfer",
    "year": 2025,
    "category": "大模型规划与多机器人协作",
    "platform": "ALOHA · 双臂 Franka",
    "summary": "Gemini Robotics-ER 负责搜索、调用函数和检查进度，下层动作模型把短子任务变成连续控制，并迁移不同机器人的运动技能。",
    "compute": "技术报告列出 TPU v4、v5p、v6e，未披露数量、总时长及完整 Agent 的推理延迟。",
    "tasks": "ALOHA 与双臂 Franka 各做四项长流程任务。ALOHA 使用预训练权重，Franka 做过额外后训练。",
    "result": "抽屉积木任务中，ER 规划器为 60%，Flash 为 40%，单 VLA 开启思考为 0%。收拾行李与准备蘑菇烩饭在三种设置下均未完成整任务。",
    "paper": "https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-1-5-Tech-Report.pdf",
    "project": "https://deepmind.google/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "ER 可以记忆场景、调用外部工具并检查子任务。VLA 可先生成语言思考。Motion Transfer 用于迁移不同机械结构和动作空间中的操作。",
    "record": "官方技术报告附录和项目视频区分子任务进度与整任务成功率。",
    "resources": [
      {
        "label": "官方视频",
        "url": "https://www.youtube.com/watch?v=UObzWjPb6XM"
      }
    ],
    "paperLabel": "技术报告",
    "brands": [
      "Apptronik",
      "Franka Robotics",
      "Trossen Robotics"
    ],
    "hardwareNote": "作者演示 ALOHA 2、双臂 Franka 以及 Apptronik Apollo。ALOHA 2 使用 Trossen 机械臂，整套平台是开放研究设计。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-1-5-Tech-Report.pdf"
      },
      {
        "label": "作者项目 · 各平台展示",
        "url": "https://deepmind.google/blog/gemini-robotics-15-brings-ai-agents-into-the-physical-world/"
      },
      {
        "label": "ALOHA 2 官方硬件",
        "url": "https://aloha-2.github.io/"
      }
    ]
  },
  {
    "id": "gemini-robotics-25",
    "name": "Gemini Robotics 2.5",
    "title": "Gemini Robotics 2.5 accelerates real-world general dexterity",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "Apptronik Apollo 2",
    "summary": "高层具身推理模型跟踪流程，动作模型操控手臂与灵巧手。开发中结合实际示范和根据工厂画面生成的练习场景。",
    "compute": "官方发布没有列出训练卡型、数量、时长或生产试点的推理硬件。",
    "tasks": "Apollo 2 在匈牙利和德国的奔驰生产线从料箱抓取金属件、按序装入容器，另测试关工具箱、打包电饭煲。",
    "result": "奔驰配料试点官方报告 96%，未公布分母和分厂数据。2.0 与 2.5 对照中，关工具箱从 0% 至 93%，打包电饭煲从 0% 至 40%。",
    "paper": "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/",
    "project": "",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "具身推理模型持续监控流程，动作模型结合部署时引导避障。开发阶段借助与现场布局相符的模拟练习场景。",
    "record": "来源为 Google DeepMind 的产品发布与合作方试点记录。",
    "resources": [
      {
        "label": "奔驰现场视频（WebM）",
        "url": "https://storage.googleapis.com/gdm-deepmind-com-prod-public/media/pPHeHBnghKMv10yl/GR_Apptronik_x_Mercedes_v1_1000k.webm"
      },
      {
        "label": "Apollo 2 平台",
        "url": "https://apptronik.com/apollo/apollo-2"
      }
    ],
    "paperLabel": "官方发布",
    "brands": [
      "Apptronik"
    ],
    "hardwareNote": "原文的实机装置为Apptronik Apollo 2。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/"
      }
    ]
  },
  {
    "id": "aw-0",
    "name": "AW-0",
    "title": "Agentic World Action Models",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "双 YAM · Tianji–Sharpa",
    "summary": "让代码、视频与动作专家共同去噪，既可以直接执行生成的动作段，也能在需要时调用从轨迹中提炼的技能程序。",
    "compute": "预训练为 48 张 H100、1 个 epoch，下游 RoboTwin 为 16 卡、10 万步。RTX 5090 上推理为 0.23 秒，自回归代码对照为 0.55 秒。",
    "tasks": "两个真机平台各做四项，每任务 100 条示范，每个训练种子测 16 次，共三个种子。",
    "result": "八项任务按子步骤部分计分，AW-0 均值 71.1/100，DreamZero 为 46.0/100。YAM 叠毛巾的混合执行得分为 90.6，纯动作块为 84.4。",
    "paper": "https://arxiv.org/html/2610.30136v1",
    "project": "https://agentic-wam.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "先由编码智能体从机器人与人类演示提取技能库。三个专家联合生成代码、视频和动作，从而比较直接控制与调用代码的混合执行。",
    "record": "",
    "resources": [],
    "brands": [
      "I2RT",
      "Tianji（天机智能）"
    ],
    "hardwareNote": "双 YAM 负责夹爪类任务，另一配置为天机机械臂搭配 Sharpa 灵巧手。两个平台的任务不同。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2610.30136v1"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "cot-wam",
    "name": "CoT-WAM",
    "title": "CoT-WAM: Collaborative Training of Vision-Language Models and World-Action Models via Plan Latents",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "双 Marvin M6",
    "summary": "把 VLM 提取的任务意图压入连续向量，再通过目标图像将规划传给视频与动作专家。",
    "compute": "LIBERO 配置为 8 卡，两阶段训练 1 万和 6 万步，batch 64。目标潜变量和动作分别去噪 5、10 步，未披露训练卡型和真机延迟。",
    "tasks": "两台七自由度机械臂执行果蔬分拣和擦桌，每项收集 100 条示范、评测 40 次。",
    "result": "分拣成功 27/40、擦桌 22/40，均值 61.3%。同协议 Fast-WAM 为 47.5%。未见任务组合的长链评测来自仿真。",
    "paper": "https://arxiv.org/html/2611.23803v2",
    "project": "",
    "code": "https://github.com/jhz1192/CoT-WAM",
    "sources": [
      "扩展综述"
    ],
    "method": "Qwen3-VL-4B 与 Wan2.2-TI2V-5B 先用语言、目标图和视频对齐 8 个意图向量，再固定语义接口训练动作与视频专家。",
    "record": "",
    "resources": [
      {
        "label": "官方 LIBERO 权重",
        "url": "https://huggingface.co/LosMous/CoT-WAM"
      }
    ],
    "brands": [
      "Tianji（天机智能）"
    ],
    "hardwareNote": "采用两台天机 Marvin M6 机械臂。三视角相机与遥操作采集使用同一套桌面装置。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.23803v2"
      },
      {
        "label": "天机 · Marvin 系列",
        "url": "https://en.tianjizn.com/products/marvin-pro/"
      }
    ]
  },
  {
    "id": "mawam-fan",
    "name": "MAWAM（Fan 等）",
    "title": "MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "双 Galaxea R1 Pro",
    "summary": "两台机器人同时预测各自视角的未来画面和团队动作，用身份重排和角色提示学习协作。",
    "compute": "后训练更新 2.76B 参数，主训练卡时未给出。单 H100 上两步联合去噪中位 0.32 秒/块。15 Hz 控制，每块预测 24 步、执行前 8 步。",
    "tasks": "双机收衣、合叠浴巾、交接雨伞，每任务随机化物体位置并测 30 次，人工干预计失败。",
    "result": "三项依次为 53.3%、63.3%、86.7%，均值 67.8%。同数据 MA-VLA 为 48.9%，去掉跨机注意力为 52.2%。RoboFactory 的 90.3% 属仿真。",
    "paper": "https://arxiv.org/abs/2611.25105",
    "project": "https://research.nvidia.com/labs/lpr/mawam/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "训练先做单机接口适配，再用同步团队演示联合监督观测预测与动作。每台机器人只使用本机相机，无共享全局视角。",
    "record": "",
    "resources": [],
    "brands": [
      "Galaxea（星海图）"
    ],
    "hardwareNote": "实体测试使用两台 Galaxea R1 Pro。论文中双 Franka 的结果属于仿真。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2611.25105"
      }
    ]
  },
  {
    "id": "mawam-tang",
    "name": "MAWAM（Tang 等）",
    "title": "MAWAM: Joint Imagination for Collaborative Robot Manipulation with a Multi-Agent World Action Model",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "Franka FR3 · Cobot Magic 双 PiPER",
    "summary": "联合预测异构团队的观测，再按各自角色和关节结构解码动作。跨机器人注意力协调交接时刻。",
    "compute": "每任务两阶段各 3,000 步，用 8 张 H20。单卡联合推理中，25/50 步视频/动作去噪需 3.92 秒，4/8 步为 0.72 秒。",
    "tasks": "单臂 Franka 与双臂 Cobot Magic 协作装水果、分拣玩具、借漏斗倾倒方块，每任务 80 对同步示范，20 个未见布局。",
    "result": "三项成功 15/20、10/20、13/20，合计 38/60。独立运行 LingBot-VA 为 8/60。七项 MA-Bench 的 82.7% 来自仿真。",
    "paper": "https://arxiv.org/abs/2611.29501",
    "project": "https://embodiedcity.github.io/MAWAM/",
    "code": "https://github.com/EmbodiedCity/MAWAM.code",
    "sources": [
      "扩展综述"
    ],
    "method": "从 LingBot-VA 扩展出机器人维度，用角色语言、身份编码和掩码区分各机的动作通道。联合推理后，各执行器接收匹配的动作块。",
    "record": "与 Fan 等的另一篇 MAWAM 为两项独立研究。",
    "resources": [
      {
        "label": "模型权重",
        "url": "https://huggingface.co/EmbodiedCity/MAWAM"
      }
    ],
    "brands": [
      "Franka Robotics",
      "AgileX（松灵）"
    ],
    "hardwareNote": "实机包含单臂 Franka FR3 与 Cobot Magic 双 PiPER。单臂、双臂任务应分别读取。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2611.29501"
      }
    ]
  },
  {
    "id": "rt-2",
    "name": "RT-2",
    "title": "RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control",
    "year": 2023,
    "category": "跨本体数据与通用动作策略",
    "platform": "Google 七自由度移动操作臂",
    "summary": "把机器人动作编码成语言词元，让视觉语言模型在网络视觉问答和机器人示范上联合训练，以语义知识指导已有动作技能。",
    "compute": "55B 版以 batch 2,048 微调 8 万步，5B 版为 27 万步。多 TPU 云推理约 1–3 Hz（55B）或 5 Hz（5B），训练卡时未公开。",
    "tasks": "评测已见与未见的物体、背景和环境，多种模型与条件合计约 6,000 条真机评估轨迹。",
    "result": "未见条件汇总中，RT-1 为 32%，RT-2 为 62%。用于训练的机器人数据由 13 台设备历时 17 个月收集。",
    "paper": "https://proceedings.mlr.press/v229/zitkovich23a.html",
    "project": "https://robotics-transformer2.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "将末端位姿变化和夹爪命令离散成整数词元。训练把真实操作与视觉问答混合，部署时将输出限制在动作词表。",
    "record": "CoRL 2023。RT-2-X 后续采用其动作词元方案。",
    "resources": [
      {
        "label": "作者结果说明",
        "url": "https://deepmind.google/blog/rt-2-new-model-translates-vision-and-language-into-action/"
      },
      {
        "label": "RT-2-X 后续应用",
        "url": "https://robotics-transformer-x.github.io/"
      }
    ],
    "brands": [
      "Google / Everyday Robots"
    ],
    "hardwareNote": "原文的实机装置为Google 七自由度移动操作臂。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v229/zitkovich23a.html"
      }
    ]
  },
  {
    "id": "open-x-embodiment",
    "name": "Open X-Embodiment / RT-X",
    "title": "Open X-Embodiment: Robotic Learning Datasets and RT-X Models",
    "year": 2023,
    "category": "跨本体数据与通用动作策略",
    "platform": "多本体 · 6 种机器人实测",
    "summary": "将不同机构的机器人数据统一为 RLDS 格式，在混合轨迹上训练 RT-1-X 和 RT-2-X，检验其他本体的演示能带来哪些技能。",
    "compute": "数据涉及 22 种本体、逾百万条轨迹，论文模型取其中 9 种机械臂。RT-1-X 约 35M，RT-2-X 为 5B 或 55B，训练卡时未列。",
    "tasks": "各方法合计在六种真机上做 3,600 次评测，并区分跨本体迁移与已有技能应对物体、背景变化。",
    "result": "Google Robot 的新技能对照中，55B RT-2-X 为 75.8%，同规模 RT-2 为 27.3%。不使用 WidowX Bridge 数据时降至 42.8%。另一组环境泛化测试为 61% 对 62%。",
    "paper": "https://arxiv.org/html/2310.08864v9",
    "project": "https://robotics-transformer-x.github.io/",
    "code": "https://github.com/google-deepmind/open_x_embodiment",
    "sources": [
      "扩展综述"
    ],
    "method": "RT-1-X 学习从图像和指令产生离散动作。RT-2-X 将动作表示为文本并保留视觉语言任务数据。各原始本体仍保留自己的控制接口。",
    "record": "2024 ICRA 最佳会议论文奖（当年两篇获奖）。Octo 和 OpenVLA 均采用其数据训练。",
    "resources": [
      {
        "label": "IEEE 官方奖项名单",
        "url": "https://www.ieee-ras.org/awards-recognition/conference-awards/ieee-icra-best-conference-paper-award/"
      },
      {
        "label": "后续训练 · Octo",
        "url": "https://roboticsproceedings.org/rss20/p090.html"
      },
      {
        "label": "后续训练 · OpenVLA",
        "url": "https://openvla.github.io/"
      }
    ],
    "brands": [
      "Trossen Robotics",
      "Google / Everyday Robots",
      "Universal Robots",
      "Kinova",
      "Franka Robotics",
      "Hello Robot"
    ],
    "hardwareNote": "作者在六种本体上做实体控制。大样本测试含 Google 和 WidowX；小样本测试覆盖 Jaco、Franka、Hello Robot Stretch 与 UR5 等，全部训练本体另计。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2310.08864v9"
      },
      {
        "label": "开门测试所用 Stretch",
        "url": "https://www.roboticsproceedings.org/rss18/p010.pdf"
      },
      {
        "label": "线缆布置装置",
        "url": "https://arxiv.org/abs/2307.08927"
      }
    ]
  },
  {
    "id": "octo",
    "name": "Octo",
    "title": "Octo: An Open-Source Generalist Robot Policy",
    "year": 2024,
    "category": "跨本体数据与通用动作策略",
    "platform": "WidowX · ALOHA 等九套真机设置",
    "summary": "在混合机器人轨迹上学习可接受语言或目标图的扩散动作策略，再以少量新数据接入未见的传感器和动作空间。",
    "compute": "80 万条 OXE 轨迹。TPU v4-128 上 Small（27M）训练 8 小时、Base（93M）14 小时。一次全量适配在单张 24 GB A5000 上约 5 小时。",
    "tasks": "四家机构九套真机设置，包括插销、放咖啡胶囊和双臂拔笔帽。",
    "result": "六项微调任务平均成功率 72%，从头训练为 20%。WidowX 零样本的原分布、新物体、新环境、未见技能分别为 17/20、16/20、8/20、1/20。",
    "paper": "https://arxiv.org/html/2405.12213v2",
    "project": "https://octo-models.github.io/",
    "code": "https://github.com/octo-models/octo",
    "sources": [
      "扩展综述"
    ],
    "method": "扩散动作头支持连续动作段。新平台可接入腕相机、力矩等输入，也可替换动作头后在目标任务上微调。",
    "record": "RSS 2024。OpenVLA 将原版与微调版 Octo 用作基线，SIMPLER 纳入其仿真评测。",
    "resources": [
      {
        "label": "RSS 正式论文录",
        "url": "https://roboticsproceedings.org/rss20/p090.html"
      },
      {
        "label": "OpenVLA 的 Octo 基线",
        "url": "https://openvla.github.io/"
      },
      {
        "label": "SIMPLER 外部评测",
        "url": "https://github.com/simpler-env/SimplerEnv"
      }
    ],
    "brands": [
      "Trossen Robotics",
      "Google / Everyday Robots",
      "Universal Robots",
      "Franka Robotics"
    ],
    "hardwareNote": "九组实物测试涉及 WidowX、ALOHA、Google Robot、Franka 和 UR5 等装置。同一机器人可以承担多个测试设置。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2405.12213v2"
      }
    ]
  },
  {
    "id": "openvla",
    "name": "OpenVLA",
    "title": "OpenVLA: An Open-Source Vision-Language-Action Model",
    "year": 2024,
    "category": "跨本体数据与通用动作策略",
    "platform": "WidowX · Google Robot · Franka",
    "summary": "用双视觉编码器和 7B 语言模型从约 97 万条机器人示范学习离散动作，并通过 LoRA 适配新平台。",
    "compute": "完整训练用 64 张 A100、约 14 天（作者报约 21,500 卡时），LoRA 单 A100 约 10–15 小时。RTX 4090 推理约 6 Hz。",
    "tasks": "WidowX 17 个任务各 10 次，Google Robot 12 个任务各 5 次，另评 Franka 微调。",
    "result": "WidowX 允许部分成功计 0.5 分，汇总得分 70.6%（RT-2-X 为 50.6%）。Google Robot 的完整成功率为 85.0%（对照 78.3%）。",
    "paper": "https://proceedings.mlr.press/v270/kim25c.html",
    "project": "https://openvla.github.io/",
    "code": "https://github.com/openvla/openvla",
    "sources": [
      "扩展综述"
    ],
    "method": "视觉端联合 DINOv2 和 SigLIP，投影至 Llama 2 7B，按动作维度解码离散词元。LoRA 仅更新少量新增参数。",
    "record": "CoRL 2024，论文集于 2025 年出版。OpenVLA-OFT 使用该基座研究后训练。",
    "resources": [
      {
        "label": "OpenVLA-OFT 后续研究",
        "url": "https://openvla-oft.github.io/"
      }
    ],
    "brands": [
      "Trossen Robotics",
      "Google / Everyday Robots",
      "Franka Robotics"
    ],
    "hardwareNote": "WidowX、Google Robot 和 Franka 均有实体任务执行结果；跨本体预训练机器人另计。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v270/kim25c.html"
      }
    ]
  },
  {
    "id": "pi05",
    "name": "π0.5",
    "title": "π0.5: a Vision-Language-Action Model with Open-World Generalization",
    "year": 2025,
    "category": "跨本体数据与通用动作策略",
    "platform": "两类移动操作机器人",
    "summary": "在多机器人和网络数据上联合训练，让同一模型先根据场景选子任务，再用流匹配动作专家执行。",
    "compute": "两阶段各训练 28 万、8 万步，卡数与卡时未列。openpi 给出的通用显存门槛为推理 >8 GB、LoRA >22.5 GB、全量微调 >70 GB。",
    "tasks": "在三个未见家庭的厨房和卧室测试训练中出现过的任务类型。每环境每任务平均约 10 次，实物搭建的房间另用于消融。",
    "result": "图 7 中真实家庭任务进度约 65%–95%，按已完成步骤给分。定量任务多为 2–5 分钟，另有 10–15 分钟的长流程录像。",
    "paper": "https://proceedings.mlr.press/v305/black25a.html",
    "project": "https://www.pi.website/blog/pi05",
    "code": "https://github.com/Physical-Intelligence/openpi",
    "sources": [
      "扩展综述"
    ],
    "method": "先学习离散动作和语义，再用流匹配动作专家生成连续输出。家庭环境、移动操作与网络视觉语言数据共同参与训练。",
    "record": "CoRL 2025，Physical Intelligence 发布基础权重与 openpi。",
    "resources": [
      {
        "label": "论文 · 图 7 与附录 A-B",
        "url": "https://arxiv.org/abs/2504.16054"
      }
    ],
    "brands": [],
    "hardwareNote": "作者公开了两类移动操作机器人的执行场景，已查到的硬件说明未将机械臂对应到具体厂商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v305/black25a.html"
      }
    ]
  },
  {
    "id": "hil-serl",
    "name": "HIL-SERL",
    "title": "Precise and Dexterous Robotic Manipulation via Human-in-the-Loop Reinforcement Learning",
    "year": 2024,
    "category": "离线纠错与真机策略后训练",
    "platform": "单臂与双臂 Franka",
    "summary": "少量示范启动视觉 actor-critic。策略即将失败时由人接管，自主交互和人工纠正一起进入经验池，用于训练精细操作。",
    "compute": "使用 1 张 RTX 4090，每任务约 20 至 30 条初始示范，多数任务约需 1 至 2.5 小时。同步带装配约 6 小时。计时包含机器人执行、停顿和机上计算。",
    "tasks": "内存条插入、SSD 装配、USB 抓取插入、线缆卡扣、家具组装、物体双臂交接与同步带装配。",
    "result": "内存条、USB 和双臂同步带组装各成功 100/100，行为克隆对照为 29/100、26/100、2/100。用训练技能和脚本串起完整 IKEA 组装后，RL 为 10/10，行为克隆为 1/10。",
    "paper": "https://hil-serl.github.io/static/hil-serl-paper.pdf",
    "project": "https://hil-serl.github.io/",
    "code": "https://github.com/rail-berkeley/hil-serl",
    "sources": [
      "低算力专题",
      "扩展综述"
    ],
    "method": "奖励分类器从图像判断任务是否完成。离策略 actor–critic 同时采样专家演示与在线经验，允许操作者在执行中短暂接管。",
    "record": "2025 年发表于 Science Robotics。World4RL §IV.C 延用了 HIL-SERL 的真机数据采集协议。",
    "resources": [
      {
        "label": "低算力专题所用论文版本",
        "url": "https://arxiv.org/html/2410.21845v1"
      },
      {
        "label": "Science Robotics 期刊",
        "url": "https://doi.org/10.1126/scirobotics.ads5033"
      },
      {
        "label": "后续采用 · World4RL",
        "url": "https://arxiv.org/abs/2509.19080"
      }
    ],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为单臂与双臂 Franka。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://hil-serl.github.io/static/hil-serl-paper.pdf"
      }
    ]
  },
  {
    "id": "halo-wa",
    "name": "HALO-WA",
    "title": "HALO-WA: Hybrid-Attention Latent-Guided Online Reinforcement Learning for World-Action Models",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "AgileX ALOHA 双臂",
    "summary": "读取冻结 WAM 的潜特征和名义动作，通过混合注意力保留时间结构，让小型 actor 用 TD3 在真实接触中学习修正整个动作段。",
    "compute": "2 张 A800 分别用于学习和采集。四项在线阶段各用约 45、60、75、60 分钟。基座每任务还需 100 条示范、3 万步微调，以及 actor 的行为克隆预热。",
    "tasks": "细杆插入、网线插接、积木装配、电源插头插入，重点考察末端对齐与接触。",
    "result": "四项真机任务各评测 35 次，平均成功率从 26.4% 提高到 87.1%。",
    "paper": "https://arxiv.org/html/2607.04265v2",
    "project": "",
    "code": "https://github.com/YeanRoot/HALO-WA",
    "sources": [
      "低算力专题",
      "扩展综述"
    ],
    "method": "输入包含基座 WAM 的视频潜特征、参考动作和本体状态。混合注意力整合动作段时序，TD3 依据真实接触回合改进策略。",
    "record": "实机在线训练允许人工接管。公开仓库提供 RoboTwin 入口，其中仿真 Click Bell 使用单 A800。",
    "resources": [
      {
        "label": "论文中的网线插接序列",
        "url": "https://arxiv.org/html/2607.04265v2/wangxian.png"
      }
    ],
    "brands": [
      "AgileX（松灵）"
    ],
    "hardwareNote": "原文的实机装置为AgileX ALOHA 双臂。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2607.04265v2"
      }
    ]
  },
  {
    "id": "gr-rl",
    "name": "GR-RL",
    "title": "GR-RL: Going Dexterous and Precise for Long-Horizon Robotic Manipulation",
    "year": 2025,
    "category": "离线纠错与真机策略后训练",
    "platform": "ByteMini-v2 双臂",
    "summary": "先用价值评估筛除停滞示范并做镜像增强，再在线调节生成动作的噪声，使通用 VLA 适应精密穿带。",
    "compute": "VLA 与价值网络合计 5B 参数，噪声头 51.5M。673 条真机轨迹用于校准价值函数，在线每 12 回合更新 50 步。未列卡时。",
    "tasks": "在指定孔位穿过鞋带，再把鞋带完全放回桌面。多孔连续穿带另有定性演示。",
    "result": "基座 45.7%，筛选示范后 61.6%，加入镜像增强后 72.7%，在线适配后 83.3%。评测采用 500 步检查点，未给试次分母。",
    "paper": "https://arxiv.org/abs/2512.01801",
    "project": "https://seed.bytedance.com/en/gr_rl",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "价值模型首先定位无进展的示范片段，利用双臂镜像对称性扩增数据。随后在线调节动作生成器的噪声预测头。",
    "record": "ByteDance Seed 于 2025 年 12 月公开预印本、实机演示。",
    "resources": [],
    "brands": [
      "ByteDance（字节跳动）"
    ],
    "hardwareNote": "GR-RL §4 描述团队为 ByteMini-v2 设计的机构、传感与驱动改进，真实测试在这台移动双臂上完成。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2512.01801"
      },
      {
        "label": "作者项目 · ByteMini-v2",
        "url": "https://seed.bytedance.com/en/gr_rl"
      }
    ]
  },
  {
    "id": "pi06-recap",
    "name": "π*0.6 / RECAP",
    "title": "π*0.6: a VLA That Learns From Experience",
    "year": 2025,
    "category": "离线纠错与真机策略后训练",
    "platform": "固定双臂 · 平行夹爪",
    "summary": "用价值函数估计离成功还有多远，根据任务进展标注优势，将示范、失败回合与人工纠正纳入同一套策略更新。",
    "compute": "Gemma 3 4B 配 860M 动作专家，训练卡时未披露。基础 π0.6 的单 H100、三视角五步去噪为 63 ms/块，星号版本未单列完整时延。",
    "tasks": "双臂叠不同衣物、制作浓缩咖啡，另有工厂装盒与家庭连续叠衣演示。咖啡一轮训练数据含 414 条自主和 429 条纠正轨迹。",
    "result": "相对离线 RL 加任务微调，最难的系扣衬衫和浓缩咖啡的每小时成功完成数均翻倍以上。家庭演示的 50 件衣物另计。",
    "paper": "https://arxiv.org/abs/2511.14759",
    "project": "https://www.pi.website/blog/pistar06",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "价值变化用于生成动作优势标签。按任务补充自主和人工纠正轨迹，用标签重训策略，部署时要求策略在正优势条件下选动作。",
    "record": "",
    "resources": [
      {
        "label": "基础 π0.6 模型卡",
        "url": "https://website.pi-asset.com/pi06star/PI06_model_card.pdf"
      },
      {
        "label": "家庭叠衣视频",
        "url": "https://www.youtube.com/watch?v=ZpHapIlJnMo"
      }
    ],
    "brands": [],
    "hardwareNote": "实机数据来自不同任务的夹爪与双臂装置，公开评测未明确给出可归属的机械臂厂商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2511.14759"
      }
    ]
  },
  {
    "id": "r2-wam",
    "name": "R²-WAM",
    "title": "R²-WAM: Repair-and-Reject Post-Training for World Action Models",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "双臂 PiPER",
    "summary": "先修正视频预测与真实机器人运动的不一致，再筛选任务进度落后于示范的候选动作，离线训练策略拒绝这些动作。",
    "compute": "视频与动作分支分别用 16 张 A800 各训 2 个 epoch，进度评估器用 8 张 A800。真机示范合计约 42.9 小时。",
    "tasks": "双臂叠衣，在四种条件下评测，策略用离线示范完成后训练。",
    "result": "四种条件的平均成功率为 87.5%。该结果对应离线后训练，未测在线交互样本效率。",
    "paper": "https://arxiv.org/pdf/2610.04913v2",
    "project": "https://r2-wam.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "在相同动作条件下对照预测与实测运动，修复视频分支。冻结该分支后，用 STEAM 比较示范与候选轨迹进度，仅对显著落后的动作施加负向更新。",
    "record": "",
    "resources": [],
    "brands": [
      "AgileX（松灵）"
    ],
    "hardwareNote": "原文的实机装置为双臂 PiPER。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/pdf/2610.04913v2"
      }
    ]
  },
  {
    "id": "gigabrain-05m",
    "name": "GigaBrain-0.5M*",
    "title": "GigaBrain-0.5M*: a VLA That Learns From World Model-Based Reinforcement Learning",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "双臂 PiPER 等",
    "summary": "将世界模型预测的未来状态与价值函数导出的优势标签共同输入动作策略，再用实机自主与接管经验迭代更新。",
    "compute": "基座 10 万步，数据合计 10,931 小时（合成 6,653，真机 4,278）。训练卡时未列。A800 状态与价值联合预测 0.25 秒/帧，仅预测价值为 0.11 秒/帧。",
    "tasks": "装箱、制作浓缩咖啡和折衣，项目公开双臂执行的视频。",
    "result": "图 15 显示三项 RAMP 成功率接近 100%，未给各项分母。RoboChallenge 51.67% 来自较早的 GigaBrain-0.1。",
    "paper": "https://arxiv.org/pdf/2602.12099v2",
    "project": "https://gigabrain05m.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "RAMP 以未来状态与优势标签为条件，交替使用自主执行和人工接管数据改进策略。部署时可以切换是否使用单步世界模型预测。",
    "record": "",
    "resources": [],
    "brands": [
      "AgileX（松灵）"
    ],
    "hardwareNote": "图 5–11 分别展示 PiPER 双臂和标作 G1 的人形平台。此处仅将 PiPER 归给松灵，G1 的厂商需另核。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/pdf/2602.12099v2"
      }
    ]
  },
  {
    "id": "wam-rl",
    "name": "WAM-RL",
    "title": "WAM-RL: World-Action Model Reinforcement Learning with Reconstruction Rewards and Online Video SFT",
    "year": 2026,
    "category": "仿真交互与策略后训练",
    "platform": "仿真 · LIBERO / RLBench",
    "summary": "用预测画面与执行后观测的重建相似度训练动作策略，再用成功轨迹微调视频分支。",
    "compute": "8 张 A800 混合训练在线 RL 和视频分支 8 小时，约 64 A800 卡时。基座与部署成本未给出。",
    "tasks": "在 LIBERO-Object 及 RLBench 的浇水任务验证，无真机评测。",
    "result": "LIBERO-Object 中原始模型、仅改动作、联合训练分别为 68%、78%、82%。浇水任务为 19%、18%、22%。",
    "paper": "https://arxiv.org/pdf/2606.17906v1",
    "project": "",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "基座为 Genie Envisioner-ACT。动作分支利用预测视觉特征，视频分支在成功轨迹上更新，KL 正则控制特征漂移。",
    "record": "",
    "resources": [],
    "brands": [],
    "hardwareNote": "此条可核实的策略评测限于仿真。训练数据及仿真模型的品牌不计入实机。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/pdf/2606.17906v1"
      }
    ]
  },
  {
    "id": "simplevla-rl",
    "name": "SimpleVLA-RL",
    "title": "SimpleVLA-RL: Scaling VLA Training via Reinforcement Learning",
    "year": 2025,
    "category": "仿真交互与策略后训练",
    "platform": "双 AgileX Piper",
    "summary": "对同一仿真起点采样多条轨迹，以 GRPO 更新 OpenVLA-OFT，再将策略转移到实体机器人。",
    "compute": "全参数 RL 使用 8 张 80 GB A800。RoboTwin 单任务 12–24 小时，约 96–192 卡时。真机对应任务先有 1,000 条仿真示范。",
    "tasks": "双臂在更换背景的桌面做四项操作，每任务各测 50 次。作者表与正文对第二项的命名有差异。",
    "result": "四项真机成功率均值由 17.5% 升至 38.5%，叠碗从 38% 至 70%，取瓶从 0% 至 14%。仿真 LIBERO 四套均值由 91.0% 至 99.1%。",
    "paper": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/cbfbcb4da14235bd69b134070898ae9d-Abstract-Conference.html",
    "project": "",
    "code": "https://github.com/PRIME-RL/SimpleVLA-RL",
    "sources": [
      "扩展综述"
    ],
    "method": "采样阶段舍弃整组全部成功或全部失败的轨迹，保留能区分同一起点动作的训练信号，再以组内优势更新策略。",
    "record": "ICLR 2026，LaST-R1 在 LIBERO 对照表中收录。",
    "resources": [
      {
        "label": "正式论文及附录 G.3",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/file/cbfbcb4da14235bd69b134070898ae9d-Paper-Conference.pdf"
      },
      {
        "label": "后续对照 · LaST-R1 表 1",
        "url": "https://arxiv.org/html/2604.28192v1#S3.T1"
      }
    ],
    "brands": [
      "AgileX（松灵）"
    ],
    "hardwareNote": "原文的实机装置为双 AgileX Piper。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/cbfbcb4da14235bd69b134070898ae9d-Abstract-Conference.html"
      }
    ]
  },
  {
    "id": "vla-rl",
    "name": "VLA-RL",
    "title": "VLA-RL: Towards Masterful and General Robotic Manipulation with Scalable Reinforcement Learning",
    "year": 2025,
    "category": "仿真交互与策略后训练",
    "platform": "真机型号未披露 · LIBERO 仿真",
    "summary": "把视觉观测和动作组织成多轮序列，通过夹爪切换及末端减速生成奖励伪标签，用 PPO 后训练策略。",
    "compute": "预印本报告仿真 RL 为 48 GPU 小时，未列卡型与总卡数。仓库的双卡命令为运行示例，真机预算单独未报。",
    "tasks": "预印本覆盖 LIBERO 40 项。IROS 2026 最终摘要补充实体机器人结果，未列硬件、具体任务或评测回合数。",
    "result": "仿真平均由 76.5% 至 81.0%。会议摘要报告统一真机设置下，在至多 3,000 个交互步内由 60% 提高至 90%。",
    "paper": "https://arxiv.org/abs/2505.18719",
    "project": "",
    "code": "https://github.com/GuanxingLu/vlarl",
    "sources": [
      "扩展综述"
    ],
    "method": "从夹爪开合与末端速度构造关键帧伪标签，训练过程奖励模型，给多轮观察与动作序列中的中间步骤分配信用。",
    "record": "IROS 2026 官方议程记录为论文 #4707，LaST-R1 将其作为仿真基线。",
    "resources": [
      {
        "label": "IROS 官方报告及最终摘要",
        "url": "https://2026.ieee-iros.org/program/contributed_talks/#M1LAY07:4707"
      },
      {
        "label": "后续对照 · LaST-R1 表 1",
        "url": "https://arxiv.org/html/2604.28192v1#S3.T1"
      }
    ],
    "brands": [],
    "hardwareNote": "论文记录从模拟训练到真实环境的迁移，已核实材料未给出可识别的真机本体厂商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2505.18719"
      }
    ]
  },
  {
    "id": "hint-wam",
    "name": "HINT-WAM",
    "title": "HINT-WAM: Hindsight-Informed Training for World Action Models",
    "year": 2026,
    "category": "仿真交互与策略后训练",
    "platform": "仿真 · LIBERO-90 / RoboTwin",
    "summary": "训练时让教师看到示范后续帧，学生沿自己的去噪轨迹匹配教师动作，固定视频专家并保留行为克隆目标。",
    "compute": "8 张 24 GB A5000 后训练约 71.6 小时（572 卡时）。相同设备仅动作专家 SFT 用 447 卡时，全量 SFT 用 1,016 卡时。",
    "tasks": "LIBERO-90 每项 50 次，另测 RoboTwin 25 个困难任务的 clean 与 randomized 条件。训练使用固定示范，无新增环境交互。",
    "result": "无旧任务回放时，新任务由 SFT 的 78.88% 提高至 85.18%，原四套均值降至 44.05%。有回放时新任务为 81.56%，旧任务 95.10%。仅报告仿真。",
    "paper": "https://arxiv.org/html/2611.24789v1",
    "project": "https://tuandattt.github.io/hintwam/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "教师可读取事后观测，学生只能沿自身生成轨迹去噪。部署移除教师，动作仍以 10 步采样产生。",
    "record": "",
    "resources": [],
    "brands": [],
    "hardwareNote": "此条可核实的策略评测限于仿真。训练数据及仿真模型的品牌不计入实机。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.24789v1"
      }
    ]
  },
  {
    "id": "daydreamer",
    "name": "DayDreamer",
    "title": "DayDreamer: World Models for Physical Robot Learning",
    "year": 2022,
    "category": "在习得的世界模型中训练策略",
    "platform": "UR5 · xArm · Unitree A1 · Sphero",
    "summary": "从真实传感器流中在线学习潜空间动力学，通过想象未来轨迹训练策略与价值网络，同时继续从实机收集数据。",
    "compute": "想象批次可在单张 GPU 上学习。A1 配置把学习和动作分到两张 GPU，xArm 使用单 GPU 学习、CPU 执行。卡型未给出。",
    "tasks": "A1 学习起身行走，UR5 与 xArm 在预设箱位间搬运物体，Sphero 做视觉导航。",
    "result": "A1 约一小时学会行走。UR5 训练 8 小时达到每分钟 2.5 个，xArm 10 小时达到 3.1 个，Sphero 的导航训练约 2 小时。",
    "paper": "https://proceedings.mlr.press/v205/wu23c/wu23c.pdf",
    "project": "https://danijar.com/project/daydreamer/",
    "code": "https://github.com/danijar/daydreamer",
    "sources": [
      "扩展综述"
    ],
    "method": "递归状态空间模型用相机和本体感知拟合环境、预测奖励。学习器沿 16 步想象轨迹优化策略，与真机采样并行。",
    "record": "CoRL 2022，PMLR 于 2023 年出版。作者公开训练和实机脚本。",
    "resources": [
      {
        "label": "CoRL 论文集",
        "url": "https://proceedings.mlr.press/v205/wu23c.html"
      }
    ],
    "brands": [
      "Universal Robots",
      "UFACTORY",
      "Unitree（宇树）",
      "Sphero"
    ],
    "hardwareNote": "论文实机涵盖 Universal Robots 的 UR5、UFACTORY xArm、Unitree A1 与 Sphero。各平台使用不同任务。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v205/wu23c/wu23c.pdf"
      }
    ]
  },
  {
    "id": "unisim",
    "name": "UniSim",
    "title": "Learning Interactive Real-World Simulators",
    "year": 2023,
    "category": "在习得的世界模型中训练策略",
    "platform": "Language Table",
    "summary": "把视频、文字与连续动作统一为可交互的条件输入，在生成的操作视频中训练高层规划器和低层机器人策略。",
    "compute": "5.6B 视频模型使用 512 枚 TPU v3 训练 20 天。12B 高层模型另用 64 枚 TPU v3 微调 1 天。",
    "tasks": "Language Table 真机依据目标重排三块积木，也测试由合成环境学到的低层推块策略。",
    "result": "论文图 7、8 给出实体执行案例，未给与 48 项仿真 RL 实验相同协议的真机总成功率。模拟器的训练含真实视频和轨迹。",
    "paper": "https://arxiv.org/html/2310.06114v3",
    "project": "https://universal-simulator.github.io/unisim/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "高层 PaLM-E 用生成轨迹的目标重标注进行训练。低层 PaLI 策略在合成视频中执行动作，用学习到的奖励进行策略梯度更新。",
    "record": "ICLR 2024 杰出论文奖。",
    "resources": [
      {
        "label": "ICLR 获奖公告",
        "url": "https://media.iclr.cc/Conferences/ICLR2024/ICLR2024_Press_Release.pdf"
      }
    ],
    "brands": [
      "UFACTORY"
    ],
    "hardwareNote": "实体评估沿用 Language Table 的桌面推块装置，原始基准的附录明确为 UFACTORY xArm 6。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2310.06114v3"
      },
      {
        "label": "Language Table · 实验装置",
        "url": "https://arxiv.org/abs/2210.06407"
      }
    ]
  },
  {
    "id": "wmpo",
    "name": "WMPO",
    "title": "WMPO: World Model-based Policy Optimization for Vision-Language-Action Models",
    "year": 2025,
    "category": "在习得的世界模型中训练策略",
    "platform": "Cobot Mobile ALOHA",
    "summary": "用当前策略采集的数据校准动作条件世界模型，在模型内部闭环尝试，再由视觉奖励模型评估轨迹，以 GRPO 改进 VLA。",
    "compute": "OpenVLA-OFT 基础微调用 8 张 H100，世界模型及策略优化阶段用 32 张 H100。论文未给出各阶段时长。",
    "tasks": "实机插方块任务先用 200 条专家示范训练策略，再用 128 条策略轨迹对齐模拟器。三种方法各评估 30 次。",
    "result": "相同条件下，基础策略为 53%，离线 DPO 为 60%，WMPO 为 70%。初始示范、策略采集与最终评测均使用实体机器人。",
    "paper": "https://arxiv.org/abs/2511.09515",
    "project": "https://wm-po.github.io/",
    "code": "https://github.com/WM-PO/WMPO",
    "sources": [
      "扩展综述"
    ],
    "method": "先以 OXE 预训练，再用策略实际到达的状态校准世界模型。在生成环境内闭环采样，利用视觉奖励把轨迹按好坏分组。",
    "record": "ICLR 2026，作者提供世界模型与策略优化实现。",
    "resources": [
      {
        "label": "ICLR 定稿（OpenReview）",
        "url": "https://openreview.net/pdf?id=qE2FyvRvuF"
      }
    ],
    "brands": [],
    "hardwareNote": "原文的实机平台名为 Cobot Mobile ALOHA，已核硬件段未单列机械臂的制造商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2511.09515"
      }
    ]
  },
  {
    "id": "world4rl",
    "name": "World4RL",
    "title": "World4RL: Diffusion World Models for Policy Refinement With Reinforcement Learning for Robotic Manipulation",
    "year": 2025,
    "category": "在习得的世界模型中训练策略",
    "platform": "Franka",
    "summary": "用离线真机轨迹训练扩散世界模型，再让 PPO 在冻结模型内优化一个经行为克隆初始化的小型视觉策略。",
    "compute": "世界模型用 4 张 A800（40 GB）约 20 小时，每任务的策略 RL 用 1 张 A800 约 6 小时。每任务收集专家、策略和随机轨迹各 50 条。",
    "tasks": "开抽屉、关抽屉、放入和取出面包、抓苹果、按下按钮。",
    "result": "六项真机任务从固定初态各测 20 次，合计 112/120（93.3%），Diffusion Policy 为 106/120（88.3%）。论文表 III 的行为克隆逐项计数与汇总栏不一致。",
    "paper": "https://arxiv.org/abs/2509.19080",
    "project": "https://world4rl.github.io/",
    "code": "",
    "sources": [
      "低算力专题",
      "扩展综述"
    ],
    "method": "训练动作条件扩散动力学和独立成功判别器。行为克隆提供高斯视觉策略的初值，随后固定世界模型，使用 PPO 精炼该策略。",
    "record": "2026 年发表于 IEEE Robotics and Automation Letters。",
    "resources": [
      {
        "label": "低算力专题所用论文版本",
        "url": "https://arxiv.org/html/2509.19080v2"
      },
      {
        "label": "IEEE RA-L 期刊",
        "url": "https://ieeexplore.ieee.org/document/11668663"
      }
    ],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为Franka。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2509.19080"
      }
    ]
  },
  {
    "id": "ls-mbpo",
    "name": "LS-MBPO",
    "title": "Efficient VLA Reinforcement Learning via Subchunk Rollouts in Latent World Models",
    "year": 2026,
    "category": "在习得的世界模型中训练策略",
    "platform": "双 ARX-X5 · ALOHA",
    "summary": "把一段 VLA 动作拆成较短的子段，在潜空间动力学模型中训练残差策略。从接近成功的状态开始练习，再逐步向任务前段扩展。",
    "compute": "以 LIBERO-Long 为例，世界模型用 4 张 RTX 5090 训练约 12 小时，RL 阶段用 1 张 RTX 5090 约 1.5 小时。真机每任务另有 400 条离线轨迹和 100 条专家示范。 真机还周期性收集交互数据以刷新分支起点，新增交互总量未列。",
    "tasks": "一臂持笔筒，另一臂逐支插笔并归位。双臂对齐充电器并插入插座。",
    "result": "每项 20 次真机评测。收笔从 π0.5-SFT 的 3/20 提高至 6/20，插充电器从 5/20 提高至 8/20。LIBERO-Long 的 71.2% 来自仿真。",
    "paper": "https://arxiv.org/abs/2611.27645",
    "project": "",
    "code": "",
    "sources": [
      "低算力专题",
      "扩展综述"
    ],
    "method": "在动作子段上学习残差，分层训练模拟世界模型滚动时的误差。课程先覆盖临近成功的分支，再将起点逐步移向任务前段。",
    "record": "2026 年 11 月 20 日公开预印本。论文另给出相同任务中 VLA-MBPO 的两阶段硬件对照。",
    "resources": [
      {
        "label": "低算力专题所用论文版本",
        "url": "https://arxiv.org/html/2611.27645v1"
      },
      {
        "label": "论文中的真机任务图",
        "url": "https://arxiv.org/html/2611.27645v1/real-world.png"
      }
    ],
    "brands": [
      "ARX"
    ],
    "hardwareNote": "实物操作使用两台 ARX-X5。ALOHA 指双臂遥操作系统配置。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2611.27645"
      }
    ]
  },
  {
    "id": "world-gymnast",
    "name": "World-Gymnast",
    "title": "World-Gymnast: Training Robots with Reinforcement Learning in a World Model",
    "year": 2026,
    "category": "在习得的世界模型中训练策略",
    "platform": "WidowX · Bridge/AutoEval",
    "summary": "让 VLA 在动作条件视频环境 WorldGym 中操作，用视觉语言模型判定完成情况，通过同组想象轨迹优化策略。",
    "compute": "609M 世界模型以 2 张 A100 80 GB 训练 58 万步。7B 策略全量 RL 用 4 张 H200 140 GB 训练 1–2 天，另需模型调用评分。",
    "tasks": "AutoEval 在两个场景评测四项真机任务，每项每策略分 5 组，每组 10 次。",
    "result": "茄子入蓝水槽从 4±4% 至 72±10%，SIMPLER RL 为 32±10%。关抽屉为 62±6%，与 SFT 持平。误差为组间标准误，“18 倍”属于前一项。",
    "paper": "https://arxiv.org/pdf/2602.02454v1",
    "project": "https://world-gymnast.github.io/",
    "code": "https://github.com/world-gymnast/world-gymnast",
    "sources": [
      "扩展综述"
    ],
    "method": "OpenVLA-OFT 生成动作，WorldGym 推演后续观测，GPT-4o 判断成功。每组 8 条想象轨迹以 GRPO 更新策略。",
    "record": "",
    "resources": [],
    "brands": [
      "Trossen Robotics"
    ],
    "hardwareNote": "原文的实机装置为WidowX · Bridge/AutoEval。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/pdf/2602.02454v1"
      }
    ]
  },
  {
    "id": "wovr",
    "name": "WoVR",
    "title": "WoVR: World Models as Reliable Simulators for Post-Training VLA Policies with RL",
    "year": 2026,
    "category": "在习得的世界模型中训练策略",
    "platform": "Franka Panda · AgileX PiPER",
    "summary": "给视频世界模型注入动作条件，并从关键帧开始想象，缩短到决定性动作的预测链。仿真中可用改进策略的数据继续更新世界模型。",
    "compute": "v1 披露 8 张 H100，v3 新增真机实验未单列卡数和时长。v3 两平台分别训练世界模型 75 万、125 万步。23 FPS 为仿真视频生成吞吐。",
    "tasks": "Franka 与 PiPER 各有三项不同任务，每方法每任务 30 次。真机世界模型的数据由多个监督检查点采集。",
    "result": "OpenVLA-OFT 在 Franka 上由 51.1% 至 80.0%，PiPER 上由 15.5% 至 28.9%。PiPER 的 π0.5 由 34.4% 至 56.7%。",
    "paper": "https://arxiv.org/pdf/2602.13977v3",
    "project": "https://wovr-rlinf.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "Wan 模拟器用双路动作注入和首帧锚定控制漂移。部分预测从真实关键帧起步，缩短错误累积的时间。",
    "record": "真机结果按 v3，v1 另保留作训练硬件来源。",
    "resources": [
      {
        "label": "v1 训练硬件 · §5",
        "url": "https://arxiv.org/pdf/2602.13977v1"
      },
      {
        "label": "官方复现实例",
        "url": "https://rlinf.readthedocs.io/en/latest/rst_source/examples/embodied/wan.html"
      }
    ],
    "brands": [
      "Franka Robotics",
      "AgileX（松灵）"
    ],
    "hardwareNote": "真实装置包含 Franka Panda 与 AgileX PiPER。仿真与两套硬件的测试统计分列。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/pdf/2602.13977v3"
      }
    ]
  },
  {
    "id": "wevo",
    "name": "WEVO",
    "title": "WEVO: World Model-Enabled VLA Optimization for Whole-Body Loco-Manipulation",
    "year": 2026,
    "category": "在习得的世界模型中训练策略",
    "platform": "Unitree G1",
    "summary": "在视频世界模型与全身控制器组成的环境里，让人形 VLA 根据任务进展获得奖励，学习行走与操作的配合。",
    "compute": "基座训练用 8 张 H100、3.5 小时。世界模型中期训练 10 小时、每任务适配 17 小时。每任务 RL 用 8 张 H100 约 12 小时，其中约四分之三用于生成视频。",
    "tasks": "拿瓶放箱、转身放瓶、双手搬篮。每任务留取成功、失败各 10 条真实轨迹适配，训练后各做 20 次独立测试。",
    "result": "三项分别为 85%、75%、65%，平均 75%。行为克隆为 23.3%，使用同一批真机数据训练的 RL 为 48.3%。各任务单独训练一次。",
    "paper": "https://arxiv.org/pdf/2611.25251v1",
    "project": "https://qianzhong-chen.github.io/wevo.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "用 LEGS 示范初始化 GR00T N1.7，为 DreamDojo 2B 适配动作条件模拟。SONIC–MuJoCo 提供全身状态，视频模拟器预测下一观测。",
    "record": "",
    "resources": [],
    "brands": [
      "Unitree（宇树）"
    ],
    "hardwareNote": "原文的实机装置为Unitree G1。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/pdf/2611.25251v1"
      }
    ]
  },
  {
    "id": "v-jepa-2-ac",
    "name": "V-JEPA 2-AC",
    "title": "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning",
    "year": 2025,
    "category": "预测驱动的规划与动作选择",
    "platform": "Franka · Robotiq 夹爪",
    "summary": "在视频特征空间预测动作后果，以交叉熵优化搜索最接近目标画面的动作，执行后重新规划。",
    "compute": "视频编码器预训练使用超百万小时视频，动作条件模型使用约 62 小时 DROID 数据。RTX 4090 对 800 个候选做 10 轮优化，单步规划约 16 秒。",
    "tasks": "两个实验室使用 Franka 抓取与放置杯子、盒子，每种任务与物体组合各试 10 次。取放还提供中间目标图并预设切换时刻。",
    "result": "跨实验室取放杯子为 80%、盒子 65%。单独抓取时杯子 65%、盒子 25%。62 小时指轨迹时长，训练卡时未列。",
    "paper": "https://arxiv.org/html/2506.09985v1",
    "project": "https://ai.meta.com/research/vjepa",
    "code": "https://github.com/facebookresearch/vjepa2",
    "sources": [
      "扩展综述"
    ],
    "method": "动作条件预测器从视频编码和末端状态变化学习状态演化。将预测特征与目标图特征的距离作为候选动作的代价。",
    "record": "",
    "resources": [],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为Franka · Robotiq 夹爪。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2506.09985v1"
      }
    ]
  },
  {
    "id": "world-action-planner",
    "name": "World Action Planner",
    "title": "World Action Planner: Generalizable Robot Decision-Making with Action-Conditioned World Models",
    "year": 2026,
    "category": "预测驱动的规划与动作选择",
    "platform": "Franka Panda",
    "summary": "由视觉语言模型拟定抓放路径，借助动作条件世界模型预演两个视角的后果，然后全局修正轨迹或局部搜索。",
    "compute": "世界模型训练用 16 张 H100、batch 64。A100 生成 20 帧约 17 秒，全局修正约 30 秒，局部搜索需 2–3 分钟。",
    "tasks": "用 10 条真实失败轨迹适配世界模型。实机分别将绿色和紫色罐头放入篮中，两种物体各 20 次。",
    "result": "绿罐成功 14/20，紫罐 12/20，仅用视觉语言模型规划均为 2/20。采用全局修正时整项任务约 2 分钟。",
    "paper": "https://arxiv.org/html/2607.27599v2",
    "project": "https://worldactionplanner.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "用两个相机视角预演轨迹。全局修正重写整条路径，局部搜索在容易碰撞或抓不稳的位置增加候选。",
    "record": "",
    "resources": [],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为Franka Panda。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2607.27599v2"
      }
    ]
  },
  {
    "id": "cosmos-policy",
    "name": "Cosmos Policy",
    "title": "Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning",
    "year": 2026,
    "category": "预测驱动的规划与动作选择",
    "platform": "ALOHA 双 ViperX 300 S",
    "summary": "把机器人状态、动作和任务价值加入视频模型，让策略直接输出动作，也可以对候选动作的未来进行价值排序。",
    "compute": "ALOHA、RoboCasa、LIBERO 后训练各 48 小时，分别用 8、32、64 张 H100。真机直接策略单 H100 约 0.95 秒/块，8 分支搜索用 8 卡约 4.9 秒/块。",
    "tasks": "双臂四项任务共 185 条示范，每策略 101 次实测。另用 648 条含成败的实机轨迹校准规划模型。",
    "result": "直接策略四项平均任务完成度为 93.6/100。困难初始条件下的两项规划实验另测，候选搜索相对直接策略平均提高 12.5 分。",
    "paper": "https://arxiv.org/abs/2601.16163",
    "project": "https://research.nvidia.com/labs/cosmos-lab/cosmos-policy/",
    "code": "https://github.com/NVlabs/cosmos-policy",
    "sources": [
      "扩展综述"
    ],
    "method": "Cosmos-Predict2 把动作、机器人状态与价值放入潜在视频帧。直接策略一次采样，规划模式进一步展开多个分支并比较预期价值。",
    "record": "ICLR 2026 论文收录直接策略与规划两类设置。",
    "resources": [
      {
        "label": "ICLR 2026",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2026/hash/748becc400a57c0e31cfe6a2e7951467-Abstract-Conference.html"
      }
    ],
    "brands": [
      "Trossen Robotics"
    ],
    "hardwareNote": "作者使用搭载两台 ViperX 300 S 的 ALOHA 系统；ViperX 为 Trossen Robotics 的机械臂。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2601.16163"
      },
      {
        "label": "Trossen · ALOHA 硬件",
        "url": "https://docs.trossenrobotics.com/aloha_docs/2.0/specifications.html"
      }
    ]
  },
  {
    "id": "wise",
    "name": "WISE",
    "title": "Seeing Through the Illusion: Test-Time Scaling for World Action Models",
    "year": 2026,
    "category": "预测驱动的规划与动作选择",
    "platform": "仿真 · RoboLab / LIBERO",
    "summary": "从冻结 WAM 采样多组动作与未来画面，同时评价可执行性、画面和动作是否一致以及任务进度，执行得分最高的动作。",
    "compute": "每步采 4 组候选，并使用本体专用逆动力学模型和既有进度模型。LIBERO 平均每回合从 7.1 秒升至 25.2 秒，RoboLab 从 892.5 秒升至 3,062.5 秒。",
    "tasks": "RoboLab 十项共 50 个仿真回合，LIBERO 四套共 2,000 回合。训练评分器使用 DROID 真机数据。",
    "result": "RoboLab 由 6% 至 24%，LIBERO 由 75.1% 至 78.3%。相较同采四个候选的最强对照分别高 4.0 和 0.9 个百分点。无真机闭环测试。",
    "paper": "https://arxiv.org/html/2611.03585v1",
    "project": "",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "对每个候选分别评估动作可执行性、逆动力学恢复的动作一致性和预测进度，综合三项分数选择执行的动作段。",
    "record": "",
    "resources": [
      {
        "label": "RoboLab 仿真平台",
        "url": "https://research.nvidia.com/labs/srl/projects/robolab/"
      }
    ],
    "brands": [],
    "hardwareNote": "此条可核实的策略评测限于仿真。训练数据及仿真模型的品牌不计入实机。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.03585v1"
      }
    ]
  },
  {
    "id": "susie",
    "name": "SuSIE",
    "title": "Zero-Shot Robotic Manipulation with Pre-Trained Image-Editing Diffusion Models",
    "year": 2023,
    "category": "预测驱动的规划与动作选择",
    "platform": "WidowX 250",
    "summary": "上层图像编辑模型根据指令生成中间目标图，低层扩散策略执行一段动作，再用新观测生成下一张目标图。",
    "compute": "图像模型在 TPU v4-64 上训练 17 小时，动作策略在 TPU v4-8 上训练 15 小时。部署用 50 步 DDIM 采样目标图。",
    "tasks": "三种真实桌面场景分别有 3、2、4 个任务，每任务各 10 次。包括未见桌面布局和新物体。",
    "result": "三组成功 26/30、10/20、35/40，合计 71/90。在新布局与新物体较多的场景 C，RT-2-X 为 30/40。",
    "paper": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/8ea50bf458f6070548b11babbe0bf89b-Abstract-Conference.html",
    "project": "https://subgoal-image-editing.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "上层在机器人与人类视频上适配 InstructPix2Pix，下层用真实动作示范学习图像条件扩散策略。执行若干步后重新预测子目标。",
    "record": "ICLR 2024，后续 VPP 把它作为真机操作对照。",
    "resources": [
      {
        "label": "VPP 真机对照",
        "url": "https://arxiv.org/html/2412.14803v2"
      }
    ],
    "brands": [
      "Trossen Robotics"
    ],
    "hardwareNote": "原文的实机装置为WidowX 250。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2024/hash/8ea50bf458f6070548b11babbe0bf89b-Abstract-Conference.html"
      }
    ]
  },
  {
    "id": "gr-1",
    "name": "GR-1（ByteDance）",
    "title": "Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation",
    "year": 2023,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "Kinova Gen2",
    "summary": "先从人类第一视角视频学习预测未来图像，再用机器人示范联合训练视觉预测和机械臂、夹爪动作。",
    "compute": "195M 参数，46M 可训练。视频预训练 50 轮，真机适配 30 轮、batch 64，论文未披露训练设备及卡时。",
    "tasks": "腕部与固定相机采集 1,775 条搬运、2,856 条抽屉轨迹。真机比较已见物体、同类新实例与新类别。",
    "result": "三种搬运条件为 79%、73%、30%，开关抽屉 75%。新类别仅含番茄、黄桃，论文未给各组试次。",
    "paper": "https://proceedings.iclr.cc/paper_files/paper/2024/file/2c37c5bcef24b9541550261dcd63261b-Paper-Conference.pdf",
    "project": "https://gr1-manipulation.github.io/",
    "code": "https://github.com/bytedance/GR-1",
    "sources": [
      "扩展综述"
    ],
    "method": "从 Ego4D 抽取约 80 万个片段学习条件视频预测，在机器人微调中加入本体状态和夹爪动作进行联合监督。",
    "record": "ICLR 2024。该条目为 ByteDance 操作策略 GR-1，后续 GR-2 扩大视频预训练规模。",
    "resources": [
      {
        "label": "作者后续 · GR-2",
        "url": "https://arxiv.org/abs/2410.06158"
      }
    ],
    "brands": [
      "Kinova"
    ],
    "hardwareNote": "原文的实机装置为Kinova Gen2。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.iclr.cc/paper_files/paper/2024/file/2c37c5bcef24b9541550261dcd63261b-Paper-Conference.pdf"
      }
    ]
  },
  {
    "id": "vpp",
    "name": "VPP（Video Prediction Policy）",
    "title": "Video Prediction Policy: A Generalist Robot Policy with Predictive Visual Representations",
    "year": 2024,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "Franka Panda · xArm + XHand",
    "summary": "冻结已适配的操作视频扩散模型，用首次前向的多层时空特征指导扩散动作头产生机器人动作段。",
    "compute": "视频适配用 8 张 A100、2–3 天。仿真策略训练用 4 张 A100、6–12 小时。真机策略卡时未单列。单 4090 的视频前向少于 160 ms。",
    "tasks": "Panda 与配 12 自由度灵巧手的 xArm 分别采集 2,000、4,000 条轨迹，测试物体或背景变化以及工具使用。",
    "result": "Panda 已见与未见任务为 85%/73%。灵巧手已见、未见与工具使用为 75%/60%/68%。报告给出平台总评测规模，未列各方法共同分母。",
    "paper": "https://proceedings.mlr.press/v267/hu25g.html",
    "project": "https://video-prediction-policy.github.io/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "使用视频扩散模型一次前向中的多层特征，Video Former 将其压缩为动作策略的条件输入，控制时无需完整采样未来视频。",
    "record": "ICML 2025 Spotlight Poster。",
    "resources": [
      {
        "label": "ICML Spotlight Poster",
        "url": "https://icml.cc/virtual/2025/poster/44705"
      }
    ],
    "brands": [
      "Franka Robotics",
      "UFACTORY"
    ],
    "hardwareNote": "实物评估含 Franka Panda 和 UFACTORY xArm，XHand 为后者配置的灵巧手。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v267/hu25g.html"
      }
    ]
  },
  {
    "id": "videovla",
    "name": "VideoVLA",
    "title": "VideoVLA: Video Generators Can Be Generalizable Robot Manipulators",
    "year": 2025,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "睿尔曼七自由度单臂",
    "summary": "将未来视频和动作送入同一扩散模型，以双向交互联合预测视觉变化和机器人动作。",
    "compute": "32 张 AMD MI300X，预训练 10 万步、微调 1.5 万步，未报卡时。真机单 H100 用 10 步采样 13 帧和 6 个动作约 1.1 秒，执行前 3 个。",
    "tasks": "睿尔曼单臂采集 5,824 条遥操作样本，测试域内、新物体及 WidowX 技能迁移。迁移使用目标机器人见过的物体。",
    "result": "域内任务平均 64.6%，新物体 50.6%（每种 12 次），跨本体技能 58.0%（每种 16 次）。后两项 CogACT 为 26.9% 和 35.1%。",
    "paper": "https://proceedings.neurips.cc/paper_files/paper/2025/hash/89a3b655a8b68ae1c76b768152c9c19d-Abstract-Conference.html",
    "project": "https://videovla-nips2025.github.io/",
    "code": "https://github.com/VideoVLA-Project/VideoVLA",
    "sources": [
      "扩展综述",
      "睿尔曼专题"
    ],
    "method": "CogVideoX-5B 的扩散 Transformer 联合处理指令、当前图像、未来视频和连续动作，在 OXE 子集中预训练后迁移到目标机械臂。",
    "record": "NeurIPS 2025。作者已发布实现及模型。",
    "resources": [
      {
        "label": "专题引用原文",
        "url": "https://arxiv.org/html/2512.06963v1"
      }
    ],
    "hardwareNote": "作者确认七自由度单臂睿尔曼，未披露型号后缀。Google Robot 和 WidowX 用于 SIMPLER 仿真。",
    "realmanEvidence": "A",
    "realmanNote": "真机训练数据为 5,824 个样本。实测包括果物放盘、叠杯碗与积木，以及向新物体和六项新技能的迁移。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.2表4–6",
        "url": "https://arxiv.org/html/2512.06963v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "motus",
    "name": "Motus",
    "title": "Motus: A Unified Latent Action World Model",
    "year": 2025,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "双臂 AC-One · Agilex-Aloha-2",
    "summary": "用光流学习潜在动作，以联合注意力连接视频、动作与视觉语言专家，在目标平台上用真实动作微调。",
    "compute": "RoboTwin 适配 10 万步，训练卡数与总时长未公开。官方指南给出训练显存 >80 GB，预编码 T5 后推理 >24 GB，否则约 41 GB。",
    "tasks": "每任务使用 100 条示范。按平台分别训练和比较，例如叠毛巾、取水及面包入炉。",
    "result": "按子步骤计分，AC-One 平均 63.22%（π0.5 为 14.79%），Agilex 为 59.30%（π0.5 为 48.60%）。两平台任务集不同。",
    "paper": "https://openaccess.thecvf.com/content/CVPR2026/html/Bi_Motus_A_Unified_Latent_Action_World_Model_CVPR_2026_paper.html",
    "project": "https://motus-robotics.github.io/motus",
    "code": "https://github.com/thu-ml/Motus",
    "sources": [
      "扩展综述"
    ],
    "method": "模型依次适配视频专家、学习从光流提取的潜在动作、用机器人真实动作微调。通过不同模态的噪声水平切换策略与视频预测模式。",
    "record": "CVPR 2026。项目提供三个阶段的检查点。",
    "resources": [
      {
        "label": "论文附录与分项成绩",
        "url": "https://arxiv.org/html/2512.13030v1"
      }
    ],
    "brands": [
      "ARX",
      "AgileX（松灵）"
    ],
    "hardwareNote": "两套真实部署为 ARX 的双 AC-One 和 AgileX ALOHA-2。两者的任务集合不同。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://openaccess.thecvf.com/content/CVPR2026/html/Bi_Motus_A_Unified_Latent_Action_World_Model_CVPR_2026_paper.html"
      }
    ]
  },
  {
    "id": "dreamgen",
    "name": "DreamGen",
    "title": "DreamGen: Unlocking Generalization in Robot Learning through Video World Models",
    "year": 2025,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "Fourier GR1 · Franka · SO-100",
    "summary": "从初始画面和任务描述合成操作视频，再通过逆动力学估计动作或潜在动作，用合成数据训练实际部署的控制策略。",
    "compute": "生成 24 万条 RoboCasa 样本用 1,500 张 L40、54 小时，约 8.1 万 L40 卡时，仅计数据生成。整体训练成本未列。",
    "tasks": "三个真机平台评测九项数据增强任务，另以 Fourier GR1 考察未见行为和新环境。",
    "result": "GR1 已见环境下 14 种新行为平均得分从 11.2% 至 43.2%，10 个新环境中 13 项任务由 0 至 28.5%。两组都按完成阶段给部分分。",
    "paper": "https://proceedings.mlr.press/v305/jang25a.html",
    "project": "https://research.nvidia.com/labs/gear/dreamgen/",
    "code": "https://github.com/NVIDIA/GR00T-Dreams",
    "sources": [
      "扩展综述"
    ],
    "method": "用每个本体的数据先适配视频模型和逆动力学，再生成带动作标注的示例。这些示例可用于训练 GR00T N1、π0 或扩散策略。",
    "record": "CoRL 2025。NVIDIA 发布 GR00T-Dreams 数据生成工作流。",
    "resources": [
      {
        "label": "正文 · 表 1、附录 D / I",
        "url": "https://arxiv.org/html/2505.12705v2"
      }
    ],
    "brands": [
      "Fourier（傅利叶）",
      "Franka Robotics"
    ],
    "hardwareNote": "实机包括 Fourier GR1、Franka 与开放硬件 SO-100，未将 SO-100 归给单一整机制造商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://proceedings.mlr.press/v305/jang25a.html"
      }
    ]
  },
  {
    "id": "dreamzero",
    "name": "DreamZero",
    "title": "World Action Models are Zero-shot Policies",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "AgiBot G1 · DROID-Franka",
    "summary": "视频与动作按时间块联合生成。执行期间将新观测写入缓存，Flash 配置允许单步动作采样。",
    "compute": "两平台分别训练 10 万步，未披露训练卡时。Flash 的 2 张 GB200 配置约 150 ms/块。开源服务器公布的时延另有计算条件。",
    "tasks": "AgiBot G1 用约 500 小时数据，评测 10 个未见任务、各 8 次。DROID-Franka 测 20 个未见任务、各 2 次。",
    "result": "AgiBot 的平均任务进度为 39.5%。DROID 的平均进度为 49%，完整成功率为 22.5%。7 Hz 的速度和跨任务成绩来自不同实验。",
    "paper": "https://arxiv.org/abs/2602.15922",
    "project": "https://dreamzero0.github.io/",
    "code": "https://github.com/dreamzero0/dreamzero",
    "sources": [
      "扩展综述"
    ],
    "method": "基于 Wan2.1-I2V-14B，视觉与动作分块联合去噪。运行中将真实观测写回上下文，减少生成误差持续影响后续动作。",
    "record": "CoRL 2026 口头报告。作者另公开逐次真机录像。",
    "resources": [
      {
        "label": "真机试次视频库",
        "url": "https://dreamzero0.github.io/evals_gallery/"
      },
      {
        "label": "CoRL 2026 论文",
        "url": "https://openreview.net/forum?id=Bshs9HDDiu"
      },
      {
        "label": "CoRL 报告议程",
        "url": "https://www.corl.org/program/accepted-papers"
      }
    ],
    "brands": [
      "AgiBot（智元）",
      "Franka Robotics"
    ],
    "hardwareNote": "作者分别在 AgiBot G1 和 DROID 的 Franka 装置上做实体研究，数据来源与执行测试分列。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2602.15922"
      }
    ]
  },
  {
    "id": "fast-wam",
    "name": "Fast-WAM",
    "title": "Fast-WAM: Do World Action Models Need Test-time Future Imagination?",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "双臂 Galaxea R1 Lite",
    "summary": "训练时用视频预测监督动作表征，部署时只编码当前帧并生成动作段，跳过迭代生成未来画面的计算。",
    "compute": "LIBERO 训练 2 万步，RoboTwin 和真机各 3 万步。仓库分别给出 LIBERO 8 卡、RoboTwin 64 卡配置。单张 RTX 5090D V2 上 10 步动作去噪需要 190 ms/块。",
    "tasks": "真机只评双臂叠毛巾，使用约 60 小时遥操作示范。",
    "result": "从图 4 读取，成功率约 75%、平均耗时约 152 秒，去掉视频监督后约 10%。原文未给试次，图中预训练 π0.5 的成功率最高。",
    "paper": "https://arxiv.org/abs/2603.16666",
    "project": "https://yuantianyuan01.github.io/FastWAM/",
    "code": "https://github.com/yuantianyuan01/FastWAM",
    "sources": [
      "扩展综述"
    ],
    "method": "Wan2.2-5B 连接 1B 动作专家，训练时的注意力掩码防止未来视觉信息泄漏至动作分支。部署只生成 32 步动作块。",
    "record": "已列入 NeurIPS 2026 录用日程。",
    "resources": [
      {
        "label": "NeurIPS 2026 录用日程",
        "url": "https://neurips.cc/virtual/2026/poster/149922"
      }
    ],
    "brands": [
      "Galaxea（星海图）"
    ],
    "hardwareNote": "原文的实机装置为双臂 Galaxea R1 Lite。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2603.16666"
      }
    ]
  },
  {
    "id": "lingbot-va",
    "name": "LingBot-VA",
    "title": "Causal World Modeling for Robot Control",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "双臂操作平台",
    "summary": "在同一因果序列中处理观测与动作，周期性写回真实图像，并让模型推理与机器人动作异步执行。",
    "compute": "5.3B 参数，使用约 1.6 万小时机器人数据，训练卡时未给出。仿真适配示例为 8 卡，RoboTwin 评估卸载 VAE 与文本编码后可用约 24 GB 显存。",
    "tasks": "双臂做早餐、拆包裹、插管、取螺钉和叠衣。每任务 50 条示范，实机适配 500 步，每策略每任务 20 次。",
    "result": "六项平均完整成功率 59.2%（π0.5 为 39.2%），平均进度 79.2%（对照 65.4%）。完整成功要求每个子步骤首次尝试通过。",
    "paper": "https://arxiv.org/abs/2601.21998",
    "project": "https://technology.robbyant.com/lingbot-va",
    "code": "https://github.com/Robbyant/lingbot-va",
    "sources": [
      "扩展综述"
    ],
    "method": "视频和动作专家共享注意力，真实观测周期性更新自回归上下文。作者分别为视频与动作使用 3 步和 10 步数值积分。",
    "record": "RSS 2026 会议版名为 CauVA，仓库沿用 LingBot-VA。",
    "resources": [
      {
        "label": "RSS 2026 · CauVA",
        "url": "https://www.roboticsproceedings.org/rss22/p016.html"
      }
    ],
    "brands": [],
    "hardwareNote": "作者展示双臂真实操作，已核材料没有明确该评测装置的厂家。AgiBot 的预训练数据另计。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2601.21998"
      }
    ]
  },
  {
    "id": "vera",
    "name": "VERA",
    "title": "Turning Video Models into Generalist Robot Policies",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "Franka Panda · Allegro 灵巧手",
    "summary": "用视频模型预测多视角未来，再由各本体的逆动力学模型把图像变化翻译成动作，执行后以新观测继续规划。",
    "compute": "14B 视频规划器用 8 张 H200 训练，小型消融使用单 H100。默认用 40 步 UniPC 生成未来，完整卡时和端到端时延未披露。",
    "tasks": "Panda 在未见场景中做取放、按键等语言任务。16 自由度 Allegro 手展示方块重定向。",
    "result": "Panda 基础指令协议中 VERA 为 60%，DreamZero 为 90%，π0.5 为 30%。灵巧手展示另属定性证据。",
    "paper": "https://arxiv.org/html/2605.27817v1",
    "project": "https://vera.csail.mit.edu/",
    "code": "",
    "sources": [
      "扩展综述"
    ],
    "method": "每种本体学习独立逆动力学模型，利用机器人动作与像素运动之间的关系，把通用视频计划映射成该硬件的动作序列。",
    "record": "",
    "resources": [],
    "brands": [
      "Franka Robotics",
      "Wonik Robotics"
    ],
    "hardwareNote": "真实任务既有 Franka Panda 抓放，也有 Allegro 灵巧手的独立旋转任务。Allegro 系列由 Wonik Robotics 提供。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2605.27817v1"
      }
    ]
  },
  {
    "id": "unitas",
    "name": "UNITAS",
    "title": "UNITAS: A 3D-Native World Action Model for Embodied Manipulation",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "桌面双臂机器人",
    "summary": "以三维查询点统一描述夹爪和人手的运动，同时学习动作与场景运动。部署可以只预测控制命令，也可生成给定动作的场景响应。",
    "compute": "1.7B 模型用 64 张 BW1000_H DCU 训练 20 万步。单 RTX 5090 D 只生成动作需 55.77 ms/块，同时预测 1,024 个场景点和两类流时为 305.49 ms。",
    "tasks": "整理书架、装球并拉上拉链，每种方法每项各 20 次。",
    "result": "两项成功 18/20、16/20，平均 85%。π0.5 为 15/20、11/20，Fast-WAM 为 13/20、12/20。装球采用实验表 2 的统计，引言另列 65%。",
    "paper": "https://arxiv.org/abs/2610.12099",
    "project": "https://unitas-wam.github.io/",
    "code": "https://github.com/DexForce/UNITAS",
    "sources": [
      "扩展综述"
    ],
    "method": "三维点动力学专家预测物体场景流与夹爪动作流，动作专家另行生成控制命令。没有深度图时可利用相机射线估计点的位置。",
    "record": "",
    "resources": [],
    "brands": [],
    "hardwareNote": "作者报告实体双臂桌面操作，硬件描述未给出可核对的整机或机械臂厂商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/abs/2610.12099"
      }
    ]
  },
  {
    "id": "find",
    "name": "FIND",
    "title": "Find Something You Can't Do: Agentic Real-World Reinforcement Learning for Self-Improving VLA Models",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "Franka Panda",
    "summary": "视觉语言模型挑选机器人最近做得较差的任务，并根据操作前后的画面判定成败。冻结 π0.5，只在线更新残差策略，正反任务互为下一回合准备场景。",
    "compute": "工作站配备 1 张 RTX 4090。基座先用 400 条示范微调，该阶段 GPU 小时未披露。一次 6 小时在线运行完成 456 回合，其中 30 回合需要人工复位。",
    "tasks": "方块进出碗、堆叠与拆开方块、开关抽屉、挂上与取下杯子，共四对可逆任务。",
    "result": "独立人工评测中，8 项真机任务的平均成功率由 55.0% 提高到 71.9%。",
    "paper": "https://arxiv.org/html/2609.32069v2",
    "project": "https://fangyzzz.github.io/FIND.github.io/",
    "code": "https://github.com/FangYzzz/FIND",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "作者真机总览",
        "url": "https://fangyzzz.github.io/FIND.github.io/static/videos/web/find-overview.mp4?v=web2"
      }
    ],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为Franka Panda。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2609.32069v2"
      }
    ]
  },
  {
    "id": "bee",
    "name": "BEE",
    "title": "BEE: Intervention-Adaptive Real-World Reinforcement Learning with Vision-Language-Action Models",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "双臂操作平台",
    "summary": "用人工纠正的一致程度约束残差策略。不同操作者经常以相同方式纠正的动作维度受到更强约束，其余维度允许更多探索。",
    "compute": "1 张 RTX 4090D 同时执行在线学习和 π0.5 推理。基座每任务使用 200 至 900 条示范，前置训练耗时未单列。真机另有约 20 个纠正回合和 70 个在线回合。",
    "tasks": "双臂整理线缆并插手机充电器、挂起柔软零食袋、抓住布料对齐目标框。",
    "result": "三项真机分别为 100%、85%、90%，每项 3 轮、每轮 20 次。充电和布料两项评测精密接触阶段。论文的 91.2% 均值还计入一项仿真任务。",
    "paper": "https://arxiv.org/html/2609.27450v1",
    "project": "https://genie-universal-algorithm.github.io/BEE/",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "brands": [],
    "hardwareNote": "实体实验展示双臂协作，公开硬件说明未明确整机或机械臂厂商。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2609.27450v1"
      }
    ]
  },
  {
    "id": "lorn",
    "name": "LoRN",
    "title": "LoRN: Low-Rank Noise Steering for Generative Robot Policies",
    "year": 2026,
    "category": "仿真交互与策略后训练",
    "platform": "YAM",
    "summary": "冻结生成策略，用 SAC 学习低秩控制器，在初始噪声空间中选择更适合任务的轨迹。真机迁移使用 VLA 动作噪声，WAM 视频噪声实验在仿真中进行。",
    "compute": "Cosmos3-Edge 每次运行用 2 张 L40/L40S、约 36 至 64 小时。DreamZero 14B 用 2 卡约 20 小时，5B 用单卡约 20 至 27 小时。真机对应的仿真训练为单卡，耗时未披露。",
    "tasks": "把方块放入碗、把记号笔放入粉色碗、由左臂将方块交给右臂后放入蓝碗。",
    "result": "控制器均在配对仿真中训练和选择。三项真机任务各测 10 次，成功次数分别从 0、0、3 提高到 6、4、8。",
    "paper": "https://arxiv.org/html/2611.23628v1",
    "project": "",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "论文中的 YAM 轨迹图",
        "url": "https://arxiv.org/html/2611.23628v1/figures/yam_task_marker.png"
      }
    ],
    "brands": [
      "I2RT"
    ],
    "hardwareNote": "原文的实机装置为YAM。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.23628v1"
      },
      {
        "label": "I2RT · YAM 硬件资料",
        "url": "https://github.com/i2rt-robotics/i2rt"
      }
    ]
  },
  {
    "id": "unimanip",
    "name": "UniManip",
    "title": "UniManip: Open-World Robotic Manipulation via Agentic Operational Graphs",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "睿尔曼 RM65 · 移动底盘",
    "summary": "用操作图记录物体和任务状态，调用感知、几何抓取、规划与逆运动学工具。每次操作后检查结果，从失败的步骤局部恢复。",
    "compute": "作者使用 RTX 4080、i9-13900K 和 32 GB 内存。目标任务无需示范或策略微调，依赖预训练感知、相机标定及机器人控制工具。",
    "tasks": "移动底盘到达备餐位置后，用 RM65 抓放香蕉和胡萝卜，再清理办公区的葡萄和瓶子。",
    "result": "四类物体各评测 20 回合，整回合成功率依次为 80%、80%、80%、75%。另报的 93% 放置率以成功抓取为前提。",
    "paper": "https://arxiv.org/html/2602.13086v2",
    "project": "https://henryhcliu.github.io/unimanip/",
    "code": "",
    "sources": [
      "低算力专题",
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "RM65 移动操作序列",
        "url": "https://henryhcliu.github.io/unimanip/static/images/paper/mobile-manipulation.webp"
      }
    ],
    "hardwareNote": "睿尔曼 RM65 安装在差速移动底盘，搭配腕部 D435，未披露型号后缀。Galaxea A1 和 UR7e 属于另外两套实机实验。",
    "realmanEvidence": "A",
    "realmanNote": "香蕉、胡萝卜、葡萄、瓶子各 20 次，RM65 端到端任务成功率依次为 80%、80%、80%、75%。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · v2 Table IX：RM65 移动操作",
        "url": "https://arxiv.org/html/2602.13086v2"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Galaxea（星海图）",
      "Universal Robots"
    ]
  },
  {
    "id": "interactvla",
    "name": "InteractVLA",
    "title": "InteractVLA: Turning VLAs into Interactive Tools for Agentic Robotic Manipulation",
    "year": 2026,
    "category": "预测驱动的规划与动作选择",
    "platform": "Dexmal",
    "summary": "Agent 给出末端位姿和夹爪目标，经由输入梯度引导冻结 VLA 去噪，再把候选轨迹投影回相机画面供 Agent 检查和修改。",
    "compute": "真机基座先用 200 条示范微调 1 万步。单张 A100（80 GB）上，引导推理为 509.8 ms、峰值分配显存 16.90 GiB。无引导为 310.7 ms、11.80 GiB。计时针对模型微基准。",
    "tasks": "把四件物体放入篮中、扶正三个瓶子、将瓶中水倒进杯中并把瓶放回、把方块放入杯中。",
    "result": "补充材料的整任务诊断分别成功 25/30、19/30、20/30、28/30。主文另报按进度计算的任务分数。",
    "paper": "https://arxiv.org/html/2611.22584v1",
    "project": "https://lingwupro.github.io/InteractVLA/",
    "code": "https://github.com/LingwuPro/InteractVLA",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "官方补充材料与分项诊断",
        "url": "https://lingwupro.github.io/InteractVLA/supplementary-material.pdf"
      },
      {
        "label": "实机桌面整理",
        "url": "https://lingwupro.github.io/InteractVLA/real-world-tabletop-tidying.mp4"
      },
      {
        "label": "实机扶瓶",
        "url": "https://lingwupro.github.io/InteractVLA/real-world-upright-bottle.mp4"
      },
      {
        "label": "实机倒水",
        "url": "https://lingwupro.github.io/InteractVLA/real-world-water-pouring.mp4"
      }
    ],
    "brands": [
      "Dexmal"
    ],
    "hardwareNote": "论文 §3.3 将完成四项实体测试的平台标为 Dexmal，具体机械臂型号未给出。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.22584v1"
      }
    ]
  },
  {
    "id": "harness-vla",
    "name": "Harness VLA",
    "title": "Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "双 Franka",
    "summary": "将抓取等接触阶段交给冻结的 π0.5，将移动和定位交给解析动作。Agent 利用任务记忆调整目标、重试和恢复。公开工程名为 RPent。",
    "compute": "调度阶段复用已训练的桌面清理策略。任务记忆探索和 Flash 任务卡仍需准备，真机 GPU、平均 API 费用及端到端时长未披露。",
    "tasks": "改换碗的收纳目标、按顺序搬盘子、按标记分碗、漏抓后恢复。Flash 另演示倒钢珠与擦盘收纳。",
    "result": "双 Franka 实验展示目标变更与抓取恢复的定性案例。论文未给出这些真机任务可比较的批量成功率。",
    "paper": "https://arxiv.org/html/2607.08448v5",
    "project": "https://harnessvla.github.io/",
    "code": "https://github.com/RLinf/RPent",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "双 Franka 执行录像",
        "url": "https://harnessvla.github.io/videos/introduction/real_world_video.mp4"
      }
    ],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为双 Franka。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2607.08448v5"
      }
    ]
  },
  {
    "id": "taco",
    "name": "TACO",
    "title": "Steering Vision-Language-Action Models as Anti-Exploration: A Test-Time Scaling Approach",
    "year": 2025,
    "category": "预测驱动的规划与动作选择",
    "platform": "双睿尔曼 RM75-6F",
    "summary": "用示范训练轻量伪计数器，在推理时从多条候选动作中选择更接近成功示范的轨迹。视觉语言 KV 缓存可在候选间共享。",
    "compute": "真机用 1 张 RTX 4090 部署，每次选自 30 个候选动作段，每段 20 步。每任务有 100 条示范。真机基座微调及伪计数器训练的 GPU 小时未披露。",
    "tasks": "接过书、把充电头放入抽屉并关门、整理纸团和笔、合上笔记本并收纳充电器、双臂举书。",
    "result": "五项真机任务平均成功率从 40% 提高到 56%。单项结果为 80%、40%、40%、55%、65%，各项试验分母未确认。",
    "paper": "https://arxiv.org/html/2512.02834v1",
    "project": "https://vla-anti-exploration.github.io/",
    "code": "https://github.com/breez3young/TACO",
    "sources": [
      "低算力专题",
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "接书真机录像",
        "url": "https://vla-anti-exploration.github.io/static/video/base/Receive_Book-Pi0+TACO-suc.mp4"
      },
      {
        "label": "笔记本和充电器收纳录像",
        "url": "https://vla-anti-exploration.github.io/static/video/base/Laptop-Pi0+TACO-suc.mp4"
      }
    ],
    "hardwareNote": "两台 RM75-6F 搭配 Robotiq 夹爪。作者报告平均增益，未提供逐任务真实测试分母。",
    "realmanEvidence": "A",
    "realmanNote": "五项真机任务为接书归架、收充电头、整理纸笔、收电脑充电器及双臂举书。附录 G 有平台与提示词。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.3/图5",
        "url": "https://arxiv.org/html/2512.02834v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "object-centric-residual-rl",
    "name": "Object-Centric Residual RL",
    "title": "Object-Centric Residual RL for Zero-Shot Sim-to-Real VLA Enhancement",
    "year": 2026,
    "category": "仿真交互与策略后训练",
    "platform": "Franka FR3",
    "summary": "残差策略只使用物体 6D 位姿、机器人本体状态和基座动作。在配对仿真中用 TD3 训练，再迁移到真实 FR3。",
    "compute": "残差网络为两层 MLP，前向约 0.06 ms，基座 VLA 约 140 ms。训练 GPU 和时长未披露。每任务另用 30 条遥操作示范分别适配真机和仿真基座。",
    "tasks": "抬方块、方块入碗、堆方块、关抽屉、扶正侧倒的杯子。",
    "result": "五项真机任务各评测 20 次，平均成功率从 42% 提高到 76%。迁移依赖对应的仿真场景与物体位姿跟踪。",
    "paper": "https://arxiv.org/html/2606.18953v1",
    "project": "https://www.microsoft.com/en-us/research/articles/object-centric-residual-rl/",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "原文的实机装置为Franka FR3。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2606.18953v1"
      }
    ]
  },
  {
    "id": "recovla",
    "name": "ReCoVLA",
    "title": "ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies",
    "year": 2026,
    "category": "仿真交互与策略后训练",
    "platform": "Fetch 移动操作平台",
    "summary": "视觉语言模型识别失败类型和恢复阶段，奖励编译器据此生成阶段奖励。在仿真中用 PPO 训练恢复专家，真机识别到相应故障后启动残差策略。",
    "compute": "基座每任务用 20 条仿真和 20 条真机示范微调 2 万步，batch 为 4。每个恢复专家另做 30 万步 PPO，GPU 型号、数量和时长未披露。",
    "tasks": "重新分拣放错位置的蔬菜、处理倒伏或掉落的饮料罐、补收工具箱中遗漏的线缆和盒子并关盖。",
    "result": "三项真机任务各测 20 次，恢复后的成功率为 60%、75%、50%，平均成功率由 26.7% 提高到 61.7%。项目页真机恢复视频为 5 至 10 倍速。",
    "paper": "https://arxiv.org/html/2606.09630v1",
    "project": "https://hhd000exe.github.io/recovla/",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "论文中的失败与恢复对照",
        "url": "https://arxiv.org/html/2606.09630v1/figures/Experiment_recovery_examples_v5.png"
      }
    ],
    "brands": [
      "Fetch Robotics"
    ],
    "hardwareNote": "原文的实机装置为Fetch 移动操作平台。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2606.09630v1"
      }
    ]
  },
  {
    "id": "grace",
    "name": "GRACE",
    "title": "Empowering Precise Embodied Agents with Executable Analytic Concepts as Semantic-Physical Blueprints",
    "year": 2026,
    "category": "推理模型直接操作机器人",
    "platform": "睿尔曼 RM75 · D435",
    "summary": "用可执行的解析概念描述物体部件、抓取方向与关节约束，从而把视觉语言模型的计划转成机械臂可执行的几何动作。",
    "compute": "预印本部署工作站配备 RTX 4090、i9-14900K 和 64 GB 内存。离线还需微调 GroundingDINO、训练 PointTransformer，相关 GPU 小时未披露。",
    "tasks": "抓订书机、杯、桶、抽屉与微波炉把手。IJCAI 正式版的长任务包括依次收起四件物体并打开微波炉。",
    "result": "五类目标抓取率分别为 90%、80%、70%、100%、80%。试验分母未确认，正式版连续任务以定性案例展示。",
    "paper": "https://ijcai.org/proceedings/2026/44",
    "project": "",
    "code": "",
    "sources": [
      "低算力专题",
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "较早的预印本版本",
        "url": "https://arxiv.org/html/2510.07975v1"
      },
      {
        "label": "专题引用原文",
        "url": "https://ijcai.org/proceedings/2026/0044.pdf"
      }
    ],
    "hardwareNote": "真实 RM75 配平行夹爪和腕部 D435，未披露具体后缀。IJCAI 正式版的五类实物成功率未给试次。",
    "realmanEvidence": "A",
    "realmanNote": "订书机、马克杯、桶、抽屉、微波炉的成功率依次为 90%、80%、70%、100%、80%；另展示整理台面再开微波炉的长程任务。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · IJCAI 2026 正式稿 §5.2–5.3、Fig.3–4",
        "url": "https://ijcai.org/proceedings/2026/0044.pdf"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "radar",
    "name": "RADAR",
    "title": "RADAR: Closed-Loop Robotic Data Generation via Semantic Planning and Autonomous Causal Environment Reset",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "睿尔曼 RM65-B · D435i",
    "summary": "根据一条上下文示范执行目标，通过视觉问答检查成败，用有限状态机调度正向操作、逆向复位与数据保存。",
    "compute": "目标任务适配使用 1 条示范。系统仍需运行视觉语言模型、分割、跟踪和预训练执行器，GPU、显存、推理延迟均未披露。",
    "tasks": "真机折毛巾，以及在柠檬和方块等干扰物中选取草莓并抓放。项目视频亦包含仿真。",
    "result": "真机报告提供定性演示，未报告批量成功率，也未给出连续采集吞吐量。",
    "paper": "https://arxiv.org/html/2603.11811v1",
    "project": "https://radar-iros.netlify.app/",
    "code": "",
    "sources": [
      "低算力专题",
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "§IV-D 明确为 RM65-B，搭配 D435i。折毛巾和草莓抓放为定性演示，RLBench 成功率仅适用于仿真。",
    "realmanEvidence": "B",
    "realmanNote": "项目视频展示折毛巾与干扰物中取放草莓。作者将这部分标为真机可行性验证。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · 原文§III、§IV-D、Fig.4(a,b)",
        "url": "https://arxiv.org/html/2603.11811v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "harc",
    "name": "HARC",
    "title": "Efficient Real-World Online Reinforcement Learning for Robot Manipulation via Centralized Training and Critic Decomposition",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "自制六自由度机械臂 · Franka",
    "summary": "连续机械臂策略与离散夹爪策略共享集中式 critic，把任务完成和抓握质量分配给不同价值头，并允许人工短时接管。",
    "compute": "每任务先收集 20 条示范，使用 1 张 RTX 4090 做约 160 分钟真机在线训练。这个预算包含机器人交互时间，仍需人工复位和纠正。",
    "tasks": "网球抓放、香蕉抓放、锅具归位。项目页另增四足平台装瓶演示。Unitree G1 搬积木属于仿真。",
    "result": "论文三项真机任务各测 20 次，成功率为 80%、90%、55%，平均 75%（对照 40%）。项目页另报装瓶 85%，四项均值为 77.5%。",
    "paper": "https://arxiv.org/html/2608.09762v1",
    "project": "https://hil-harc.github.io/",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "brands": [
      "Franka Robotics"
    ],
    "hardwareNote": "实物验证包括自制六轴臂及 Franka。Unitree G1 的积木移动任务在仿真中评测。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2608.09762v1"
      }
    ]
  },
  {
    "id": "memoact",
    "name": "MemoAct",
    "title": "MemoAct: Atkinson-Shiffrin-Inspired Hierarchical Memory-Augmented Policy for Robotic Manipulation",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "睿尔曼 RM65-B · TEK 夹爪",
    "summary": "短期记忆保留近期观测，长期记忆压缩历史。扩散策略检索对当前动作有用的片段，区分画面相似但任务阶段不同的状态。",
    "compute": "顺序按键任务的效率实验用 50 条示范、batch 32，在 1 张 RTX 4090 上训练 6.24 小时（354.43M 参数）。DDIM 单次推理 0.42 秒。",
    "tasks": "依次按三个按钮、搬动方块再放回、按阶段抓放碗、交换玩偶位置。平台配全局和腕部深度相机。",
    "result": "四项真机任务各测 20 次，成功率为 70%、70%、95%、75%，平均 77.5%。上面的训练预算仅对应单个任务的效率实验。",
    "paper": "https://arxiv.org/html/2603.18494v2",
    "project": "https://tlf-tlf.github.io/MemoActPage/",
    "code": "",
    "sources": [
      "低算力专题",
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "作者计算效率对照",
        "url": "https://tlf-tlf.github.io/MemoActPage/img/efficiency.jpg"
      },
      {
        "label": "RM65-B 顺序按键",
        "url": "https://tlf-tlf.github.io/MemoActPage/video/ctbo_memoact_success_edit.mp4"
      },
      {
        "label": "RM65-B 抓放碗",
        "url": "https://tlf-tlf.github.io/MemoActPage/video/bowl_memoact_success.mp4"
      }
    ],
    "hardwareNote": "RM65-B 搭配 TEK CTAG2F90-C 夹爪、全局 D455 与腕部 D435。v2 在四项真实记忆任务各评测 20 次。",
    "realmanEvidence": "A",
    "realmanNote": "四项任务各 20 次。按序按键、把方块放回原位、按顺序取放碗、玩偶换位的成功率依次为 70%、70%、95%、75%。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · v2 Table III",
        "url": "https://arxiv.org/html/2603.18494v2"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "resfit",
    "name": "ResFiT",
    "title": "Residual Off-Policy RL for Finetuning Behavior Cloning Policies",
    "year": 2025,
    "category": "离线纠错与真机策略后训练",
    "platform": "Dexmate Vega · 双臂五指手",
    "summary": "冻结能输出动作段的 ACT 基座，在每个动作步添加离策略 RL 残差。示范同时用于初始化基座和预热 critic。",
    "compute": "毛绒球和包裹任务的基座分别用约 1,000 和 900 条示范。RL 采集 134、343 回合，对应约 15、76 分钟机器人执行数据。GPU 与完整训练耗时未披露。",
    "tasks": "抓起小灰色毛绒球并放入容器，或由双臂抓起包裹并完成交接。",
    "result": "毛绒球抓放成功率由 14% 提高到 64%，包裹交接由 23% 提高到 64%。适合比较残差学习的真机交互需求。",
    "paper": "https://arxiv.org/html/2509.19301v1",
    "project": "https://residual-offpolicy-rl.github.io/",
    "code": "https://github.com/amazon-far/residual-offpolicy-rl",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "brands": [
      "Dexmate"
    ],
    "hardwareNote": "Dexmate Vega 用于双臂灵巧操作。其双手是平台配置，各场景的真机时长分别统计。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2509.19301v1"
      }
    ]
  },
  {
    "id": "roboduo",
    "name": "RoboDuo",
    "title": "RoboDuo: Attempt, Check and Atomic Recovery through Code for Vision-Language-Action Models",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "双 Piper",
    "summary": "先让完整任务 VLA 执行，失败后由 Agent 检查剩余目标，再通过代码组合原子操作完成恢复。",
    "compute": "LIBERO-Atomic 的原子 VLA 训练使用 8 张 A800，编码 Agent 和判别模型也做微调。真机另有两套微调的 X-VLA。",
    "tasks": "双 Piper 把四种水果放入篮中，在三种布局下各评测 10 次。",
    "result": "加入恢复后的整任务成功次数由 11/30 提高到 16/30。8 卡配置对应仿真原子策略训练，真机部署预算未据此确定。",
    "paper": "https://arxiv.org/html/2610.34108v1",
    "project": "",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "brands": [
      "AgileX（松灵）"
    ],
    "hardwareNote": "原文的实机装置为双 Piper。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2610.34108v1"
      }
    ]
  },
  {
    "id": "leanwam",
    "name": "LeanWAM",
    "title": "LeanWAM: Learning Latent World Action Models from Frozen Video Models",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "仿真 · LIBERO / RoboTwin",
    "summary": "将冻结视频生成器学到的预测表征蒸馏到 1.431B 参数的动作策略，降低部署时预测动作段的开销。",
    "compute": "LIBERO 两阶段训练共用 8 张 A100（80 GB），约 30.4 小时、243.5 GPU 小时，另有缓存开销。单 A100 的 JAX 动作段推理为 25.1 ms，PyTorch 为 63.1 ms。",
    "tasks": "论文评测限于仿真，包括 LIBERO、LIBERO-Plus 和 RoboTwin 2.0。尚无论文中的真机演示。",
    "result": "单卡 PyTorch 推理的进程显存测量最高为 4.58 GiB。这些结果提供部署效率参照，真机性能尚未评测。",
    "paper": "https://arxiv.org/html/2611.31740v1",
    "project": "",
    "code": "",
    "sources": [
      "低算力专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "brands": [],
    "hardwareNote": "此条可核实的策略评测限于仿真。训练数据及仿真模型的品牌不计入实机。",
    "hardwareEvidence": [
      {
        "label": "作者原文 · 实验平台",
        "url": "https://arxiv.org/html/2611.31740v1"
      }
    ]
  },
  {
    "id": "being-h08",
    "name": "Being-H0.8",
    "title": "Being-H0.8: A Latent Tactile World-Action Model at Scale",
    "year": 2026,
    "category": "触觉感知与灵巧操作",
    "platform": "双 RM65 · 双 ROKAE AR5",
    "summary": "训练时用未来视觉和触觉监督潜在状态，执行时以最新触觉与本体反馈更新短动作片段。",
    "compute": "作者未披露训练 GPU、卡时或 RM65 推理延迟。",
    "tasks": "跨平台画廊包括挤牙膏、摘葡萄、触感抓握、搜寻软包、书写、擦拭等十类展示，没有逐视频标明使用哪组机械臂。",
    "result": "作者明确报告双 RM65 部署，搭配 Inspire 夹爪和外加触觉传感器。没有独立 RM65 试次或成功率。",
    "paper": "https://research.beingbeyond.com/being-h08",
    "project": "https://research.beingbeyond.com/being-h08",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "触觉传感器装在末端。RM65 的 B、6F 后缀均未披露。另一个平台为双 ROKAE AR5。",
    "realmanEvidence": "B",
    "realmanNote": "项目页列出两套硬件和跨平台演示画廊。H0.8 专属论文、完整权重和驱动的公开情况需以该版本为准。",
    "hardwareEvidence": [
      {
        "label": "作者项目 · 实机平台",
        "url": "https://research.beingbeyond.com/being-h08"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "ROKAE（珞石）"
    ]
  },
  {
    "id": "lawm",
    "name": "LAWM",
    "title": "Latent Action Pretraining Through World Modeling",
    "year": 2025,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "六轴睿尔曼 · 单夹爪",
    "summary": "用潜在动作驱动 DreamerV3 预测后续观测，从无动作标注视频学习表示，再用示范训练机器人动作头。",
    "compute": "单 A100 预训练约 48 小时，真机策略适配约 20 分钟，使用约 50M 参数的世界模型。",
    "tasks": "五项桌面任务涉及杯盘摆放、菠萝与面包的位置调整及叠杯。每任务采集 50 条示范。",
    "result": "五项任务分别为 90%、100%、90%、90%、100%，均值 94%。不使用潜在动作的 BAKU 对照为 84%。",
    "paper": "https://arxiv.org/html/2509.18428v2",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "原文明确六轴 RealMan，未给 RM65/Gen 等具体型号。",
    "realmanEvidence": "A",
    "realmanNote": "附录 C 给出 RealMan 实验配置，附录 D 列出预训练与快速适配的成本。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4表1",
        "url": "https://arxiv.org/html/2509.18428v2"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "cowvla",
    "name": "CoWVLA",
    "title": "Chain of World: World Model Thinking in Latent Motion",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "睿尔曼 RM75B",
    "summary": "把结构和运动潜变量分开建模，以运动链和目标观测作为动作解码的训练信号。",
    "compute": "真机监督微调使用 16 张 GPU、2,000 步，每卡 batch 8，未给 GPU 型号。",
    "tasks": "按颜色抓杯并放盘，包括在另一日的光照条件下执行。训练集有四种杯色、共 127 条轨迹。",
    "result": "作者展示了红杯和紫杯等真实执行。未披露实机测试总数或成功率。",
    "paper": "https://arxiv.org/html/2603.03195v1",
    "project": "https://fx-hit.github.io/cowvla-io/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "论文标记 RM75B、Intel RealSense 和单夹爪。",
    "realmanEvidence": "B",
    "realmanNote": "补充材料图 6–7 展示不同日期、光照和杯子颜色下的真实工作台。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · 补充材料§3 Real-Robot Experiments，Fig6–7",
        "url": "https://arxiv.org/html/2603.03195v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "villa-x",
    "name": "villa-X",
    "title": "villa-X: Enhancing Latent Action Modeling in Vision-Language-Action Models",
    "year": 2025,
    "category": "动作表示与策略适配",
    "platform": "睿尔曼 RM75（原文轴数有冲突）",
    "summary": "用本体状态的前向动力学约束潜在动作空间，将学习到的运动与机器人动作专家对齐。",
    "compute": "每任务 75 条示范，合计 375 条。执行所用 GPU 未披露。",
    "tasks": "方块进碗和出碗、推块、叠块、拆堆，另做方块颜色与桌布变化。七种设置各 10 次。",
    "result": "五个原任务依次为 30%、100%、50%、50%、100%，更换方块颜色、桌布均为 60%。",
    "paper": "https://arxiv.org/html/2507.23682v3",
    "project": "https://microsoft.github.io/villa-x/",
    "code": "https://github.com/microsoft/villa-x",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "原文同时写作“6-DoF”和“RM75”。保留其型号记录，具体关节配置存在冲突。",
    "realmanEvidence": "A",
    "realmanNote": "微软发布了模型代码。硬件段的自由度与型号标法冲突，复现时需要单独核对机械结构。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.5表4",
        "url": "https://arxiv.org/html/2507.23682v3"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "dynaslots",
    "name": "DynaSlots",
    "title": "DynaSlots: Slot-Centric 3D Dynamics Pretraining for Robot Manipulation",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "睿尔曼 RM65-B",
    "summary": "把时序点云组织成对应物体的槽位，学习潜在动作、前向动力学和物体交互，再训练三维控制策略。",
    "compute": "每任务 100 条专家轨迹。未披露完整训练硬件预算。",
    "tasks": "牛奶或球放白盘、球从盘移入碗、巧克力放盘。每项五个布局、每布局十次。",
    "result": "用目标任务数据时四项为 82%、84%、78%、72%，均值 79%。球入碗在杂乱及未见物体条件下分别为 70%、72%。",
    "paper": "https://arxiv.org/pdf/2610.32330",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "RM65-B 配平行夹爪，RealSense RGB-D 相机固定于工作台外部。",
    "realmanEvidence": "A",
    "realmanNote": "表 III–V 汇总标准工作台与分布变化。架设点云相机的位置见图 4。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV.D",
        "url": "https://arxiv.org/pdf/2610.32330"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "egosteer",
    "name": "EgoSteer",
    "title": "EgoSteer: An Open-Source Full-Stack System Towards Steerable Dexterous Manipulation from Egocentric Videos",
    "year": 2026,
    "category": "触觉感知与灵巧操作",
    "platform": "双 RM75-6F · AgiBot G1",
    "summary": "用人类腕部与指尖轨迹学习灵巧控制，在训练中以世界专家预测未来视觉特征，部署时移除该专家。",
    "compute": "v2 报告预训练 128 张 A800、后训练 96 张 A800、少样本适配 8 张 A800。",
    "tasks": "量化集合含 32 个已见、4 个未见、4 个组合和 5 个指令切换任务，每项 15 次。含抓放、交接、叠杯、倾倒、擦拭等。",
    "result": "v2 的 45 项任务平均成功率约 75%。另有五项少样本适配，79% 为平均任务进度。",
    "paper": "https://arxiv.org/abs/2607.09701",
    "project": "",
    "code": "https://github.com/egosteer/egosteer",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "机器人采集与部署栈",
        "url": "https://github.com/egosteer/robot-stack"
      },
      {
        "label": "作者数据集",
        "url": "https://huggingface.co/datasets/EgoSteer/EgoSteer-RealWorld"
      }
    ],
    "hardwareNote": "双睿尔曼七轴 RM75-6F 搭配 Ruiyan RY-H2 灵巧手，另在 AgiBot G1 上研究迁移。",
    "realmanEvidence": "A",
    "realmanNote": "作者开放模型、数据、采集与机器人部署栈。公开数据总量与 v2 后训练划分不同，画廊的 42 个示例也不同于 45 个量化任务。",
    "hardwareEvidence": [
      {
        "label": "硬件与实验原文",
        "url": "https://arxiv.org/abs/2607.09701"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "AgiBot（智元）"
    ]
  },
  {
    "id": "dynamoma",
    "name": "DynaMOMA",
    "title": "DynaMOMA: Instantaneous Prediction of Grasp Poses for Mobile Manipulation of Dynamic Objects",
    "year": 2026,
    "category": "预测驱动的规划与动作选择",
    "platform": "RM65-6F · Hexmove Echo 移动底盘",
    "summary": "预测未来抓取位姿随目标运动的变化，用强化学习控制移动底盘与机械臂协同抓取。",
    "compute": "论文描述教师策略、DAgger 蒸馏和学生策略训练，缺少可核对的全程训练卡时。",
    "tasks": "机器人抓取静止规则与不规则物体，接受人手递物或追踪正在移动的目标。",
    "result": "静态规则 18/22、静态不规则 8/10，简单动态抓取 16/20、困难动态抓取 14/22。",
    "paper": "https://arxiv.org/pdf/2606.25295",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "作者明确使用六轴 RM65-6F。Hexmove 提供 Echo 底盘，腕部安装 D455。",
    "realmanEvidence": "A",
    "realmanNote": "表 3 将静止与动态抓取分开，并按物体形状、是否包含复杂目标运动报告试次。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.4",
        "url": "https://arxiv.org/pdf/2606.25295"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Hexmove"
    ]
  },
  {
    "id": "cogact",
    "name": "CogACT",
    "title": "CogACT: A Foundational Vision-Language-Action Model for Synergizing Cognition and Action in Robotic Manipulation",
    "year": 2024,
    "category": "跨本体数据与通用动作策略",
    "platform": "睿尔曼七轴单臂",
    "summary": "视觉语言模型表达语义与场景，独立扩散 Transformer 产生连续动作，并合并多步预测。",
    "compute": "作者用 16 张 A100 微调 10,000 步，约 7.5 小时。真机推理卡型未给出。",
    "tasks": "抓水果入盘、叠杯碗、搬放积木，另测新桌面、干扰物与新物体条件。",
    "result": "主表汇总 71.2%。Pick 为 70.8%、Stack 为 82.3%。Place 的 60.4% 是两阶段均值，最终堆叠成功率为 33.3%。",
    "paper": "https://arxiv.org/html/2411.19650v1",
    "project": "https://cogact.github.io/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "正文写七轴 RealMan，硬件脚注链接至 RM75-B。 论文另在 Franka 上评估，Google 与 WidowX 属于仿真。",
    "realmanEvidence": "A",
    "realmanNote": "原文 §4.2 的精度按抓取、叠放与放置阶段分别给出。附录 A.2 提供硬件脚注。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.2",
        "url": "https://arxiv.org/html/2411.19650v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Franka Robotics"
    ]
  },
  {
    "id": "vitra",
    "name": "VITRA",
    "title": "Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos",
    "year": 2025,
    "category": "触觉感知与灵巧操作",
    "platform": "睿尔曼七轴 · XHand",
    "summary": "从人类操作视频恢复手部三维动作，统一动作表示后将腕部与手指目标映射至机器人与灵巧手。",
    "compute": "预训练使用 8 张 H100 两天。真机微调使用 8 张 H100 八小时、1,200 条轨迹，部署使用 RTX 4090。",
    "tasks": "入箱、按功能部位抓物、倒液体、扫垃圾。分别测试已见场景以及未见物体或背景。",
    "result": "四任务等权平均，已见为 71.0%、未见为 64.6%。四项条件的试次分母不同。",
    "paper": "https://arxiv.org/html/2510.21571v1",
    "project": "",
    "code": "https://github.com/microsoft/VITRA",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "VITRA-TeleData 数据卡",
        "url": "https://huggingface.co/datasets/microsoft/VITRA-TeleData/blob/main/README.md"
      }
    ],
    "hardwareNote": "论文脚注指向 RM75-B，作者 TeleData 中的 URDF 为 RM75-6F。保留两项独立来源。",
    "realmanEvidence": "A",
    "realmanNote": "公开代码和数据卡可用于核对 XHand 动作表示。论文平台脚注与数据采集 URDF 分别指向不同后缀。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §5.3表3–4",
        "url": "https://arxiv.org/html/2510.21571v1"
      },
      {
        "label": "作者数据卡 · 硬件配置",
        "url": "https://huggingface.co/datasets/microsoft/VITRA-TeleData/blob/main/README.md"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "execvla",
    "name": "ExecVLA／KineVLA",
    "title": "ExecVLA: Following Fine-Grained Execution Constraints in Vision-Language-Action Models with Bi-Level Action Representation",
    "year": 2026,
    "category": "动作表示与策略适配",
    "platform": "睿尔曼 Realman-75",
    "summary": "用双层离散动作表示分别编码目标与执行约束，让策略既学习去哪儿，也学习怎样抓取和运动。",
    "compute": "表征模型单 A100。策略监督微调用 4 张 A100、5 万步，每个真机任务 50 条示范。",
    "tasks": "按三个方向移动面包，或按指定位置握住胡萝卜、放到盘子的指定一侧。七项各测 20 次。",
    "result": "论文分别给出达成目标和满足运动约束的成功率。表 1 的 65.0 与 42.4 是推理干预对照。",
    "paper": "https://arxiv.org/html/2603.17524v2",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "论文用 Realman-75 这一名称，未给后缀。KineVLA 与 ExecVLA 为同一稿件的不同版本。",
    "realmanEvidence": "A",
    "realmanNote": "KineVLA 是早期版本名。v2 在 Kine-Realman-75 单独测试目标完成和动作约束遵从。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4/图4",
        "url": "https://arxiv.org/html/2603.17524v2"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "ate",
    "name": "ATE",
    "title": "Align-Then-stEer: Adapting the Vision-Language Action Models through Unified Latent Guidance (ATE)",
    "year": 2025,
    "category": "动作表示与策略适配",
    "platform": "双睿尔曼 RM75-6s",
    "summary": "约束新本体与预训练策略的潜在动作分布，再微调 π0 或 RDT，适配需要双臂配合的长流程。",
    "compute": "主要任务每项用 160 条示范，8 张 A100 微调 12 万步。酸奶碗扩展用 80 条示范，单 RTX 4090 可在 20 Hz 执行。",
    "tasks": "烹制、取出包子，制作三明治、使用吐司机，以及工具辅助准备酸奶碗。",
    "result": "酸奶碗常规条件 20 次，完整成功率 25%（对照 15%）。干扰条件仅 5 次，为 20%（对照 0%）。",
    "paper": "https://arxiv.org/html/2509.02055v1",
    "project": "https://align-then-steer.github.io/",
    "code": "https://github.com/TeleHuman/Align-Then-Steer",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "沿用作者型号 RM75-6s，夹爪为 AgiBot OminiPicker。不能由夹爪推定机械臂品牌。",
    "realmanEvidence": "A",
    "realmanNote": "作者开放模型引导代码。真机常规、干扰与工具扩展的试验预算各自不同。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · 真实实验平台、四项长程任务及工具使用扩展",
        "url": "https://arxiv.org/html/2509.02055v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "smart",
    "name": "SMART",
    "title": "SMART: Zero-Shot Sim-to-Real Articulated Object Manipulation via Large-Scale Synthetic Pretraining",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "双睿尔曼 RM75 等三套真机平台",
    "summary": "为铰接物体自动生成受接触与运动约束的合成示范，通过大规模模拟预训练和任务数据适配控制策略。",
    "compute": "约 100 万条模拟轨迹，每个目标任务再用 500 条合成示范。作者列出 8 张 RTX 4090 的数据生成服务器，VLA 训练卡型未列。",
    "tasks": "RM75 测提桶、按吐司机拨杆、按出水器等五种铰接物体操作，每任务每策略 15 次。",
    "result": "五项平均 65.3%，无预训练对照 34.7%、π0.5 为 42.7%。三平台 12 项总均值 76.7% 不属于 RM75 单平台。",
    "paper": "https://arxiv.org/html/2610.07652v1",
    "project": "https://teamillusion-smart.github.io",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "SMART 训练数据",
        "url": "https://huggingface.co/datasets/TeleEmbodied/SMART-Data"
      },
      {
        "label": "SMART 模型卡",
        "url": "https://huggingface.co/TeleEmbodied/SMART-VLA"
      },
      {
        "label": "公开模型文件",
        "url": "https://huggingface.co/TeleEmbodied/SMART-VLA/tree/main"
      }
    ],
    "hardwareNote": "双 RM75 为七轴，未给后缀，配 Robotiq 2F-85。仿真训练集的机器人另计。",
    "realmanEvidence": "A",
    "realmanNote": "作者开放约 2.03 TB 的 SMART-Data 和约 9.69 GB 的权重。实物评测的三套本体与合成训练的七种配置分别统计。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.2（PRTS架构但移除CRL）",
        "url": "https://arxiv.org/html/2610.07652v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "ARX",
      "Galaxea（星海图）"
    ]
  },
  {
    "id": "prism",
    "name": "PRISM",
    "title": "PRISM: Precision and contact-rich Real-world Industrial Skill dataset with Multimodal sensing",
    "year": 2026,
    "category": "真实机器人数据与执行诊断",
    "platform": "双 RM75-6F · 三轴腰",
    "summary": "同步采集视觉、六维力矩、触觉与本体状态，建立精密工业操作数据集并测试示范数量对控制策略的影响。",
    "compute": "数据有 5,000 余条机器人轨迹、约 45 小时。比较每任务 100 与 200 条示范，每配置评测 20 次。",
    "tasks": "电子组件插拔、包装游标卡尺及传送带动态分拣。",
    "result": "π0 的示范量从 100 增至 200 时，三项成功率分别从 10% 至 20%、65% 至 80%、50% 至 75%。",
    "paper": "https://arxiv.org/html/2608.17962v1",
    "project": "https://tengbo-yu.github.io/PRISM/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "三轴腰部配双 RM75-6F。17 自由度是整个平台的结构描述。",
    "realmanEvidence": "A",
    "realmanNote": "表 IV、V 使用真实双臂工业任务评估策略，其他采集设备在平台表另列。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §III平台/表II",
        "url": "https://arxiv.org/html/2608.17962v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "robocoin",
    "name": "RoboCOIN",
    "title": "RoboCOIN: An Open-Sourced Bimanual Robotic Data COllection for INtegrated Manipulation",
    "year": 2025,
    "category": "真实机器人数据与执行诊断",
    "platform": "睿尔曼 RMC-AIDA-L",
    "summary": "在 π0 的语言输入中加入任务层级与动作历史，结合多本体数据质量检查和统一控制接口。",
    "compute": "全数据集逾 18 万条示范。实机每任务用 50 条，论文未列各项测试次数或完整训练卡时。",
    "tasks": "积木入篮、放桃进抽屉、毛巾入篮、双臂传碗、桃入盒、叠毛巾。另测传碗时的光照和颜色变化。",
    "result": "双臂传碗在原条件由 40% 提高至 70%。四种外观变化的平均成功率由 22.5% 提高至 57.5%。",
    "paper": "https://arxiv.org/html/2511.17441v3",
    "project": "",
    "code": "https://github.com/FlagOpen/RoboCOIN",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "CoRobot 平台框架",
        "url": "https://github.com/FlagOpen/CoRobot"
      }
    ],
    "hardwareNote": "六任务实测平台是 RMC-AIDA-L。RS-01、RS-02 还出现于数据集，未列相同协议的独立成绩。 数据质量对照另在 Unitree G1edu-u3 执行。",
    "realmanEvidence": "A",
    "realmanNote": "FlagOpen 同时提供 RoboCOIN 数据与策略、CoRobot 接口框架。RMC-AIDA-L 的测试与 RS-01、RS-02 的采集记录分开。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §V.A/C",
        "url": "https://arxiv.org/html/2511.17441v3"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Unitree（宇树）"
    ]
  },
  {
    "id": "realdexumi",
    "name": "RealDexUMI",
    "title": "RealDexUMI: A Wearable Universal Manipulation Interface for Dexterous Robot Learning",
    "year": 2026,
    "category": "触觉感知与灵巧操作",
    "platform": "RM65 · Franka FR3 · PND Adam-U",
    "summary": "用可穿戴示教装置记录与灵巧末端一致的动作，以统一的手部坐标运动表示在不同机械臂间迁移。",
    "compute": "同一检查点迁移时保持策略参数，替换底层控制器与逆运动学。未披露完整 GPU 开销。",
    "tasks": "RM65 做方块入杯，以及开抽屉、把方块放入并关抽屉。",
    "result": "RM65 两项为 100% 和 75%。FR3 八任务均值 88.75% 来自另一套评测。",
    "paper": "https://arxiv.org/pdf/2606.06033v2",
    "project": "https://research.beingbeyond.com/realdexumi",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "论文明确六轴 RM65，未给后缀。跨本体比较另有 FR3 和 PND Adam-U。",
    "realmanEvidence": "A",
    "realmanNote": "表 3 比较同一检查点在三套实体平台上的表现。附录 C 区分中间步骤与端到端成功。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §5.2图7表3",
        "url": "https://arxiv.org/pdf/2606.06033v2"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Franka Robotics",
      "PND"
    ]
  },
  {
    "id": "actionunet",
    "name": "ActionUNet",
    "title": "ActionUNet: Improving Robustness of VLA Models with Efficient Multi-scale Fine-tuning",
    "year": 2026,
    "category": "动作表示与策略适配",
    "platform": "双睿尔曼 Gen72",
    "summary": "冻结已有 VLA 主干，以多尺度时序网络和连续解码器平滑动作轨迹，降低动作抖动。",
    "compute": "RoboTwin 训练用 2 张 RTX 4090、8,000 步，LIBERO 用 8 张 A800、4 万步。单卡策略调用耗时只反映模型部分。",
    "tasks": "按指令将物体入篮，或居中叠碗、叠方块，分别比较普通和带干扰条件。",
    "result": "π0.5 加 ActionUNet 在普通和困难条件分别为 88.7%、68.7%，原基座为 76.0%、57.3%。",
    "paper": "https://arxiv.org/html/2609.34982v4",
    "project": "",
    "code": "https://github.com/Di-Zhu123/ActionUNet",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "作者实机使用双 Gen72 及三相机。",
    "realmanEvidence": "A",
    "realmanNote": "作者代码公开。Gen72 上的真实多阶段任务与仿真鲁棒性评测使用不同指标。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.1/4.4表4",
        "url": "https://arxiv.org/html/2609.34982v4"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "dexpolicy",
    "name": "DexPolicy",
    "title": "DexPolicy: Scheduled Exploration for Trajectory-Guided Dexterous Manipulation",
    "year": 2026,
    "category": "触觉感知与灵巧操作",
    "platform": "睿尔曼 RM75 · Inspire RH56",
    "summary": "在人类轨迹引导的仿真强化学习中逐步减小探索噪声，再用确定性策略在真实灵巧手上抓取物体。",
    "compute": "仿真训练约 500 万步，未列 GPU 型号。",
    "tasks": "分别抓取并举升番茄罐、糖盒、芥末瓶。",
    "result": "FPO 加 DexPolicy 后三对象成功率为 80%、75%、100%，均值 85%。对应未加调度的 FPO 为 25%。",
    "paper": "https://arxiv.org/pdf/2610.00360",
    "project": "https://aigeeksgroup.github.io/DexPolicy/",
    "code": "https://github.com/AIGeeksGroup/DexPolicy",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "RM75 搭配 Inspire RH56 右手，论文未指明臂的后缀。",
    "realmanEvidence": "A",
    "realmanNote": "原文图 2–3 和表 III 给出真实手臂、灵巧手和引导轨迹的评估。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §V.D、表III、Fig2–3",
        "url": "https://arxiv.org/pdf/2610.00360"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "tacforcing",
    "name": "TacForcing",
    "title": "TacForcing: Streaming Action Generation with Execution-Time Tactile Feedback",
    "year": 2026,
    "category": "触觉感知与灵巧操作",
    "platform": "双 RM75 · SharpaWave 双手",
    "summary": "分段生成和执行动作，使用刚收到的触觉反馈调整下一段预测，减少长动作段中的接触误差。",
    "compute": "每任务 100 条示范，每方法每项 16 次实测，训练 15 个 epoch，卡型未披露。",
    "tasks": "用滴管转移液体、保持接触擦白板、扶正横放的瓶子。",
    "result": "上述三项在 RealMan 平台上分别为 50%、75%、81%。论文报告的整体 66% 还包含 SharpaNorth 的三项任务。",
    "paper": "https://arxiv.org/pdf/2608.25798",
    "project": "https://tacforcing-review.pages.dev/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "实验配置为双七轴 RM75 与两只 22 自由度 SharpaWave 手。另一套为 SharpaNorth。",
    "realmanEvidence": "A",
    "realmanNote": "三项睿尔曼实验和另三项 Sharpa North 实验使用各自的硬件，附录 B 按任务列出。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.1、表2",
        "url": "https://arxiv.org/pdf/2608.25798"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Sharpa"
    ]
  },
  {
    "id": "adaptive-vla",
    "name": "Adaptive-VLA／EMS",
    "title": "Fast and Accurate: An Adaptive VLA Inference Framework through Environment-aware Model Selection",
    "year": 2026,
    "category": "预测驱动的规划与动作选择",
    "platform": "双睿尔曼 RM75-6F",
    "summary": "让策略在速度快的动作模型和执行更可靠的慢模型之间选择，学习切换时机并平滑交界处的动作。",
    "compute": "真机推理卡型未列。仿真 LIBERO 的 93.4 Hz 是有效动作频率。",
    "tasks": "真实双臂依次定位两个塑料碗并叠放，再返回初始位。单臂 RealMan 部分使用 MuJoCo 仿真。",
    "result": "叠碗中 ACT、π0、模型切换分别为 60%、100%、70%，平均耗时 18、29、23 秒。",
    "paper": "https://arxiv.org/pdf/2608.06434v1",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "双 RM75-6F 实机另与单臂仿真设置区分。",
    "realmanEvidence": "A",
    "realmanNote": "真实系统使用双臂。有单台睿尔曼的画面和结果来自 MuJoCo。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV.D",
        "url": "https://arxiv.org/pdf/2608.06434v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "safevla",
    "name": "SafeVLA",
    "title": "SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning",
    "year": 2025,
    "category": "仿真交互与策略后训练",
    "platform": "双 RM75-6F · PsiBot G0-R",
    "summary": "用约束强化学习同时考虑任务和安全代价，再观察真实机器人能否迁移避障行为。",
    "compute": "训练在 8 张 H100 上完成，未报告真机执行设备和频率。",
    "tasks": "穿过带有障碍的环境，抓取指定物体。",
    "result": "原文提供 RM75-6F 避障抓取的定性演示，未给成功率和分母。文中的安全代价下降 83.58% 来自 Safety-CHORES 仿真。",
    "paper": "https://arxiv.org/html/2503.03480v4",
    "project": "",
    "code": "https://github.com/PKU-Alignment/SafeVLA",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "双 RM75-6F 搭配 PsiBot G0-R 手，实机结果在原文 §5.3。",
    "realmanEvidence": "B",
    "realmanNote": "作者开放对齐代码，任务测试同时记录策略效果与安全约束。在仿真和真实场景中分别判定。",
    "hardwareEvidence": [
      {
        "label": "硬件与实验原文",
        "url": "https://arxiv.org/html/2503.03480v4"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "vo-dp",
    "name": "VO-DP",
    "title": "VO-DP: Semantic-Geometric Adaptive Diffusion Policy for Vision-Only Robotic Manipulation",
    "year": 2025,
    "category": "对象几何与可供性规划",
    "platform": "睿尔曼 RM65-B",
    "summary": "将 DINOv2 的语义特征与 VGGT 的几何特征融合，为仅由视觉驱动的扩散策略提供输入。",
    "compute": "公开材料未给出可复核的完整训练预算。",
    "tasks": "把两种大小的方块放在盘心、用杯罩住直立长方体、将方块叠起，另测光照、尺寸和背景变化。",
    "result": "论文报告桌面控制与条件泛化实验。此索引未取得四项逐一对应的分母，保留原文与项目入口。",
    "paper": "https://arxiv.org/html/2510.15530v4",
    "project": "https://d-robotics-ai-lab.github.io/vodp/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "RM65-B、Inspire EG2-4C2 夹爪和 L515 相机。",
    "realmanEvidence": "A",
    "realmanNote": "官方项目有操作演示，论文使用两类几何变化检验实际泛化。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · v4 真实实验与平台小节",
        "url": "https://arxiv.org/html/2510.15530v4"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "zeroteach",
    "name": "ZeroTeach",
    "title": "ZeroTeach: Cross-Embodiment Manipulation from Human Videos via Physics-Informed Diffusion",
    "year": 2026,
    "category": "跨本体数据与通用动作策略",
    "platform": "睿尔曼 RM65B",
    "summary": "从人类 RGB-D 视频恢复物体点云和手的虚拟工具中心，训练带平滑约束的三维扩散策略。",
    "compute": "使用 100 条约 30 秒的人类视频。每条件五个训练种子、每种子 20 次，GPU 预算未列。",
    "tasks": "先把红色方块放进白盒，再抓起绿色方块放入同一白盒。",
    "result": "实机整条任务成功率 54%，DP3 为 10%、EquiBot 为 22%。仿真结果采用另外的设置。",
    "paper": "https://events.infovaya.com/uploads/documents/pdfviewer/fb/21/245741-2162FI.pdf",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "实物为 RM65B，固定 D455。ARX X5A 另出现在仿真对照中。",
    "realmanEvidence": "A",
    "realmanNote": "真实 RM65B 使用人类 RGB-D 视频训练；另用渲染视频驱动模拟 ARX X5A 与模拟 RM65B。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §III.D",
        "url": "https://events.infovaya.com/uploads/documents/pdfviewer/fb/21/245741-2162FI.pdf"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "relafford6d",
    "name": "RelAfford6D",
    "title": "RelAfford6D: Relational 6D Affordance Graphs for Constraint-Driven Robotic Manipulation",
    "year": 2026,
    "category": "对象几何与可供性规划",
    "platform": "睿尔曼 RM75",
    "summary": "把语言约束表示为部件与物理锚点之间的关系，估计六维位姿，并根据铰接物体允许的运动方向实时更新轨迹。",
    "compute": "目标任务无需训练策略，初始化约 20.7 秒、闭环跟踪 5 Hz，未列 GPU。",
    "tasks": "按分配器、拉抽屉、合笔记本、开微波炉、叠方块、开冰箱门与旋瓶盖，各 10 次。",
    "result": "七项共成功 60/70。论文采用 5 cm 或 5° 容差判断目标状态是否达成。",
    "paper": "https://arxiv.org/pdf/2606.27036",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "作者明确 RM75，腕部 D435，相机与活动物体的几何关系参与闭环。",
    "realmanEvidence": "A",
    "realmanNote": "原文将铰接物体交互和刚体相关任务分开报告，平台图配有腕部深度相机。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.4、Table 6（PDF 第 14 页）、Fig.6",
        "url": "https://arxiv.org/pdf/2606.27036"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "physv2a",
    "name": "PhysV2A",
    "title": "PhysV2A: Reachability-Gated and Semantic-Mask-Constrained Feasibility Completion for Video-to-Robot Manipulation",
    "year": 2026,
    "category": "对象几何与可供性规划",
    "platform": "七轴睿尔曼 RM75",
    "summary": "从示范视频恢复对象位姿轨迹，对整条抓取轨迹检查可达性，保留语言指定的关键方向并允许其他方向修正。",
    "compute": "根据机器人 URDF 预计算可达性分布。未给出在线 GPU 与闭环频率。",
    "tasks": "放书入架、积木入碗、插销入孔、放纸盒到托盘，每项 20 次。",
    "result": "整任务成功 71/80（88.75%），仅做 IK 为 63.75%，只加可达性筛选为 75%。抓取与执行阶段另计。",
    "paper": "https://arxiv.org/pdf/2607.09365",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "实机为七轴 RM75。其可达性先验与该臂结构相关。",
    "realmanEvidence": "A",
    "realmanNote": "文章单列真实机械臂上的视频到动作实验与可行性约束。工具几何和工作空间取决于目标装置。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV-A/B、Table I、Fig.3–4",
        "url": "https://arxiv.org/pdf/2607.09365"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "where-to-fetch",
    "name": "Where to Fetch",
    "title": "Where to Fetch: Extracting Visual Scene Representation from Large Pre-Trained Models for Robotic Goal Navigation",
    "year": 2024,
    "category": "导航与移动操作",
    "platform": "移动底盘 · 睿尔曼 RM65",
    "summary": "建立带语义与空间位置的场景表示，让语言模型把用户需求拆为查询、导航、抓取和放置。",
    "compute": "板端使用 Jetson AGX Orin，头部相机采集为 30 FPS，未列全任务耗时。",
    "tasks": "在室内找物、整理可乐罐、洗发水瓶和锅，将饮料罐投入垃圾桶。",
    "result": "查询物体成功 17/20、查询位置成功 8/10。整条移动操作以录像展示，25/30 为查询统计。",
    "paper": "https://arxiv.org/html/2408.10578v1",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "作者实机视频",
        "url": "https://youtu.be/Qqo4hox0_vU"
      }
    ],
    "hardwareNote": "移动操作臂写作 RM65，未披露 B 或 6F 后缀。",
    "realmanEvidence": "B",
    "realmanNote": "论文另附作者视频。导航终点与机械臂是否成功取得物体属于不同完成指标。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §III／Table I 的 API",
        "url": "https://arxiv.org/html/2408.10578v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "anyuser",
    "name": "AnyUser",
    "title": "AnyUser: Translating Sketched User Intent Into Domestic Robots",
    "year": 2026,
    "category": "导航与移动操作",
    "platform": "RMC-AIDAL 双 RM65-B · KUKA",
    "summary": "使用用户在图像上画出的路径或区域生成宏动作，再由不同平台的控制接口翻译成可执行的导航与清扫。",
    "compute": "训练用 A100，100 个 epoch。板端使用 64 GB Jetson AGX Orin。",
    "tasks": "睿尔曼按区域拖地及双臂扫过桌面，用户研究中还有 KUKA 擦桌任务。",
    "result": "32 人研究的任务完成指标跨平台统计，分组 FTCR 为 90.0%/93.8%/85.7%/96.4%。没有可独立归给 RM65-B 的策略成功率。",
    "paper": "https://arxiv.org/html/2604.04811v1",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "IEEE 正式论文",
        "url": "https://ieeexplore.ieee.org/abstract/document/11488916"
      }
    ],
    "hardwareNote": "系统 RMC-AIDAL 配两条 RM65-B，RMG24 夹爪持被动工具。用户研究另含 KUKA。",
    "realmanEvidence": "A",
    "realmanNote": "实验用人的草图指定任务，分开评估固定 KUKA 与双臂移动睿尔曼的使用场景。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV-B/C、§V-A/B、§VI-B2／Fig.9、§VI-C／Table IV",
        "url": "https://arxiv.org/html/2604.04811v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "KUKA"
    ]
  },
  {
    "id": "bestman",
    "name": "BestMan",
    "title": "A Scalable Embodied Intelligence Platform for Seamless Real-to-Sim-to-Real Transfer of Household Mobile Manipulation Tasks / BestMan",
    "year": 2026,
    "category": "导航与移动操作",
    "platform": "睿尔曼 RML63-6F · Ranger MINI 3.0",
    "summary": "重建仿真场景，结合符号任务规划、导航与抓放技能，再用共同接口在家庭移动操作平台上执行。",
    "compute": "实际平台使用 RTX 3090，最低建议配置与作者实测配置分开。",
    "tasks": "从家具或容器内取物并送至另一个容器。难度随是否需开门改变，包括把冰箱中的苹果放进抽屉。",
    "result": "真实家庭移动操作的五种技能组合均有报告，最佳组合成功率 52.2%。实机总试次未公布。",
    "paper": "https://arxiv.org/pdf/2606.18646",
    "project": "",
    "code": "https://github.com/AutonoBot-Lab/BestMan",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "正式出版论文写作 RML63-6F，底盘为 Ranger MINI 3.0，末端为 DH-Robotics AG-95。 Ranger MINI 3.0 为松灵底盘，RML63-6F 为睿尔曼机械臂。",
    "realmanEvidence": "A",
    "realmanNote": "官方仓库提供仿真、规划与统一 API。论文表 4–5、图 10 对应真实家庭移动操作。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · 正式期刊稿 §3.1／3.5／3.6、Table 4–5、Fig.10",
        "url": "https://arxiv.org/pdf/2606.18646"
      },
      {
        "label": "AgileX · Ranger Mini 移动底盘",
        "url": "https://global.agilex.ai/products/ranger-mini"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "AgileX（松灵）"
    ]
  },
  {
    "id": "rosclaw",
    "name": "ROSClaw",
    "title": "ROSClaw: A Hierarchical Semantic-Physical Framework for Heterogeneous Multi-Agent Collaboration",
    "year": 2026,
    "category": "大模型规划与多机器人协作",
    "platform": "睿尔曼移动臂 · Unitree G1 · UR5",
    "summary": "将多机器人任务拆给不同设备，通过在线工具池调用各自的厂商接口，并在执行后保留观测和运动记录。",
    "compute": "论文未提供睿尔曼独立硬件预算，也未报告该任务的重复试次。",
    "tasks": "给“吃猕猴桃”的长任务分工。睿尔曼去门口开门并让路，UR5 负责抓取，G1 搬运篮子。",
    "result": "论文提供实际协作案例。七台云台的编排耗时属于另一套实验。",
    "paper": "https://arxiv.org/html/2604.04664v1",
    "project": "https://www.rosclaw.io/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "图 4 标有 Realman Agent 和 Realman SDK，未给具体机械臂型号。",
    "realmanEvidence": "B",
    "realmanNote": "PDF 图 4 标有 Realman Agent 与 Realman SDK。项目运行时还支持其他机器人，接口列表只说明软件支持范围。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · PDF 第 6 页 Fig.4 的 Realman Agent／SDK 标签",
        "url": "https://arxiv.org/html/2604.04664v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Unitree（宇树）",
      "Universal Robots"
    ]
  },
  {
    "id": "safety-control-ekg",
    "name": "Safety Control／EKG",
    "title": "Safety Control of Service Robots with LLMs and Embodied Knowledge Graphs",
    "year": 2024,
    "category": "推理模型直接操作机器人",
    "platform": "睿尔曼机械臂 · Yahboom",
    "summary": "语言模型产生计划，由知识图谱核对物体、场景、可达性等前提，再据执行反馈修改后续步骤。",
    "compute": "未披露睿尔曼系统的训练或执行 GPU、总时长。",
    "tasks": "论文涉及分类、抓放与倒水，采用睿尔曼与 Yahboom 两种平台。",
    "result": "原文给出控制流程与演示，未单列睿尔曼的各任务分母。表 III 的 98%、94%、96% 属于 Yahboom。",
    "paper": "https://arxiv.org/html/2405.17846v1",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "正文指明 Realman Intelligent Robot，但各任务与型号映射不完整。",
    "realmanEvidence": "B",
    "realmanNote": "作者分别在睿尔曼与 Yahboom 上做实验，文中详细数表的机器人归属要逐表查看。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV-C、Fig.6、§IV-D/E、Table III、§V-A",
        "url": "https://arxiv.org/html/2405.17846v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Yahboom"
    ]
  },
  {
    "id": "dexgraspvla",
    "name": "DexGraspVLA",
    "title": "DexGraspVLA: A Vision-Language-Action Framework Towards General Dexterous Grasping",
    "year": 2025,
    "category": "触觉感知与灵巧操作",
    "platform": "睿尔曼 RM75-6F · PsiBot G0-R",
    "summary": "高层模型选择目标并检查抓取，低层扩散策略在跟踪掩码与视觉特征的引导下执行，必要时重新尝试。",
    "compute": "可训练控制器约 163M 参数，8 张 A800 训练 84 个 epoch、不到一天。高层模型另使用 8 张 A800。",
    "tasks": "整理杂物、清空桌面、按颜色或类别取物，包含 360 个未见物体、工业零件和受扰后重新抓取。",
    "result": "单次抓取成功率 90.8%，允许三次尝试为 96.9%。四项长任务合计平均 89.6%，分母与单次抓取不同。",
    "paper": "https://arxiv.org/pdf/2502.20900",
    "project": "https://dexgraspvla.github.io/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "七轴 RM75-6F 搭配 PsiBot G0-R 灵巧手与头部、腕部相机。",
    "realmanEvidence": "A",
    "realmanNote": "作者项目有演示。单次抓取、三次重试和长任务成功的协议分别统计。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §5.1 Fig3",
        "url": "https://arxiv.org/pdf/2502.20900"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "a0",
    "name": "A0",
    "title": "A0: An Affordance-Aware Hierarchical Model for General Robotic Manipulation",
    "year": 2025,
    "category": "对象几何与可供性规划",
    "platform": "睿尔曼 · Franka · Kinova · Dobot",
    "summary": "预测接触点及接触后的二维轨迹，把输出映射到三维空间并结合抓取与几何控制器执行。",
    "compute": "使用约一百万接触点预训练，未单列睿尔曼示范、卡时或实测回合数。",
    "tasks": "多平台展示开抽屉、放物体入盘、按键、擦白板，未披露各任务与睿尔曼平台的对应表。",
    "result": "作者明确报告跨平台执行，睿尔曼没有独立量化结果。62.5% 属于 Franka，53.75% 属于 Kinova。",
    "paper": "https://arxiv.org/html/2504.12636v1",
    "project": "https://a-embodied.github.io/A0/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "论文列出 RealMan，未给具体臂型号。",
    "realmanEvidence": "B",
    "realmanNote": "项目画廊展示多种真实本体。论文按不同平台汇报部分数值，睿尔曼的独立试次未给出。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §5.2",
        "url": "https://arxiv.org/html/2504.12636v1"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）",
      "Franka Robotics",
      "Kinova",
      "DOBOT"
    ]
  },
  {
    "id": "embodiedus",
    "name": "EmbodiedUS",
    "title": "Transforming Surgical Interventions with Embodied Intelligence for Ultrasound Robotics",
    "year": 2024,
    "category": "机器人超声与接触控制",
    "platform": "RM65-B · 外置力传感 · 超声探头",
    "summary": "用语音和检索生成工具调用计划，结合机器人手册及超声接口完成扫描、重建或分割。",
    "compute": "调用托管 GPT-4-Turbo，训练专用检索嵌入模型。本地 GPU 未列。",
    "tasks": "研究原型执行颈动脉、脊柱、肋骨扫描与图像处理。",
    "result": "任务步骤各重复 20 次。首步 API 调用正确率 100%，全程 API 执行率 80%。这是工具调用评估。",
    "paper": "https://papers.miccai.org/miccai-2024/paper/0242_paper.pdf",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "作者项目网页仓库",
        "url": "https://github.com/seanxuu/EmbodiedUS"
      },
      {
        "label": "作者预印本",
        "url": "https://arxiv.org/abs/2406.12651"
      }
    ],
    "hardwareNote": "RM65-B 搭配 Angell H20 和外置 Sunrise M3815B，外置力传感与 6F 后缀不同。",
    "realmanEvidence": "A",
    "realmanNote": "作者会议论文与答辩列出系统硬件和 API 步骤。所附 GitHub 仓库用于项目网页。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · 正式论文 §3.1–3.2、Table 2、Fig.5–6",
        "url": "https://papers.miccai.org/miccai-2024/paper/0242_paper.pdf"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "uspilot",
    "name": "USPilot",
    "title": "USPilot: An Embodied Robotic Assistant Ultrasound System with Large Language Model Enhanced Graph Planner",
    "year": 2025,
    "category": "机器人超声与接触控制",
    "platform": "睿尔曼 RM65 · 超声探头",
    "summary": "语言模型将指令路由至问答或任务规划器，通过工具依赖图生成有序调用。",
    "compute": "本地 RTX 4090 24 GB 运行 8B 模型。语言模型与图规划约需 0.8–1.4 秒。",
    "tasks": "研究原型接收颈动脉定位与扫描、肝脏定位与扫描、降低接触力、停止扫描四类命令。",
    "result": "四组分别为 10/10、10/10、3/5、5/5，合计 30 次命令测试。分母按命令而非受试者统计。",
    "paper": "https://arxiv.org/html/2502.12498v2",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "原文为六轴 RM65，另配 SRI M3815D 力传感器。机械臂未给后缀。",
    "realmanEvidence": "A",
    "realmanNote": "表 IV 按四类命令统计系统响应。研究关注工具调用和探头控制流程。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §III-D、Table IV、Fig.7–8",
        "url": "https://arxiv.org/html/2502.12498v2"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "embodiedus-fs",
    "name": "EmbodiedUS-FS",
    "title": "EmbodiedUS-FS: Fast-Slow Intelligence for Ultrasound Robotics",
    "year": 2026,
    "category": "机器人超声与接触控制",
    "platform": "睿尔曼 RM65-B · 搜索与超声扫描",
    "summary": "慢层规划工具流程，快层根据超声和接触反馈进行局部调整，当恢复困难时升级至重规划或人工确认。",
    "compute": "论文未披露训练卡时、力控频率和可核对的硬件测试总数。",
    "tasks": "作者讨论运动扰动、接触变化、目标漂移下的任务恢复。",
    "result": "系统报告有汇总恢复指标，但未给与实体试次一一对应的分母和受试者设置，因此保留为平台部署证据。",
    "paper": "https://arxiv.org/pdf/2606.22319",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "原文 §IV-A 明确 RM65-B 与 Angell H20。该稿与 EmbodiedUS、USPilot 独立。",
    "realmanEvidence": "B",
    "realmanNote": "原文 §IV-A 描述平台。系统恢复指标与真实交互试次数的对应关系仍不完整。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · 原论文 §III-D、§IV-A–D、Table I–III",
        "url": "https://arxiv.org/pdf/2606.22319"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "ultrawm",
    "name": "UltraWM",
    "title": "Action-Conditioned World Model for Goal Plane Guidance in Robotic Neck Ultrasound",
    "year": 2026,
    "category": "机器人超声与接触控制",
    "platform": "睿尔曼 RM65-B · 颈部超声",
    "summary": "用动作条件世界模型预测后续超声图像，为策略提供目标切面的奖励，再在真实扫描系统评估。",
    "compute": "未披露足以复核的整套 GPU 预算。",
    "tasks": "按目标序列到达颈动脉的两个切面或甲状腺的四个切面，每任务 20 次、每次限时 100 秒。",
    "result": "在实机无人干预到达最终切面的比例，颈动脉由监督基线 30% 升至 70%，甲状腺由 0 至 65%。",
    "paper": "https://arxiv.org/pdf/2607.21918v3",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "RM65-B 与 SonoScape S80 探头、外置 Photon R75 力矩传感器构成研究原型。",
    "realmanEvidence": "A",
    "realmanNote": "原文图 7 展示颈部扫查研究装置，表 IV 按监督策略与世界模型优化策略列出独立的终点到达率。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV真实机器人实验/Fig7",
        "url": "https://arxiv.org/pdf/2607.21918v3"
      }
    ],
    "brands": [
      "RealMan（睿尔曼）"
    ]
  },
  {
    "id": "kite",
    "name": "KITE",
    "title": "KITE: Keyframe-Indexed Tokenized Evidence for VLM-Based Robot Failure Analysis",
    "year": 2026,
    "category": "真实机器人数据与执行诊断",
    "platform": "睿尔曼 DART 及 ALOHA-2 的视频",
    "summary": "从执行录像中选取关键帧和几何证据，让视觉语言模型解释机器人失败的位置和原因。",
    "compute": "作者研究问答模型及可选 QLoRA 微调，未列独立的睿尔曼诊断卡时。",
    "tasks": "额外视频包括 DART 抓杯失败。模型根据物体仍在原位作出解释。",
    "result": "RoboFAC 上的检测、识别与定位分数评估问答。作者未展示该诊断器闭环驱动 DART 纠错。",
    "paper": "https://arxiv.org/pdf/2604.07034",
    "project": "https://m80hz.github.io/kite/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "睿尔曼只作为视频来源；另一段 ALOHA-2 交接视频不能归给 DART。",
    "realmanEvidence": "C",
    "realmanNote": "DART 抓杯失败的视频为诊断器提供输入，并未用该诊断器对 DART 的真实动作进行闭环控制。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §IV、Fig.1",
        "url": "https://arxiv.org/pdf/2604.07034"
      }
    ],
    "brands": []
  },
  {
    "id": "viki-r",
    "name": "VIKI-R",
    "title": "VIKI-R: Coordinating Embodied Multi-Agent Cooperation via Reinforcement Learning",
    "year": 2025,
    "category": "真实机器人数据与执行诊断",
    "platform": "实景图像 · 双臂睿尔曼等",
    "summary": "用分层评测和分组策略优化研究多智能体应如何选择机器人、规划任务和判断轨迹。",
    "compute": "公开报告未列睿尔曼实机策略推理预算。",
    "tasks": "在真实多机器人场景中回答应激活哪台机器人，100 条指令用于视觉推理评测。",
    "result": "L1 代理选择准确率按模型汇报。该测试没有逐动作控制机器人或报告物理操作成功率。",
    "paper": "https://arxiv.org/pdf/2506.09049",
    "project": "https://faceong.github.io/VIKI-R/",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "原文列双臂睿尔曼、AgileX 底盘和 Franka FR3，仅凭现场图像不能证明闭环执行。",
    "realmanEvidence": "C",
    "realmanNote": "睿尔曼出现在真实场景的视觉选择测试中，操作控制和物理成功率需独立的执行证据。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · v3 §5.5、Table 5",
        "url": "https://arxiv.org/pdf/2506.09049"
      }
    ],
    "brands": []
  },
  {
    "id": "dexbotic",
    "name": "Dexbotic",
    "title": "Dexbotic: Open-Source Vision-Language-Action Toolbox",
    "year": 2025,
    "category": "真实机器人数据与执行诊断",
    "platform": "UR5e · ARX5 · Franka · ALOHA",
    "summary": "提供统一数据格式与模块化 VLA 训练、推理工具，在多个机械臂上比较操作策略。",
    "compute": "论文的私有单臂数据跨八种机器人、52 项任务，未按睿尔曼型号分列样本量。",
    "tasks": "作者用 GEN72、75-6F 的数据预训练；正文 §6 的实物评估使用 UR5e、ALOHA、ARX5 和 Franka。",
    "result": "没有可归给睿尔曼的独立实机成功率。算法在其他平台的部署证据单独列出。",
    "paper": "https://arxiv.org/html/2510.23511v1",
    "project": "",
    "code": "https://github.com/Dexmal/dexbotic",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "睿尔曼 GEN72、75-6F 属于训练数据，§6 另列执行平台。",
    "realmanEvidence": "C",
    "realmanNote": "GEN72 与 75-6F 用于单臂预训练。算法执行评测的实体平台见论文 §6。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.3.3 Single-arm Continuous Model",
        "url": "https://arxiv.org/html/2510.23511v1"
      },
      {
        "label": "作者工具箱",
        "url": "https://github.com/dexmal/Dexbotic"
      }
    ],
    "brands": [
      "Universal Robots",
      "ARX",
      "Franka Robotics"
    ]
  },
  {
    "id": "lingbot-vla",
    "name": "LingBot-VLA",
    "title": "LingBot-VLA: A Pragmatic VLA Foundation Model",
    "year": 2026,
    "category": "跨本体数据与通用动作策略",
    "platform": "AgileX · AgiBot · Galaxea · Leju",
    "summary": "在跨本体操作数据上训练视觉语言动作模型，以深度表征蒸馏强化空间推理和控制。",
    "compute": "九种配置共约 2 万小时训练数据，未披露其中 RS-02 的单独时长。",
    "tasks": "RS-02 的双臂数据参与预训练。GM-100 实测另覆盖 AgileX、AgiBot G1、Galaxea R1 Pro 和 Leju KUAVO 4 Pro。",
    "result": "论文没有报告独立 RS-02 控制成功率，其他本体的评测沿用各自协议。",
    "paper": "https://arxiv.org/html/2601.18692v4",
    "project": "https://technology.robbyant.com/lingbot-vla",
    "code": "https://github.com/robbyant/lingbot-vla",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "作者权重与数据合集",
        "url": "https://huggingface.co/collections/robbyant/lingbot-vla"
      }
    ],
    "hardwareNote": "Rs-02 是数据来源，双七轴与双夹爪合计 16 维配置。不要将该维数当成单臂关节数。",
    "realmanEvidence": "C",
    "realmanNote": "RS-02 参与跨本体采集和预训练，GM-100 的实体评测由另外四类平台完成。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §3.1 RealmanRs-02",
        "url": "https://arxiv.org/html/2601.18692v4"
      }
    ],
    "brands": [
      "AgileX（松灵）",
      "AgiBot（智元）",
      "Galaxea（星海图）",
      "Leju（乐聚）"
    ]
  },
  {
    "id": "internw0-delta",
    "name": "InternW0-Δ",
    "title": "InternW0-Δ: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data",
    "year": 2026,
    "category": "视频预训练、合成数据与动作生成",
    "platform": "ARX · Franka · Tianji",
    "summary": "在视频专家和动作专家间传递训练期的几何与未来运动监督，部署时直接预测动作。",
    "compute": "预训练使用 256 张 A800。其他真实执行平台上报告单张 RTX 5090 与 30 Hz 控制，没有对应的 RS-02 实测预算。",
    "tasks": "睿尔曼 RS-02 用于采集 RealSource-World。11 项自采任务的实机适配与执行另有 AC-One、ARX5、双 Franka 以及 Tianji Marvin。",
    "result": "论文表 13 的 AC-One 两项各 19/20。RealSource 的 35 种采集任务没有独立的模型执行成功率。",
    "paper": "https://arxiv.org/html/2609.31394v1",
    "project": "https://internrobotics.github.io/InternW0-Delta/",
    "code": "https://github.com/Sage-PhysicalAI/InternW0-Delta",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "RealSource-World 数据卡",
        "url": "https://huggingface.co/datasets/RealmanRobot/RealSource-World"
      },
      {
        "label": "作者数据与模型说明",
        "url": "https://github.com/Sage-PhysicalAI/InternW0-Delta/blob/main/docs/data.md"
      }
    ],
    "hardwareNote": "睿尔曼 RS-02 数据卡给出双七轴，未细化 RM65/75 型号，与 LingBot-VA 或无 Δ 的 InternW0 各自独立。",
    "realmanEvidence": "C",
    "realmanNote": "RS-02 采集 RealSource-World 数据。代码提供训练与部署文档，实机表 13 使用其他本体。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · §4.2.1／Table 2",
        "url": "https://arxiv.org/html/2609.31394v1"
      },
      {
        "label": "RS-02 采集平台数据卡",
        "url": "https://huggingface.co/datasets/RealmanRobot/RealSource-World"
      }
    ],
    "brands": [
      "ARX",
      "Franka Robotics",
      "Tianji（天机智能）"
    ]
  },
  {
    "id": "analytic-concepts",
    "name": "Analytic Concepts",
    "title": "Physically Ground Commonsense Knowledge for Articulated Object Manipulation with Analytic Concepts",
    "year": 2026,
    "category": "对象几何与可供性规划",
    "platform": "实体机械臂 · 厂商品牌未披露",
    "summary": "将常识转化为可执行的解析概念，先定位部件与约束，再生成适合铰接物体的运动。",
    "compute": "公开正文未给可复核的实机推理卡时。",
    "tasks": "在八类真实物体上做开合、抬盖等操作，每项 10 次。硬件段说明使用平行夹爪与 D415。",
    "result": "八项实机成功率为 90%、60%、70%、80%、90%、80%、80%、70%。作者未在可核正文明确臂的品牌。",
    "paper": "https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Physically_Ground_Commonsense_Knowledge_for_Articulated_Object_Manipulation_with_Analytic_CVPR_2026_paper.html",
    "project": "",
    "code": "",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [
      {
        "label": "预印本全文",
        "url": "https://arxiv.org/pdf/2503.23348"
      }
    ],
    "hardwareNote": "CVPR 论文的真实试验成立，睿尔曼型号仍待核。与 GRACE 为独立稿件。",
    "realmanEvidence": "P",
    "realmanNote": "可确认真实操作；公开硬件说明未确定负责控制的机械臂制造商。与 GRACE 的实验证据分别登记。",
    "hardwareEvidence": [
      {
        "label": "实验位置 · arXiv v2 §5.2、Table 2、Fig.4",
        "url": "https://arxiv.org/pdf/2503.23348"
      }
    ],
    "brands": []
  },
  {
    "id": "dccp",
    "name": "DCCP",
    "title": "DCCP: Decision-Centric Counterfactual Preference Optimization for VLA Post-Training",
    "year": 2026,
    "category": "离线纠错与真机策略后训练",
    "platform": "已公开训练代码 · 实机品牌待核",
    "summary": "依据任务进展和动作不确定性选择决策点，让世界模型生成短反事实轨迹，从局部偏好中训练 VLA。",
    "compute": "官方代码的单 GPU 短配置供运行检查，未确认完整实验卡时。",
    "tasks": "作者仓库提供 MimicGen Coffee 等训练入口。未从可核实的正式全文还原睿尔曼任务名称和试次。",
    "result": "CoRL 2026 的收录及训练代码可核。关于 RM65 实验，暂不收录缺少原始硬件记录的数字。",
    "paper": "https://openreview.net/forum?id=PNSqN6Bng7",
    "project": "",
    "code": "https://github.com/Violit-hub/DCCP",
    "sources": [
      "睿尔曼专题"
    ],
    "method": "",
    "record": "",
    "resources": [],
    "hardwareNote": "论文目录与仓库证明研究存在。硬件型号与真机协议须独立核实。",
    "realmanEvidence": "P",
    "realmanNote": "已核对 CoRL 论文目录和作者训练代码，尚无可复核的 RM65 任务、真实执行分母与硬件配置。",
    "hardwareEvidence": [
      {
        "label": "CoRL 2026 收录记录",
        "url": "https://openreview.net/forum?id=PNSqN6Bng7"
      },
      {
        "label": "作者代码与配置",
        "url": "https://github.com/Violit-hub/DCCP"
      }
    ],
    "brands": []
  }
];
