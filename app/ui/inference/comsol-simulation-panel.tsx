import type { Device } from '@/app/lib/ct-types';

type SimulationNode = {
  code: string;
  label: string;
  channel: 'main' | 'lower';
  x: number;
  y: number;
  rx: number;
  ry: number;
  rotate: number;
  intensity: number;
  temperature: number;
  electricField: number;
  flowVelocity: number;
  stress: number;
  color: string;
};

type FlowArrow = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
};

type SimulationProfile = {
  scenario: string;
  coupling: string;
  regionFocus: string;
  peakTemperature: number;
  peakField: number;
  oilVelocity: number;
  structuralStress: number;
  evaluation: string;
  nodes: SimulationNode[];
  arrows: FlowArrow[];
};

const mainTubePath = 'M 92 238 Q 188 182 256 118 Q 326 60 396 114 Q 474 174 584 216';
const lowerTubePath = 'M 212 336 Q 328 276 442 336';

const simulationProfiles: Record<string, SimulationProfile> = {
  'CT220-003': {
    scenario: '工况 A / 负载系数 0.96 pu',
    coupling: '热-电-流三场耦合',
    regionFocus: '套管过渡区热斑抬升',
    peakTemperature: 108.6,
    peakField: 23.8,
    oilVelocity: 0.82,
    structuralStress: 1.48,
    evaluation:
      '套管过渡区上侧出现连续高温环带，局部电场峰值与油流回折位置重叠，说明绝缘老化与流场扰动存在叠加效应，建议优先复核过渡区屏蔽层、油道洁净度与接地回路连接状态。',
    nodes: [
      {
        code: 'A',
        label: '套管过渡区',
        channel: 'main',
        x: 344,
        y: 108,
        rx: 104,
        ry: 54,
        rotate: -4,
        intensity: 1,
        temperature: 108.6,
        electricField: 23.8,
        flowVelocity: 0.82,
        stress: 1.18,
        color: '#ef4444',
      },
      {
        code: 'B',
        label: '中部油道',
        channel: 'main',
        x: 316,
        y: 158,
        rx: 84,
        ry: 40,
        rotate: 12,
        intensity: 0.78,
        temperature: 101.4,
        electricField: 18.6,
        flowVelocity: 0.74,
        stress: 1.48,
        color: '#f59e0b',
      },
      {
        code: 'C',
        label: '底座接地回路',
        channel: 'lower',
        x: 386,
        y: 318,
        rx: 112,
        ry: 24,
        rotate: 0,
        intensity: 0.66,
        temperature: 87.9,
        electricField: 12.4,
        flowVelocity: 0.52,
        stress: 1.36,
        color: '#38bdf8',
      },
    ],
    arrows: [
      { x1: 586, y1: 208, x2: 586, y2: 150 },
      { x1: 614, y1: 340, x2: 614, y2: 286 },
    ],
  },
  'CT220-002': {
    scenario: '工况 B / 负载系数 0.91 pu',
    coupling: '热-电耦合主导',
    regionFocus: '中部油道温升扩散',
    peakTemperature: 96.3,
    peakField: 18.9,
    oilVelocity: 0.69,
    structuralStress: 1.16,
    evaluation:
      '热斑中心相对左移，说明中部油道存在流速衰减与换热不足现象，电场集中度低于 A 设备，但热场扩散更宽，建议重点排查油道阻滞、油质老化与中部绝缘件贴合状态。',
    nodes: [
      {
        code: 'A',
        label: '套管过渡区',
        channel: 'main',
        x: 314,
        y: 116,
        rx: 90,
        ry: 48,
        rotate: -10,
        intensity: 0.86,
        temperature: 96.3,
        electricField: 18.9,
        flowVelocity: 0.69,
        stress: 0.96,
        color: '#ef4444',
      },
      {
        code: 'B',
        label: '中部油道',
        channel: 'main',
        x: 362,
        y: 168,
        rx: 72,
        ry: 34,
        rotate: 8,
        intensity: 0.72,
        temperature: 89.4,
        electricField: 17.2,
        flowVelocity: 0.63,
        stress: 1.16,
        color: '#f59e0b',
      },
      {
        code: 'C',
        label: '底座接地回路',
        channel: 'lower',
        x: 356,
        y: 318,
        rx: 98,
        ry: 22,
        rotate: 0,
        intensity: 0.54,
        temperature: 80.8,
        electricField: 11.7,
        flowVelocity: 0.46,
        stress: 0.88,
        color: '#38bdf8',
      },
    ],
    arrows: [
      { x1: 586, y1: 208, x2: 586, y2: 154 },
      { x1: 608, y1: 340, x2: 608, y2: 292 },
    ],
  },
  'CT220-021': {
    scenario: '工况 C / 负载系数 0.88 pu',
    coupling: '电-流耦合增强',
    regionFocus: '右侧回折区场强聚集',
    peakTemperature: 101.1,
    peakField: 20.7,
    oilVelocity: 0.74,
    structuralStress: 1.27,
    evaluation:
      '右侧回折区出现更明显的场强聚集，热斑范围较窄但峰值更集中，说明电场收缩与油流偏折同步增强。建议优先复核右侧回折段绝缘间隙、导流件姿态和底座接地回路紧固状态。',
    nodes: [
      {
        code: 'A',
        label: '套管过渡区',
        channel: 'main',
        x: 372,
        y: 104,
        rx: 96,
        ry: 50,
        rotate: 8,
        intensity: 0.92,
        temperature: 101.1,
        electricField: 20.7,
        flowVelocity: 0.74,
        stress: 1.04,
        color: '#ef4444',
      },
      {
        code: 'B',
        label: '中部油道',
        channel: 'main',
        x: 296,
        y: 164,
        rx: 76,
        ry: 36,
        rotate: -14,
        intensity: 0.7,
        temperature: 92.6,
        electricField: 16.8,
        flowVelocity: 0.67,
        stress: 1.27,
        color: '#f59e0b',
      },
      {
        code: 'C',
        label: '底座接地回路',
        channel: 'lower',
        x: 338,
        y: 318,
        rx: 104,
        ry: 24,
        rotate: 0,
        intensity: 0.58,
        temperature: 84.3,
        electricField: 13.6,
        flowVelocity: 0.48,
        stress: 1.05,
        color: '#38bdf8',
      },
    ],
    arrows: [
      { x1: 588, y1: 210, x2: 588, y2: 148 },
      { x1: 612, y1: 340, x2: 612, y2: 288 },
    ],
  },
};

