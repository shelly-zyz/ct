import type {
  AiPreset,
  CaseMatch,
  DecisionRecommendation,
  Device,
  InferenceInsight,
  KnowledgeDoc,
  NavItem,
  OverviewMetric,
  SignalEvent,
  Station,
} from '@/app/lib/ct-types';

export const navItems: NavItem[] = [
  { name: '总览驾驶舱', href: '/dashboard', description: '站点态势、告警与风险总览' },
  { name: '设备信息', href: '/dashboard/devices', description: '设备档案、实时状态与 3D 模型' },
  { name: '信号分析', href: '/dashboard/signals', description: '录波事件与特征量分析' },
  { name: '状态推演', href: '/dashboard/inference', description: '热点推演、寿命预测与案例匹配' },
  { name: '运维决策', href: '/dashboard/decision', description: '风险评级、检修建议与报告摘要' },
  { name: '知识库', href: '/dashboard/knowledge', description: '标准文档、案例库与 AI 问答' },
];

export const overviewMetrics: OverviewMetric[] = [
  { label: '接入变电站', value: '4 座', trend: '+1 演示站点', status: '稳定' },
  { label: '在线 CT 设备', value: '26 台', trend: '在线率 96.1%', status: '正常' },
  { label: '当前告警事件', value: '7 条', trend: '较昨日 +2', status: '预警' },
  { label: '高风险设备', value: '3 台', trend: '需优先处置', status: '严重' },
];

export const stations: Station[] = [
  { id: 'ST001', name: '东城变电站', voltage: '220kV', city: '合肥', deviceCount: 12, alertCount: 2, riskCount: 1 },
  { id: 'ST002', name: '临港变电站', voltage: '110kV', city: '芜湖', deviceCount: 8, alertCount: 1, riskCount: 0 },
  { id: 'ST003', name: '科创变电站', voltage: '220kV', city: '滁州', deviceCount: 10, alertCount: 3, riskCount: 2 },
  { id: 'ST004', name: '河西变电站', voltage: '35kV', city: '六安', deviceCount: 6, alertCount: 1, riskCount: 0 },
];

