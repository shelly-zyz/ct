import { signalEvents } from '@/app/lib/ct-data';

const levelClassName: Record<string, string> = {
  正常: 'status-normal',
  关注: 'status-watch',
  预警: 'status-warning',
  严重: 'status-critical',
};

export default function Page() {
  const focusEvent = signalEvents[0];

  return (
    <main className="space-y-6">
      <header>
        <div className="section-title">故障录波与信号分析</div>
        <h1 className="display-font mt-3 text-3xl font-semibold text-white">信号层分析中心</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          以录波事件为入口，展示波形走势、自动提取的特征量与标准波形对比结果，用于支撑后续状态推演与诊断分析。
        </p>
      </header>

      <section className="grid gap-6 xl:grid-cols-[0.86fr_1.14fr]">
        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">事件列表</div>
          <div className="mt-5 space-y-4">
            {signalEvents.map((event) => (
              <div key={event.id} className="soft-block rounded-3xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold text-white">{event.deviceName}</div>
                    <div className="mt-1 text-sm text-slate-400">{event.faultType}</div>
                  </div>
                  <div className={`text-sm font-medium ${levelClassName[event.severity]}`}>{event.severity}</div>
                </div>
                <div className="mt-3 text-sm text-slate-300">{event.triggeredAt}</div>
                <div className="mt-1 text-sm text-slate-400">持续时长：{event.duration}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel-surface tech-card rounded-[2rem] p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="section-title">波形展示</div>
                <h2 className="mt-2 text-xl font-semibold text-white">{focusEvent.deviceName}</h2>
              </div>
              <div className="rounded-full bg-sky-400/10 px-3 py-1 text-xs text-sky-200">{focusEvent.faultType}</div>
            </div>
            <div className="wave-grid soft-panel mt-5 rounded-[2rem] p-5">
              <div className="flex h-56 items-end gap-3">
                {focusEvent.waveform.map((value, index) => (
                  <div key={index} className="flex flex-1 flex-col justify-end gap-2">
                    <div className="rounded-t-2xl bg-gradient-to-t from-cyan-400 via-sky-400 to-white/90" style={{ height: `${value * 2.4}px` }} />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                <span>采样窗口起点</span>
                <span>异常区间 2.3s - 4.8s</span>
                <span>采样窗口终点</span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="panel-surface tech-card rounded-[2rem] p-6">
              <div className="section-title">特征量</div>
              <div className="mt-5 space-y-3">
                {focusEvent.features.map((feature) => (
                  <div key={feature.label} className="soft-block flex items-center justify-between rounded-2xl px-4 py-3 text-sm">
                    <span className="text-slate-400">{feature.label}</span>
                    <span className="font-semibold text-white">{feature.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="panel-surface tech-card rounded-[2rem] p-6">
              <div className="section-title">标准波形对比</div>
              <div className="mt-5 space-y-4 text-sm text-slate-300">
                <div className="soft-block rounded-2xl p-4 leading-7">
                  当前波形与标准正常波形相比，峰值抬升明显，局放脉冲重复率增加，异常段已自动标注。
                </div>
                <div className="soft-block rounded-2xl p-4 leading-7">
                  系统建议将本次异常区段作为后续推演输入，并关联历史相似案例进行趋势对比。
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
