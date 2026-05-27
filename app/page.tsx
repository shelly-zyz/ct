import Link from 'next/link';

export default function Page() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="panel-surface tech-card max-w-3xl rounded-[2rem] px-8 py-12 text-center md:px-14">
        <p className="section-title">Oil-Immersed CT O&M</p>
        <h1 className="display-font mt-4 text-3xl font-semibold text-white md:text-5xl">
          油浸式 CT 智能运维平台
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
          面向设备档案、实时监测、故障录波、状态推演与运维决策的一体化网页演示系统。
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="rounded-full bg-sky-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
          >
            进入平台
          </Link>
          <Link
            href="/dashboard/devices"
            className="rounded-full border border-sky-300/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-sky-200 hover:bg-sky-400/10"
          >
            查看设备 3D 模型
          </Link>
        </div>
      </div>
    </main>
  );
}