export const devices: Device[] = [
  {
    id: 'CT220-003',
    name: '1号主变 C 相 CT',
    station: '东城变电站',
    voltage: '220kV',
    model: 'LVB-220',
    manufacturer: '山东电工',
    commissionedAt: '2016-05-12',
    healthScore: 58,
    level: '严重',
    oilTemp: 78.6,
    partialDischarge: 32.5,
    dgaTotalHydrocarbon: 334,
    loadCurrent: 486,
    summary: '检测到持续性局部放电特征，油中关键气体同步抬升，存在绝缘劣化风险。',
    strategy: ['72 小时内安排计划停电检修', '增加高频局放连续监测', '油温超 82℃ 时升级为紧急处置'],
    trend: [61, 60, 59, 58, 58, 57, 58],
    inferenceInsights: [
      { title: '内部热点位置', value: '中下部绝缘油区', detail: '热-电耦合模型推算热点集中于油道拐点附近。' },
      { title: '热点温度估计', value: '96.4℃', detail: '与实测油温存在 6.8℃ 偏差，仍处于高危区间。' },
      { title: '剩余寿命估计', value: '11 个月', detail: '结合历史时序与绝缘老化映射结果综合估计。' },
      { title: '未来 30 天风险', value: '持续上升', detail: '若不处置，故障概率曲线将在两周后进入加速区。' },
    ],
    caseMatches: [
      { id: 'CASE-2024-017', faultType: '绝缘老化局放', similarity: 93, action: '计划停电检修', result: '拆检后确认绝缘老化' },
      { id: 'CASE-2023-041', faultType: '油中气体异常', similarity: 88, action: '带电监测 + 复测', result: '一周后异常扩大' },
      { id: 'CASE-2022-008', faultType: '局放发展为击穿前兆', similarity: 84, action: '立即停电处理', result: '避免故障扩大' },
    ],
    decisionRecommendations: [
      { level: 'A 级建议', title: '72 小时内安排计划停电检修', description: '当前已出现局放特征、气体异常与寿命下降叠加信号，建议尽快处置。', window: '建议窗口：未来 3 天' },
      { level: 'B 级建议', title: '检修前保持高频局放连续监测', description: '若放电量超过 40 pC 或油温进一步上升，应立即升级处置等级。', window: '建议窗口：检修前全程' },
      { level: 'C 级建议', title: '同步开展油样复测与红外测温', description: '作为停电前确认依据，用于复核故障趋势与发热点位置。', window: '建议窗口：24 小时内' },
    ],
  },
  {
    id: 'CT220-002',
    name: '1号主变 B 相 CT',
    station: '东城变电站',
    voltage: '220kV',
    model: 'LVB-220',
    manufacturer: '山东电工',
    commissionedAt: '2016-05-12',
    healthScore: 76,
    level: '预警',
    oilTemp: 69.3,
    partialDischarge: 16.8,
    dgaTotalHydrocarbon: 216,
    loadCurrent: 471,
    summary: '谐波畸变存在上升趋势，建议纳入周监测重点。',
    strategy: ['保持油色谱周采样', '复核一次接线接触状态', '观察未来 7 天趋势'],
    trend: [82, 81, 80, 79, 78, 77, 76],
    inferenceInsights: [
      { title: '内部热点位置', value: '绕组上部区域', detail: '热场分布模型表明绕组上部温度梯度偏高。' },
      { title: '热点温度估计', value: '82.1℃', detail: '整体温升尚可控，但上升趋势需关注。' },
      { title: '剩余寿命估计', value: '18 个月', detail: '若趋势不变，预计寿命在一年半内处于可接受区间。' },
      { title: '未来 30 天风险', value: '缓慢波动', detail: '短期风险无显著变化，但需警惕季节性负荷冲击。' },
    ],
    caseMatches: [
      { id: 'CASE-2023-022', faultType: '谐波畸变导致过热', similarity: 81, action: '跟踪谐波与更换套管', result: '跟踪 3 月后谐波恢复正常' },
      { id: 'CASE-2022-014', faultType: '一次接触不良', similarity: 72, action: '停电检查接触', result: '发现压接松动，复紧后恢复' },
    ],
    decisionRecommendations: [
      { level: 'A 级建议', title: '周度油色谱连续跟踪', description: '当前处于预警区，需要确保趋势不进一步恶化。', window: '建议窗口：持续执行' },
      { level: 'B 级建议', title: '复核一次接线状态', description: '谐波畸变可能与接触不良有关，建议停电后重点检查。', window: '建议窗口：下次停电窗口' },
    ],
  },
  {
    id: 'CT220-021',
    name: '母联 CT-1',
    station: '科创变电站',
    voltage: '220kV',
    model: 'LZZB-220',
    manufacturer: '平高电气',
    commissionedAt: '2014-03-26',
    healthScore: 69,
    level: '预警',
    oilTemp: 71.4,
    partialDischarge: 18.1,
    dgaTotalHydrocarbon: 248,
    loadCurrent: 438,
    summary: 'DGA 特征值缓慢升高，建议结合红外测温进行复核。',
    strategy: ['安排复测油样', '执行红外测温', '核查近期负荷波动'],
    trend: [74, 73, 72, 71, 70, 69, 69],
    inferenceInsights: [
      { title: '内部热点位置', value: '中上部套管区域', detail: 'DGA 特征气体指向套管绝缘劣化区域。' },
      { title: '热点温度估计', value: '88.3℃', detail: '套管温升偏高，建议复测确认。' },
      { title: '剩余寿命估计', value: '14 个月', detail: '在当前维护水平下，预计寿命仍有超过 1 年。' },
      { title: '未来 30 天风险', value: '轻度上升', detail: 'DGA 缓慢增长，若不干预可能在 2 个月后进入预警上限。' },
    ],
    caseMatches: [
      { id: 'CASE-2024-009', faultType: 'DGA异常升高', similarity: 77, action: '红外测温 + 油样复测', result: '确认为套管绝缘轻微劣化，跟踪后稳定' },
      { id: 'CASE-2023-031', faultType: '套管局放', similarity: 69, action: '局部放电检测', result: '未发现显著局放，排除套管缺陷' },
    ],
    decisionRecommendations: [
      { level: 'A 级建议', title: '近期安排油样复测与红外测温', description: '用于确认 DGA 升高趋势与热点位置。', window: '建议窗口：1 周内' },
      { level: 'B 级建议', title: '核查近期负荷曲线', description: '异常可能由负荷波动导致，建议核对母联开关运行记录。', window: '建议窗口：近 7 天数据' },
    ],
  },
];

