import SideNav from '@/app/ui/dashboard/sidenav';
import AiAssistant from '@/app/ui/shared/ai-assistant';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="platform-shell min-h-screen md:flex">
      <div className="w-full shrink-0 md:min-h-screen md:w-[320px] xl:w-[336px]">
        <SideNav />
      </div>
      <div className="min-h-screen flex-1 px-4 py-5 md:px-7 md:py-8 xl:px-8">
        {children}
      </div>
      <AiAssistant />
    </div>
  );
}
