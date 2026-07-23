import {
  IconPlant,
  IconChartDots,
  IconArrowsMoveVertical,
  IconDroplet,
  IconChecklist,
  IconLeaf,
  IconFlower,
  IconBasket,
  IconActivity,
  IconTrendingUp,
} from "@tabler/icons-react"
import { stats, recentActivity } from "@/data/mock"
import { cn } from "@/lib/utils"

function StatCard({ icon: Icon, label, value, subtitle, colorClass }) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5"
      )}
    >
      <div
        className={cn(
          "absolute -right-6 -top-6 size-24 rounded-full opacity-[0.07] transition-all duration-500 group-hover:scale-150 group-hover:opacity-[0.12]",
          colorClass
        )}
      />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-1 font-heading text-3xl font-semibold tracking-tight">{value}</p>
          {subtitle && (
            <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-xl",
            colorClass,
            "bg-current/10"
          )}
        >
          <Icon className={cn("size-5", "text-current/80")} strokeWidth={1.75} />
        </div>
      </div>
    </div>
  )
}

function ActivityItem({ activity }) {
  const iconMap = {
    harvest: { Icon: IconBasket, color: "text-amber-500", bg: "bg-amber-500/10" },
    plant: { Icon: IconLeaf, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    ph: { Icon: IconDroplet, color: "text-sky-500", bg: "bg-sky-500/10" },
    status: { Icon: IconFlower, color: "text-violet-500", bg: "bg-violet-500/10" },
  }
  const { Icon, color, bg } = iconMap[activity.type] || iconMap.status

  return (
    <div className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted/50">
      <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg", bg)}>
        <Icon className={cn("size-4", color)} strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{activity.message}</p>
        <p className="text-xs text-muted-foreground">
          {activity.farm} &middot; {activity.time}
        </p>
      </div>
    </div>
  )
}

function MiniProgressBar({ label, value, max, color }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 text-xs text-muted-foreground">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all duration-700", color)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-8 text-right text-xs font-medium tabular-nums">{value}</span>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome back to your farm overview.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={IconPlant}
          label="Total Farms"
          value={stats.totalFarms}
          subtitle={`${stats.activeFarms} active`}
          colorClass="text-emerald-500"
        />
        <StatCard
          icon={IconChartDots}
          label="Active Fields"
          value={stats.activeFields}
          subtitle={`out of ${stats.totalFields} total`}
          colorClass="text-sky-500"
        />
        <StatCard
          icon={IconArrowsMoveVertical}
          label="Total Area"
          value={`${(stats.totalArea / 1000).toFixed(1)}k`}
          subtitle="sq ft across all farms"
          colorClass="text-amber-500"
        />
        <StatCard
          icon={IconChecklist}
          label="Crops Growing"
          value={stats.cropsInProgress}
          subtitle={`${stats.harvestedThisMonth} harvested this month`}
          colorClass="text-violet-500"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border/50 bg-card p-6">
            <div className="flex items-center gap-2">
              <IconTrendingUp className="size-5 text-emerald-500" strokeWidth={1.75} />
              <h2 className="font-heading text-base font-semibold">Farm Health Overview</h2>
            </div>
            <div className="mt-6 space-y-4">
              <MiniProgressBar label="pH Level" value={stats.averagePh} max={8} color="bg-emerald-500" />
              <MiniProgressBar label="EC (mS/cm)" value={stats.averageEc} max={3} color="bg-sky-500" />
              <MiniProgressBar label="Active Crops" value={stats.cropsInProgress} max={12} color="bg-amber-500" />
              <MiniProgressBar label="Harvests" value={stats.harvestedThisMonth} max={10} color="bg-violet-500" />
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-2xl border border-border/50 bg-card p-6">
            <div className="flex items-center gap-2">
              <IconActivity className="size-5 text-emerald-500" strokeWidth={1.75} />
              <h2 className="font-heading text-base font-semibold">Recent Activity</h2>
            </div>
            <div className="mt-4 -mx-3 space-y-0.5">
              {recentActivity.map((a) => (
                <ActivityItem key={a.id} activity={a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
