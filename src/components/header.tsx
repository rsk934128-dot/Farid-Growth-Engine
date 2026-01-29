import { SidebarTrigger } from "@/components/ui/sidebar";
import { Sparkles } from "lucide-react";

type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <div className="flex items-center gap-2">
        <div className="md:hidden">
            <SidebarTrigger />
        </div>
        <Sparkles className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      </div>
    </header>
  );
}
