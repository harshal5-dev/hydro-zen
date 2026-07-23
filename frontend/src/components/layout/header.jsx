import {
  IconSun,
  IconMoon,
  IconDeviceDesktop,
  IconUser,
  IconSettings,
  IconLogout,
  IconChevronDown,
  IconBrandGithub,
  IconMenu2,
} from "@tabler/icons-react"
import { useTheme } from "@/theme"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Separator } from "@/components/ui/separator"

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const options = [
    { value: "light", icon: IconSun, label: "Light" },
    { value: "system", icon: IconDeviceDesktop, label: "System" },
    { value: "dark", icon: IconMoon, label: "Dark" },
  ]

  return (
    <div className="flex items-center rounded-xl bg-muted/60 p-0.5">
      {options.map(({ value, icon: Icon, label }) => (
        <button
          key={value}
          onClick={() => setTheme(value)}
          title={`Switch to ${label} theme`}
          className={cn(
            "flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200",
            theme === value
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
          aria-label={`Switch to ${label} theme`}
        >
          <Icon className="size-3.5" strokeWidth={1.75} />
        </button>
      ))}
    </div>
  )
}

function UserMenu() {
  const user = {
    name: "Shraddha Harshal",
    email: "shraddha@hydrozen.app",
    role: "Farm Owner",
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  return (
    <Popover>
      <PopoverTrigger
        render={
          <button className="group flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-2 transition-all duration-200 hover:bg-muted/60" />
        }
      >
        <Avatar size="sm">
          <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-[10px] font-bold text-white">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="hidden text-left sm:block">
          <p className="text-xs font-semibold leading-tight tracking-tight">
            {user.name}
          </p>
          <p className="text-[11px] leading-tight text-muted-foreground">
            {user.role}
          </p>
        </div>
        <IconChevronDown
          className="hidden size-3.5 text-muted-foreground transition-transform duration-200 group-data-[popup-open]:rotate-180 sm:block"
          strokeWidth={1.75}
        />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-60 overflow-hidden p-0"
      >
        <div className="flex items-center gap-3 px-3 py-3">
          <Avatar size="lg">
            <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-sm font-bold text-white">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold tracking-tight">
              {user.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>

        <Separator />

        <div className="p-1.5">
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-foreground/80 transition-all hover:bg-muted hover:text-foreground">
            <IconUser className="size-4 text-muted-foreground" strokeWidth={1.75} />
            Profile
          </button>
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-foreground/80 transition-all hover:bg-muted hover:text-foreground">
            <IconSettings className="size-4 text-muted-foreground" strokeWidth={1.75} />
            Settings
          </button>
        </div>

        <Separator />

        <div className="p-1.5">
          <button className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-red-500/80 transition-all hover:bg-red-500/10 hover:text-red-500">
            <IconLogout className="size-4" strokeWidth={2} />
            Sign out
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-border/40 px-3 py-1.5">
          <span className="text-[10px] text-muted-foreground/50">HydroZen v1.0</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground/30 transition-colors hover:text-muted-foreground"
          >
            <IconBrandGithub className="size-3" strokeWidth={1.75} />
          </a>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border/40 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-2">
        <button
          onClick={onMenuClick}
          className="flex size-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground lg:hidden"
          aria-label="Open menu"
        >
          <IconMenu2 className="size-4" strokeWidth={2} />
        </button>
        <span className="hidden text-sm font-medium text-muted-foreground md:block">
          Good morning,
        </span>
        <span className="hidden text-sm font-semibold md:block">Shraddha</span>
      </div>

      <div className="flex items-center gap-3">
        <ThemeSwitcher />
        <UserMenu />
      </div>
    </header>
  )
}
