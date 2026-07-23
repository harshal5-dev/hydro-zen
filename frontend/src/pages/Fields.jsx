import { Link } from "react-router-dom"
import {
  IconChartDots,
  IconLeaf,
  IconSeeding,
  IconFlower,
  IconBasket,
  IconCircleCheck,
  IconCircleX,
  IconCircleOff,
  IconArrowsMoveVertical,
  IconPlant,
  IconFilter,
  IconX,
} from "@tabler/icons-react"
import { fields, farms } from "@/data/mock"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/effects"
import { useState } from "react"

const statusMeta = {
  seeding: { icon: IconSeeding, label: "Seeding", color: "sky", bg: "bg-sky-500/10", text: "text-sky-600 dark:text-sky-400" },
  growing: { icon: IconLeaf, label: "Growing", color: "emerald", bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400" },
  flowering: { icon: IconFlower, label: "Flowering", color: "violet", bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400" },
  harvested: { icon: IconBasket, label: "Harvested", color: "amber", bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400" },
  completed: { icon: IconCircleCheck, label: "Completed", color: "emerald", bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400" },
  failed: { icon: IconCircleX, label: "Failed", color: "red", bg: "bg-red-500/10", text: "text-red-600 dark:text-red-400" },
}

const filters = ["all", "seeding", "growing", "flowering", "harvested", "inactive"]

function FieldCard({ field, delay = 0 }) {
  const farm = farms.find((f) => f.id === field.farmId)
  const status = field.status ? statusMeta[field.status] : null
  const StatusIcon = status?.icon

  return (
    <Reveal delay={delay} duration={400} changeKey={field.id}>
      <Link
        to={`/farms/${field.farmId}`}
        className="glass-card flex items-start gap-3 rounded-xl p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/30 hover:shadow-md hover:shadow-emerald-500/10"
      >
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-xl",
          status ? status.bg : "bg-muted"
        )}
      >
        {status ? (
          <StatusIcon className={cn("size-4", status.text)} strokeWidth={1.75} />
        ) : (
          <IconCircleOff className="size-4 text-muted-foreground" strokeWidth={1.75} />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold">{field.name}</p>
          {status ? (
            <Badge variant={status.color} className="gap-1 text-[10px]">
              <StatusIcon className="size-3" strokeWidth={1.75} />
              {status.label}
            </Badge>
          ) : (
            <Badge variant="secondary" className="gap-1 text-[10px]">
              <IconCircleOff className="size-3" strokeWidth={1.75} />
              Inactive
            </Badge>
          )}
        </div>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {field.cropName || "No active crop"}
          {field.soilType && ` · ${field.soilType}`}
        </p>
        <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <IconPlant className="size-3" strokeWidth={1.75} />
            {farm?.name || "Unknown"}
          </span>
          <span>{field.area.toLocaleString()} sq ft</span>
        </div>
      </div>
      </Link>
    </Reveal>
  )
}

export default function Fields() {
  const [activeFilter, setActiveFilter] = useState("all")

  const filteredFields = fields.filter((field) => {
    if (activeFilter === "all") return true
    if (activeFilter === "inactive") return !field.isActive
    return field.status === activeFilter
  })

  return (
    <div className="space-y-6 sm:space-y-8">
      <Reveal duration={450}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              Fields
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Browse all growing areas across your farms.
            </p>
          </div>
          <span className="rounded-full border border-border/50 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
            {filteredFields.length}{" "}
            {filteredFields.length === 1 ? "field" : "fields"}
          </span>
        </div>
      </Reveal>

      <Reveal delay={80} duration={450}>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <IconFilter
            className="size-4 shrink-0 text-muted-foreground"
            strokeWidth={1.75}
          />
          {filters.map((f) => {
            const filterMeta =
              f !== "all" && f !== "inactive" ? statusMeta[f] : null
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-medium transition-all duration-200",
                  activeFilter === f
                    ? "bg-emerald-500/15 text-emerald-600 shadow-sm ring-1 ring-inset ring-emerald-500/20 dark:text-emerald-400"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                {filterMeta && (
                  <filterMeta.icon className="size-3.5" strokeWidth={1.75} />
                )}
                {f === "inactive" && (
                  <IconCircleOff className="size-3.5" strokeWidth={1.75} />
                )}
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            )
          })}
          {activeFilter !== "all" && (
            <button
              onClick={() => setActiveFilter("all")}
              className="flex shrink-0 items-center gap-1 rounded-xl px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <IconX className="size-3.5" strokeWidth={1.75} />
              Clear
            </button>
          )}
        </div>
      </Reveal>

      {/* Mobile: cards (staggered, re-animate on filter change). */}
      <div className="block sm:hidden">
        <div key={`m-${activeFilter}`} className="space-y-2">
          {filteredFields.length > 0 ? (
            filteredFields.map((field, i) => (
              <FieldCard key={field.id} field={field} delay={i * 60} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <IconChartDots
                className="size-10 text-muted-foreground/30"
                strokeWidth={1.5}
              />
              <p className="mt-3 text-sm text-muted-foreground">
                No fields match this filter.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Desktop: table (glassed, staggered rows). */}
      <div className="hidden sm:block">
        <div className="glass-card overflow-hidden rounded-2xl">
          <div className="flex items-center gap-4 border-b border-border/40 px-5 py-3 text-xs font-medium text-muted-foreground">
            <div className="flex-1">Field</div>
            <div className="w-28">Farm</div>
            <div className="w-20 text-right">Area</div>
            <div className="w-28">Status</div>
            <div className="w-8" />
          </div>

          <div key={`d-${activeFilter}`} className="divide-y divide-border/50">
            {filteredFields.length > 0 ? (
              filteredFields.map((field, i) => {
                const farm = farms.find((f) => f.id === field.farmId)
                const status = field.status ? statusMeta[field.status] : null
                const StatusIcon = status?.icon

                return (
                  <Reveal
                    key={field.id}
                    delay={i * 50}
                    duration={350}
                    changeKey={field.id}
                  >
                    <div className="group flex items-center gap-4 px-5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted/30 hover:shadow-sm">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110",
                            status ? status.bg : "bg-muted"
                          )}
                        >
                          {status ? (
                            <StatusIcon
                              className={cn("size-4", status.text)}
                              strokeWidth={1.75}
                            />
                          ) : (
                            <IconCircleOff
                              className="size-4 text-muted-foreground"
                              strokeWidth={1.75}
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {field.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {field.cropName || "No active crop"}
                            {field.soilType && ` · ${field.soilType}`}
                          </p>
                        </div>
                      </div>
                      <div className="flex w-28 items-center gap-1.5 text-sm min-w-0">
                        <IconPlant
                          className="size-3.5 shrink-0 text-muted-foreground"
                          strokeWidth={1.75}
                        />
                        <Link
                          to={`/farms/${field.farmId}`}
                          className="truncate text-muted-foreground transition-colors hover:text-emerald-500"
                        >
                          {farm?.name || "Unknown"}
                        </Link>
                      </div>
                      <div className="w-20 text-right text-sm tabular-nums">
                        {field.area.toLocaleString()}
                        <span className="ml-1 text-xs text-muted-foreground">
                          sq ft
                        </span>
                      </div>
                      <div className="w-28">
                        {status ? (
                          <Badge variant={status.color} className="gap-1">
                            <StatusIcon className="size-3" strokeWidth={1.75} />
                            {status.label}
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="gap-1">
                            <IconCircleOff
                              className="size-3"
                              strokeWidth={1.75}
                            />
                            Inactive
                          </Badge>
                        )}
                      </div>
                      <div className="flex w-8 justify-end">
                        <Link
                          to={`/farms/${field.farmId}`}
                          className="rounded-lg p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        >
                          <IconArrowsMoveVertical
                            className="size-4"
                            strokeWidth={1.75}
                          />
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                )
              })
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <IconChartDots
                  className="size-10 text-muted-foreground/30"
                  strokeWidth={1.5}
                />
                <p className="mt-3 text-sm text-muted-foreground">
                  No fields match this filter.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
