'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  MicrophoneIcon,
  PaperAirplaneIcon,
  SparklesIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { usePathname } from 'next/navigation';
import { aiPresetsByRoute, defaultAiPresets } from '@/app/lib/ct-data';

type ChatItem = {
  role: 'user' | 'assistant';
  content: string;
};

export default function AiAssistant() {
  const pathname = usePathname();
  const presets = useMemo(() => aiPresetsByRoute[pathname] ?? defaultAiPresets, [pathname]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [voiceMode, setVoiceMode] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([]);

  const active = presets[activeIndex] ?? presets[0];

  useEffect(() => {
    setMessages(
      active
        ? [
            { role: 'user', content: active.question },
            { role: 'assistant', content: active.answer },
          ]
        : [],
    );
  }, [activeIndex, pathname, active]);

  const handlePresetClick = (index: number) => {
    setActiveIndex(index);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = inputValue.trim();
    if (!value) return;

    const matched = presets.find((item) => value.includes(item.question.slice(0, 4)) || item.question.includes(value.slice(0, 4)));
    const answer = matched?.answer ?? '这是演示版 AI 助手。当前输入问题已收到，系统会优先根据本页面上下文、预设知识库和典型运维问答模板返回结果。你也可以点击左侧常见问题直接查看标准回答。';

    setMessages([
      ...messages,
      { role: 'user', content: value },
      { role: 'assistant', content: answer },
    ]);
    setInputValue('');
  };

  const handleVoiceEntry = () => {
    setVoiceMode((prev) => !prev);
    setMessages([
      ...messages,
      {
        role: 'assistant',
        content: '语音输入入口已开启（演示模式）。正式版可接入浏览器语音识别或外部 ASR 服务；当前请继续通过输入框或点击常见问题体验 AI 回答。',
      },
    ]);
  };

  return (
    <>
      {open ? (
        <aside className="panel-surface fixed bottom-6 right-6 z-50 flex h-[38rem] w-[26rem] flex-col rounded-3xl">
          <div className="soft-divider flex items-center justify-between border-b px-5 py-4">
            <div>
              <div className="section-title">AI 助手</div>
              <div className="mt-2 text-base font-semibold text-white">当前页面智能问答</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="soft-pill rounded-full p-2 text-slate-300 transition hover:text-white"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>

          <div className="soft-divider border-b px-5 py-4">
            <div className="text-xs uppercase tracking-[0.28em] text-sky-300">常见问题</div>
            <div className="mt-3 grid gap-2">
              {presets.map((preset, index) => (
                <button
                  key={preset.question}
                  type="button"
                  onClick={() => handlePresetClick(index)}
                  className={`w-full rounded-2xl px-4 py-3 text-left text-sm transition duration-200 ${
                    index === activeIndex
                      ? 'soft-block-strong text-white'
                      : 'soft-block text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {preset.question}
                </button>
              ))}
            </div>
          </div>

          <div className="ai-scroll flex-1 overflow-y-auto px-5 py-4">
            <div className="space-y-3">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`rounded-3xl px-4 py-3 text-sm leading-7 ${
                    message.role === 'user'
                      ? 'ml-10 soft-block-strong text-white'
                      : 'mr-10 soft-block text-slate-200'
                  }`}
                >
                  <div className="mb-1 text-[11px] uppercase tracking-[0.28em] text-sky-300">
                    {message.role === 'user' ? '你的问题' : '智能回答'}
                  </div>
                  {message.content}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="soft-divider border-t px-5 py-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleVoiceEntry}
                className={`rounded-2xl p-3 transition duration-200 ${
                  voiceMode
                    ? 'soft-block-strong text-sky-200'
                    : 'soft-block text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
                title="语音输入入口（演示模式）"
              >
                <MicrophoneIcon className="h-5 w-5" />
              </button>

              <input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="请输入问题，例如：为什么建议计划停电检修？"
                className="soft-block flex-1 rounded-2xl px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:shadow-[0_0_0_1px_rgba(56,189,248,0.24)]"
              />

              <button
                type="submit"
                className="rounded-2xl bg-sky-400 p-3 text-slate-950 transition hover:bg-sky-300"
                title="发送问题"
              >
                <PaperAirplaneIcon className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              当前为演示模式：可使用输入框提问、点击常见问题，或点击语音按钮查看语音入口演示。
            </div>
          </form>
        </aside>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="panel-surface fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full px-5 py-3 text-sm font-medium text-white"
      >
        <SparklesIcon className="h-5 w-5 text-sky-300" />
        AI 问答
      </button>
    </>
  );
}
