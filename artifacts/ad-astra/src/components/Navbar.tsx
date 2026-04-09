import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Home, Zap } from "lucide-react";
import { useTheme } from "next-themes";

export default function Navbar({ showHomeButton = false }: { showHomeButton?: boolean }) {
  const { theme, setTheme } = useTheme();

  return (
    <header className="border-b border-border bg-card/80 backdrop-blur-sm px-6 py-3 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
              <Zap className="w-4 h-4" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-base tracking-tight text-foreground">Ad Astra</span>
              <span className="text-[10px] text-muted-foreground leading-none">Ad Insight Assistant</span>
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          {showHomeButton && (
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <Home className="w-4 h-4" />
                <span className="hidden sm:inline">Home</span>
              </Button>
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            <Sun className="w-4 h-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute w-4 h-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>
      </div>
    </header>
  );
}