function createFallbackProfile(device: Device): SimulationProfile {
  const peakTemperature = Number((device.oilTemp + 18).toFixed(1));
  const peakField = Number((device.partialDischarge * 0.42 + 8.5).toFixed(1));
  const oilVelocity = Number((device.loadCurrent / 620).toFixed(2));
  const structuralStress = Number((0.82 + device.dgaTotalHydrocarbon / 560).toFixed(2));

  return {
    scenario: '工况 D / 自适应设备画像',
    coupling: '热-电-流综合耦合',
    regionFocus: '设备热点自适应识别',
    peakTemperature,
    peakField,
    oilVelocity,
    structuralStress,
    evaluation:
      '系统已根据设备油温、局放、总烃和负载数据自动重建热-电-流耦合分布。当前主热区位于套管过渡段附近，同时中部油道与底座接地回路保持次级响应，建议继续跟踪油流换热能力与绝缘状态变化。',
    nodes: [
      {
        code: 'A',
        label: '套管过渡区',
        channel: 'main',
        x: 340,
        y: 110,
        rx: 98,
        ry: 50,
        rotate: -2,
        intensity: 0.88,
        temperature: peakTemperature,
        electricField: peakField,
        flowVelocity: oilVelocity,
        stress: Number((structuralStress - 0.16).toFixed(2)),
        color: '#ef4444',
      },
      {
        code: 'B',
        label: '中部油道',
        channel: 'main',
        x: 314,
        y: 162,
        rx: 78,
        ry: 36,
        rotate: 10,
        intensity: 0.68,
        temperature: Number((peakTemperature - 7.2).toFixed(1)),
        electricField: Number((peakField - 3.4).toFixed(1)),
        flowVelocity: Number((oilVelocity - 0.08).toFixed(2)),
        stress: structuralStress,
        color: '#f59e0b',
      },
      {
        code: 'C',
        label: '底座接地回路',
        channel: 'lower',
        x: 364,
        y: 318,
        rx: 102,
        ry: 23,
        rotate: 0,
        intensity: 0.56,
        temperature: Number((peakTemperature - 18.6).toFixed(1)),
        electricField: Number((peakField - 6.1).toFixed(1)),
        flowVelocity: Number((oilVelocity - 0.19).toFixed(2)),
        stress: Number((structuralStress - 0.08).toFixed(2)),
        color: '#38bdf8',
      },
    ],
    arrows: [
      { x1: 586, y1: 208, x2: 586, y2: 152 },
      { x1: 610, y1: 340, x2: 610, y2: 290 },
    ],
  };
}

function getSimulationProfile(device: Device) {
  return simulationProfiles[device.id] ?? createFallbackProfile(device);
}

