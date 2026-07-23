import { useParams, Link } from "react-router-dom"
import {
  IconArrowLeft,
  IconPlant,
  IconMapPin,
  IconArrowsMoveVertical,
  IconChartDots,
  IconDroplet,
  IconSun,
  IconBuildingWarehouse,
  IconArrowsExchange,
  IconBuilding,
  IconLeaf,
  IconSeeding,
  IconFlower,
  IconBasket,
  IconCircleCheck,
  IconCircleX,
  IconCircleOff,
  IconChevronRight,
} from "@tabler/icons-react"
import { farms, fields } from "@/data/mock"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Reveal, AnimatedCounter } from "@/components/effects"

const typeMeta = {
  outdoor: {
    icon: IconSun,
    color: "amber",
    bg: "bg-amber-500/10",
    text: "text-amber-600 dark:text-amber-400",
  },
  greenhouse: {
    icon: IconBuildingWarehouse,
    color: "emerald",
    bg: "bg-emerald-500/10",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  mixed: {
    icon: IconArrowsExchange,
    color: "violet",
    bg: "bg-violet-500/10",
    text: "text-violet-600 dark:text-violet-400",
  },
  indoor: {
    icon: IconBuilding,
    color: "sky",
    bg: "bg-sky-500/10",
    text: "text-sky-600 dark:text-sky-400",
  },
}

const statusMeta = {
  seeding: { icon: IconSeeding, label: "Seeding", color: "sky", bg: "bg-sky-500/10", text: "text-sky-600 dark:text-sky-400" },
  growing: { icon: IconLeaf, label: "Growing", color: "emerald", bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400" },
  flowering: { icon: IconFlower, label: "Flowering", color: "violet", bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400" },
  harvested: { icon: IconBasket, label: "Harvested", color: "amber", bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400" },
  completed: { icon: IconCircleCheck, label: "Completed", color: "emerald", bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400" },
  failed: { icon: IconCircleX, label: "Failed", color: "red", bg: "bg-red-500/10", text: "text-red-600 dark:text-red-400" },
}

function FieldRow({ field, delay = 0 }) {
  const status = field.status ? statusMeta[field.status] : null
  const StatusIcon = status?.icon

  return (
    <Reveal delay={delay} duration={400} changeKey={field.id}>
      <div className="group flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/50 hover:shadow-sm">
      <div className={cn("flex size-9 shrink-0 items-center justify-center rounded-lg", status ? status.bg : "bg-muted")}>
        {status ? (
          <StatusIcon className={cn("size-4", status.text)} strokeWidth={1.75} />
        ) : (
          <IconCircleOff className="size-4 text-muted-foreground" strokeWidth={1.75} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">{field.name}</p>
        <p className="text-xs text-muted-foreground">
          {field.cropName || "No active crop"}
          {field.soilType && ` · ${field.soilType}`}
        </p>
      </div>
      <div className="hidden sm:block">
        <span className="text-sm tabular-nums">{field.area.toLocaleString()}</span>
        <span className="ml-1 text-xs text-muted-foreground">sq ft</span>
      </div>
      <div>
        {status ? (
          <Badge variant={status.color}>
            <StatusIcon className="size-3" strokeWidth={1.75} />
            {status.label}
          </Badge>
        ) : (
          <Badge variant="secondary" className="gap-1">
            <IconCircleOff className="size-3" strokeWidth={1.75} />
            Inactive
          </Badge>
        )}
      </div>
      </div>
    </Reveal>
  )
}

export default function FarmDetail() {
  const { farmId } = useParams()
  const farm = farms.find((f) => f.id === farmId)
  const farmFields = fields.filter((f) => f.farmId === farmId)

  if (!farm) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <IconPlant
          className="size-12 text-muted-foreground/40"
          strokeWidth={1.5}
        />
        <p className="mt-4 text-muted-foreground">Farm not found.</p>
        <Link
          to="/farms"
          className="mt-2 text-sm font-medium text-emerald-500 hover:underline"
        >
          Back to Farms
        </Link>
      </div>
    )
  }

  const meta = typeMeta[farm.farmType] || typeMeta.outdoor
  const TypeIcon = meta.icon
  const activeCount = farmFields.filter((f) => f.isActive).length

  return (
    <div className="space-y-8">
      <Reveal duration={400}>
        <Link
          to="/farms"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <IconArrowLeft className="size-4" strokeWidth={1.75} />
          Back to Farms
        </Link>
      </Reveal>

      <Reveal delay={80} duration={500}>
        <div className="glass-card highlight-edge relative overflow-hidden rounded-2xl">
          <div
            className={cn(
              "absolute inset-0 bg-gradient-to-br opacity-70",
              meta.bg,
              "from-current/5 to-transparent"
            )}
          />
          <div className="relative p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={cn(
                    "flex size-14 items-center justify-center rounded-2xl ring-1 ring-inset ring-white/10 dark:ring-white/5",
                    meta.bg
                  )}
                >
                  <TypeIcon className={cn("size-7", meta.text)} strokeWidth={1.75} />
                </div>
                <div>
                  <h1 className="font-heading text-2xl font-semibold tracking-tight">
                    {farm.name}
                  </h1>
                  <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <IconMapPin className="size-3.5" strokeWidth={1.75} />
                    {farm.location}
                    <span className="text-border">|</span>
                    <Badge variant={meta.color}>{farm.farmType}</Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2.5 rounded-xl border border-border/40 bg-background/50 px-3.5 py-2 backdrop-blur-sm">
                <IconArrowsMoveVertical
                  className="size-4 text-muted-foreground"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs text-muted-foreground">Total Area</p>
                  <p className="text-sm font-semibold tabular-nums">
                    <AnimatedCounter
                      value={farm.totalArea / 1000}
                      duration={900}
                      format={(n) => `${n.toFixed(1)}k`}
                    />{" "}
                    sq ft
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-border/40 bg-background/50 px-3.5 py-2 backdrop-blur-sm">
                <IconChartDots
                  className="size-4 text-muted-foreground"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-xs text-muted-foreground">Fields</p>
                  <p className="text-sm font-semibold tabular-nums">
                    <AnimatedCounter value={farm.fieldCount} duration={800} />
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-border/40 bg-background/50 px-3.5 py-2 backdrop-blur-sm">
                <IconDroplet className="size-4 text-muted-foreground" strokeWidth={1.5} />
                <div>
                  <p className="text-xs text-muted-foreground">Active</p>
                  <p className="text-sm font-semibold tabular-nums">
                    <AnimatedCounter value={activeCount} duration={800} /> of{" "}
                    {farmFields.length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {farm.notes && (
            <>
              <Separator />
              <div className="relative px-6 py-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {farm.notes}
                </p>
              </div>
            </>
          )}
        </div>
      </Reveal>

      <div>
        <Reveal delay={160} duration={400}>
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-semibold">Fields</h2>
            <Link
              to="/fields"
              className="flex items-center gap-1 text-sm font-medium text-emerald-500 transition-colors hover:text-emerald-600"
            >
              View all fields
              <IconChevronRight className="size-4" strokeWidth={1.75} />
            </Link>
          </div>
        </Reveal>
        <div
          key={farmId}
          className="glass-card mt-4 divide-y divide-border/50 overflow-hidden rounded-2xl"
        >
          {farmFields.length > 0 ? (
            farmFields.map((field, i) => (
              <FieldRow key={field.id} field={field} delay={200 + i * 70} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <IconChartDots
                className="size-10 text-muted-foreground/30"
                strokeWidth={1.5}
              />
              <p className="mt-3 text-sm text-muted-foreground">
                No fields in this farm yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
