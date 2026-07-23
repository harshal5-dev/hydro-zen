import { useState } from "react"
import { Link } from "react-router-dom"
import {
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
  IconChevronRight,
  IconInfoCircle,
  IconCoin,
  IconPlus,
  IconX,
} from "@tabler/icons-react"
import { farms, farmTypes, fields } from "@/data/mock"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import CreateFarmForm from "@/components/forms/CreateFarmForm"
import { Reveal, AnimatedCounter, FieldPlot } from "@/components/effects"

const typeMeta = {
  outdoor: {
    icon: IconSun,
    color: "amber",
    gradient: "from-amber-500/20 via-amber-400/10 to-transparent",
    bg: "bg-amber-500/10",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-500/20",
    glow: "shadow-amber-500/10",
  },
  greenhouse: {
    icon: IconBuildingWarehouse,
    color: "emerald",
    gradient: "from-emerald-500/20 via-emerald-400/10 to-transparent",
    bg: "bg-emerald-500/10",
    text: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-500/20",
    glow: "shadow-emerald-500/10",
  },
  mixed: {
    icon: IconArrowsExchange,
    color: "violet",
    gradient: "from-violet-500/20 via-violet-400/10 to-transparent",
    bg: "bg-violet-500/10",
    text: "text-violet-600 dark:text-violet-400",
    border: "border-violet-500/20",
    glow: "shadow-violet-500/10",
  },
  indoor: {
    icon: IconBuilding,
    color: "sky",
    gradient: "from-sky-500/20 via-sky-400/10 to-transparent",
    bg: "bg-sky-500/10",
    text: "text-sky-600 dark:text-sky-400",
    border: "border-sky-500/20",
    glow: "shadow-sky-500/10",
  },
}

function FarmCard({ farm, delay = 0 }) {
  const meta = typeMeta[farm.farmType] || typeMeta.outdoor
  const Icon = meta.icon
  const typeInfo = farmTypes.find((t) => t.name === farm.farmType)
  const farmFields = fields.filter((f) => f.farmId === farm.id)
  const fieldStatuses = farmFields.map((f) => f.status).filter(Boolean)

  return (
    <Reveal delay={delay} duration={450} changeKey={farm.id}>
      <Link
        to={`/farms/${farm.id}`}
        className="glass-card texture-paper highlight-edge group relative block overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-leaf/30 hover:shadow-xl hover:shadow-leaf/15"
      >
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
            meta.gradient
          )}
        />
        <div className="relative p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex size-11 items-center justify-center rounded-xl ring-1 ring-inset ring-white/10 transition-transform duration-300 group-hover:scale-105 dark:ring-white/5",
                  meta.bg
                )}
              >
                <Icon className={cn("size-5", meta.text)} strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-heading text-base font-semibold tracking-tight">
                  {farm.name}
                </h3>
                <div className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <IconMapPin className="size-3" strokeWidth={1.75} />
                  {farm.location}
                </div>
              </div>
            </div>
            <Badge variant={meta.color}>
              {typeInfo?.displayName || farm.farmType}
            </Badge>
          </div>

          <div className="mt-5 flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <IconArrowsMoveVertical className="size-4" strokeWidth={1.5} />
              <span className="font-semibold tabular-nums text-foreground">
                <AnimatedCounter
                  value={farm.totalArea / 1000}
                  duration={900}
                  format={(n) => `${n.toFixed(1)}k`}
                />
              </span>
              sq ft
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <IconChartDots className="size-4" strokeWidth={1.5} />
              <span className="font-semibold tabular-nums text-foreground">
                <AnimatedCounter value={farm.fieldCount} duration={700} />
              </span>
              fields
            </div>
          </div>

          {farm.notes && (
            <p className="mt-4 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {farm.notes}
            </p>
          )}

          {/* Mini top-down field map */}
          <div className="mt-5">
            <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">
              <span className="size-1.5 rounded-full bg-leaf/70" />
              Field plot
            </div>
            <FieldPlot statuses={fieldStatuses} cols={5} />
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-border/40 pt-4">
            <span className="text-xs text-muted-foreground">
              Created{" "}
              {new Date(farm.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-leaf transition-colors">
              View
              <IconChevronRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  )
}

