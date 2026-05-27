'use client';

import { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, DocumentTextIcon, ExclamationTriangleIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/outline';
import { devices } from '@/app/lib/ct-data';

const levelClassName: Record<string, string> = {
  正常: 'status-normal',
  关注: 'status-watch',
  预警: 'status-warning',
  严重: 'status-critical',
};

type CompareEntry = { deviceId: string; expanded: boolean };

export default function Page() {
  const [selectedId, setSelectedId] = useState(devices[0].id);
  const [expandedRec, setExpandedRec] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const device = devices.find((d) => d.id === selectedId) ?? devices[0];
  const recs = device.decisionRecommendations ?? [];

  return (
    <main className="space-y-6">
      <header className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <div className="section-title">故障诊断与运维决策</div>
          <h1 className="display-font mt-3 text-3xl font-semibold text-white">风险评级与处置建议</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
            汇总信号分析与状态推演结果，生成面向现场和专家的检修建议、风险等级和报告摘要，形成最终决策出口。
          </p>
        </div>
        <div className="panel-surface flex items-center gap-4 rounded-3xl px-5 py-4 text-sm text-slate-300">
          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={compareMode}
              onChange={() => { if (!compareMode) setSelectedId(devices[0].id); }}
              className="h-4 w-4 rounded border-white/10 bg-sky-400/10 text-sky-400"
            />
            多设备对比模式
          </label>
          <div>当前诊断对象：<span className="font-semibold text-white">{device.name}</span></div>
        </div>
      </header>

      {compareMode ? (
        <section className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">多设备诊断对比总览</div>
          <p className="mt-3 text-sm text-slate-300">点击设备卡片展开完整诊断明细，点击列标题可切换排序。</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {devices.map((dev) => (
              <DeviceCompareCard key={dev.id} device={dev} />
            ))}
          </div>
        </section>
      ) : (
        <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="panel-surface tech-card rounded-[2rem] p-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="section-title">诊断结论</div>
                <h2 className="mt-2 text-xl font-semibold text-white">{device.name}</h2>
              </div>
              <div className="flex gap-2">
                {devices.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedId(d.id)}
                    className={`rounded-xl px-3 py-2 text-xs font-medium transition ${
                      d.id === selectedId
                        ? 'bg-sky-400/20 text-sky-200'
                        : 'bg-white/5 text-slate-400 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    {d.id}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5 rounded-[2rem] bg-red-400/10 p-5 shadow-[0_0_0_1px_rgba(248,113,113,0.22),0_0_30px_rgba(248,113,113,0.08)]">
              <div className="flex items-center gap-3">
                <ExclamationTriangleIcon className="h-6 w-6 text-red-300" />
                <div className="text-sm uppercase tracking-[0.28em] text-red-200">High Risk</div>
              </div>
              <div className="mt-3 text-2xl font-semibold text-white">绝缘劣化引起的局部放电</div>
              <p className="mt-4 text-sm leading-7 text-slate-200">
                综合录波特征、DGA 三比值结果、热点推演与历史案例匹配，当前最可能故障类型为绝缘劣化导致的局部放电，建议进入停电检修准备阶段。
              </p>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {(device.inferenceInsights ?? insightItems).slice(0, 3).map((item) => (
                <div key={item.title} className="soft-block rounded-2xl p-4">
                  <div className="text-sm text-slate-400">{item.title}</div>
                  <div className="mt-2 font-semibold text-white">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-surface tech-card rounded-[2rem] p-6">
            <div className="section-title">风险评估</div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="soft-block rounded-[2rem] p-5">
                <div className="text-sm text-slate-400">风险总分</div>
                <div className="display-font mt-3 text-4xl text-white">{getRiskScore(device.level)}</div>
                <div className="mt-3 text-sm text-red-300">{device.level === '严重' ? '处于高风险区间' : device.level === '预警' ? '处于中风险区间' : '风险较低'}</div>
              </div>
              <div className="soft-block rounded-[2rem] p-5">
                <div className="text-sm text-slate-400">故障树主路径</div>
                <div className="mt-3 text-base font-semibold text-white">{device.summary.slice(0, 20)}…</div>
                <div className="mt-3 text-sm text-slate-300">主路径概率权重 0.{probabilityWeight(device.level)}</div>
              </div>
            </div>

            {(device.inferenceInsights ?? [{ title: '备注', value: '数据加载中', detail: '' }])[0] && (
              <div className="soft-block mt-6 rounded-[2rem] p-5 text-sm leading-7 text-slate-300">
                {device.summary} 如指标继续上升，应自动升级为“立即停电处置”。
              </div>
            )}
          </div>
        </section>
      )}

      <section className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">检修策略</div>
          <div className="mt-5 space-y-4">
            {recs.length > 0 ? recs.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setExpandedRec(expandedRec === item.title ? null : item.title)}
                className="soft-block w-full rounded-[2rem] p-5 text-left transition duration-200 hover:bg-white/[0.05]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <WrenchScrewdriverIcon className="h-5 w-5 text-sky-300" />
                    <span className="font-semibold text-white">{item.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="rounded-full bg-sky-400/10 px-3 py-1 text-xs text-sky-200">{item.level}</div>
                    {expandedRec === item.title ? <ChevronUpIcon className="h-4 w-4 text-slate-400" /> : <ChevronDownIcon className="h-4 w-4 text-slate-400" />}
                  </div>
                </div>
                <p className={`mt-3 overflow-hidden text-sm leading-7 text-slate-300 transition-all duration-300 ${expandedRec === item.title ? 'max-h-32' : 'max-h-0'}`}>
                  {item.description}
                </p>
                <div className={`mt-2 text-sm text-slate-400 ${expandedRec === item.title ? 'block' : 'hidden'}`}>
                  {item.window}
                </div>
              </button>
            )) : (
              <div className="soft-panel rounded-3xl p-8 text-center text-sm text-slate-400">
                该设备暂无具体检修策略建议
              </div>
            )}
          </div>
        </div>

        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">报告输出</div>
          <div className="soft-block mt-5 rounded-[2rem] p-5">
            <div className="flex items-center gap-3">
              <DocumentTextIcon className="h-5 w-5 text-sky-300" />
              <div className="text-lg font-semibold text-white">{device.name} 专家版报告摘要</div>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li>· 设备信息、诊断时间、关联录波事件已归档</li>
              <li>· 波形截图、特征量表、热点云图与故障树已关联</li>
              <li>· AI 备注建议：优先安排停电检修并复核油样趋势</li>
              <li>· 风险等级：{device.level}</li>
            </ul>
            <div className="mt-5 flex gap-3">
              <button className="rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950">预览现场版</button>
              <button className="soft-pill rounded-full px-4 py-2 text-sm font-semibold text-white">导出演示版</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function getRiskScore(level: string) {
  switch (level) {
    case '严重': return 87;
    case '预警': return 64;
    case '关注': return 42;
    default: return 18;
  }
}

function probabilityWeight(level: string) {
  switch (level) {
    case '严重': return 78;
    case '预警': return 56;
    case '关注': return 34;
    default: return 12;
  }
}

const insightItems = [
  { title: '热点位置', value: '中下部绝缘油区', detail: '热-电耦合模型推算热点集中于油道拐点附近。' },
  { title: '热点温度估计', value: '96.4℃', detail: '与实测油温存在 6.8℃ 偏差，仍处于高危区间。' },
  { title: '剩余寿命估计', value: '11 个月', detail: '结合历史时序与绝缘老化映射结果综合估计。' },
];

function DeviceCompareCard({ device: dev }: { device: typeof devices[0] }) {
  const [expanded, setExpanded] = useState(false);
  const score = getRiskScore(dev.level);
  const pw = probabilityWeight(dev.level);

  return (
    <button
      type="button"
      onClick={() => setExpanded(!expanded)}
      className="soft-block w-full rounded-[2rem] p-5 text-left transition duration-200 hover:bg-white/[0.05]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-lg font-semibold text-white">{dev.name}</div>
          <div className="mt-1 text-sm text-slate-400">{dev.station} · {dev.voltage}</div>
        </div>
        <span className={`text-sm font-semibold ${levelClassName[dev.level]}`}>{dev.level}</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs">
        <div className="soft-block rounded-xl p-2">
          <div className="text-slate-500">风险分</div>
          <div className="display-font mt-1 text-lg font-semibold text-white">{score}</div>
        </div>
        <div className="soft-block rounded-xl p-2">
          <div className="text-slate-500">概率权重</div>
          <div className="display-font mt-1 text-lg font-semibold text-white">0.{pw}</div>
        </div>
        <div className="soft-block rounded-xl p-2">
          <div className="text-slate-500">健康分</div>
          <div className="display-font mt-1 text-lg font-semibold text-white">{dev.healthScore}</div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">{dev.summary}</p>
      <div className={`mt-4 overflow-hidden text-sm text-slate-400 transition-all duration-300 ${expanded ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="soft-block rounded-xl p-3">
          <div className="text-sky-200">建议</div>
          {(dev.decisionRecommendations ?? []).slice(0, 1).map((r) => (
            <div key={r.title} className="mt-2 leading-6">{r.title}: {r.description}</div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center text-xs text-sky-300">
        {expanded ? '点击收起' : '点击展开诊断明细'}
      </div>
    </button>
  );
}
