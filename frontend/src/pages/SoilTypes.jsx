import { Link } from "react-router-dom"
import {
  IconArrowLeft,
  IconDroplet,
  IconFlask,
  IconLeaf,
  IconCircleCheck,
  IconAlertTriangle,
  IconShovel,
  IconGauge,
} from "@tabler/icons-react"
import { soilTypes } from "@/data/mock"
import { cn } from "@/lib/utils"
import { useMockLoading } from "@/lib/use-mock-loading"
import { Badge } from "@/components/ui/badge"
import { Reveal, SoilTypeArt, SoilTypeCardSkeleton } from "@/components/effects"

/** Per-soil visual meta keyed by soil name. */
const soilMeta = {
  sandy_loam: {
    gradient: "from-wheat/25 via-wheat/10 to-transparent",
    bg: "bg-wheat/15",
    text: "text-wheat",
  },
  clay: {
    gradient: "from-clay/25 via-clay/10 to-transparent",
    bg: "bg-clay/15",
    text: "text-clay",
  },
  silt: {
    gradient: "from-sky-warm/25 via-sky-warm/10 to-transparent",
    bg: "bg-sky-warm/15",
    text: "text-sky-warm",
  },
  loam: {
    gradient: "from-leaf/25 via-leaf/10 to-transparent",
    bg: "bg-leaf/15",
    text: "text-leaf",
  },
  chalky: {
    gradient: "from-sky-warm/20 via-sky-warm/8 to-transparent",
    bg: "bg-sky-warm/15",
    text: "text-sky-warm",
  },
  peaty: {
    gradient: "from-soil/30 via-clay-deep/10 to-transparent",
    bg: "bg-soil/15",
    text: "text-clay-deep dark:text-clay",
  },
}

/** Map a level (low/medium/high or drainage) to a color + bar width. */
const levelStyles = {
  low: { color: "bg-clay", text: "text-clay", pct: 33 },
  medium: { color: "bg-wheat", text: "text-wheat", pct: 66 },
  moderate: { color: "bg-wheat", text: "text-wheat", pct: 55 },
  high: { color: "bg-leaf", text: "text-leaf", pct: 100 },
  poor: { color: "bg-clay", text: "text-clay", pct: 25 },
  good: { color: "bg-leaf", text: "text-leaf", pct: 75 },
  excellent: { color: "bg-leaf", text: "text-leaf", pct: 100 },
}

/** A small level meter for water/nutrient retention + drainage. */
function LevelMeter({ label, value, icon: Icon }) {
  const style = levelStyles[value?.toLowerCase()] || levelStyles.medium
  return (
    <div className="rounded-lg bg-muted/40 p-2">
      <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
        {Icon && <Icon className="size-3" strokeWidth={2} />}
        {label}
      </div>
      <div className="mt-1 flex items-center gap-2">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <div
            className={cn("h-full rounded-full", style.color)}
            style={{ width: `${style.pct}%` }}
          />
        </div>
        <span className={cn("text-[11px] font-bold capitalize", style.text)}>{value}</span>
      </div>
    </div>
  )
}

function InfoBlock({ label, value, icon: Icon, chip = "bg-muted/50", text = "text-muted-foreground" }) {
  return (
    <div className="rounded-xl p-2">
      <div className="flex items-center gap-2">
        <span className={cn("flex size-6 shrink-0 items-center justify-center rounded-md", chip)}>
          <Icon className={cn("size-3.5", text)} strokeWidth={2} />
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
          {label}
        </span>
      </div>
      <p className="mt-1 pl-8 text-[12.5px] leading-relaxed text-muted-foreground">{value}</p>
    </div>
  )
}

function SoilTypeCard({ type }) {
  const meta = soilMeta[type.name] || soilMeta.loam

  return (
    <div className="glass-card texture-paper highlight-edge group relative overflow-hidden rounded-2xl py-0 transition-shadow duration-200 hover:shadow-xl">
      {/* Art banner */}
      <div className="relative h-28 overflow-hidden">
        <div className={cn("absolute inset-0 bg-gradient-to-br", meta.gradient)} />
        <SoilTypeArt variant={type.name} className="relative size-full" />
        {/* overlapping icon chip */}
        <div className={cn("absolute -bottom-5 left-5 flex size-12 items-center justify-center rounded-2xl ring-4 ring-card", meta.bg)}>
          <IconShovel className={cn("size-6", meta.text)} strokeWidth={1.7} />
        </div>
        {/* pH tag */}
        <Badge className="absolute right-3 top-3 bg-background/70 px-2.5 py-0.5 font-mono text-[10px] font-bold text-foreground backdrop-blur-sm">
          pH {type.phRange}
        </Badge>
      </div>

      <div className="px-5 pb-4 pt-8">
        <h3 className="font-heading text-lg font-bold tracking-tight">{type.displayName}</h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
          {type.description}
        </p>

        {/* Level meters */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <LevelMeter label="Water" value={type.waterRetention} icon={IconDroplet} />
          <LevelMeter label="Drainage" value={type.drainage} icon={IconGauge} />
          <LevelMeter label="Nutrients" value={type.nutrientRetention} icon={IconFlask} />
          <div className="flex flex-col justify-center rounded-lg bg-muted/40 p-2">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
              <IconDroplet className="size-3" strokeWidth={2} />
              Acidity
            </div>
            <span className="mt-1 font-mono text-[13px] font-bold text-foreground">{type.phRange}</span>
          </div>
        </div>

        {/* Text info blocks */}
        <div className="mt-4 space-y-2">
          <InfoBlock label="Best For" value={type.bestFor} icon={IconLeaf} chip="bg-leaf/15" text="text-leaf" />
          <InfoBlock label="Challenges" value={type.challenges} icon={IconAlertTriangle} chip="bg-clay/15" text="text-clay" />
          <InfoBlock label="Amendments" value={type.amendmentsNeeded} icon={IconCircleCheck} chip="bg-sky-warm/15" text="text-sky-warm" />
        </div>
      </div>
    </div>
  )
}

export default function SoilTypes() {
  const loading = useMockLoading(700)

  return (
    <div className="space-y-6">
      <Reveal duration={450}>
        <div>
          <Link
            to="/app/fields"
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <IconArrowLeft className="size-4" strokeWidth={1.75} />
            Back to Fields
          </Link>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-wheat/20 text-wheat ring-1 ring-inset ring-wheat/20">
                <IconShovel className="size-6" strokeWidth={1.7} />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold tracking-tight">Soil Types</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Understand the soils in your fields — drainage, nutrients, and what each
                  type loves to grow.
                </p>
              </div>
            </div>
            <span className="hidden shrink-0 rounded-full border border-border/50 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
              {soilTypes.length} types
            </span>
          </div>
        </div>
      </Reveal>

      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SoilTypeCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {soilTypes.map((type) => (
            <SoilTypeCard key={type.id} type={type} />
          ))}
        </div>
      )}
    </div>
  )
}