function formatFixed(value: number, digits = 1) {
  return value.toFixed(digits);
}

function getNodeBadgePosition(index: number) {
  if (index === 0) return { dx: 58, dy: -30 };
  if (index === 1) return { dx: -58, dy: 34 };
  return { dx: 36, dy: -38 };
}

function renderHeatContours(node: SimulationNode) {
  const layers = [
    { scaleX: 1.58, scaleY: 1.48, color: '#7c83ff', opacity: 0.28 },
    { scaleX: 1.28, scaleY: 1.2, color: '#4aa8ff', opacity: 0.34 },
    { scaleX: 1.02, scaleY: 0.98, color: '#33d6df', opacity: 0.42 },
    { scaleX: 0.76, scaleY: 0.78, color: '#83de5b', opacity: 0.48 },
    { scaleX: 0.52, scaleY: 0.58, color: '#f4dd38', opacity: 0.8 },
  ];

  return (
    <g key={`heat-${node.channel}-${node.code}`} transform={`rotate(${node.rotate} ${node.x} ${node.y})`}>
      {layers.map((layer, index) => (
        <ellipse
          key={`${node.code}-fill-${index}`}
          cx={node.x}
          cy={node.y - index * 1.2}
          rx={node.rx * layer.scaleX * (0.9 + node.intensity * 0.14)}
          ry={node.ry * layer.scaleY * (0.92 + node.intensity * 0.12)}
          fill={layer.color}
          opacity={Math.min(0.92, layer.opacity * (0.84 + node.intensity * 0.22))}
        />
      ))}

      {[1.42, 1.12, 0.82].map((scale, index) => (
        <ellipse
          key={`${node.code}-line-${index}`}
          cx={node.x}
          cy={node.y - 1}
          rx={node.rx * scale}
          ry={node.ry * scale}
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
          strokeOpacity={0.35 - index * 0.08}
        />
      ))}
    </g>
  );
}

