'use client';

import {
  CpuChipIcon,
  DocumentTextIcon,
  HomeIcon,
  SignalIcon,
  SparklesIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { navItems } from '@/app/lib/ct-data';

const icons = [
  HomeIcon,
  CpuChipIcon,
  SignalIcon,
  SparklesIcon,
  WrenchScrewdriverIcon,
  DocumentTextIcon,
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-2">
      {navItems.map((item, index) => {
        const Icon = icons[index] ?? HomeIcon;
        const active = pathname === item.href;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={clsx(
              'nav-rail-item px-4 py-3.5',
              active && 'nav-rail-item-active',
            )}
          >
            <div className="relative z-10 flex items-start gap-3">
              <div
                className={clsx(
                  'nav-rail-icon rounded-xl p-2.5',
                  active ? 'text-sky-200' : 'text-slate-300',
                )}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className={clsx('text-sm font-semibold transition-colors', active ? 'text-white' : 'text-slate-200')}>
                  {item.name}
                </div>
                <div className={clsx('mt-1 text-xs leading-5 transition-colors', active ? 'text-sky-100/70' : 'text-slate-400')}>
                  {item.description}
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
