window.REALMAN = {
  "engineering": [
    {
      "id": "lerobot-realman-vla",
      "name": "lerobot-realman-vla",
      "kind": "采集、训练与执行",
      "platform": "RM65-B · 两台 D435i",
      "summary": "该工程将双相机观测与遥操作记录转换为 LeRobot 数据，再用 ACT 训练并连接 RM65-B 执行。作者以 164 条示范训练约 3.1 万步，报告抓放成功率超过 90%。公开说明未列测试回合数。",
      "url": "https://github.com/Humble2Full/lerobot-realman-vla"
    },
    {
      "id": "lgg100-max",
      "name": "LGG100/max",
      "kind": "模型与接口",
      "platform": "RM65 · 型号后缀未披露",
      "summary": "π₀.₅ 与 ImageWAM 在同一批右臂数据上微调，覆盖四种抓取并持物任务，共 187 个回合、58,399 帧。模型卡列出了顶视和腕视相机，以及六个绝对关节目标和一个夹爪通道，可用来核对策略输入输出。",
      "url": "https://huggingface.co/LGG100/max/blob/main/README.md"
    },
    {
      "id": "pi0-button-press",
      "name": "π0 button press",
      "kind": "仅仿真",
      "platform": "模拟 RM65-6F · DexHand-021",
      "summary": "策略在模拟 RM65-6F 与 DexHand-021 上按下红色按钮。模型卡给出侧视、腕视输入和六维状态与动作。微调使用 61 条仿真轨迹、30,981 帧和 15 万个更新步，可用于对照仿真策略配置。",
      "url": "https://huggingface.co/yixiaosz/pi0_button_press"
    },
    {
      "id": "robocoin-lerobot",
      "name": "RoboCoin-LeRobot",
      "kind": "软件适配",
      "platform": "RealMan 单臂与双臂",
      "summary": "社区实现将策略推理与机器人执行分开，提供 RealMan SDK 及 ROS/MoveIt 控制入口，并支持相机配置和动作单位转换。可用于核对策略服务与单臂、双臂驱动的对接方式。RoboCOIN 论文的定量结果对应其原始评测平台。",
      "url": "https://github.com/Koorye/RoboCoin-lerobot"
    }
  ],
  "pending": [
    {
      "id": "clb-vla",
      "name": "CLB-VLA",
      "kind": "稿件线索",
      "platform": "声称 RM65，型号待核",
      "summary": "现有入口为 ResearchGate 稿件，其任务数、试次与汇总统计尚无独立原始材料交叉核对。",
      "url": "https://www.researchgate.net/publication/404921287_Compressed_Latent_Banks_with_Outcome-Aware_Retrieval_for_Sample-Efficient_Specialization_of_Pretrained_Robotic_Manipulation_Policies"
    },
    {
      "id": "pa-wam",
      "name": "PA-WAM",
      "kind": "投稿线索",
      "platform": "平台与任务待核",
      "summary": "可追踪至 OpenReview 投稿入口，尚未核到可归属的硬件原文、实际任务与试验分母。",
      "url": "https://openreview.net/forum?id=5ulCc8BRlw"
    }
  ],
  "deployment": [
    {
      "name": "RM65 的本体尺寸与安装参数",
      "summary": "对照机械臂铭牌、型号变体和末端法兰，核对几何模型与工具中心点。",
      "url": "https://develop.realman-robotics.com/robot4th/robotParameter/RM65OntologyParameters/"
    },
    {
      "name": "四代控制器的六维力接口",
      "summary": "官方 Python API 说明力数据、坐标系及力传感器相关调用。腕部力、外接力传感器与指端触觉分别记录。",
      "url": "https://develop.realman-robotics.com/en/robot4th/apipython/classes/force/"
    },
    {
      "name": "运动规划与轨迹接口",
      "summary": "核对所用控制器与 SDK 的运动命令、坐标和阻塞语义，明确策略输出到机器人控制的接口。",
      "url": "https://develop.realman-robotics.com/en/robot/apipython/classes/movePlan/"
    }
  ]
};
