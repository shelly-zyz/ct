import { knowledgeDocs } from '@/app/lib/ct-data';

export default function Page() {
  return (
    <main className="space-y-6">
      <header>
        <div className="section-title">知识库与文档中心</div>
        <h1 className="display-font mt-3 text-3xl font-semibold text-white">标准文档、案例与知识检索</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300 md:text-base">
          作为平台知识底座，集中管理国家标准、运维手册与案例库，为 AI 问答和相似案例推演提供依据。
        </p>
      </header>

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">检索条件</div>
          <div className="mt-5 space-y-4">
            <div className="soft-block rounded-2xl px-4 py-3 text-sm text-slate-400">
              关键词：局部放电 / DGA / 绝缘老化
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="soft-block rounded-2xl px-4 py-3 text-sm text-slate-300">类别：全部</div>
              <div className="soft-block rounded-2xl px-4 py-3 text-sm text-slate-300">时间：近 3 年</div>
            </div>
            <div className="soft-block rounded-[2rem] p-5 text-sm leading-7 text-slate-300">
              演示版支持按类别、标签和时间筛选文档，并在右侧展示摘要、标签和应用场景。
            </div>
          </div>
        </div>

        <div className="panel-surface tech-card rounded-[2rem] p-6">
          <div className="section-title">文档与案例</div>
          <div className="mt-5 space-y-4">
            {knowledgeDocs.map((doc) => (
              <div key={doc.id} className="soft-block rounded-[2rem] p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-lg font-semibold text-white">{doc.title}</div>
                    <div className="mt-1 text-sm text-slate-400">{doc.category}</div>
                  </div>
                  <div className="rounded-full bg-sky-400/10 px-3 py-1 text-xs text-sky-200">{doc.id}</div>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">{doc.abstract}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {doc.tags.map((tag) => (
                    <span key={tag} className="soft-pill rounded-full px-3 py-1 text-xs text-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
