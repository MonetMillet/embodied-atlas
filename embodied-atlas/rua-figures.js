(() => {
  const figures = {
  "acap": {
    "src": "assets/frameworks/rua-acap.webp",
    "locator": "原文图 2",
    "caption": "成员各自维持策略循环，在需要共享信息或协调动作时与其他成员通信。",
    "source": "https://arxiv.org/html/2611.31205#S3.F2",
    "width": 1503,
    "height": 591
  },
  "amp1": {
    "src": "assets/frameworks/rua-amp1.webp",
    "locator": "原文图 6",
    "caption": "模型用 Python 读取相机并提交带时间的末端路点；执行接口还可提供抓放原语。",
    "source": "https://arxiv.org/html/2611.09892v4#S4.F6",
    "width": 941,
    "height": 1150
  },
  "auriga": {
    "src": "assets/frameworks/rua-auriga.webp",
    "locator": "原文图 4",
    "caption": "任务信念与证据记录如何随观察更新，以及模型如何在执行前预览候选动作。",
    "source": "https://arxiv.org/html/2611.01112#S3.F4",
    "width": 785,
    "height": 469
  },
  "cap-x": {
    "src": "assets/frameworks/rua-cap-x.webp",
    "locator": "原文图 7",
    "caption": "CaP-Agent0 将自动构建的技能库接入代码生成与执行流程。",
    "source": "https://arxiv.org/html/2603.22435#S3.F7",
    "width": 1560,
    "height": 832
  },
  "cortex": {
    "src": "assets/frameworks/rua-cortex.webp",
    "locator": "原文图 2",
    "caption": "认知编排器选择当前任务所需的感知、推理与动作接口。",
    "source": "https://arxiv.org/html/2607.05377v1#S2.F2",
    "width": 1560,
    "height": 672
  },
  "diffvl": {
    "src": "assets/frameworks/rua-diffvl.webp",
    "locator": "原文图 4",
    "caption": "语言条件被写成可微目标；轨迹优化器用它求解当前软体操作阶段的动作。",
    "source": "https://arxiv.org/html/2312.06408v1#S4.F4",
    "width": 1114,
    "height": 554
  },
  "dlo-lab": {
    "src": "assets/frameworks/rua-dlo-lab.webp",
    "locator": "原文图 4",
    "caption": "VLM 分解柔性线状物操作并修改子目标；对应实验以 CMA-ES 搜索动作。",
    "source": "https://arxiv.org/html/2606.04206v1#S4.F4",
    "width": 1560,
    "height": 255
  },
  "dreamplan": {
    "src": "assets/frameworks/rua-dreamplan.webp",
    "locator": "原文图 2",
    "caption": "动作条件世界模型生成候选结果，偏好标注再通过 ORPO 训练高层规划器。",
    "source": "https://arxiv.org/html/2603.16860#S3.F2",
    "width": 1560,
    "height": 1050
  },
  "dynaharness": {
    "src": "assets/frameworks/rua-dynaharness.webp",
    "locator": "原文图 2",
    "caption": "慢速规划与快速执行分工，执行中的反馈决定何时更新当前计划。",
    "source": "https://arxiv.org/html/2609.40306#S3.F2",
    "width": 1499,
    "height": 677
  },
  "gemini-robotics-er-2": {
    "src": "assets/frameworks/rua-gemini-robotics-er-2.webp",
    "locator": "作者评测图",
    "caption": "作者分别比较 ER 1.6 与 ER 2 在控制真机 VLA 等三类机器人任务上的成功率。",
    "source": "https://deepmind.google/models/gemini-robotics/embodied-reasoning/",
    "width": 1560,
    "height": 878
  },
  "gr-mg": {
    "src": "assets/frameworks/rua-gr-mg.webp",
    "locator": "原文图 2",
    "caption": "目标图像生成模型与进度条件共同为动作策略提供控制信息。",
    "source": "https://arxiv.org/html/2408.14368#S1.F2",
    "width": 1560,
    "height": 662
  },
  "guava": {
    "src": "assets/frameworks/rua-guava.webp",
    "locator": "原文图 1",
    "caption": "教师生成操作轨迹，学生学习带工具调用的操作过程。",
    "source": "https://arxiv.org/html/2606.18363v3#S1.F1",
    "width": 924,
    "height": 293
  },
  "harbor": {
    "src": "assets/frameworks/rua-harbor.webp",
    "locator": "原文图 1",
    "caption": "开发智能体通过仿真实验构造和调试奖励，再交给策略训练流程。",
    "source": "https://arxiv.org/html/2606.08610#S0.F1",
    "width": 1560,
    "height": 883
  },
  "harnesswam": {
    "src": "assets/frameworks/rua-harnesswam.webp",
    "locator": "原文图 2",
    "caption": "高层任务管理器把指令分解为子任务，调度世界动作模型并检查执行进展。",
    "source": "https://arxiv.org/html/2608.09516v1#S3.F2",
    "width": 1560,
    "height": 821
  },
  "jil": {
    "src": "assets/frameworks/rua-jil.webp",
    "locator": "原文图 2",
    "caption": "判断模块监测世界动作模型的执行，在需要时调度校准。",
    "source": "https://arxiv.org/html/2611.30188v1#S2.F2",
    "width": 840,
    "height": 461
  },
  "justrua": {
    "src": "assets/frameworks/rua-justrua.webp",
    "locator": "原文图 2",
    "caption": "作者在同一执行器上逐项更改观察、提示和动作接口，比较各项改动对任务表现的影响。",
    "source": "https://arxiv.org/html/2611.16009#S2.F2",
    "width": 1560,
    "height": 706
  },
  "moma-llm": {
    "src": "assets/frameworks/rua-moma-llm.webp",
    "locator": "原文图 2",
    "caption": "机器人把 RGB-D 观测组织成语义场景图，再根据图中可见的房间、家具和物体决定下一步。",
    "source": "https://arxiv.org/html/2403.08605#S3.F2",
    "width": 958,
    "height": 290
  },
  "objectives-as-policies": {
    "src": "assets/frameworks/rua-objectives-as-policies.webp",
    "locator": "原文图 2",
    "caption": "视觉语言模型从场景和指令构造任务目标，由轨迹优化求出动作。",
    "source": "https://arxiv.org/html/2611.18298v1#S1.F2",
    "width": 1560,
    "height": 578
  },
  "objmimic": {
    "src": "assets/frameworks/rua-objmimic.webp",
    "locator": "原文图 2",
    "caption": "接触动力学模型预测短时状态变化；多步跟踪目标的梯度用于训练连续控制策略。",
    "source": "https://arxiv.org/html/2611.39343v1#S3.F2",
    "width": 825,
    "height": 366
  },
  "openrua": {
    "src": "assets/frameworks/rua-openrua.webp",
    "locator": "原文图 2",
    "caption": "工作目录保存工具、代码和相机观测。模型从同一接口写入程序、执行并检查环境反馈。",
    "source": "https://arxiv.org/html/2610.02459#S3.F2",
    "width": 1104,
    "height": 1150
  },
  "physicalrsi-10": {
    "src": "assets/frameworks/rua-physicalrsi-10.webp",
    "locator": "作者实拍",
    "caption": "控制器移动遮挡物时仍需记住积木的位置。这是作者展示的操作案例。",
    "source": "https://mmlab.hk/research/PhysicalRSI",
    "width": 640,
    "height": 480
  },
  "racap": {
    "src": "assets/frameworks/rua-racap.webp",
    "locator": "原文图 1",
    "caption": "代码演化阶段从成对执行记录改写程序；部署阶段运行选定程序。",
    "source": "https://arxiv.org/html/2609.29394v1#S1.F1",
    "width": 1560,
    "height": 1040
  },
  "rally": {
    "src": "assets/frameworks/rua-rally.webp",
    "locator": "原文图 2",
    "caption": "作者把在仿真中改进的策略移到实体机器人，展示多个操作任务的执行过程。",
    "source": "https://arxiv.org/html/2611.37676#S4.F2",
    "width": 1560,
    "height": 612
  },
  "rats": {
    "src": "assets/frameworks/rua-rats.webp",
    "locator": "原文图 2",
    "caption": "智能体提出探索任务、尝试求解，并把有效行为整理成后续任务可调用的技能。",
    "source": "https://arxiv.org/html/2606.19419#S3.F2",
    "width": 1560,
    "height": 696
  },
  "reins": {
    "src": "assets/frameworks/rua-reins.webp",
    "locator": "原文图 1",
    "caption": "以抽屉任务为例，图中展示了模型连续调用工具、读取返回结果并调整动作的过程。",
    "source": "https://arxiv.org/html/2611.16632#S0.F1",
    "width": 1560,
    "height": 471
  },
  "rekep": {
    "src": "assets/frameworks/rua-rekep.webp",
    "locator": "原文图 2",
    "caption": "从视觉关键点出发，VLM 生成分阶段的关系约束，求解器据此规划机器人运动。",
    "source": "https://arxiv.org/html/2409.01652#S3.F2",
    "width": 1260,
    "height": 564
  },
  "reset": {
    "src": "assets/frameworks/rua-reset.webp",
    "locator": "原文图 2",
    "caption": "以苹果任务为例，作者列出从重建场景到真机执行的五个步骤。",
    "source": "https://arxiv.org/html/2611.31894#S1.F2",
    "width": 1560,
    "height": 637
  },
  "robodreamer": {
    "src": "assets/frameworks/rua-robodreamer.webp",
    "locator": "原文图 3",
    "caption": "将复合指令拆成可组合条件以预测未来场景，并从生成序列中恢复可执行动作。",
    "source": "https://arxiv.org/html/2404.12377#S1.F3",
    "width": 1560,
    "height": 480
  },
  "roboescape": {
    "src": "assets/frameworks/rua-roboescape.webp",
    "locator": "原文图 2",
    "caption": "基准将符号规则与物理交互组合成关卡，检查多步动作能否真正解开场景。",
    "source": "https://arxiv.org/html/2612.02012#S2.F2",
    "width": 1100,
    "height": 499
  },
  "roboharness-rl": {
    "src": "assets/frameworks/rua-roboharness-rl.webp",
    "locator": "原文图 3",
    "caption": "先用成功的教师轨迹做监督微调，再在工具执行环境中训练学生模型。",
    "source": "https://arxiv.org/html/2611.32016v1#S2.F3",
    "width": 694,
    "height": 382
  },
  "roboharness-zero": {
    "src": "assets/frameworks/rua-roboharness-zero.webp",
    "locator": "原文图 3",
    "caption": "VLM 监督器跟踪任务进展并调整指令，冻结的 VLA 负责连续控制。",
    "source": "https://arxiv.org/html/2611.30550#S3.F3",
    "width": 1560,
    "height": 855
  },
  "roboprobe": {
    "src": "assets/frameworks/rua-roboprobe.webp",
    "locator": "原文图 2",
    "caption": "冻结的语言模型选择世界坐标中的末端目标；执行器完成运动并把结果交还给模型。",
    "source": "https://arxiv.org/html/2609.24170v2#S3.F2",
    "width": 1560,
    "height": 1087
  },
  "robotuse": {
    "src": "assets/frameworks/rua-robotuse.webp",
    "locator": "原文图 1",
    "caption": "主智能体结合观测、执行报告与已有经验，用语言决定下一步动作。",
    "source": "https://arxiv.org/html/2610.04929#S1.F1",
    "width": 1560,
    "height": 531
  },
  "robotworld": {
    "src": "assets/frameworks/rua-robotworld.webp",
    "locator": "原文图 3",
    "caption": "评测框架统一机器人观测和动作接口，记录模型在不同任务环境中的运行表现。",
    "source": "https://arxiv.org/html/2610.10409#S3.F3",
    "width": 1560,
    "height": 961
  },
  "ruibench": {
    "src": "assets/frameworks/rua-ruibench.webp",
    "locator": "原文图 3",
    "caption": "固定智能体和任务，改变机器人操作接口，测量接口设计带来的表现差异。",
    "source": "https://arxiv.org/html/2611.31115#S4.F3",
    "width": 945,
    "height": 924
  },
  "seek": {
    "src": "assets/frameworks/rua-seek.webp",
    "locator": "原文图 2",
    "caption": "执行过程留下可检索的经验；后续回合检验并更新其中的操作程序。",
    "source": "https://arxiv.org/html/2611.33915#S3.F2",
    "width": 1560,
    "height": 779
  },
  "show-harness": {
    "src": "assets/frameworks/rua-show-harness.webp",
    "locator": "原文图 3",
    "caption": "感知、推理和动作模块通过统一接口对接不同机器人。",
    "source": "https://arxiv.org/html/2609.10522v1#S2.F3",
    "width": 1064,
    "height": 529
  },
  "simplevo": {
    "src": "assets/frameworks/rua-simplevo.webp",
    "locator": "原文图 2",
    "caption": "在线适配阶段检查先前尝试并修订工作记忆；测试阶段使用固定的记忆。",
    "source": "https://arxiv.org/html/2611.11509#S3.F2",
    "width": 826,
    "height": 274
  },
  "skillharness": {
    "src": "assets/frameworks/rua-skillharness.webp",
    "locator": "原文图 1",
    "caption": "技能编排系统将 RGB-D 与导航状态交给高层，调用已有技能完成分段通行。",
    "source": "https://arxiv.org/html/2611.32186#S3.F1",
    "width": 1560,
    "height": 1132
  },
  "toward-agentic-robotics": {
    "src": "assets/frameworks/rua-toward-agentic-robotics.webp",
    "locator": "原文图 1",
    "caption": "作者用七组设计实验研究高层模型、闭环程序与执行策略如何分工。",
    "source": "https://arxiv.org/html/2611.34778#S3.F1",
    "width": 1463,
    "height": 1071
  },
  "uni-robot-agent": {
    "src": "assets/frameworks/rua-uni-robot-agent.webp",
    "locator": "原文图 1",
    "caption": "通用推理模型通过共享工具与执行环境完成操作；图中同时标出了系统结构和评测结果。",
    "source": "https://arxiv.org/html/2611.01560#S0.F1",
    "width": 1560,
    "height": 1084
  },
  "unipi": {
    "src": "assets/frameworks/rua-unipi.webp",
    "locator": "原文图 2",
    "caption": "根据初始观测与文本指令生成视频计划，再将连续画面转换成机器人动作。",
    "source": "https://arxiv.org/html/2302.00111#S3.F2",
    "width": 624,
    "height": 432
  },
  "world-action-agent": {
    "src": "assets/frameworks/rua-world-action-agent.webp",
    "locator": "原文图 2",
    "caption": "系统通过视觉预演、工具调用与观测反馈调整待执行动作。",
    "source": "https://arxiv.org/html/2609.29964v1#S3.F2",
    "width": 1560,
    "height": 1043
  },
  "astranomy": {
    "src": "assets/frameworks/rua-astranomy.webp",
    "locator": "原文图 4 · 三种控制配置",
    "caption": "GPT‑6 Astra 在三种配置中分别直接输出动作、通过工具控制机器人，或把常规动作交给 Cosmos3-Nano-Policy 执行。",
    "source": "https://research.nvidia.com/labs/srl/projects/astranomy/#policy-forms",
    "width": 1520,
    "height": 616
  },
  "cleo": {
    "src": "assets/frameworks/rua-cleo.webp",
    "locator": "作者项目图 · Cléo 的策略开发流程",
    "caption": "从实机观测重建仿真场景，教师生成示范，学生策略学习后部署；仿真和实机反馈分别用于补充失败状态的数据和修正仿真。",
    "source": "https://cleo.blog/#pf",
    "width": 1660,
    "height": 605
  },
  "the-harness": {
    "src": "assets/frameworks/rua-the-harness.webp",
    "locator": "原文图 1 · 四种机器人决策方式",
    "caption": "原图并列 VLA 独立控制、逐动作调用语言模型、逐技能选择和 The Harness。右侧方案让模型编写程序和监控规则，再按事件调用模型。",
    "source": "https://web.eecs.umich.edu/~stellayu/publication/doc/2026harnessCoRLL.pdf#page=1",
    "width": 1454,
    "height": 631
  },
  "inner-monologue": {
    "src": "assets/frameworks/rua-inner-monologue.webp",
    "locator": "原文图 1 · 环境反馈与语言规划",
    "caption": "机器人报告物体、场景与上一步的执行结果；语言模型根据反馈选择后续技能。这套闭环在移动操作和桌面操作三个环境中评测。",
    "source": "https://proceedings.mlr.press/v205/huang23c/huang23c.pdf#page=2",
    "width": 1464,
    "height": 641
  }
};
  for (const [id, figure] of Object.entries(figures)) {
    if (window.READINGS[id]) window.READINGS[id].figure = figure;
  }
})();
