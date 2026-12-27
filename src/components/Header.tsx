
import {
  ShieldCheck,
  Flame,
  Sun,
  Bell,
  Menu
} from "lucide-react";
import useTheme from "../features/useTheme";

type HeaderProps = {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
};
function Header({isSidebarOpen,onToggleSidebar}:HeaderProps) {
  const {toggleTheme} = useTheme();
  return (
    <header
      className="
        dg-header
        sticky top-0 z-40
        flex items-center justify-between
        gap-3
        border-b border-border
        bg-sidebar/95 backdrop-blur-xl
        px-4 md:px-8
      "
      
    >
      <button
        type="button"
        className="dg-icon-btn md:hidden shrink-0"
        aria-label="Open navigation"
        aria-expanded={isSidebarOpen}
        onClick={onToggleSidebar}
      >
        <Menu size={24} strokeWidth={1.8} />
      </button>
      {/* Brand identity */}
      <div className="flex min-w-0 items-center gap-3">

        <div
          className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-xl
            border border-primary/20
            bg-primary/10
            text-primary
            shadow-brand
            md:size-11
          "
        >
          <ShieldCheck size={25} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <h1
            className="
              font-display
              text-base md:text-xl
              font-bold tracking-tight
              whitespace-nowrap
            "
          >
            Discipline
            <span className="text-primary">Guard</span>
          </h1>

          <p className="hidden text-xs text-muted sm:block">
            Master your time. Master yourself.
          </p>

          <p className="text-[10px] text-muted sm:hidden">
            Master your time.
          </p>
        </div>

      </div>

      {/* Header actions */}
      <div className="flex shrink-0 items-center gap-1 md:gap-4">

        {/* Streak */}
        <div className="hidden items-center gap-2 md:flex">
          <Flame
            size={23}
            className="text-warning"
            strokeWidth={1.8}
          />

          <div>
            <p className="text-sm font-semibold">
              7 days
            </p>

            <p className="text-[10px] text-muted">
              Current streak
            </p>
          </div>
        </div>

        <div className="hidden h-8 w-px bg-border md:block" />

        {/* Theme control */}
        <button
          type="button"
          aria-label="Change theme"
          className="dg-icon-btn hidden md:inline-flex"
          onClick={()=>toggleTheme()}
        >
          <Sun size={20} strokeWidth={1.8} />
        </button>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="dg-icon-btn relative"
        >
          <Bell size={20} strokeWidth={1.8} />

          <span
            className="
              absolute right-2.5 top-2
              size-2 rounded-full
              bg-primary
              ring-2 ring-sidebar
            "
          />
        </button>

        {/* Profile */}
        <button
          type="button"
          aria-label="User profile"
          className="dg-profile-button"
        >
          <span className="dg-avatar">SG</span>
        </button>

      </div>
    </header>
  );
}

export default Header;
