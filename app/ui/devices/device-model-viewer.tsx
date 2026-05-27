'use client';

import { useEffect, useMemo, useState } from 'react';
import { pinnDevices, pinnThresholds } from '@/app/lib/pinn-data';
import IndustrialModelCanvas from '@/app/ui/devices/industrial-model-canvas';

const chartWidth = 320;
const chartHeight = 180;
const chartPadding = 20;

function getCurrentChinaDateLabel() {
  const parts = new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === 'year')?.value ?? '';
  const month = parts.find((part) => part.type === 'month')?.value ?? '';
  const day = parts.find((part) => part.type === 'day')?.value ?? '';

  return `${year}.${month}.${day}`;
}

function formatPercent(value: number) {
  return `${(value * 100).toFixed(2)}%`;
}

function getChartRange(values: number[], baseline: number[] = []) {
  const merged = [...values, ...baseline];
  const minValue = Math.min(...merged);
  const maxValue = Math.max(...merged);
  const padding = Math.max((maxValue - minValue) * 0.22, 0.015);

  return {
    min: Math.max(0, minValue - padding),
    max: Math.min(1, maxValue + padding),
  };
}

function getSeriesPoints(values: number[], min: number, max: number) {
  const drawableWidth = chartWidth - chartPadding * 2;
  const drawableHeight = chartHeight - chartPadding * 2;
  const denominator = Math.max(values.length - 1, 1);
  const range = Math.max(max - min, 0.0001);

  return values.map((value, index) => {
    const x = chartPadding + (drawableWidth / denominator) * index;
    const y = chartHeight - chartPadding - ((value - min) / range) * drawableHeight;
    return { x, y, value };
  });
}

function getAreaPath(points: Array<{ x: number; y: number }>) {
  if (points.length === 0) return '';

  const start = points[0];
  const end = points[points.length - 1];
  const line = points.map((point) => `${point.x},${point.y}`).join(' ');

  return `M ${start.x} ${chartHeight - chartPadding} L ${line} L ${end.x} ${chartHeight - chartPadding} Z`;
}

function polarToPoint(centerX: number, centerY: number, radius: number, angle: number) {
  const radian = (angle - 90) * (Math.PI / 180);

  return {
    x: centerX + Math.cos(radian) * radius,
    y: centerY + Math.sin(radian) * radius,
  };
}

