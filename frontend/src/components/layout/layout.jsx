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
            ? "bg-emerald-500/10 text-emerald-600 shadow-sm shadow-emerald-500/5 dark:text-emerald-400"
            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
        )
      }
    >
      <Icon
        className={cn(
          "shrink-0 transition-all duration-200",
          collapsed ? "size-[19px]" : "size-[18px]",
          !collapsed && "opacity-70 group-hover:opacity-100",
          collapsed && "group-hover:scale-110"
        )}
        strokeWidth={1.75}
      />
      {!collapsed && <span className="truncate">{item.label}</span>}
    </NavLink>
  );
}

function BrandLogo({ collapsed }) {
  return (
    <div
      className={cn(
        "flex h-14 items-center gap-3 overflow-hidden transition-all duration-300",
        collapsed ? "justify-center px-2" : "px-4"
      )}
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-sm shadow-emerald-500/20">
        <IconDroplet className="size-4 text-white" strokeWidth={2.5} />
      </div>
      {!collapsed && (
        <span className="truncate text-base font-semibold tracking-tight">
          HydroZen
        </span>
      )}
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
          "fixed inset-0 z-40 bg-black/25 backdrop-blur-sm transition-all duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-border/40 bg-card/95 shadow-2xl backdrop-blur-xl transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-14 items-center justify-between pr-3">
          <BrandLogo collapsed={false} />
          <button
            onClick={onClose}
            className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <IconX className="size-4" strokeWidth={2} />
          </button>
        </div>
        <Separator />
        <nav className="flex flex-1 flex-col gap-1 p-2">
          {navItems.map((item, i) => (
            <div
              key={item.href}
              className="animate-in fade-in slide-in-from-left-3"
              style={{
                animationDelay: `${i * 50}ms`,
                animationFillMode: "both",
              }}
            >
              <NavItem item={item} collapsed={false} />
            </div>
          ))}
        </nav>
        <Separator />
        <div className="p-3">
          <div className="rounded-xl bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 p-3 ring-1 ring-emerald-500/10">
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              HydroZen v1.0
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
              Smart hydroponics farm management for modern growers.
            </p>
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
        "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-border/40 bg-card/80 backdrop-blur-xl transition-all duration-300 lg:flex",
        collapsed ? "w-[68px]" : "w-[240px]"
      )}
    >
      <BrandLogo collapsed={collapsed} />
      <Separator />
      <nav className="flex flex-1 flex-col gap-1 p-2">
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
      <Separator />
      <div className="p-2">
        <button
          onClick={onToggle}
          className="group flex h-9 w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-muted-foreground transition-all duration-200 hover:bg-muted/60 hover:text-foreground"
        >
          {collapsed ? (
            <IconChevronRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          ) : (
            <>
              <IconChevronLeft
                className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={1.75}
              />
              Collapse
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

function BackgroundDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -top-40 -right-40 size-[500px] rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 size-[500px] rounded-full bg-emerald-600/3 blur-3xl" />
      <div className="absolute top-1/2 left-1/2 size-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400/3 blur-3xl" />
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
          collapsed ? "lg:ml-17" : "lg:ml-60"
        )}
      >
        <Header onMenuClick={() => setMobileOpen(true)} />
        <div className="mx-auto w-full px-5 py-5 sm:px-8 sm:py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
