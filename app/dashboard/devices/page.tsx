'use client';

import { useState } from 'react';
import { CpuChipIcon, ExclamationTriangleIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline';
import DeviceModelViewer from '@/app/ui/devices/device-model-viewer';
import { pinnDevices, pinnTrainSnapshot } from '@/app/lib/pinn-data';

const severityTextClassName = {
  critical: 'status-critical',
  warning: 'status-warning',
  watch: 'status-watch',
};

const severityPanelClassName = {
  critical: 'bg-red-400/8 shadow-[0_0_0_1px_rgba(248,113,113,0.22),0_0_28px_rgba(248,113,113,0.08)]',
  warning: 'bg-amber-400/8 shadow-[0_0_0_1px_rgba(251,191,36,0.2),0_0_28px_rgba(251,191,36,0.08)]',
  watch: 'bg-sky-400/8 shadow-[0_0_0_1px_rgba(56,189,248,0.2),0_0_28px_rgba(56,189,248,0.08)]',
};

const metricToneClassName: Record<
  string,
  {
    label: string;
    value: string;
    unit: string;
    note: string;
    surface: string;
  }
> = {
  油温: {
    label: 'text-slate-200',
    value: 'text-amber-200',
    unit: 'text-amber-100/70',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(251,191,36,0.1)]',
  },
  局放: {
    label: 'text-slate-200',
    value: 'text-cyan-200',
    unit: 'text-cyan-100/70',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(34,211,238,0.1)]',
  },
  总烃: {
    label: 'text-slate-200',
    value: 'text-sky-200',
    unit: 'text-sky-100/70',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(56,189,248,0.1)]',
  },
  负载: {
    label: 'text-slate-200',
    value: 'text-blue-200',
    unit: 'text-blue-100/70',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(96,165,250,0.1)]',
  },
};

const summaryToneClassName: Record<
  string,
  {
    label: string;
    value: string;
    note: string;
    surface: string;
  }
> = {
  趋势偏移: {
    label: 'text-slate-200',
    value: 'text-cyan-200',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(34,211,238,0.08)]',
  },
  未来最低: {
    label: 'text-slate-200',
    value: 'text-sky-200',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(56,189,248,0.08)]',
  },
  风险排序: {
    label: 'text-slate-200',
    value: 'text-amber-200',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(251,191,36,0.08)]',
  },
  复核窗口: {
    label: 'text-slate-200',
    value: 'text-emerald-200',
    note: 'text-slate-400',
    surface: 'shadow-[0_0_0_1px_rgba(52,211,153,0.08)]',
  },
};