function ChartCard({
  title,
  badge,
  children,
  className = '',
  contentClassName = '',
}: {
  title: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <div className={`soft-block rounded-[1.6rem] p-4 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm font-semibold text-white">{title}</div>
        {badge ? <div className="soft-pill rounded-full px-3 py-1 text-[11px] text-slate-300">{badge}</div> : null}
      </div>
      <div className={`mt-4 ${contentClassName}`}>{children}</div>
    </div>
  );
}

function TrendChart({ values }: { values: number[] }) {
  const { min, max } = useMemo(() => getChartRange(values), [values]);
  const points = useMemo(() => getSeriesPoints(values, min, max), [max, min, values]);
  const areaPath = useMemo(() => getAreaPath(points), [points]);
  const polylinePoints = useMemo(() => points.map((point) => `${point.x},${point.y}`).join(' '), [points]);

  return (
    <div className="soft-panel rounded-[1.2rem] p-3">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-44 w-full">
        <defs>
          <linearGradient id="health-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(56,189,248,0.36)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3].map((line) => {
          const y = chartPadding + ((chartHeight - chartPadding * 2) / 3) * line;

          return (
            <line
              key={line}
              x1={chartPadding}
              x2={chartWidth - chartPadding}
              y1={y}
              y2={y}
              stroke="rgba(148,163,184,0.15)"
              strokeDasharray="4 6"
            />
          );
        })}

        <path d={areaPath} fill="url(#health-fill)" />
        <polyline points={polylinePoints} fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((point, index) => (
          <circle key={index} cx={point.x} cy={point.y} r="3.2" fill="#e0f2fe" stroke="#0ea5e9" strokeWidth="2" />
        ))}
      </svg>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>历史窗口起点</span>
        <span>当前健康度 {formatPercent(values[values.length - 1])}</span>
      </div>
    </div>
  );
}

function ForecastChart({ values }: { values: number[] }) {
  const { min, max } = useMemo(() => getChartRange(values, [pinnThresholds.cd, pinnThresholds.bc]), [values]);
  const points = useMemo(() => getSeriesPoints(values, min, max), [max, min, values]);
  const areaPath = useMemo(() => getAreaPath(points), [points]);
  const polylinePoints = useMemo(() => points.map((point) => `${point.x},${point.y}`).join(' '), [points]);
  const range = Math.max(max - min, 0.0001);
  const cdY = chartHeight - chartPadding - ((pinnThresholds.cd - min) / range) * (chartHeight - chartPadding * 2);
  const bcY = chartHeight - chartPadding - ((pinnThresholds.bc - min) / range) * (chartHeight - chartPadding * 2);

  return (
    <div className="soft-panel rounded-[1.2rem] p-3">
      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-44 w-full">
        <defs>
          <linearGradient id="forecast-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="rgba(74,222,128,0.30)" />
            <stop offset="100%" stopColor="rgba(74,222,128,0)" />
          </linearGradient>
        </defs>

        <line x1={chartPadding} x2={chartWidth - chartPadding} y1={bcY} y2={bcY} stroke="#fbbf24" strokeDasharray="6 5" />
        <line x1={chartPadding} x2={chartWidth - chartPadding} y1={cdY} y2={cdY} stroke="#fb7185" strokeDasharray="6 5" />

        {[0, 1, 2, 3].map((line) => {
          const y = chartPadding + ((chartHeight - chartPadding * 2) / 3) * line;

          return (
            <line
              key={line}
              x1={chartPadding}
              x2={chartWidth - chartPadding}
              y1={y}
              y2={y}
              stroke="rgba(148,163,184,0.12)"
              strokeDasharray="4 6"
            />
          );
        })}

        <path d={areaPath} fill="url(#forecast-fill)" />
        <polyline points={polylinePoints} fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

        {points.map((point, index) => (
          <circle key={index} cx={point.x} cy={point.y} r="2.8" fill="#dcfce7" stroke="#22c55e" strokeWidth="1.6" />
        ))}
      </svg>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>B/C 阈值 {formatPercent(pinnThresholds.bc)}</span>
        <span>C/D 阈值 {formatPercent(pinnThresholds.cd)}</span>
      </div>
    </div>
  );
}

function RiskRadarChart({
  segments,
}: {
  segments: Array<{ label: string; value: number; color: string }>;
}) {
  const centerX = 110;
  const centerY = 110;
  const radius = 72;
  const rings = [0.25, 0.5, 0.75, 1];

  const polygonPoints = segments
    .map((segment, index) => {
      const point = polarToPoint(centerX, centerY, radius * segment.value, (360 / segments.length) * index);
      return `${point.x},${point.y}`;
    })
    .join(' ');

  return (
    <div className="soft-panel rounded-[1.2rem] p-3">
      <svg viewBox="0 0 220 220" className="mx-auto h-56 w-full max-w-[18rem]">
        {rings.map((ring) => {
          const points = segments
            .map((_, index) => {
              const point = polarToPoint(centerX, centerY, radius * ring, (360 / segments.length) * index);
              return `${point.x},${point.y}`;
            })
            .join(' ');

          return <polygon key={ring} points={points} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="1" />;
        })}

        {segments.map((segment, index) => {
          const outerPoint = polarToPoint(centerX, centerY, radius, (360 / segments.length) * index);
          const labelPoint = polarToPoint(centerX, centerY, radius + 28, (360 / segments.length) * index);

          return (
            <g key={segment.label}>
              <line x1={centerX} y1={centerY} x2={outerPoint.x} y2={outerPoint.y} stroke="rgba(148,163,184,0.14)" />
              <text x={labelPoint.x} y={labelPoint.y} textAnchor="middle" fontSize="10" fill="#cbd5e1">
                {segment.label}
              </text>
            </g>
          );
        })}

        <polygon points={polygonPoints} fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2.5" />
        {segments.map((segment, index) => {
          const point = polarToPoint(centerX, centerY, radius * segment.value, (360 / segments.length) * index);
          return <circle key={segment.label} cx={point.x} cy={point.y} r="4" fill={segment.color} stroke="#e2e8f0" strokeWidth="1.5" />;
        })}
      </svg>
    </div>
  );
}

function RiskSegmentList({
  segments,
}: {
  segments: Array<{ label: string; value: number; color: string }>;
}) {
  return (
    <div className="space-y-3">
      {segments.map((segment) => (
        <div key={segment.label} className="soft-block rounded-2xl px-4 py-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-300">{segment.label}</span>
            <span className="font-semibold text-white">{formatPercent(segment.value)}</span>
          </div>
          <div className="metric-bar mt-3">
            <span style={{ width: formatPercent(segment.value), background: `linear-gradient(90deg, ${segment.color}, #e2e8f0)` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function PulseWaveChart({ values }: { values: number[] }) {
  const maxValue = Math.max(...values);

  return (
    <div className="soft-panel rounded-[1.2rem] p-4">
      <div className="flex h-40 items-end gap-2">
        {values.map((value, index) => (
          <div key={index} className="flex flex-1 flex-col justify-end">
            <div
              className="rounded-t-2xl bg-gradient-to-t from-sky-500 via-cyan-300 to-white/90 shadow-[0_0_18px_rgba(56,189,248,0.12)]"
              style={{ height: `${Math.max(18, (value / maxValue) * 130)}px` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>波形窗口起点</span>
        <span>脉冲高峰自动标记</span>
        <span>波形窗口终点</span>
      </div>
    </div>
  );
}

interface DeviceModelViewerProps {
  selectedId?: string;
}

export default function DeviceModelViewer({ selectedId }: DeviceModelViewerProps) {
  const [renderPhase, setRenderPhase] = useState<'scanning' | 'composing' | 'ready'>('scanning');
  const [currentDateLabel, setCurrentDateLabel] = useState(() => getCurrentChinaDateLabel());

  const activeDevice = pinnDevices.find((device) => device.id === selectedId) ?? pinnDevices[0];
  const deviceInsights = activeDevice.insights.slice(0, 2);

  useEffect(() => {
    setRenderPhase('scanning');
    const composeTimer = window.setTimeout(() => setRenderPhase('composing'), 650);
    const readyTimer = window.setTimeout(() => setRenderPhase('ready'), 1400);

    return () => {
      window.clearTimeout(composeTimer);
      window.clearTimeout(readyTimer);
    };
  }, [activeDevice.id]);

  useEffect(() => {
    setCurrentDateLabel(getCurrentChinaDateLabel());
    const timer = window.setInterval(() => setCurrentChinaDateLabelAndSync(setCurrentDateLabel), 60 * 1000);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="soft-panel-strong relative overflow-hidden rounded-[2rem] p-5">
      <div className="pinn-grid-overlay absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(34,211,238,0.14),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(251,191,36,0.06),transparent_20%)]" />

      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="soft-pill rounded-full border-sky-300/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-100">
              当前设备 {activeDevice.id}
            </div>
            {deviceInsights.map((item, index) => (
              <div
                key={item.title}
                className={`soft-pill rounded-full px-3 py-1 text-xs ${
                  index === 0 ? 'border-emerald-400/15 bg-emerald-400/10 text-emerald-100' : 'border-sky-300/18 bg-white/5 text-slate-200'
                }`}
              >
                {item.title} {item.value}
              </div>
            ))}
          </div>

          <div className="soft-pill rounded-full px-3 py-1 text-xs text-slate-300">当前时间 {currentDateLabel}</div>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1fr_0.92fr]">
          <ChartCard title="设备形态" badge={`3D模型 / ${activeDevice.id}`} className="flex h-full flex-col" contentClassName="flex-1">
            <div className="relative h-full min-h-[32rem] overflow-hidden rounded-[1.4rem] xl:min-h-0">
              <IndustrialModelCanvas deviceId={activeDevice.id} renderPhase={renderPhase} />
            </div>
          </ChartCard>

          <ChartCard title="设备概览" badge={`${activeDevice.grade} / ${formatPercent(activeDevice.risk)}`}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="soft-block rounded-2xl px-4 py-3 text-sm">
                <div className="text-slate-400">站点</div>
                <div className="mt-2 font-semibold text-white">{activeDevice.station}</div>
              </div>
              <div className="soft-block rounded-2xl px-4 py-3 text-sm">
                <div className="text-slate-400">型号</div>
                <div className="mt-2 font-semibold text-white">{activeDevice.modelCode}</div>
              </div>
              <div className="soft-block rounded-2xl px-4 py-3 text-sm">
                <div className="text-slate-400">电压等级</div>
                <div className="mt-2 font-semibold text-white">{activeDevice.voltage}</div>
              </div>
              <div className="soft-block rounded-2xl px-4 py-3 text-sm">
                <div className="text-slate-400">安装位</div>
                <div className="mt-2 font-semibold text-white">{activeDevice.phase}</div>
              </div>
            </div>

            <div className="soft-block mt-4 rounded-[1.4rem] p-4">
              <div className="text-sm leading-7 text-slate-300">{activeDevice.summary}</div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {activeDevice.summaryCards.map((item) => (
                  <div key={item.label} className="soft-block rounded-2xl px-4 py-3 text-sm">
                    <div className="text-slate-400">{item.label}</div>
                    <div className="mt-1 font-semibold text-white">{item.value}</div>
                    <div className="mt-1 text-xs text-slate-500">{item.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.02fr_0.98fr]">
          <div className="space-y-4">
            <ChartCard title="健康趋势" badge={formatPercent(activeDevice.predictedHealth)}>
              <TrendChart values={activeDevice.healthSeries} />
            </ChartCard>

            <ChartCard title="风险构成" badge={formatPercent(activeDevice.risk)}>
              <RiskRadarChart segments={activeDevice.riskSegments} />
            </ChartCard>
          </div>

          <div className="space-y-4">
            <ChartCard title="风险明细" badge="4 项指标">
              <RiskSegmentList segments={activeDevice.riskSegments} />
            </ChartCard>

            <ChartCard title="未来推演" badge={activeDevice.forecast}>
              <ForecastChart values={activeDevice.forecastSeries} />
            </ChartCard>
          </div>
        </div>

        <ChartCard title="监测波形" badge={activeDevice.faultType}>
          <PulseWaveChart values={activeDevice.pulseWave} />
        </ChartCard>
      </div>
    </div>
  );
}

function setCurrentChinaDateLabelAndSync(setter: (value: string) => void) {
  setter(getCurrentChinaDateLabel());
}
