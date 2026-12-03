# 具身手记 · Embodied Fieldnotes

世界动作模型、机器人学习与智能体的中文研究图录。2026 年 12 月 3 日版收录 247 项研究，其中 97 项附有真机素材。文献库支持按主要贡献、交叉标签、研究机构、机器人品牌和任务检索。独立阅读页提供 TL;DR、作者图、实验条件及一手出处。

[网站首页](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/) · [文献库](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#papers) · [机器人操作智能体](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/robot-use.html) · [企业模型目录](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/?source=企业模型#papers) · [真机演示](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#films) · [睿尔曼专题](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/realman.html) · [评测基准](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/guide.html)

## 收录范围

[LLM/VLM · 具身感知与推理](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/?family=LLM%2FVLM+%C2%B7+具身感知与推理#papers)覆盖场景理解、空间判断和执行评估。[Robot Use Agent · 机器人操作智能体](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/robot-use.html)侧重执行回路中的动作决策、程序与技能调用。跨类别查找使用语言模型的工作，可选择 [LLM/VLM 交叉标签](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/?tag=LLM%2FVLM#papers)。

机器人操作智能体专题逐项核对 65 项研究，47 项新收录，18 项补全原条目。专题同时串联已有的机器人控制、基准和世界模型工作。每项研究有一个主要方法归属，可通过交叉标签和文章中的对读链接查找相邻方法。

专题覆盖低算力具身强化学习与智能体、世界动作模型、睿尔曼真机部署和免训练方法。免训练方法专题收录直接优化 WAM 的工作，也收录 VLA、视频生成和世界模型中的相关技术。每篇解读列出适用模型与验证范围。[查阅免训练方法专题](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/?source=免训练方法专题#papers)

发表记录给出会议或期刊、年份、发表状态和核查入口。可核对到工作坊、海报、口头报告或 Late Breaking Results 的条目会标注具体类别。预印本、技术发布和公开投稿分别记录。

## 企业模型导读

在文献库的来源筛选中选择「企业模型」，可查阅本次新增的 58 项和原有的 18 项企业工作。要比较不同版本的训练与真机能力，可从自变量 WALL-OSS、星海图 G0 或 Physical Intelligence 的 π 系列读起。关注视觉预测如何进入控制回路，可对照字节跳动 GR、阿里巴巴达摩院 Rynn 和优必选 Thinker-WM。人形与灵巧操作方向则可并读 NVIDIA GR00T、Figure Helix 与星动纪元 ERA-42。[查阅全部 76 项企业工作](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/?source=企业模型#papers)

## 作者影像

76 项企业工作中，72 项附有可查阅的真机素材，共 171 份。[浏览企业真机演示](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/?film-source=企业模型#films)

以下选取几段家庭操作、长程任务与抓取纠错记录。

- **自变量 WALL-OSS-1.0**　用扫帚把纸团扫进簸箕。[站内观看](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/cn-wall1-broom) · [作者原片](https://x2robot-open.oss-cn-shenzhen.aliyuncs.com/wall-pai-1.0/assets/opening/videos/trimmed/nt-01_main.mp4)
- **星海图 G0.7**　把纸板折成装运箱并封好。[站内观看](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/cn-g07-bigbox) · [作者原片](https://www.galaxea-ai.com/images/g07-model-v1/bigbox.mp4)
- **Figure Helix 02**　走到洗碗机前，卸下餐具再重新装载。[站内观看](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/helix-02-kitchen) · [作者原片](https://videos.ctfassets.net/qx5k8y1u9drj/1cKhxhvotDvkyJx2rfq2IN/94f100629ab7a0bdb37d5b248f8f5760/Kitchen_Tidy_MP4_Compressed.mp4)
- **Physical Intelligence π0.7**　将上衣折叠成形。[站内观看](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/pi07-shirt) · [作者原片](https://website.pi-asset.com/pi07/shirt_folding_processed_no_overlay_compressed.mp4)
- **商汤 SenseNova-RoboRSI-27B**　方块没进盘后重新定位。[站内实拍](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/roborsi-piper-recovery) · [作者原图](https://huggingface.co/sensenova/SenseNova-RoboRSI-27B/resolve/main/assets/roborsi-27b/en/real-robot-recovery.png?v=3030a7067eca)

### 研究选集

| 作品 | 真机任务 | 平台 | 一手来源 |
| --- | --- | --- | --- |
| SuperMimic | [林地上的侧滚与起身](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/supermimic-roll) | 宇树 G1 | [作者发布](https://supermimic.github.io/#robot) |
| SuperMimic | [水岸上的腾跃与落地](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/supermimic-bay) | 宇树 G1 | [作者发布](https://supermimic.github.io/) |
| SONIC | [用三点遥操作推动割草机](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/sonic-lawn) | 宇树 G1 | [作者发布](https://nvlabs.github.io/GEAR-SONIC/#teleoperation) |
| BeyondMimic | [绕过立柱，走向目标路点](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/beyondmimic-obstacle) | 宇树 G1 | [作者发布](https://beyondmimic.github.io/) |
| FIND | [把杯子挂回杯架](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/find) | Franka Panda | [作者发布](https://fangyzzz.github.io/FIND.github.io/) |
| BEE | [双臂协作插入手机充电器](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/bee) | 双臂机器人 | [作者发布](https://genie-universal-algorithm.github.io/BEE/) |
| AGP | [按目标图搭积木金字塔](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/agp) | I2RT YAM | [作者发布](https://agent-as-policy-2026.github.io/) |
| InteractVLA | [拿起瓶子，向杯中倒水](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/interactvla) | Dexmal | [作者发布](https://lingwupro.github.io/InteractVLA/) |
| HARC | [瓶子被抽走后的重新抓取](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/harc) | 四足移动操作平台 | [作者发布](https://hil-harc.github.io/) |
| MemoAct | [记住顺序，依次按下三枚按钮](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/memoact) | RealMan RM65-B | [作者发布](https://tlf-tlf.github.io/MemoActPage/) |
| PEAR / Robot-Use RL | [用三角尺把三块积木推成一排](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/pear) | I2RT YAM | [作者发布](https://mit-han-lab.github.io/pear-blog/) |
| GR00T 2 | [从散落的零件组装玩具飞机](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2) | I2RT YAM | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| MAWAM（Fan 等） | [两台机器人撑开洗衣袋、装入衣物](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/mawam-fan) | 双 Galaxea R1 Pro | [作者发布](https://research.nvidia.com/labs/lpr/mawam/) |
| CaPtain | [按颜色和形状选出方块与托盘](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/captain) | Astrabot XR1 | [作者发布](https://waltstephen.github.io/captain/) |
| Cosmos Policy | [撑开小袋，把糖果放进去](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/cosmos-policy) | ALOHA · 双 ViperX 300 S | [作者发布](https://research.nvidia.com/labs/cosmos-lab/cosmos-policy/) |
| GR00T 2 | [装载玻片并调焦](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-microscope) | Dexter · 双 Sharpa 灵巧手 | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| GR00T 2 | [向交换机依次插入五根网线](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-cables) | GR00T 2 插接实验平台 | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| GR00T 2 | [按规则移动汉诺塔圆环](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-hanoi) | I2RT YAM | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| GR00T 2 | [制作香蕉酸奶早餐](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-breakfast) | Tianji 机械臂 · ROBOTERA 灵巧手 | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| GR00T 2 | [在人群前递送爆米花](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-popcorn) | Unitree G1 | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| GR00T 2 | [用毛巾擦地并放入衣篮](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-spill) | Unitree G1 | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| GR00T 2 | [组装 GPU 工作站](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/groot-2-pc) | I2RT YAM | [作者发布](https://research.nvidia.com/labs/gear/gr00t-2/) |
| TACO | [从人手中接过一本书](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/taco) | 睿尔曼 · 双 RM75-6F | [作者发布](https://vla-anti-exploration.github.io/) |
| TACO | [合上电脑，收起充电器](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/taco-laptop) | 睿尔曼 · 双 RM75-6F | [作者发布](https://vla-anti-exploration.github.io/) |
| MemoAct | [记住操作阶段，抓放碗](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/memoact-bowl) | 睿尔曼 · RM65-B | [作者发布](https://tlf-tlf.github.io/MemoActPage/) |
| DynaMOMA | [接近并抓住移动目标](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/dynamoma) | 睿尔曼 · RM65-6F + Hexmove Echo | [作者发布](https://arxiv.org/html/2606.25295v1) |
| DynaSlots | [把牛奶、球和巧克力放到目标位置](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/dynaslots) | 睿尔曼 · RM65-B | [作者发布](https://arxiv.org/html/2610.32330v1) |
| LAWM | [把蓝杯放进碗里，叠到白杯上](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/lawm) | 睿尔曼 · 六轴机械臂，型号未列 | [作者发布](https://arxiv.org/html/2509.18428v2) |
| UniManip | [随底盘移动，备餐并清理办公区](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/unimanip) | 睿尔曼 · RM65 移动平台 | [作者发布](https://henryhcliu.github.io/unimanip/) |
| LS-MBPO | [一臂持笔筒，另一臂插笔](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/ls-mbpo) | ARX · 双 X5 | [作者发布](https://arxiv.org/html/2611.27645v1) |
| HALO-WA | [从三个相机视角看网线插接](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/halo-wa) | AgileX ALOHA 双臂 | [作者发布](https://arxiv.org/html/2607.04265v2) |
| CogACT | [桌面物体的抓放与重排](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/cogact) | 睿尔曼 · 七轴臂 | [作者发布](https://cogact.github.io/) |
| DexGraspVLA | [用灵巧手抓取细长的笔](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#film/dexgraspvla) | 睿尔曼 · RM75-6F + PsiBot G0-R | [作者发布](https://dexgraspvla.github.io/) |

## 按研究方向查阅

下列为代表性阅读选集。最新分类和完整目录可在[在线文献库](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/#papers)中筛选。

### 人形全身运动控制

- [SuperMimic](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=supermimic) · 可微世界模型与全身控制，CoRL 2026 最佳论文。[论文](https://arxiv.org/abs/2610.28480) · [获奖公告](https://qiayuanl.github.io/)
- [SONIC](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=sonic) · 多种运动指令共享一个跟踪策略，SuperMimic 的直接比较基线。[作者项目](https://nvlabs.github.io/GEAR-SONIC/)
- [BeyondMimic](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=beyondmimic) · 从动作跟踪专家到引导扩散，与 SuperMimic 共享跟踪奖励的设计脉络。[期刊论文](https://doi.org/10.1126/scirobotics.adx8924)

### 推理模型直接操作机器人

- [PEAR / Robot-Use RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=pear) · Training Reasoning Models in Simulation to Natively Use Real Robots · [原始来源](https://arxiv.org/html/2611.18562v2)
- [CaPtain](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=captain) · CaPtain: A Pipeline for Post-Training Code-as-Policy Robot Agents · [原始来源](https://arxiv.org/html/2610.40799v1)
- [AgenticRoboRL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=agenticroborl) · AgenticRoboRL: Bringing Coding-Agent Post-Training to Agentic Robotics · [原始来源](https://arxiv.org/html/2610.28589v2)
- [ZAP](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=zap) · Pretraining Knows What, Simulation Teaches How: Compositional Generalization for Agentic Robotics · [原始来源](https://arxiv.org/html/2610.35817v3)
- [AGP](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=agp) · Agent as Policy for Robotic Manipulation · [原始来源](https://arxiv.org/html/2609.12541v4)
- [ASPIRE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=aspire) · ASPIRE: Agentic /Skills Discovery for Robotics · [原始来源](https://arxiv.org/html/2607.00272v2)
- [PyRUA-Lean](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=pyrua-lean) · Fewer Tokens, Better Action: GPT-6 Astra Robot Agents with 14% Higher Success Rate but 65% Fewer Tokens · [原始来源](https://arxiv.org/html/2610.01939v2)
- [ORA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=ora) · ORA: Open Robot-Use Agents · [原始来源](https://fastrua.ai/blog/2026-11-code-mode/#harness-and-model)
- [Code as Policies](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=code-as-policies) · Code as Policies: Language Model Programs for Embodied Control · [原始来源](https://arxiv.org/abs/2209.07753)
- [GRACE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=grace) · Empowering Precise Embodied Agents with Executable Analytic Concepts as Semantic-Physical Blueprints · [原始来源](https://ijcai.org/proceedings/2026/44)
- [Safety Control／EKG](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=safety-control-ekg) · Safety Control of Service Robots with LLMs and Embodied Knowledge Graphs · [原始来源](https://arxiv.org/html/2405.17846v1)

### 大模型规划与多机器人协作

- [GR00T 2](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=groot-2) · GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation · [原始来源](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf)
- [PaLM-SayCan](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=palm-saycan) · Do As I Can, Not As I Say: Grounding Language in Robotic Affordances · [原始来源](https://say-can.github.io/assets/palm_saycan.pdf)
- [VoxPoser](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=voxposer) · VoxPoser: Composable 3D Value Maps for Robotic Manipulation with Language Models · [原始来源](https://proceedings.mlr.press/v229/huang23b.html)
- [Gemini Robotics 1.5](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=gemini-robotics-15) · Gemini Robotics 1.5: Pushing the Frontier of Generalist Robots with Advanced Embodied Reasoning, Thinking, and Motion Transfer · [原始来源](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-1-5-Tech-Report.pdf)
- [Gemini Robotics 2.5](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=gemini-robotics-25) · Gemini Robotics 2.5 accelerates real-world general dexterity · [原始来源](https://deepmind.google/blog/gemini-robotics-2-5-accelerates-real-world-physical-intelligence/)
- [AW-0](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=aw-0) · Agentic World Action Models · [原始来源](https://arxiv.org/html/2610.30136v1)
- [CoT-WAM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=cot-wam) · CoT-WAM: Collaborative Training of Vision-Language Models and World-Action Models via Plan Latents · [原始来源](https://arxiv.org/html/2611.23803v2)
- [MAWAM（Fan 等）](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=mawam-fan) · MAWAM: A Multi-Agent World-Action Model for Coordinated Manipulation · [原始来源](https://arxiv.org/abs/2611.25105)
- [MAWAM（Tang 等）](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=mawam-tang) · MAWAM: Joint Imagination for Collaborative Robot Manipulation with a Multi-Agent World Action Model · [原始来源](https://arxiv.org/abs/2611.29501)
- [UniManip](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=unimanip) · UniManip: Open-World Robotic Manipulation via Agentic Operational Graphs · [原始来源](https://arxiv.org/html/2602.13086v2)
- [Harness VLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=harness-vla) · Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents · [原始来源](https://arxiv.org/html/2607.08448v5)
- [RADAR](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=radar) · RADAR: Closed-Loop Robotic Data Generation via Semantic Planning and Autonomous Causal Environment Reset · [原始来源](https://arxiv.org/html/2603.11811v1)
- [RoboDuo](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=roboduo) · RoboDuo: Attempt, Check and Atomic Recovery through Code for Vision-Language-Action Models · [原始来源](https://arxiv.org/html/2610.34108v1)
- [ROSClaw](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=rosclaw) · ROSClaw: A Hierarchical Semantic-Physical Framework for Heterogeneous Multi-Agent Collaboration · [原始来源](https://arxiv.org/html/2604.04664v1)

### 跨本体数据与通用动作策略

- [RT-2](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=rt-2) · RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control · [原始来源](https://proceedings.mlr.press/v229/zitkovich23a.html)
- [Open X-Embodiment / RT-X](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=open-x-embodiment) · Open X-Embodiment: Robotic Learning Datasets and RT-X Models · [原始来源](https://arxiv.org/html/2310.08864v9)
- [Octo](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=octo) · Octo: An Open-Source Generalist Robot Policy · [原始来源](https://arxiv.org/html/2405.12213v2)
- [OpenVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=openvla) · OpenVLA: An Open-Source Vision-Language-Action Model · [原始来源](https://proceedings.mlr.press/v270/kim25c.html)
- [π0.5](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=pi05) · π0.5: a Vision-Language-Action Model with Open-World Generalization · [原始来源](https://proceedings.mlr.press/v305/black25a.html)
- [CogACT](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=cogact) · CogACT: A Foundational Vision-Language-Action Model for Synergizing Cognition and Action in Robotic Manipulation · [原始来源](https://arxiv.org/html/2411.19650v1)
- [ZeroTeach](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=zeroteach) · ZeroTeach: Cross-Embodiment Manipulation from Human Videos via Physics-Informed Diffusion · [原始来源](https://events.infovaya.com/uploads/documents/pdfviewer/fb/21/245741-2162FI.pdf)
- [LingBot-VLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=lingbot-vla) · LingBot-VLA: A Pragmatic VLA Foundation Model · [原始来源](https://arxiv.org/html/2601.18692v4)

### 离线纠错与真机策略后训练

- [HIL-SERL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=hil-serl) · Precise and Dexterous Robotic Manipulation via Human-in-the-Loop Reinforcement Learning · [原始来源](https://hil-serl.github.io/static/hil-serl-paper.pdf)
- [HALO-WA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=halo-wa) · HALO-WA: Hybrid-Attention Latent-Guided Online Reinforcement Learning for World-Action Models · [原始来源](https://arxiv.org/html/2607.04265v2)
- [GR-RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=gr-rl) · GR-RL: Going Dexterous and Precise for Long-Horizon Robotic Manipulation · [原始来源](https://arxiv.org/abs/2512.01801)
- [π*0.6 / RECAP](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=pi06-recap) · π*0.6: a VLA That Learns From Experience · [原始来源](https://arxiv.org/abs/2511.14759)
- [R²-WAM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=r2-wam) · R²-WAM: Repair-and-Reject Post-Training for World Action Models · [原始来源](https://arxiv.org/pdf/2610.04913v2)
- [GigaBrain-0.5M*](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=gigabrain-05m) · GigaBrain-0.5M*: a VLA That Learns From World Model-Based Reinforcement Learning · [原始来源](https://arxiv.org/pdf/2602.12099v2)
- [FIND](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=find) · Find Something You Can't Do: Agentic Real-World Reinforcement Learning for Self-Improving VLA Models · [原始来源](https://arxiv.org/html/2609.32069v2)
- [BEE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=bee) · BEE: Intervention-Adaptive Real-World Reinforcement Learning with Vision-Language-Action Models · [原始来源](https://arxiv.org/html/2609.27450v1)
- [HARC](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=harc) · Efficient Real-World Online Reinforcement Learning for Robot Manipulation via Centralized Training and Critic Decomposition · [原始来源](https://arxiv.org/html/2608.09762v1)
- [ResFiT](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=resfit) · Residual Off-Policy RL for Finetuning Behavior Cloning Policies · [原始来源](https://arxiv.org/html/2509.19301v1)
- [DCCP](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dccp) · DCCP: Decision-Centric Counterfactual Preference Optimization for VLA Post-Training · [原始来源](https://openreview.net/forum?id=PNSqN6Bng7)

### 仿真交互与策略后训练

- [WAM-RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wam-rl) · WAM-RL: World-Action Model Reinforcement Learning with Reconstruction Rewards and Online Video SFT · [原始来源](https://arxiv.org/pdf/2606.17906v1)
- [SimpleVLA-RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=simplevla-rl) · SimpleVLA-RL: Scaling VLA Training via Reinforcement Learning · [原始来源](https://proceedings.iclr.cc/paper_files/paper/2026/hash/cbfbcb4da14235bd69b134070898ae9d-Abstract-Conference.html)
- [VLA-RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vla-rl) · VLA-RL: Towards Masterful and General Robotic Manipulation with Scalable Reinforcement Learning · [原始来源](https://arxiv.org/abs/2505.18719)
- [HINT-WAM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=hint-wam) · HINT-WAM: Hindsight-Informed Training for World Action Models · [原始来源](https://arxiv.org/html/2611.24789v1)
- [LoRN](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=lorn) · LoRN: Low-Rank Noise Steering for Generative Robot Policies · [原始来源](https://arxiv.org/html/2611.23628v1)
- [Object-Centric Residual RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=object-centric-residual-rl) · Object-Centric Residual RL for Zero-Shot Sim-to-Real VLA Enhancement · [原始来源](https://arxiv.org/html/2606.18953v1)
- [ReCoVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=recovla) · ReCoVLA: VLM-Guided Reward Compilation for Failure Recovery in Vision-Language-Action Policies · [原始来源](https://arxiv.org/html/2606.09630v1)
- [SafeVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=safevla) · SafeVLA: Towards Safety Alignment of Vision-Language-Action Model via Constrained Learning · [原始来源](https://arxiv.org/html/2503.03480v4)

### 在习得的世界模型中训练策略

- [DayDreamer](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=daydreamer) · DayDreamer: World Models for Physical Robot Learning · [原始来源](https://proceedings.mlr.press/v205/wu23c/wu23c.pdf)
- [UniSim](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=unisim) · Learning Interactive Real-World Simulators · [原始来源](https://arxiv.org/html/2310.06114v3)
- [WMPO](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wmpo) · WMPO: World Model-based Policy Optimization for Vision-Language-Action Models · [原始来源](https://arxiv.org/abs/2511.09515)
- [World4RL](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=world4rl) · World4RL: Diffusion World Models for Policy Refinement With Reinforcement Learning for Robotic Manipulation · [原始来源](https://arxiv.org/abs/2509.19080)
- [LS-MBPO](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=ls-mbpo) · Efficient VLA Reinforcement Learning via Subchunk Rollouts in Latent World Models · [原始来源](https://arxiv.org/abs/2611.27645)
- [World-Gymnast](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=world-gymnast) · World-Gymnast: Training Robots with Reinforcement Learning in a World Model · [原始来源](https://arxiv.org/pdf/2602.02454v1)
- [WoVR](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wovr) · WoVR: World Models as Reliable Simulators for Post-Training VLA Policies with RL · [原始来源](https://arxiv.org/pdf/2602.13977v3)
- [WEVO](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wevo) · WEVO: World Model-Enabled VLA Optimization for Whole-Body Loco-Manipulation · [原始来源](https://arxiv.org/pdf/2611.25251v1)

### 预测驱动的规划与动作选择

- [V-JEPA 2-AC](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=v-jepa-2-ac) · V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning · [原始来源](https://arxiv.org/html/2506.09985v1)
- [World Action Planner](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=world-action-planner) · World Action Planner: Generalizable Robot Decision-Making with Action-Conditioned World Models · [原始来源](https://arxiv.org/html/2607.27599v2)
- [Cosmos Policy](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=cosmos-policy) · Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning · [原始来源](https://arxiv.org/abs/2601.16163)
- [WISE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wise) · Seeing Through the Illusion: Test-Time Scaling for World Action Models · [原始来源](https://arxiv.org/html/2611.03585v1)
- [SuSIE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=susie) · Zero-Shot Robotic Manipulation with Pre-Trained Image-Editing Diffusion Models · [原始来源](https://proceedings.iclr.cc/paper_files/paper/2024/hash/8ea50bf458f6070548b11babbe0bf89b-Abstract-Conference.html)
- [InteractVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=interactvla) · InteractVLA: Turning VLAs into Interactive Tools for Agentic Robotic Manipulation · [原始来源](https://arxiv.org/html/2611.22584v1)
- [TACO](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=taco) · Steering Vision-Language-Action Models as Anti-Exploration: A Test-Time Scaling Approach · [原始来源](https://arxiv.org/html/2512.02834v1)
- [DynaMOMA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dynamoma) · DynaMOMA: Instantaneous Prediction of Grasp Poses for Mobile Manipulation of Dynamic Objects · [原始来源](https://arxiv.org/pdf/2606.25295)
- [Adaptive-VLA／EMS](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=adaptive-vla) · Fast and Accurate: An Adaptive VLA Inference Framework through Environment-aware Model Selection · [原始来源](https://arxiv.org/pdf/2608.06434v1)

### 视频预训练、合成数据与动作生成

- [GR-1（ByteDance）](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=gr-1) · Unleashing Large-Scale Video Generative Pre-training for Visual Robot Manipulation · [原始来源](https://proceedings.iclr.cc/paper_files/paper/2024/file/2c37c5bcef24b9541550261dcd63261b-Paper-Conference.pdf)
- [VPP（Video Prediction Policy）](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vpp) · Video Prediction Policy: A Generalist Robot Policy with Predictive Visual Representations · [原始来源](https://proceedings.mlr.press/v267/hu25g.html)
- [VideoVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=videovla) · VideoVLA: Video Generators Can Be Generalizable Robot Manipulators · [原始来源](https://proceedings.neurips.cc/paper_files/paper/2025/hash/89a3b655a8b68ae1c76b768152c9c19d-Abstract-Conference.html)
- [Motus](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=motus) · Motus: A Unified Latent Action World Model · [原始来源](https://openaccess.thecvf.com/content/CVPR2026/html/Bi_Motus_A_Unified_Latent_Action_World_Model_CVPR_2026_paper.html)
- [DreamGen](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dreamgen) · DreamGen: Unlocking Generalization in Robot Learning through Video World Models · [原始来源](https://proceedings.mlr.press/v305/jang25a.html)
- [DreamZero](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dreamzero) · World Action Models are Zero-shot Policies · [原始来源](https://arxiv.org/abs/2602.15922)
- [Fast-WAM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=fast-wam) · Fast-WAM: Do World Action Models Need Test-time Future Imagination? · [原始来源](https://arxiv.org/abs/2603.16666)
- [LingBot-VA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=lingbot-va) · Causal World Modeling for Robot Control · [原始来源](https://arxiv.org/abs/2601.21998)
- [VERA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vera) · Turning Video Models into Generalist Robot Policies · [原始来源](https://arxiv.org/html/2605.27817v1)
- [UNITAS](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=unitas) · UNITAS: A 3D-Native World Action Model for Embodied Manipulation · [原始来源](https://arxiv.org/abs/2610.12099)
- [MemoAct](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=memoact) · MemoAct: Atkinson-Shiffrin-Inspired Hierarchical Memory-Augmented Policy for Robotic Manipulation · [原始来源](https://arxiv.org/html/2603.18494v2)
- [LeanWAM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=leanwam) · LeanWAM: Learning Latent World Action Models from Frozen Video Models · [原始来源](https://arxiv.org/html/2611.31740v1)
- [LAWM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=lawm) · Latent Action Pretraining Through World Modeling · [原始来源](https://arxiv.org/html/2509.18428v2)
- [CoWVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=cowvla) · Chain of World: World Model Thinking in Latent Motion · [原始来源](https://arxiv.org/html/2603.03195v1)
- [DynaSlots](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dynaslots) · DynaSlots: Slot-Centric 3D Dynamics Pretraining for Robot Manipulation · [原始来源](https://arxiv.org/pdf/2610.32330)
- [SMART](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=smart) · SMART: Zero-Shot Sim-to-Real Articulated Object Manipulation via Large-Scale Synthetic Pretraining · [原始来源](https://arxiv.org/html/2610.07652v1)
- [InternW0-Δ](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=internw0-delta) · InternW0-Δ: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data · [原始来源](https://arxiv.org/html/2609.31394v1)

### 触觉感知与灵巧操作

- [Being-H0.8](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=being-h08) · Being-H0.8: A Latent Tactile World-Action Model at Scale · [原始来源](https://research.beingbeyond.com/being-h08)
- [EgoSteer](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=egosteer) · EgoSteer: An Open-Source Full-Stack System Towards Steerable Dexterous Manipulation from Egocentric Videos · [原始来源](https://arxiv.org/abs/2607.09701)
- [VITRA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vitra) · Scalable Vision-Language-Action Model Pretraining for Robotic Manipulation with Real-Life Human Activity Videos · [原始来源](https://arxiv.org/html/2510.21571v1)
- [RealDexUMI](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=realdexumi) · RealDexUMI: A Wearable Universal Manipulation Interface for Dexterous Robot Learning · [原始来源](https://arxiv.org/pdf/2606.06033v2)
- [DexPolicy](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dexpolicy) · DexPolicy: Scheduled Exploration for Trajectory-Guided Dexterous Manipulation · [原始来源](https://arxiv.org/pdf/2610.00360)
- [TacForcing](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=tacforcing) · TacForcing: Streaming Action Generation with Execution-Time Tactile Feedback · [原始来源](https://arxiv.org/pdf/2608.25798)
- [DexGraspVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dexgraspvla) · DexGraspVLA: A Vision-Language-Action Framework Towards General Dexterous Grasping · [原始来源](https://arxiv.org/pdf/2502.20900)

### 动作表示与策略适配

- [villa-X](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=villa-x) · villa-X: Enhancing Latent Action Modeling in Vision-Language-Action Models · [原始来源](https://arxiv.org/html/2507.23682v3)
- [ExecVLA／KineVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=execvla) · ExecVLA: Following Fine-Grained Execution Constraints in Vision-Language-Action Models with Bi-Level Action Representation · [原始来源](https://arxiv.org/html/2603.17524v2)
- [ATE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=ate) · Align-Then-stEer: Adapting the Vision-Language Action Models through Unified Latent Guidance (ATE) · [原始来源](https://arxiv.org/html/2509.02055v1)
- [ActionUNet](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=actionunet) · ActionUNet: Improving Robustness of VLA Models with Efficient Multi-scale Fine-tuning · [原始来源](https://arxiv.org/html/2609.34982v4)

### 真实机器人数据与执行诊断

- [PRISM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=prism) · PRISM: Precision and contact-rich Real-world Industrial Skill dataset with Multimodal sensing · [原始来源](https://arxiv.org/html/2608.17962v1)
- [RoboCOIN](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=robocoin) · RoboCOIN: An Open-Sourced Bimanual Robotic Data COllection for INtegrated Manipulation · [原始来源](https://arxiv.org/html/2511.17441v3)
- [KITE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=kite) · KITE: Keyframe-Indexed Tokenized Evidence for VLM-Based Robot Failure Analysis · [原始来源](https://arxiv.org/pdf/2604.07034)
- [VIKI-R](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=viki-r) · VIKI-R: Coordinating Embodied Multi-Agent Cooperation via Reinforcement Learning · [原始来源](https://arxiv.org/pdf/2506.09049)
- [Dexbotic](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dexbotic) · Dexbotic: Open-Source Vision-Language-Action Toolbox · [原始来源](https://arxiv.org/html/2510.23511v1)

### 对象几何与可供性规划

- [VO-DP](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vo-dp) · VO-DP: Semantic-Geometric Adaptive Diffusion Policy for Vision-Only Robotic Manipulation · [原始来源](https://arxiv.org/html/2510.15530v4)
- [RelAfford6D](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=relafford6d) · RelAfford6D: Relational 6D Affordance Graphs for Constraint-Driven Robotic Manipulation · [原始来源](https://arxiv.org/pdf/2606.27036)
- [PhysV2A](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=physv2a) · PhysV2A: Reachability-Gated and Semantic-Mask-Constrained Feasibility Completion for Video-to-Robot Manipulation · [原始来源](https://arxiv.org/pdf/2607.09365)
- [A0](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=a0) · A0: An Affordance-Aware Hierarchical Model for General Robotic Manipulation · [原始来源](https://arxiv.org/html/2504.12636v1)
- [Analytic Concepts](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=analytic-concepts) · Physically Ground Commonsense Knowledge for Articulated Object Manipulation with Analytic Concepts · [原始来源](https://openaccess.thecvf.com/content/CVPR2026/html/Wei_Physically_Ground_Commonsense_Knowledge_for_Articulated_Object_Manipulation_with_Analytic_CVPR_2026_paper.html)

### 导航与移动操作

- [Where to Fetch](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=where-to-fetch) · Where to Fetch: Extracting Visual Scene Representation from Large Pre-Trained Models for Robotic Goal Navigation · [原始来源](https://arxiv.org/html/2408.10578v1)
- [AnyUser](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=anyuser) · AnyUser: Translating Sketched User Intent Into Domestic Robots · [原始来源](https://arxiv.org/html/2604.04811v1)
- [BestMan](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=bestman) · A Scalable Embodied Intelligence Platform for Seamless Real-to-Sim-to-Real Transfer of Household Mobile Manipulation Tasks / BestMan · [原始来源](https://arxiv.org/pdf/2606.18646)

### 机器人超声与接触控制

- [EmbodiedUS](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=embodiedus) · Transforming Surgical Interventions with Embodied Intelligence for Ultrasound Robotics · [原始来源](https://papers.miccai.org/miccai-2024/paper/0242_paper.pdf)
- [USPilot](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=uspilot) · USPilot: An Embodied Robotic Assistant Ultrasound System with Large Language Model Enhanced Graph Planner · [原始来源](https://arxiv.org/html/2502.12498v2)
- [EmbodiedUS-FS](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=embodiedus-fs) · EmbodiedUS-FS: Fast-Slow Intelligence for Ultrasound Robotics · [原始来源](https://arxiv.org/pdf/2606.22319)
- [UltraWM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=ultrawm) · Action-Conditioned World Model for Goal Plane Guidance in Robotic Neck Ultrasound · [原始来源](https://arxiv.org/pdf/2607.21918v3)

## 免训练方法专题

- **WAM · 世界动作模型**　[WAM-Cache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wam-cache) · [C³ache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=c3ache) · [Sparse-WAM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=sparse-wam) · [MARS](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=mars-wam) · [CF-Prune](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=cf-prune) · [WAMachine](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wamachine) · [FBFM](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=fbfm) · [GeoBoN / Gated GeoBoN](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=geobon) · [Completion Aware Guidance](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=completion-aware-guidance) · [WA-LQR](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=wa-lqr)
- **VLA · 视觉语言动作模型**　[VLA-Cache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vla-cache) · [SpecPrune-VLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=specprune-vla) · [SAFE-Pruner](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=safe-pruner) · [VLA-Pruner](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=vla-pruner) · [IAprune / VLA-IAP](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=iaprune) · [TVCache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=tvcache) · [TRIAGE](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=triage) · [The Gate, Not the Cache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=gate-not-cache) · [EfficientVLA](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=efficientvla)
- **视频生成与推理加速**　[Eventful Transformers](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=eventful-transformers) · [TeaCache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=teacache) · [DiCache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=dicache)
- **世界模型与预测规划**　[WorldCache · 异质 Token](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=worldcache-heterogeneous) · [WorldCache · 内容感知](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=worldcache-content) · [X-Cache](https://monetmillet.github.io/makabaka-fieldnotes/embodied-atlas/article.html?paper=x-cache)

## 本地查阅与维护

站点采用原生 HTML、CSS 和 JavaScript，可直接打开 `index.html` 离线查阅文献及本地配图。首页的星夜画作与球面真机短片使用本地资源。完整实验视频、外部回放和论文原图的链接见各片段详情，著作权归各自权利人。

`article.html` 是站内阅读页。`readings.js` 与企业条目脚本保存 TL;DR、解读和框架图出处，`assets/frameworks/` 保存本地配图。`research-depth.js` 保存逐篇补写的方法、实验解读和对照表，`paper-sections.js` 记录可直达论文原文的章节。旧的 `#paper/…` 链接会进入同一篇阅读页。

`training-free.js` 收录免训练专题，`taxonomy.js` 维护方法分类，`institutions.js` 保存论文署名单位与检索别名。`featured.js` 保存代表性开源工作的扩展解读及仓库星数快照。

评测基准指南的三个画面取自官方任务录像。[LIBERO 桌面操作](https://libero-project.github.io/assets/videos/libero_demonstration_videos.mp4) · [RoboTwin 双臂交接](https://robotwin-platform.github.io/doc/tasks/task_video_clean/handover_block/piper_world.mp4) · [FurnitureBench 方桌装配](https://clvrai.github.io/furniture-bench/website_img/assembly/square_table_assembly_3x.mp4)

`papers.js` 保存研究档案。`company-china.js`、`company-global.js` 和 `company-labs.js` 通过 `company-models.js` 登记企业工作。`tasks.js` 保存真机任务标签，`publications.js` 保存发表记录，`realman.js` 汇集睿尔曼专题的工程资源及线索。

`films.js`、`motion-control.js`、`research-media.js` 和三份 `company-media-*.js` 登记站内演示，按片段记录对应论文、任务、平台、媒体类型及一手来源。企业素材的本地预览图存放在 `assets/company-media/`。GitHub Pages 从 `main` 分支根目录发布。
