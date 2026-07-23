import { useState, useEffect, useCallback } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  IconLayoutDashboard,
  IconPlant,
  IconChartDots,
  IconMenu2,
  IconX,
  IconChevronLeft,
  IconChevronRight,
  IconDroplet,
  IconTractor,
  IconSeedling,
  IconLeaf,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import Header from "@/components/layout/header";

const navItems = [
  { label: "Dashboard", href: "/", icon: IconLayoutDashboard },
  { label: "Farms", href: "/farms", icon: IconPlant },
  { label: "Fields", href: "/fields", icon: IconChartDots },
];

function NavItem({ item, collapsed }) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.href}
      viewTransition
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200",
          collapsed ? "h-9 w-9 justify-center" : "px-3 py-2",
          isActive
            ? "text-primary-foreground"
            : "text-sidebar-accent-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )
      }
    >
      {({ isActive }) => (
        <>
          {/* Active pill — solid farm-green with depth. */}
          {isActive && (
            <span className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-leaf to-sage-deep shadow-md shadow-leaf/30" />
          )}
          <Icon
            className={cn(
              "shrink-0 transition-all duration-200",
              collapsed ? "size-[19px]" : "size-[18px]",
              !isActive && "opacity-80 group-hover:opacity-100",
              collapsed && "group-hover:scale-110"
            )}
            strokeWidth={1.85}
          />
          {!collapsed && <span className="truncate">{item.label}</span>}
        </>
      )}
    </NavLink>
  );
}

function BrandLogo({ collapsed }) {
  return (
    <div
      className={cn(
        "flex h-16 items-center gap-3 overflow-hidden transition-all duration-300",
        collapsed ? "justify-center px-2" : "px-4"
      )}
    >
      <div className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-leaf to-sage-deep shadow-md shadow-leaf/40">
        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/25" />
        <IconSeedling className="size-5 text-white" strokeWidth={2.1} />
      </div>
      {!collapsed && (
        <div className="leading-tight">
          <span className="block text-base font-bold tracking-tight">
            HydroZen
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-sidebar-accent-foreground/50">
            Farm OS
          </span>
        </div>
      )}
    </div>
  );
}

/** Compact "your harvest" stat panel shown at the bottom of the sidebar. */
function HarvestPanel({ collapsed }) {
  if (collapsed) {
    return (
      <Tooltip>
        <TooltipTrigger render={<span />}>
          <div className="flex aspect-square w-full flex-col items-center justify-center rounded-xl bg-leaf/15 ring-1 ring-inset ring-leaf/20">
            <IconLeaf className="size-5 text-leaf" strokeWidth={1.85} />
            <span className="mt-1 text-xs font-bold text-leaf">8</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="right">8 crops growing</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-leaf/15 via-sage/10 to-transparent p-3.5 ring-1 ring-inset ring-leaf/20">
      {/* decorative sprout */}
      <IconSeedling
        className="absolute -right-2 -top-2 size-14 text-leaf/15"
        strokeWidth={1.4}
      />
      <div className="relative">
        <div className="flex items-center gap-1.5">
          <IconLeaf className="size-3.5 text-leaf" strokeWidth={2} />
          <span className="text-[10px] font-bold uppercase tracking-wider text-leaf">
            Growing now
          </span>
        </div>
        <p className="mt-1.5 text-2xl font-bold tracking-tight text-foreground">
          8 <span className="text-sm font-medium text-muted-foreground">crops</span>
        </p>
        <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground">
          <IconTractor className="size-3" strokeWidth={1.85} />
          3 ready to harvest
        </div>
      </div>
    </div>
  );
}

function MobileSidebar({ open, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-40 bg-soil/40 backdrop-blur-sm transition-all duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-sidebar shadow-2xl transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="pattern-contour absolute inset-0 opacity-40" />
        <div className="relative flex flex-1 flex-col">
          <div className="flex h-16 items-center justify-between pr-3">
            <BrandLogo collapsed={false} />
            <button
              onClick={onClose}
              className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <IconX className="size-4" strokeWidth={2} />
            </button>
          </div>
          <Separator />
          <nav className="flex flex-1 flex-col gap-1 p-3">
            <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
              Menu
            </p>
            {navItems.map((item) => (
              <NavItem key={item.href} item={item} collapsed={false} />
            ))}
          </nav>
          <div className="p-3">
            <HarvestPanel collapsed={false} />
          </div>
        </div>
      </aside>
    </>
  );
}

function DesktopSidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 hidden flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 lg:flex",
        collapsed ? "w-[76px]" : "w-[260px]"
      )}
    >
      <div className="pattern-contour absolute inset-0 opacity-30" />
      <div className="relative flex flex-1 flex-col">
        <BrandLogo collapsed={collapsed} />
        <Separator />
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {!collapsed && (
            <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
              Menu
            </p>
          )}
          {navItems.map((item) =>
            collapsed ? (
              <Tooltip key={item.href}>
                <TooltipTrigger render={<span />}>
                  <NavItem item={item} collapsed />
                </TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            ) : (
              <NavItem key={item.href} item={item} collapsed={false} />
            )
          )}
        </nav>

        <div className="p-3">
          <HarvestPanel collapsed={collapsed} />
        </div>

        <div className="border-t border-sidebar-border/60 p-2">
          <button
            onClick={onToggle}
            className="group flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-muted-foreground transition-all duration-200 hover:bg-sidebar-accent hover:text-foreground"
          >
            {collapsed ? (
              <IconChevronRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.85}
              />
            ) : (
              <>
                <IconChevronLeft
                  className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={1.85}
                />
                Collapse
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}

function BackgroundDecor() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft sage glow — top right (sunlight on a field) */}
      <div className="animate-glow-pulse absolute -right-40 -top-48 size-[600px] rounded-full bg-sage/10 blur-[100px] dark:bg-sage/12" />
      {/* Clay/warm tint — bottom left */}
      <div className="animate-glow-pulse absolute -bottom-48 -left-44 size-[560px] rounded-full bg-clay/8 blur-[100px] dark:bg-clay-deep/10 [animation-delay:1.2s]" />
      {/* Sky tint near center */}
      <div className="absolute right-1/4 bottom-1/4 size-[380px] rounded-full bg-sky-warm/8 blur-[90px] dark:bg-sky-warm/6" />
    </div>
  );
}

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleKeyDown = useCallback((e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "b") {
      e.preventDefault();
      setCollapsed((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="relative flex min-h-svh bg-background">
      <BackgroundDecor />
      <DesktopSidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(!collapsed)}
      />
      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main
        className={cn(
          "relative flex flex-1 flex-col transition-all duration-300",
          collapsed ? "lg:ml-19" : "lg:ml-65"
        )}
      >
        <Header onMenuClick={() => setMobileOpen(true)} />
        <div className="w-full px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