export default function ComsolSimulationPanel({ device }: { device: Device }) {
  const profile = getSimulationProfile(device);
  const svgId = `comsol-${device.id.replace(/[^a-zA-Z0-9]/g, '')}`;
  const legendMin = Math.max(48, profile.peakTemperature - 46);
  const peakMetrics = [
    { label: '峰值温度', value: `${formatFixed(profile.peakTemperature)} °C` },
    { label: '电场强度', value: `${formatFixed(profile.peakField)} kV/mm` },
    { label: '油流速度', value: `${formatFixed(profile.oilVelocity, 2)} m/s` },
    { label: '结构应力', value: `${formatFixed(profile.structuralStress, 2)} MPa` },
  ];

  const mainNodes = profile.nodes.filter((node) => node.channel === 'main');
  const lowerNodes = profile.nodes.filter((node) => node.channel === 'lower');

  return (
    <div className="space-y-4">
      <div className="soft-panel rounded-[1.8rem] p-5">
        <div className="flex flex-wrap gap-2">
          <span className="soft-pill rounded-full px-3 py-1 text-[11px] text-slate-100">{profile.scenario}</span>
          <span className="soft-pill rounded-full px-3 py-1 text-[11px] text-sky-100">{profile.coupling}</span>
          <span className="soft-pill rounded-full px-3 py-1 text-[11px] text-amber-100">风险焦点 {profile.regionFocus}</span>
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-300">
          主图改为更接近 COMSOL 截面云图的展示方式，通过浅色管道结构、离散等值热区和流向箭头同步表现热场、电场与油流回折分布。
        </p>

        <div className="mt-4 overflow-hidden rounded-[1.7rem] bg-[linear-gradient(180deg,rgba(198,212,232,0.86)_0%,rgba(167,186,214,0.9)_100%)] p-3 shadow-[inset_0_0_0_1px_rgba(148,163,184,0.24)]">
          <svg viewBox="0 0 720 420" className="h-[26rem] w-full md:h-[30rem] xl:h-[32rem]">
            <defs>
              <linearGradient id={`${svgId}-bg`} x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#d6e2f1" />
                <stop offset="52%" stopColor="#c8d6e8" />
                <stop offset="100%" stopColor="#b6c8df" />
              </linearGradient>
              <linearGradient id={`${svgId}-tube-base`} x1="0%" x2="100%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="#eef4ff" />
                <stop offset="38%" stopColor="#cdc8f8" />
                <stop offset="72%" stopColor="#b7aef0" />
                <stop offset="100%" stopColor="#9f98e8" />
              </linearGradient>
              <linearGradient id={`${svgId}-tube-sheen`} x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
                <stop offset="55%" stopColor="rgba(255,255,255,0.26)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0)" />
              </linearGradient>
              <linearGradient id={`${svgId}-lower-base`} x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#9b9df0" />
                <stop offset="50%" stopColor="#868cff" />
                <stop offset="100%" stopColor="#9b9df0" />
              </linearGradient>
              <linearGradient id={`${svgId}-legend`} x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#7c83ff" />
                <stop offset="30%" stopColor="#4aa8ff" />
                <stop offset="58%" stopColor="#33d6df" />
                <stop offset="78%" stopColor="#83de5b" />
                <stop offset="100%" stopColor="#f4dd38" />
              </linearGradient>
              <filter id={`${svgId}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="14" stdDeviation="18" floodColor="rgba(128,148,191,0.24)" />
              </filter>
              <filter id={`${svgId}-soft`} x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.2" />
              </filter>
              <mask id={`${svgId}-main-mask`}>
                <rect width="720" height="420" fill="black" />
                <path
                  d={mainTubePath}
                  fill="none"
                  stroke="white"
                  strokeWidth="108"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
              <mask id={`${svgId}-lower-mask`}>
                <rect width="720" height="420" fill="black" />
                <path
                  d={lowerTubePath}
                  fill="none"
                  stroke="white"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </mask>
              <marker
                id={`${svgId}-arrow-head`}
                markerWidth="12"
                markerHeight="12"
                refX="6"
                refY="6"
                orient="auto"
                markerUnits="userSpaceOnUse"
              >
                <path d="M 0 0 L 12 6 L 0 12 Z" fill="#ef4444" />
              </marker>
            </defs>

            <rect width="720" height="420" rx="28" fill={`url(#${svgId}-bg)`} />

            <g filter={`url(#${svgId}-shadow)`}>
              <path
                d={mainTubePath}
                fill="none"
                stroke={`url(#${svgId}-tube-base)`}
                strokeWidth="108"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={mainTubePath}
                fill="none"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="92"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={mainTubePath}
                fill="none"
                stroke={`url(#${svgId}-tube-sheen)`}
                strokeWidth="16"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.95"
              />
              <path
                d={lowerTubePath}
                fill="none"
                stroke={`url(#${svgId}-lower-base)`}
                strokeWidth="18"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={lowerTubePath}
                fill="none"
                stroke="rgba(255,255,255,0.34)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>

            <g mask={`url(#${svgId}-main-mask)`}>
              <rect width="720" height="420" fill="rgba(183,174,240,0.26)" />
              {mainNodes.map((node) => renderHeatContours(node))}
            </g>

            <g mask={`url(#${svgId}-lower-mask)`}>
              <rect width="720" height="420" fill="rgba(155,157,240,0.2)" />
              {lowerNodes.map((node) => renderHeatContours(node))}
            </g>

            <g opacity="0.96">
              <ellipse
                cx="95"
                cy="238"
                rx="28"
                ry="48"
                transform="rotate(-58 95 238)"
                fill="rgba(235,242,255,0.88)"
                stroke="rgba(183,198,231,0.92)"
                strokeWidth="3.5"
              />
              <ellipse
                cx="95"
                cy="238"
                rx="18"
                ry="34"
                transform="rotate(-58 95 238)"
                fill="rgba(171,190,228,0.2)"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="2"
              />

              <ellipse
                cx="585"
                cy="214"
                rx="28"
                ry="48"
                transform="rotate(62 585 214)"
                fill="rgba(235,242,255,0.88)"
                stroke="rgba(183,198,231,0.92)"
                strokeWidth="3.5"
              />
              <ellipse
                cx="585"
                cy="214"
                rx="18"
                ry="34"
                transform="rotate(62 585 214)"
                fill="rgba(171,190,228,0.2)"
                stroke="rgba(255,255,255,0.7)"
                strokeWidth="2"
              />
            </g>

            <g>
              {profile.arrows.map((arrow, index) => (
                <line
                  key={`arrow-${index}`}
                  x1={arrow.x1}
                  y1={arrow.y1}
                  x2={arrow.x2}
                  y2={arrow.y2}
                  stroke="#ef4444"
                  strokeWidth="5"
                  strokeLinecap="round"
                  markerEnd={`url(#${svgId}-arrow-head)`}
                />
              ))}
            </g>

            <g transform="translate(44 36)">
              <rect width="154" height="54" rx="16" fill="rgba(231,238,249,0.74)" stroke="rgba(124,145,175,0.34)" />
              <text x="16" y="21" fontSize="12" fill="#475569" fontWeight="600">
                热-电-流耦合等值云图
              </text>
              <rect x="16" y="30" width="88" height="8" rx="4" fill={`url(#${svgId}-legend)`} />
              <text x="112" y="38" fontSize="10" fill="#64748b">
                低
              </text>
              <text x="132" y="38" fontSize="10" fill="#0f172a" fontWeight="700">
                高
              </text>
            </g>

            <g transform="translate(560 326)">
              <rect width="118" height="50" rx="14" fill="rgba(231,238,249,0.74)" stroke="rgba(124,145,175,0.34)" />
              <text x="14" y="21" fontSize="11" fill="#475569">
                温度峰值
              </text>
              <text x="14" y="37" fontSize="16" fill="#0f172a" fontWeight="700">
                {formatFixed(profile.peakTemperature)} °C
              </text>
            </g>

            {profile.nodes.map((node, index) => {
              const badge = getNodeBadgePosition(index);
              const badgeX = node.x + badge.dx;
              const badgeY = node.y + badge.dy;

              return (
                <g key={node.code}>
                  <circle cx={node.x} cy={node.y} r="5.5" fill={node.color} stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={badgeX}
                    y2={badgeY}
                    stroke={node.color}
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                  />
                  <g transform={`translate(${badgeX - 20} ${badgeY - 16})`}>
                    <rect width="40" height="32" rx="14" fill="rgba(15,23,42,0.88)" stroke={node.color} strokeOpacity="0.7" />
                    <text x="20" y="21" textAnchor="middle" fontSize="12" fill="#f8fafc" fontWeight="700">
                      {node.code}
                    </text>
                  </g>
                </g>
              );
            })}

            <g transform="translate(44 376)">
              <text fontSize="15" fill="#526174" fontWeight="600">
                参考区间
              </text>
              <text x="92" fontSize="17" fill="#0f172a" fontWeight="700">
                {formatFixed(legendMin)} °C
              </text>
              <text x="180" fontSize="15" fill="#526174" fontWeight="600">
                至
              </text>
              <text x="204" fontSize="17" fill="#0f172a" fontWeight="700">
                {formatFixed(profile.peakTemperature)} °C
              </text>
            </g>
          </svg>
        </div>
      </div>

      <div className="soft-block rounded-[1.5rem] p-4">
        <div className="section-title">峰值指标</div>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          {peakMetrics.map((item) => (
            <div key={item.label} className="soft-panel rounded-2xl px-4 py-4">
              <div className="text-xs tracking-[0.14em] text-slate-400">{item.label}</div>
              <div className="display-font mt-3 text-lg text-white xl:text-[1.45rem]">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="soft-block rounded-[1.5rem] p-4">
        <div className="section-title">设备节点</div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {profile.nodes.map((node) => (
            <div key={node.code} className="soft-panel rounded-[1.4rem] p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-white shadow-[0_0_18px_rgba(56,189,248,0.16)]"
                    style={{ backgroundColor: node.color }}
                  >
                    {node.code}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">{node.label}</div>
                    <div className="mt-1 text-xs text-slate-400">{node.channel === 'main' ? '主通道截面' : '底部回路截面'}</div>
                  </div>
                </div>
                <div className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-300">节点 {node.code}</div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-white/5 px-3 py-3 text-slate-300">
                  <div className="text-slate-500">温度</div>
                  <div className="mt-1 font-semibold text-white">{formatFixed(node.temperature)} °C</div>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-3 text-slate-300">
                  <div className="text-slate-500">电场</div>
                  <div className="mt-1 font-semibold text-white">{formatFixed(node.electricField)} kV/mm</div>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-3 text-slate-300">
                  <div className="text-slate-500">油流</div>
                  <div className="mt-1 font-semibold text-white">{formatFixed(node.flowVelocity, 2)} m/s</div>
                </div>
                <div className="rounded-xl bg-white/5 px-3 py-3 text-slate-300">
                  <div className="text-slate-500">应力</div>
                  <div className="mt-1 font-semibold text-white">{formatFixed(node.stress, 2)} MPa</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="soft-block rounded-[1.5rem] p-4">
        <div className="section-title">耦合判断</div>
        <div className="mt-3 text-sm leading-7 text-slate-300">{profile.evaluation}</div>
        <div className="mt-4 rounded-2xl bg-sky-400/10 px-4 py-3 text-xs leading-6 text-sky-100">
          当前图面采用截面等值云图方式表达热场、电场与流场耦合结果，主热区、次级扩散区和流向箭头都会随当前设备自动变化，便于对比不同设备节点下的风险分布差异。
        </div>
      </div>
    </div>
  );
}
