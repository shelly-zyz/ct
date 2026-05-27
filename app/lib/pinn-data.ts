export type PinnSeverity = 'critical' | 'warning' | 'watch';

export type PinnInsight = {
  title: string;
  value: string;
};

export type PinnMetric = {
  label: string;
  value: string;
  unit: string;
  note: string;
};

export type PinnSummaryCard = {
  label: string;
  value: string;
  note: string;
};

export type PinnRiskSegment = {
  label: string;
  value: number;
  color: string;
};

export type PinnDevice = {
  id: string;
  name: string;
  station: string;
  voltage: string;
  modelCode: string;
  phase: string;
  commissionedAt: string;
  predictedHealth: number;
  grade: string;
  risk: number;
  faultType: string;
  severity: PinnSeverity;
  summary: string;
  forecast: string;
  renderLayer: string;
  actions: string[];
  insights: PinnInsight[];
  metrics: PinnMetric[];
  summaryCards: PinnSummaryCard[];
  healthSeries: number[];
  forecastSeries: number[];
  pulseWave: number[];
  riskSegments: PinnRiskSegment[];
};

export const pinnDevices: PinnDevice[] = [
  {
    id: 'CT001',
    name: '倒立式油浸式 CT 01',
    station: '东城变电站',
    voltage: '220kV',
    modelCode: 'LVB-220',
    phase: '1号主变 A 套',
    commissionedAt: '2016-05-12',
    predictedHealth: 0.503,
    grade: 'D(差)',
    risk: 0.8002,
    faultType: '放电',
    severity: 'critical',
    summary: '当前设备健康度贴近 0.50 且风险排序位于首位，属于应优先完成复核与停电窗口评估的对象。',
    forecast: '未来 30 天预测健康度持续位于 0.50 附近，始终低于 C/D 阈值。',
    renderLayer: '本体绝缘层 + 放电高风险区域',
    actions: [
      '优先安排局放复测与红外复核，确认放电位置是否稳定扩展。',
      '结合油色谱与负荷波动复盘，排查绝缘受潮和电场畸变。',
      '纳入 72 小时重点跟踪名单，保持每日回放与告警校核。',
    ],
    insights: [
      { title: '当前结论', value: '放电主导' },
      { title: '渲染层', value: '高风险部位已高亮' },
    ],
    metrics: [
      { label: '油温', value: '78.6', unit: '℃', note: '高于站内均值 8.4℃' },
      { label: '局放', value: '32.5', unit: 'pC', note: '重复脉冲活跃' },
      { label: '总烃', value: '334', unit: 'ppm', note: '油色谱异常抬升' },
      { label: '负载', value: '486', unit: 'A', note: '高负载区间运行' },
    ],
    summaryCards: [
      { label: '趋势偏移', value: '-8.2%', note: '相比最近一周' },
      { label: '未来最低', value: '49.7%', note: '出现在推演后段' },
      { label: '风险排序', value: '1 / 5', note: '同类设备最高' },
      { label: '复核窗口', value: '72 小时', note: '建议优先完成' },
    ],
    healthSeries: [0.548, 0.541, 0.536, 0.529, 0.522, 0.515, 0.509, 0.503],
    forecastSeries: [0.503, 0.502, 0.501, 0.5, 0.499, 0.499, 0.498, 0.498, 0.497, 0.497],
    pulseWave: [18, 24, 31, 45, 58, 52, 63, 60, 48, 39, 42, 29],
    riskSegments: [
      { label: '绝缘老化', value: 0.76, color: '#38bdf8' },
      { label: '放电活跃', value: 0.88, color: '#f87171' },
      { label: '热失衡', value: 0.69, color: '#fbbf24' },
      { label: '接地耦合', value: 0.58, color: '#34d399' },
    ],
  },
  {
    id: 'CT002',
    name: '倒立式油浸式 CT 02',
    station: '东城变电站',
    voltage: '220kV',
    modelCode: 'LVB-220',
    phase: '1号主变 B 套',
    commissionedAt: '2016-05-12',
    predictedHealth: 0.5155,
    grade: 'D(差)',
    risk: 0.7806,
    faultType: '放电',
    severity: 'critical',
    summary: '整体风险略低于 CT001，但套管相关异常更突出，仍属于高优先级复核设备。',
    forecast: '未来 30 天在 0.51 左右缓慢波动，暂未见明显回升。',
    renderLayer: '套管区域 + 中段绝缘层',
    actions: [
      '复核局放通道与套管连接部位，确认是否存在重复性脉冲。',
      '对比同批次设备历史波形，筛查异常趋势漂移。',
      '在检修计划中前置安排绝缘状态复评。',
    ],
    insights: [
      { title: '风险等级', value: '高风险' },
      { title: '关注点', value: '套管放电迹象' },
    ],
    metrics: [
      { label: '油温', value: '71.2', unit: '℃', note: '温升持续偏高' },
      { label: '局放', value: '26.8', unit: 'pC', note: '脉冲重复度上升' },
      { label: '总烃', value: '287', unit: 'ppm', note: '油色谱偏离基线' },
      { label: '负载', value: '472', unit: 'A', note: '接近上周峰值' },
    ],
    summaryCards: [
      { label: '趋势偏移', value: '-6.4%', note: '近 7 天持续下探' },
      { label: '未来最低', value: '51.2%', note: '预测窗口尾段' },
      { label: '风险排序', value: '2 / 5', note: '与 CT001 接近' },
      { label: '复核窗口', value: '5 天', note: '建议并行安排' },
    ],
    healthSeries: [0.556, 0.551, 0.548, 0.542, 0.536, 0.528, 0.522, 0.516],
    forecastSeries: [0.516, 0.516, 0.515, 0.515, 0.514, 0.514, 0.513, 0.513, 0.512, 0.512],
    pulseWave: [14, 17, 24, 28, 33, 38, 42, 39, 31, 27, 23, 19],
    riskSegments: [
      { label: '绝缘老化', value: 0.71, color: '#38bdf8' },
      { label: '放电活跃', value: 0.82, color: '#f87171' },
      { label: '热失衡', value: 0.61, color: '#fbbf24' },
      { label: '接地耦合', value: 0.46, color: '#34d399' },
    ],
  },
  {
    id: 'CT003',
    name: '倒立式油浸式 CT 03',
    station: '科创变电站',
    voltage: '220kV',
    modelCode: 'LZZB-220',
    phase: '母联侧 1 号',
    commissionedAt: '2014-03-26',
    predictedHealth: 0.501,
    grade: 'D(差)',
    risk: 0.7696,
    faultType: '放电',
    severity: 'warning',
    summary: '健康度位于最低组，趋势下探更明显，适合纳入连续监测与复核联动对象。',
    forecast: '未来 30 天维持低位震荡，推演末段可能继续下探到 0.496。',
    renderLayer: '本体中段 + 接地回路映射',
    actions: [
      '保持趋势追踪，重点观察是否出现进一步下探。',
      '结合接地回路检查，排查局部放电耦合路径。',
      '将该设备设为二级预警对象，缩短巡检间隔。',
    ],
    insights: [
      { title: '健康趋势', value: '低位震荡' },
      { title: '处理建议', value: '连续监测' },
    ],
    metrics: [
      { label: '油温', value: '74.8', unit: '℃', note: '母联负荷影响明显' },
      { label: '局放', value: '28.2', unit: 'pC', note: '重复脉冲集中' },
      { label: '总烃', value: '301', unit: 'ppm', note: '气体组分缓升' },
      { label: '负载', value: '458', unit: 'A', note: '负荷波动较大' },
    ],
    summaryCards: [
      { label: '趋势偏移', value: '-7.1%', note: '最近 8 个周期' },
      { label: '未来最低', value: '49.6%', note: '后段仍有下探' },
      { label: '风险排序', value: '3 / 5', note: '处于中高区间' },
      { label: '复核窗口', value: '7 天', note: '建议缩短巡检' },
    ],
    healthSeries: [0.541, 0.536, 0.531, 0.525, 0.519, 0.512, 0.506, 0.501],
    forecastSeries: [0.501, 0.501, 0.5, 0.499, 0.499, 0.498, 0.498, 0.497, 0.497, 0.496],
    pulseWave: [16, 21, 26, 34, 41, 47, 44, 51, 46, 34, 28, 22],
    riskSegments: [
      { label: '绝缘老化', value: 0.68, color: '#38bdf8' },
      { label: '放电活跃', value: 0.79, color: '#f87171' },
      { label: '热失衡', value: 0.57, color: '#fbbf24' },
      { label: '接地耦合', value: 0.54, color: '#34d399' },
    ],
  },
  {
    id: 'CT004',
    name: '倒立式油浸式 CT 04',
    station: '河西变电站',
    voltage: '110kV',
    modelCode: 'LVB-110',
    phase: '备用间隔 1',
    commissionedAt: '2017-09-08',
    predictedHealth: 0.5082,
    grade: 'D(差)',
    risk: 0.7455,
    faultType: '放电',
    severity: 'warning',
    summary: '风险处于中高位但波形相对平缓，更适合作为计划性复核与横向对比对象。',
    forecast: '未来窗口内维持在 0.50 以上，但仍低于阈值，需要保持周级观察。',
    renderLayer: '上部绝缘层 + 状态映射层',
    actions: [
      '按周复核健康趋势与风险排序变化。',
      '在站内检修窗口同步完成绝缘结构复查。',
      '与 CT005 作为同批次对象进行横向对比分析。',
    ],
    insights: [
      { title: '风险变化', value: '可控偏高' },
      { title: '复核节奏', value: '周级复盘' },
    ],
    metrics: [
      { label: '油温', value: '68.9', unit: '℃', note: '温升仍在上行' },
      { label: '局放', value: '21.4', unit: 'pC', note: '脉冲较 CT003 更弱' },
      { label: '总烃', value: '245', unit: 'ppm', note: '波动处于可控区间' },
      { label: '负载', value: '431', unit: 'A', note: '负载变化平缓' },
    ],
    summaryCards: [
      { label: '趋势偏移', value: '-5.8%', note: '相比近 7 天' },
      { label: '未来最低', value: '50.3%', note: '预测末段触底' },
      { label: '风险排序', value: '4 / 5', note: '低于前三台' },
      { label: '复核窗口', value: '10 天', note: '可纳入计划检修' },
    ],
    healthSeries: [0.553, 0.548, 0.542, 0.536, 0.529, 0.521, 0.514, 0.508],
    forecastSeries: [0.508, 0.508, 0.507, 0.507, 0.506, 0.505, 0.505, 0.504, 0.504, 0.503],
    pulseWave: [10, 14, 18, 23, 29, 34, 31, 27, 24, 20, 17, 13],
    riskSegments: [
      { label: '绝缘老化', value: 0.62, color: '#38bdf8' },
      { label: '放电活跃', value: 0.74, color: '#f87171' },
      { label: '热失衡', value: 0.49, color: '#fbbf24' },
      { label: '接地耦合', value: 0.44, color: '#34d399' },
    ],
  },
  {
    id: 'CT005',
    name: '倒立式油浸式 CT 05',
    station: '河西变电站',
    voltage: '110kV',
    modelCode: 'LVB-110',
    phase: '备用间隔 2',
    commissionedAt: '2017-09-08',
    predictedHealth: 0.5047,
    grade: 'D(差)',
    risk: 0.7445,
    faultType: '放电',
    severity: 'warning',
    summary: '风险虽然最低，但整体仍未脱离低健康区间，更适合作为横向对照与趋势校核样本。',
    forecast: '未来 30 天保持 0.50 上下波动，暂时没有明显回升信号。',
    renderLayer: '本体下段 + 故障风险映射层',
    actions: [
      '作为基线样本保留在动态轮播中，持续比较同批设备差异。',
      '同步复核油色谱和局放测点一致性，降低误判风险。',
      '若风险重新抬升，升级为与 CT004 同优先级处理。',
    ],
    insights: [
      { title: '当前角色', value: '基线对照' },
      { title: '监测方式', value: '保持联动跟踪' },
    ],
    metrics: [
      { label: '油温', value: '67.4', unit: '℃', note: '整体波动较平缓' },
      { label: '局放', value: '19.7', unit: 'pC', note: '位于样本低位' },
      { label: '总烃', value: '238', unit: 'ppm', note: '维持轻微漂移' },
      { label: '负载', value: '420', unit: 'A', note: '负载最稳定' },
    ],
    summaryCards: [
      { label: '趋势偏移', value: '-5.3%', note: '同批设备最缓' },
      { label: '未来最低', value: '50.1%', note: '仍未越过阈值' },
      { label: '风险排序', value: '5 / 5', note: '当前最低风险' },
      { label: '复核窗口', value: '14 天', note: '适合计划跟踪' },
    ],
    healthSeries: [0.551, 0.545, 0.539, 0.533, 0.527, 0.518, 0.511, 0.505],
    forecastSeries: [0.505, 0.505, 0.504, 0.504, 0.503, 0.503, 0.502, 0.502, 0.501, 0.501],
    pulseWave: [9, 13, 15, 19, 25, 27, 24, 22, 18, 16, 12, 10],
    riskSegments: [
      { label: '绝缘老化', value: 0.58, color: '#38bdf8' },
      { label: '放电活跃', value: 0.73, color: '#f87171' },
      { label: '热失衡', value: 0.46, color: '#fbbf24' },
      { label: '接地耦合', value: 0.41, color: '#34d399' },
    ],
  },
];

export const pinnThresholds = {
  bc: 0.7,
  cd: 0.55,
};

export const pinnTrainSnapshot = {
  epoch: 1,
  trainLoss: 0.7469,
  valLoss: 0.6866,
  updatedAt: '2026-04-02 14:08',
};
