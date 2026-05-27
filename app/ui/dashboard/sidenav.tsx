import Link from 'next/link';
import NavLinks from '@/app/ui/dashboard/nav-links';

export default function SideNav() {
  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <Link
        className="panel-surface tech-card glow-outline rounded-3xl px-5 py-6 text-white"
        href="/dashboard"
      >
        <div className="section-title">Oil-Immersed CT</div>
        <div className="display-font mt-3 text-2xl font-semibold text-sky-200">
          智能运维平台
        </div>
        <p className="mt-3 text-sm leading-6 text-slate-300">
          面向设备感知、故障录波、状态推演与运维决策的黑蓝白科技风演示站。
        </p>
      </Link>

      <div className="panel-surface rounded-3xl p-3">
        <NavLinks />
      </div>

      <div className="soft-panel rounded-3xl p-4 text-sm text-slate-300">
        <div className="section-title">系统状态</div>
        <div className="mt-3 flex items-center justify-between">
          <span>数据链路</span>
          <span className="status-normal glow-dot">在线</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span>推演引擎</span>
          <span className="text-sky-300">演示模式</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span>知识库</span>
          <span className="text-slate-200">已载入 36 份</span>
        </div>
      </div>
    </div>
  );
}
