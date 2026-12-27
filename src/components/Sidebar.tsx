
import {
  LayoutDashboard,
  CalendarDays,
  Timer,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
  Zap,
  X 
} from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
type Props = {
  onToggleSidebar:Dispatch<SetStateAction<boolean>>
}
const Sidebar = ({onToggleSidebar}:Props) => {
  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Schedule",
      icon: CalendarDays,
    },
    {
      label: "Focus Session",
      icon: Timer,
    },
    {
      label: "Progress",
      icon: ChartNoAxesCombined,
    },
    {
      label: "Settings",
      icon: Settings,
    },
  ];

  return (
      <aside
        className="
          relative flex w-full min-h-full
          shrink-0 flex-col
          bg-sidebar border-r border-border
          p-4 gap-6
        "
      >
      {/* Brand */}
      <button
        type="button"
        aria-label="Close navigation"
        className="
          dg-icon-btn
          absolute top-4 right-3
          z-10 md:hidden
          bg-elevated
          border border-border
          hover:text-danger
          hover:border-danger/30
        "
      >
        <X
          size={22}
          strokeWidth={1.8}
          onClick={()=>onToggleSidebar(false)}
        />
      </button>
      <div className="flex items-center gap-3 pr-12 md:hidden">
        <div
          className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-xl
            bg-primary/10 text-primary
            border border-primary/20
          "
        >
          <ShieldCheck size={24} strokeWidth={1.8} />
        </div>

        <div>
          <h2 className="font-display text-sm font-bold tracking-tight">
            Discipline<span className="text-primary">Guard</span>
          </h2>

          <p className="text-[10px] text-muted">
            Personal workspace
          </p>
        </div>
      </div>
      <div className="dg-divider md:hidden" />
      {/* Navigation */}

      <nav aria-label="Main navigation">
        <p className="dg-label mb-3 px-3">
          Workspace
        </p>

        <ul className="space-y-2">
          {menuItems.map(({ label, icon: Icon }) => (
            <li key={label}>
              <button
                type="button"
                className={`
                  dg-nav-item w-full text-left
                  ${label === "Dashboard" ? "dg-nav-active" : ""}
                `}
              >
                <Icon
                  size={20}
                  strokeWidth={1.8}
                  className="shrink-0"
                />

                <span className="flex-1">
                  {label}
                </span>

                {label === "Dashboard" && (
                  <span
                    className="
                      h-5 w-0.75
                      rounded-full bg-primary
                    "
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Bottom section */}

      <div className="mt-auto space-y-4">

        {/* Motivation card */}

        <div className="dg-card relative overflow-hidden p-4">
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-10 -top-10
              size-28 rounded-full
              bg-primary/10 blur-3xl
            "
          />

          <Zap
            size={24}
            className="mb-3 text-primary"
            strokeWidth={1.8}
          />

          <h3 className="dg-card-title text-sm">
            Become unstoppable.
          </h3>

          <p className="dg-description mt-2 text-xs">
            Small steps. Every day.
            No excuses.
          </p>

          <div className="dg-divider my-4" />

          <p className="text-xs font-medium text-primary">
            Trust the process.
          </p>
        </div>

        <div className="dg-divider" />

        {/* Version */}

        <div className="flex items-center gap-2 px-2">
          <span className="size-2 rounded-full bg-success" />

          <p className="text-[11px] text-muted">
            DisciplineGuard v1.0
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
