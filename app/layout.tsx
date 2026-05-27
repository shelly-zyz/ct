import '@/app/ui/global.css';
import { inter, notoSansSc } from '@/app/ui/fonts';

export const metadata = {
  title: '油浸式 CT 智能运维平台',
  description: '油浸式 CT 运维监测、信号分析、状态推演与决策支持演示平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.className} ${notoSansSc.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