export const signalEvents: SignalEvent[] = [
  {
    id: 'EVT20260326001',
    deviceId: 'CT220-003',
    deviceName: '1号主变 C 相 CT',
    faultType: '局部放电异常',
    triggeredAt: '2026-03-26 14:22:16',
    duration: '12s',
    severity: '严重',
    waveform: [28, 32, 40, 51, 45, 38, 62, 58, 41, 35, 44, 30],
    features: [
      { label: '3 次谐波', value: '7.8%' },
      { label: '波形畸变率', value: '12.6%' },
      { label: '局放重复率', value: '126 次/分钟' },
      { label: 'IEC 三比值', value: '偏向低能量放电' },
    ],
  },
  {
    id: 'EVT20260328003',
    deviceId: 'CT220-002',
    deviceName: '1号主变 B 相 CT',
    faultType: '谐波畸变',
    triggeredAt: '2026-03-28 09:41:05',
    duration: '8s',
    severity: '预警',
    waveform: [18, 21, 24, 31, 28, 29, 36, 33, 26, 24, 20, 18],
    features: [
      { label: '5 次谐波', value: '4.2%' },
      { label: '峰值偏差', value: '9.4%' },
      { label: '异常区间', value: '2.3s-4.8s' },
      { label: '结论', value: '轻度谐波异常' },
    ],
  },
];

export const knowledgeDocs: KnowledgeDoc[] = [
  {
    id: 'DOC-001',
    category: '国家标准',
    title: 'GB/T 7252 变压器油中溶解气体分析判据',
    tags: ['DGA', '三比值法', '故障诊断'],
    abstract: '用于判断热故障、放电故障及混合故障类型，是演示平台的核心知识依据。',
  },
  {
    id: 'DOC-002',
    category: '运维手册',
    title: '油浸式 CT 现场巡检与停电检修作业指导书',
    tags: ['巡检', '停电检修', '现场作业'],
    abstract: '说明现场检查流程、风险点及检修确认项。',
  },
  {
    id: 'DOC-003',
    category: '故障案例',
    title: '220kV 油浸式 CT 局放演化案例集',
    tags: ['局放', '案例库', '相似度'],
    abstract: '汇总多个已归档案例，可用于当前设备的相似度匹配与趋势对比。',
  },
];