export default function Page() {
  const [selectedId, setSelectedId] = useState(pinnDevices[0].id);
  const focus = pinnDevices.find((device) => device.id === selectedId) ?? pinnDevices[0];

  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <div className="section-title">设备信息与动态渲染</div>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white">
            设备形态、具体数据与分析图列联动展示
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
            当前页面已将离线输出结果整理为按设备切换的图形卡片。切换设备后，设备形态、健康趋势、风险构成、未来推演和具体数据会一起变化。
          </p>
        </div>

        <div className="soft-panel-strong rounded-3xl px-5 py-4 text-sm text-slate-300">
          <div>
            当前追踪设备 <span className="font-semibold text-white">{focus.id}</span>
          </div>
          <div className="mt-2">
            数据时间 <span className="font-semibold text-white">{pinnTrainSnapshot.updatedAt}</span>
          </div>
        </div>
      </header>

      <section className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <div className="panel-surface tech-card rounded-[2rem] p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="section-title">分析图列</div>
              <h2 className="mt-2 text-xl font-semibold text-white">3d模型</h2>
            </div>
            <div className="soft-pill rounded-full px-3 py-1 text-xs text-sky-200">
              当前设备 {focus.id}
            </div>
          </div>

          <div className="mt-5">
            <DeviceModelViewer selectedId={selectedId} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="panel-surface tech-card rounded-[2rem] p-5">
            <div className="section-title">具体数据</div>

            <div className="metric-pair-grid mt-4">
              {focus.metrics.map((item) => {
                const tone = metricToneClassName[item.label] ?? {
                  label: 'text-slate-200',
                  value: 'text-white',
                  unit: 'text-slate-300',
                  note: 'text-slate-400',
                  surface: '',
                };

                return (
                <div key={item.label} className={`soft-block metric-pair-card rounded-2xl p-4 text-center ${tone.surface}`}>
                  <div className={`text-[0.82rem] ${tone.label}`}>{item.label}</div>
                  <div className="display-font mt-3 text-white">
                    <span className={`text-[1.72rem] font-semibold leading-none tabular-nums ${tone.value}`}>{item.value}</span>
                    <span className={`ml-2 text-[0.92rem] font-medium ${tone.unit}`}>{item.unit}</span>
                  </div>
                  <div className={`mt-3 text-[0.82rem] leading-5 ${tone.note}`}>{item.note}</div>
                </div>
                );
              })}
            </div>

            <div className="metric-pair-grid mt-4">
              {focus.summaryCards.map((item) => {
                const tone = summaryToneClassName[item.label] ?? {
                  label: 'text-slate-200',
                  value: 'text-white',
                  note: 'text-slate-400',
                  surface: '',
                };

                return (
                <div key={item.label} className={`soft-block metric-pair-card rounded-2xl p-3 text-center ${tone.surface}`}>
                  <div className={`text-[0.82rem] ${tone.label}`}>{item.label}</div>
                  <div className={`display-font mt-3 text-[1.72rem] font-semibold leading-none tabular-nums ${tone.value}`}>{item.value}</div>
                  <div className={`mt-3 text-[0.82rem] leading-5 ${tone.note}`}>{item.note}</div>
                </div>
                );
              })}
            </div>

            <div className={`mt-5 rounded-2xl px-4 py-3 text-sm ${severityPanelClassName[focus.severity]}`}>
              <div className="flex items-start gap-3">
                <ExclamationTriangleIcon className="mt-0.5 h-5 w-5 shrink-0 text-sky-200" />
                <div>
                  <div className="font-semibold text-white">{focus.name}</div>
                  <div className="mt-1 text-slate-300">{focus.summary}</div>
                  <div className="mt-2 flex items-center gap-3 text-xs text-slate-400">
                    <span>设备编号 {focus.id}</span>
                    <span>健康评级 {focus.grade}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="panel-surface tech-card rounded-[2rem] p-5">
            <div className="section-title">设备列表</div>
            <div className="mt-4 space-y-2">
              {pinnDevices.map((device) => (
                <button
                  key={device.id}
                  type="button"
                  onClick={() => setSelectedId(device.id)}
                  className={`w-full rounded-[1.4rem] px-4 py-3 text-left transition duration-200 ${
                    device.id === selectedId
                      ? 'soft-block-strong'
                      : 'soft-block hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-white">{device.id}</div>
                      <div className="mt-1 text-xs text-slate-400">{device.station} / {device.modelCode}</div>
                    </div>
                    <span className={`text-sm ${severityTextClassName[device.severity]}`}>
                      {device.grade}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-slate-400">{device.phase}</div>
                  <div className="metric-bar mt-3">
                    <span style={{ width: `${(device.predictedHealth * 100).toFixed(2)}%` }} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="panel-surface tech-card rounded-[2rem] p-5">
            <div className="section-title">处置建议</div>
            <div className="mt-4 space-y-3">
              {focus.actions.map((item) => (
                <div key={item} className="soft-block flex items-start gap-3 rounded-2xl p-3 text-sm">
                  <WrenchScrewdriverIcon className="h-5 w-5 shrink-0 text-sky-300" />
                  <div className="leading-6 text-slate-200">{item}</div>
                </div>
              ))}
            </div>

            <div className="soft-block mt-5 rounded-2xl p-4 text-sm">
              <div className="flex items-center gap-3">
                <CpuChipIcon className="h-5 w-5 text-sky-300" />
                <div className="font-semibold text-white">联动说明</div>
              </div>
              <div className="mt-2 leading-6 text-slate-300">
                当前页面不再使用固定分析图。切换设备后，左侧每个图框和右侧具体数据都会跟随当前设备联动变化，便于直接比较不同设备的形态和趋势差异。
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
