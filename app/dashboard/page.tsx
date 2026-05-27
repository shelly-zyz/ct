'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowTopRightOnSquareIcon, BoltIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { devices, overviewMetrics, signalEvents, stations } from '@/app/lib/ct-data';

const levelClassName: Record<string, string> = {
  正常: 'status-normal',
  关注: 'status-watch',
  预警: 'status-warning',
  严重: 'status-critical',
  稳定: 'text-sky-300',
};

const mapDotColor: Record<string, string> = {
  稳定: '#34d399',
  注意: '#fbbf24',
  异常: '#fb923c',
  严重: '#ef4444',
};

type StationDetail = typeof stations[0] & { level: string };

const stationDetails: StationDetail[] = [
  { id: 'ST001', name: '东城变电站', voltage: '220kV', city: '合肥', deviceCount: 12, alertCount: 2, riskCount: 1, level: '注意' },
  { id: 'ST002', name: '临港变电站', voltage: '110kV', city: '芜湖', deviceCount: 8, alertCount: 1, riskCount: 0, level: '稳定' },
  { id: 'ST003', name: '科创变电站', voltage: '220kV', city: '滁州', deviceCount: 10, alertCount: 3, riskCount: 2, level: '异常' },
  { id: 'ST004', name: '河西变电站', voltage: '35kV', city: '六安', deviceCount: 6, alertCount: 1, riskCount: 0, level: '稳定' },
];

const stationPositions: Record<string, { top: string; left: string }> = {
  ST001: { top: '32%', left: '48%' },
  ST002: { top: '62%', left: '58%' },
  ST003: { top: '28%', left: '72%' },
  ST004: { top: '52%', left: '28%' },
};