export const aiPresetsByRoute: Record<string, AiPreset[]> = {
  '/dashboard': [
    {
      question: '今天最需要关注哪台设备？',
      answer: '当前最需要关注的是 CT220-003。它的局放幅值、总烃和热点温度均处于高风险区间，建议优先进入设备详情查看。',
    },
    {
      question: '高风险设备为什么增加了？',
      answer: '今日新增 1 台高风险设备，主要由于 DGA 特征值与局放重复率同步上升，导致风险评分超过严重阈值。',
    },
    {
      question: '点击站点后我能看到什么？',
      answer: '点击总览页站点节点后，会显示该站点的设备数量、告警数量、高风险数量，并可跳转到设备信息页查看详细设备。',
    },
    {
      question: '总览页的数据是怎么联动的？',
      answer: '总览页将站点态势、设备健康评分、最新故障事件和高风险排行联动展示，用于快速定位当前最需要关注的站点和设备。',
    },
  ],
  '/dashboard/devices': [
    {
      question: '这台 CT 当前最可能的问题是什么？',
      answer: '根据实时监测与历史案例匹配，当前最可能为绝缘劣化引起的局部放电，建议在 72 小时内安排停电检修。',
    },
    {
      question: '3D 模型区域应该重点看哪里？',
      answer: '请重点关注模型中部油室与套管过渡区，这里对应推演结果中的热点与放电敏感区域。',
    },
    {
      question: '点击 3D 热点后为什么右侧信息会变化？',
      answer: '因为演示系统已将 3D 热点与互感器设备档案建立映射，点击热点后会联动右侧显示该设备的实时状态、风险等级和处置建议。',
    },
    {
      question: '设备页有哪些关键指标？',
      answer: '设备页重点展示油温、局放幅值、总烃、负荷电流、健康评分、热点位置和当前诊断摘要，用于模拟工业控制台的监测方式。',
    },
    {
      question: '为什么这个设备被标成严重？',
      answer: '因为该设备同时出现局放异常、油中关键气体升高和热点温升偏高，系统综合评分后判定为严重等级。',
    },
  ],
  '/dashboard/inference': [
    {
      question: '状态推演是如何得到结果的？',
      answer: '演示版通过历史趋势、热点温度、案例匹配和寿命预测结果综合生成推演结论，模拟实际系统中的机理分析与数据驱动推演。',
    },
    {
      question: '为什么不同设备的案例匹配不一样？',
      answer: '每台设备的油温、局放、总烃和历史趋势不同，所以系统会匹配到不同的历史故障案例和相似度结果。',
    },
    {
      question: '趋势预测图表示什么？',
      answer: '趋势预测图表示设备近期健康评分或风险变化趋势，用于辅助判断故障是否在恶化。',
    },
    {
      question: '热点云图可以说明什么？',
      answer: '热点云图用于展示设备内部可能的高温区域，帮助理解局放、绝缘老化和温升问题的空间分布。',
    },
  ],
  '/dashboard/decision': [
    {
      question: '为什么建议计划停电检修？',
      answer: '因为故障树主路径显示绝缘劣化与局部放电同时成立，且未来 30 天风险曲线持续上升，继续带电运行存在故障扩大风险。',
    },
    {
      question: '现场版和专家版报告的区别是什么？',
      answer: '现场版突出结论和处置建议，专家版额外包含推演过程、案例匹配和规则链路，适合技术复盘。',
    },
    {
      question: '为什么决策页现在支持多设备？',
      answer: '因为运维决策不能只针对单台设备，演示版已支持多设备切换和对比模式，便于展示不同设备的风险等级和检修策略差异。',
    },
    {
      question: '怎么判断哪个设备优先检修？',
      answer: '系统会根据风险评分、局放强度、气体特征值和剩余寿命综合排序，优先推荐高风险且趋势持续恶化的设备。',
    },
  ],
};

export const defaultAiPresets: AiPreset[] = [
  {
    question: '这个平台能做什么？',
    answer: '平台提供设备档案、实时监测、故障信号分析、状态推演、运维决策和知识问答的一体化演示能力。',
  },
  {
    question: '这个演示平台的数据是真的吗？',
    answer: '当前版本为演示网页，所有监测数据、推演结果、案例匹配和 AI 回答均为模拟编撰数据，用于展示产品逻辑和交互效果。',
  },
  {
    question: '平台的核心亮点是什么？',
    answer: '核心亮点包括 3D 设备交互、站点地图联动、多设备推演与运维决策切换，以及右下角 AI 助手的上下文问答能力。',
  },
];
