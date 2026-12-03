(() => {
  // Classify by the primary contribution. Hardware, tasks and data sources remain separate filters.
  window.ROBOT_USE_FAMILY = 'Robot Use Agent · 机器人操作智能体';
  window.LANGUAGE_FAMILY = 'LLM/VLM · 具身感知与推理';
  const families = {
    [window.LANGUAGE_FAMILY]: {
      '任务推理与执行评估': 'viki-r kite'
    },
    'VLA · 视觉语言动作模型': {
      '通用策略与跨本体预训练': 'rt-2 openvla pi05 cogact lingbot-vla gemini-robotics-15 gemini-robotics-25',
      '动作表示与任务适配': 'villa-x execvla ate actionunet vitra',
      '未来视觉与世界模型辅助预训练': 'egosteer cowvla',
      '仿真强化学习与安全对齐': 'simplevla-rl vla-rl safevla object-centric-residual-rl recovla',
      '真机强化学习与纠错': 'gr-rl pi06-recap find bee',
      '世界模型辅助策略优化': 'gigabrain-05m wmpo ls-mbpo world-gymnast wovr wevo dccp',
      '推理引导与策略选择': 'taco adaptive-vla',
      '分层控制与失败恢复': 'dexgraspvla'
    },
    'WAM · 世界动作模型': {
      '视频预测与动作生成': 'gr-1 videovla motus dreamzero fast-wam lingbot-va leanwam cosmos-policy',
      '潜在动力学与视觉表征': 'unitas lawm dynaslots internw0-delta',
      '灵巧操作与多模态预测': 'being-h08',
      '智能体协同与长程任务': 'groot-2 aw-0 cot-wam',
      '多机器人联合预测': 'mawam-fan mawam-tang',
      '强化学习与策略后训练': 'halo-wa r2-wam wam-rl hint-wam',
      '推理时搜索与验证': 'wise'
    },
    '世界模型与预测规划': {
      '学习动力学与模型控制': 'v-jepa-2-ac world-action-planner',
      '模型内策略学习': 'daydreamer world4rl ultrawm',
      '视频子目标与预测表征': 'susie vpp vera',
      '生成训练环境与经验': 'unisim dreamgen'
    },
    '机器人策略与控制': {
      '几何约束与运动规划': 'voxposer grace analytic-concepts',
      '通用操作与记忆策略': 'octo memoact',
      '在线强化学习与残差控制': 'hil-serl harc resfit',
      '生成策略的噪声控制': 'lorn',
      '触觉反馈与灵巧操作': 'dexpolicy tacforcing',
      '几何、可供性与移动抓取': 'vo-dp relafford6d physv2a a0 dynamoma',
      '跨本体示范与仿真迁移': 'smart zeroteach sonic beyondmimic'
    },
    '机器人数据与工具': {
      '人机交互与操作接口': 'anyuser',
      '跨本体数据集与评测': 'open-x-embodiment prism robocoin',
      '示教与采集设备': 'realdexumi',
      '开发平台与工具链': 'bestman dexbotic'
    }
  };
  const byId = new Map(window.PAPERS.map(paper => [paper.id, paper]));
  for (const [family, topics] of Object.entries(families)) {
    for (const [topic, ids] of Object.entries(topics)) {
      for (const id of ids.split(' ')) {
        const paper = byId.get(id);
        if (paper) Object.assign(paper, {methodFamily:family, methodTopic:topic});
      }
    }
  }
  const directions = {
    '模型与预训练': ['通用策略与跨本体预训练', '动作表示与任务适配', '未来视觉与世界模型辅助预训练'],
    '预测与动作生成': ['视频预测与动作生成', '潜在动力学与视觉表征', '灵巧操作与多模态预测', '多机器人联合预测'],
    '策略优化与控制': [
      '仿真强化学习与安全对齐', '真机强化学习与纠错', '世界模型辅助策略优化', '推理引导与策略选择', '分层控制与失败恢复',
      '智能体协同与长程任务', '强化学习与策略后训练'
    ],
    '推理时引导与反馈': ['推理时搜索与验证', '闭环反馈与生成引导', '冻结主干与离线辨识'],
    '推理加速': ['视觉缓存与刷新', '视觉重要性与裁剪', '跨动作块缓存与复用', '动作引导的视觉裁剪', '多层级推理加速', '预测世界模型的缓存'],
    '预测与规划': ['学习动力学与模型控制', '视频子目标与预测表征'],
    '动力学与策略学习': ['模型内策略学习'],
    '数据生成': ['生成训练环境与经验'],
    '策略学习与迁移': ['通用操作与记忆策略', '在线强化学习与残差控制', '跨本体示范与仿真迁移', '生成策略的噪声控制'],
    '感知与控制': ['触觉反馈与灵巧操作', '几何、可供性与移动抓取'],
    '数据与采集': ['跨本体数据集与评测', '示教与采集设备'],
    '系统接口与策略开发': ['人机交互与操作接口', '开发平台与工具链'],
    '视频编码': ['视频表征的增量计算'],
    '扩散采样': ['扩散去噪缓存']
  };
  const directionByFocus = new Map();
  for (const [direction, focuses] of Object.entries(directions)) {
    for (const focus of focuses) directionByFocus.set(focus, direction);
  }
  for (const paper of window.PAPERS) {
    paper.methodFocus = paper.methodTopic;
    paper.methodTopic = directionByFocus.get(paper.methodFocus) || paper.methodFocus;
  }
  window.METHOD_FAMILIES = [...new Set([window.ROBOT_USE_FAMILY, ...Object.keys(families), ...window.PAPERS.map(p => p.methodFamily).filter(Boolean)])];
})();