function FarmTypeCard({ type, delay = 0 }) {
  const meta = typeMeta[type.name] || typeMeta.outdoor
  const Icon = meta.icon

  return (
    <Reveal delay={delay} duration={450} changeKey={type.id}>
      <Card
        className={cn(
          "glass-card highlight-edge group relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
          meta.glow
        )}
      >
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-b opacity-0 transition-opacity duration-500 group-hover:opacity-100",
            meta.gradient
          )}
        />

        <div className="relative flex flex-col items-center px-5 pb-5 pt-6 text-center">
          <div
            className={cn(
              "flex size-14 items-center justify-center rounded-2xl ring-4 ring-background transition-transform duration-300 group-hover:scale-110",
              meta.bg
            )}
          >
            <Icon className={cn("size-7", meta.text)} strokeWidth={1.5} />
          </div>

          <div className="mt-4">
            <Badge
              variant={meta.color}
              className="px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider"
            >
              {type.displayName}
            </Badge>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {type.description}
          </p>
        </div>

        <div className={cn("relative border-t px-5 py-4", meta.border)}>
          <div className="space-y-3">
            <div className="flex items-start gap-2.5">
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md",
                  meta.bg
                )}
              >
                <IconInfoCircle
                  className={cn("size-3", meta.text)}
                  strokeWidth={1.75}
                />
              </span>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {type.keyConsiderations}
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-sky-500/10">
                <IconDroplet className="size-3 text-sky-500" strokeWidth={1.75} />
              </span>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {type.idealHydroSystems}
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-md bg-amber-500/10">
                <IconCoin className="size-3 text-amber-500" strokeWidth={1.75} />
              </span>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                {type.commonSetupCosts}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </Reveal>
  )
}

export default function Farms() {
  const [view, setView] = useState("farms")
  const [showForm, setShowForm] = useState(false)

  return (
    <div className="space-y-6">
      <Reveal duration={450}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight">
              Farms
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage your growing locations and farm types.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {view === "farms" && (
              <Button
                size="sm"
                variant={showForm ? "secondary" : "default"}
                onClick={() => setShowForm(!showForm)}
                className="gap-1.5"
              >
                {showForm ? (
                  <IconX className="size-4" strokeWidth={2} />
                ) : (
                  <IconPlus className="size-4" strokeWidth={2} />
                )}
                {showForm ? "Cancel" : "New Farm"}
              </Button>
            )}
            <div className="glass flex items-center rounded-xl p-0.5">
              <button
                onClick={() => setView("farms")}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
                  view === "farms"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <IconPlant
                  className="mr-1.5 inline size-4"
                  strokeWidth={1.75}
                />
                My Farms
              </button>
              <button
                onClick={() => setView("types")}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200",
                  view === "types"
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <IconLeaf
                  className="mr-1.5 inline size-4"
                  strokeWidth={1.75}
                />
                Farm Types
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      {showForm && view === "farms" && (
        <Reveal duration={400}>
          <CreateFarmForm onClose={() => setShowForm(false)} />
        </Reveal>
      )}

      {/* Keyed on `view` so the grid re-animates when switching tabs. */}
      {view === "farms" && !showForm && (
        <div key={`farms-${view}`} className="grid gap-4 sm:grid-cols-2">
          {farms.map((farm, i) => (
            <FarmCard key={farm.id} farm={farm} delay={80 + i * 70} />
          ))}
        </div>
      )}

      {view === "types" && (
        <div
          key={`types-${view}`}
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {farmTypes.map((type, i) => (
            <FarmTypeCard key={type.id} type={type} delay={80 + i * 70} />
          ))}
        </div>
      )}
    </div>
  )
}
