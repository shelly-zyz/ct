'use client';

import { useState } from 'react';
import { BeakerIcon, ChartBarIcon, ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { devices } from '@/app/lib/ct-data';
import ComsolSimulationPanel from '@/app/ui/inference/comsol-simulation-panel';

const levelClassName: Record<string, string> = {
  正常: 'status-normal',
  关注: 'status-watch',
  预警: 'status-warning',
  严重: 'status-critical',
};

export default function Page() {
  const [selectedId, setSelectedId] = useState(devices[0].id);
  const [expandedInsight, setExpandedInsight] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'insights' | 'cases' | 'predict'>('insights');
  const device = devices.find((d) => d.id === selectedId) ?? devices[0];
  const insights = device.inferenceInsights ?? [];
  const cases = device.caseMatches ?? [];

  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <div className="section-title">多维状态推演</div>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white">推演引擎与数字孪生</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            该页面用于展示软传感器结果、热点位置推演、剩余寿命预测与历史案例匹配，体现从异常信号到机理分析的闭环能力。
          </p>
        </div>
        <div className="panel-surface rounded-3xl px-5 py-4 text-sm text-slate-300">
          当前推演对象：<span className="font-semibold text-white">{device.name}</span>
        </div>
      </header>

      <section className="grid gap-6 xl:grid-cols-[340px_1fr]">
        <div className="panel-surface tech-card rounded-[2rem] p-5">
          <div className="section-title">设备切换</div>
          <div className="mt-4 space-y-2">
            {devices.map((dev) => (
              <button
                key={dev.id}
                type="button"
                onClick={() => {
                  setSelectedId(dev.id);
                  setExpandedInsight(null);
                }}
                className={`w-full rounded-[1.4rem] px-4 py-3 text-left transition duration-200 ${
                  dev.id === selectedId ? 'soft-block-strong' : 'soft-block hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{dev.name}</div>
                    <div className="mt-1 text-xs text-slate-400">
                      {dev.station} · {dev.voltage}
                    </div>
                  </div>
                  <span className={`text-sm ${levelClassName[dev.level]}`}>{dev.healthScore}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="soft-block mt-5 rounded-[2rem] p-5">
            <div className="text-sm text-slate-400">当前状态</div>
            <div className="mt-3 text-lg font-semibold text-white">{device.name}</div>
            <div className="mt-2 text-sm text-slate-300">{device.summary}</div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="soft-block rounded-xl p-2">
                <span className="text-slate-500">油温</span>
                <div className="mt-1 font-semibold text-white">{device.oilTemp}℃</div>
              </div>
              <div className="soft-block rounded-xl p-2">
                <span className="text-slate-500">局放</span>
                <div className="mt-1 font-semibold text-white">{device.partialDischarge} pC</div>
              </div>
              <div className="soft-block rounded-xl p-2">
                <span className="text-slate-500">总烃</span>
                <div className="mt-1 font-semibold text-white">{device.dgaTotalHydrocarbon} ppm</div>
              </div>
              <div className="soft-block rounded-xl p-2">
                <span className="text-slate-500">负荷</span>
                <div className="mt-1 font-semibold text-white">{device.loadCurrent} A</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel-surface tech-card rounded-[2rem] p-6">
            <div className="flex gap-2">
              {(['insights', 'cases', 'predict'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-2xl px-5 py-2.5 text-sm font-medium transition ${
                    activeTab === tab ? 'bg-sky-400/15 text-sky-200' : 'bg-white/5 text-slate-400 hover:bg-white/8 hover:text-white'
                  }`}
                >
                  {tab === 'insights' && <BeakerIcon className="mr-2 inline h-4 w-4" />}
                  {tab === 'cases' && <ChartBarIcon className="mr-2 inline h-4 w-4" />}
                  {tab === 'predict' && '趋势预测'}
                  {tab === 'insights' && '推演结果'}
                  {tab === 'cases' && '案例匹配'}
                </button>
              ))}
            </div>

            {activeTab === 'insights' && (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {insights.map((item, index) => {
                  const key = `insight-${index}`;
                  const isOpen = expandedInsight === item.title || expandedInsight === key;

                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setExpandedInsight(isOpen ? null : key)}
                      className="soft-block rounded-[2rem] p-5 text-left transition duration-200 hover:bg-white/[0.05]"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-sm text-slate-400">{item.title}</div>
                          <div className="display-font mt-2 text-2xl font-semibold text-white">{item.value}</div>
                        </div>
                        {isOpen ? (
                          <ChevronUpIcon className="h-5 w-5 shrink-0 text-slate-400" />
                        ) : (
                          <ChevronDownIcon className="h-5 w-5 shrink-0 text-slate-400" />
                        )}
                      </div>
                      <p
                        className={`mt-4 overflow-hidden text-sm leading-6 text-slate-300 transition-all duration-300 ${
                          isOpen ? 'max-h-24' : 'max-h-0'
                        }`}
                      >
                        {item.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {activeTab === 'cases' && (
              <div className="mt-6 space-y-4">
                {cases.length > 0 ? (
                  cases.map((item) => (
                    <div key={item.id} className="soft-block rounded-[2rem] p-5">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <div className="font-semibold text-white">{item.faultType}</div>
                          <div className="mt-1 text-sm text-slate-400">{item.id}</div>
                        </div>
                        <div className="display-font text-lg text-sky-200">{item.similarity}%</div>
                      </div>
                      <div className="mt-4 text-sm text-slate-300">处置方式：{item.action}</div>
                      <div className="mt-1 text-sm text-slate-400">结果：{item.result}</div>
                      <div className="mt-4 metric-bar">
                        <span style={{ width: `${item.similarity}%` }} />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="soft-panel rounded-3xl p-8 text-center text-sm text-slate-400">该设备暂无案例匹配数据</div>
                )}
              </div>
            )}

            {activeTab === 'predict' && (
              <div className="mt-6 space-y-5">
                <div className="panel-surface rounded-[2rem] p-5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-slate-400">剩余寿命估算</div>
                    <div className={`text-sm font-medium ${levelClassName[device.level]}`}>{device.level}</div>
                  </div>
                  <div className="display-font mt-3 text-4xl text-white">
                    {insights.find((i) => i.title.includes('寿命'))?.value ?? '—'}
                  </div>
                  <div className="soft-panel mt-5 flex h-48 items-end gap-3 rounded-[2rem] p-5">
                    {device.trend.map((value, index) => (
                      <div key={index} className="flex flex-1 flex-col items-center gap-3">
                        <div
                          className="w-full rounded-t-2xl bg-gradient-to-t from-blue-700 to-cyan-300 transition-all"
                          style={{ height: `${value * 1.3}px` }}
                        />
                        <span className="text-xs text-slate-400">D-{7 - index}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="soft-block rounded-3xl p-5 text-sm leading-7 text-slate-300">
                  <div className="text-sky-200">推演备注</div>
                  {insights.find((i) => i.title.includes('风险'))?.detail}
                </div>
              </div>
            )}
          </div>

          <div className="panel-surface tech-card rounded-[2rem] p-6">
            <div className="section-title">多物理场仿真结果</div>
            <h2 className="mt-2 text-xl font-semibold text-white">COMSOL 风格热-电-流耦合模拟</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              根据当前设备节点的油温、局放、总烃与负载数据编撰仿真工况。切换设备后，热点位置、等值面拉伸方向、关键节点标注和峰值指标会同步变化。
            </p>

            <div className="mt-5">
              <ComsolSimulationPanel device={device} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