export default function Page() {
  const topDevice = devices[0];
  const [selectedStation, setSelectedStation] = useState<StationDetail | null>(null);
  const [hoveredStation, setHoveredStation] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'stations'>('overview');

  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="section-title">总览驾驶舱</div>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white">
            油浸式 CT 运维态势总览
          </h1>
        </div>
        <div className="panel-surface rounded-3xl px-5 py-4 text-sm text-slate-300">
          <div>当前演示设备</div>
          <Link href="/dashboard/devices" className="mt-1 text-sky-300 hover:text-sky-200">
            {topDevice.name} <ArrowTopRightOnSquareIcon className="inline h-3 w-3" />
          </Link>
          <div className="mt-0.5">{topDevice.station} · {topDevice.voltage}</div>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {overviewMetrics.map((metric) => (
          <div key={metric.label} className="panel-surface tech-card rounded-3xl p-5">
            <div className="text-sm text-slate-400">{metric.label}</div>
            <div className="display-font mt-3 text-3xl font-semibold text-white">{metric.value}</div>
            <div className={`mt-3 text-sm ${levelClassName[metric.status]}`}>{metric.trend}</div>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.85fr]">
        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="section-title">站点态势</div>
              <h2 className="mt-2 text-xl font-semibold text-white">站点分布与设备定位</h2>
            </div>
            <div className="text-sm text-slate-400">点击节点查看详情</div>
          </div>
          <div className="wave-grid soft-panel mt-6 relative h-[22rem] overflow-hidden rounded-[2rem]">
            <svg className="absolute inset-0 h-full w-full opacity-[0.25]" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="mapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1e3a8a" stopOpacity={0.6} />
                  <stop offset="100%" stopColor="#0c4a6e" stopOpacity={0.3} />
                </linearGradient>
              </defs>
              <rect width="100" height="100" fill="url(#mapGrad)" rx="12" />
              {[...Array(12)].map((_, i) => (
                <line key={`h-${i}`} x1="0" y1={i * 8.5} x2="100" y2={i * 8.5} stroke="#1e40af" strokeWidth="0.2" opacity="0.3" />
              ))}
              {[...Array(12)].map((_, i) => (
                <line key={`v-${i}`} x1={i * 8.5} y1="0" x2={i * 8.5} y2="100" stroke="#1e40af" strokeWidth="0.2" opacity="0.3" />
              ))}
            </svg>

            {stationDetails.map((st) => {
              const pos = stationPositions[st.id];
              const color = mapDotColor[st.level];
              const isActive = selectedStation?.id === st.id;
              const isHovered = hoveredStation === st.id;

              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSelectedStation(isActive ? null : st)}
                  onMouseEnter={() => setHoveredStation(st.id)}
                  onMouseLeave={() => setHoveredStation(null)}
                  className="absolute transition-transform duration-200"
                  style={{ top: pos.top, left: pos.left, transform: (isActive || isHovered) ? 'scale(1.35)' : 'scale(1)', zIndex: isActive || isHovered ? 30 : 10 }}
                >
                  <span
                    className="relative flex h-4 w-4 items-center justify-center rounded-full glow-dot"
                    style={{ backgroundColor: color, boxShadow: `0 0 16px ${color}` }}
                  >
                    {(isActive || isHovered) && (
                      <span
                        className="absolute h-6 w-6 rounded-full"
                        style={{ backgroundColor: 'transparent', border: `2px solid ${color}`, animation: 'pulse-ring 1.6s ease-out infinite' }}
                      />
                    )}
                  </span>
                  <div className={`mt-2 whitespace-nowrap rounded-lg px-2 py-1 text-[10px] font-medium backdrop-blur-sm ${isActive ? 'bg-sky-400/20 text-white' : 'bg-slate-900/60 text-slate-300'}`}>
                    {st.name}
                  </div>
                </button>
              );
            })}

            {selectedStation ? (
              <div className="absolute bottom-4 left-4 right-4 z-20 panel-surface rounded-2xl p-5 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-lg font-semibold text-white">{selectedStation.name}</div>
                    <div className="mt-1 text-slate-400">{selectedStation.city} · {selectedStation.voltage}</div>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${levelClassName[selectedStation.level]}`}>
                    {selectedStation.level}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-3 text-center">
                  <div className="soft-block rounded-xl p-3">
                    <div className="text-slate-400">设备</div>
                    <div className="mt-1 font-semibold text-white">{selectedStation.deviceCount}</div>
                  </div>
                  <div className="soft-block rounded-xl p-3">
                    <div className="text-slate-400">告警</div>
                    <div className="mt-1 font-semibold text-white">{selectedStation.alertCount}</div>
                  </div>
                  <div className="soft-block rounded-xl p-3">
                    <div className="text-slate-400">高风险</div>
                    <div className="mt-1 font-semibold text-white">{selectedStation.riskCount}</div>
                  </div>
                  <div className="soft-block rounded-xl p-3">
                    <div className="text-slate-400">操作</div>
                    <div className="mt-2">
                      <Link href="/dashboard/devices" className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200">
                        查看设备 <ArrowTopRightOnSquareIcon className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">重点风险</div>
          <h2 className="mt-2 text-xl font-semibold text-white">高风险设备排行</h2>
          <div className="mt-5 space-y-4">
            {devices.map((device, index) => (
              <div key={device.id} className="soft-block rounded-3xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm text-slate-400">TOP {index + 1}</div>
                    <div className="mt-1 font-semibold text-white">{device.name}</div>
                    <div className="mt-1 text-sm text-slate-400">{device.station}</div>
                  </div>
                  <div className={`text-sm font-medium ${levelClassName[device.level]}`}>{device.level}</div>
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="metric-bar flex-1">
                    <span style={{ width: `${device.healthScore}%` }} />
                  </div>
                  <div className="display-font text-sm text-white">{device.healthScore}</div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{device.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">监测趋势</div>
          <h2 className="mt-2 text-xl font-semibold text-white">关键健康趋势</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {devices.map((device) => (
              <div key={device.id} className="soft-block rounded-3xl p-4">
                <div className="text-sm text-slate-400">{device.name}</div>
                <div className="mt-3 flex h-24 items-end gap-2">
                  {device.trend.map((value, index) => (
                    <div key={`${device.id}-${index}`} className="flex-1 rounded-t-xl bg-gradient-to-t from-blue-700 to-cyan-300" style={{ height: `${value}%` }} />
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-400">健康评分</span>
                  <span className="text-white">{device.healthScore}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">最新事件</div>
          <h2 className="mt-2 text-xl font-semibold text-white">故障录波触发记录</h2>
          <div className="mt-5 space-y-4">
            {signalEvents.map((event) => (
              <div key={event.id} className="soft-block rounded-3xl p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="font-semibold text-white">{event.deviceName}</div>
                    <div className="mt-1 text-sm text-slate-400">{event.faultType}</div>
                  </div>
                  <div className={`text-sm ${levelClassName[event.severity]}`}>{event.severity}</div>
                </div>
                <div className="mt-3 text-sm text-slate-300">触发时间：{event.triggeredAt}</div>
                <div className="mt-1 text-sm text-slate-300">持续时长：{event.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
