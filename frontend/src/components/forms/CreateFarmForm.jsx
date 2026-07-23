import { useForm } from "react-hook-form"
import { toast } from "sonner"
import {
  IconPlant,
  IconMapPin,
  IconArrowsMoveVertical,
  IconNote,
  IconDeviceFloppy,
  IconX,
  IconPlus,
} from "@tabler/icons-react"
import { farmTypes } from "@/data/mock"
import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Reveal } from "@/components/effects"
import {
  IconSun,
  IconBuildingWarehouse,
  IconArrowsExchange,
  IconBuilding,
} from "@tabler/icons-react"

const typeIcons = {
  outdoor: IconSun,
  greenhouse: IconBuildingWarehouse,
  mixed: IconArrowsExchange,
  indoor: IconBuilding,
}

const areaUnits = [
  { value: "sq_ft", label: "Square Feet" },
  { value: "sq_m", label: "Square Meters" },
  { value: "acres", label: "Acres" },
  { value: "hectares", label: "Hectares" },
]

export default function CreateFarmForm({ onClose }) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      location: "",
      farmTypeId: "",
      totalArea: "",
      areaUnit: "sq_ft",
      notes: "",
    },
  })

  const selectedTypeId = watch("farmTypeId")
  const selectedType = farmTypes.find((t) => t.id === selectedTypeId)

  const onSubmit = (data) => {
    const farmType = farmTypes.find((t) => t.id === data.farmTypeId)
    console.log("New farm:", { ...data, farmTypeName: farmType?.displayName })
    toast.success("Farm created successfully!", {
      description: `${data.name} has been added.`,
    })
    onClose?.()
  }

  return (
    <Card className="glass-card highlight-edge w-full">
      <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border/40 pb-4">
        <div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <IconPlus className="size-5 text-emerald-500" strokeWidth={2} />
            Create New Farm
          </CardTitle>
          <CardDescription className="mt-0.5">
            Add a new growing location to your operation.
          </CardDescription>
        </div>
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <IconX className="size-4" strokeWidth={2} />
          </Button>
        )}
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="pt-5">
          <div className="space-y-5">
            <Reveal duration={400}>
            <div className="space-y-2">
              <Label htmlFor="name">Farm Name *</Label>
              <div className="relative">
                <IconPlant className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.75} />
                <Input
                  id="name"
                  placeholder="e.g. Sunrise Valley Farm"
                  className="pl-9"
                  {...register("name", { required: "Farm name is required" })}
                />
              </div>
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <div className="relative">
                <IconMapPin className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.75} />
                <Input
                  id="location"
                  placeholder="e.g. Napa Valley, CA"
                  className="pl-9"
                  {...register("location")}
                />
              </div>
            </div>
            </Reveal>

            <Reveal delay={80} duration={400}>
            <div className="space-y-2">
              <Label>Farm Type *</Label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {farmTypes.map((type) => {
                  const isSelected = selectedTypeId === type.id
                  const TypeIcon = typeIcons[type.name] || IconPlant
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setValue("farmTypeId", type.id, { shouldValidate: true })}
                      className={cn(
                        "group flex flex-col items-center gap-1.5 rounded-xl border-2 px-3 py-3 text-center transition-all duration-200",
                        isSelected
                          ? "border-emerald-500 bg-emerald-500/5 shadow-sm"
                          : "border-border/60 bg-card hover:-translate-y-0.5 hover:border-muted-foreground/30 hover:bg-muted/30"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-8 items-center justify-center rounded-lg transition-transform duration-200",
                          isSelected
                            ? "scale-110 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                            : "bg-muted text-muted-foreground group-hover:scale-105"
                        )}
                      >
                        <TypeIcon className="size-4" strokeWidth={1.75} />
                      </span>
                      <span
                        className={cn(
                          "text-[11px] font-medium leading-tight",
                          isSelected ? "text-foreground" : "text-muted-foreground"
                        )}
                      >
                        {type.displayName.split(" / ")[0]}
                      </span>
                    </button>
                  )
                })}
              </div>
              <input type="hidden" {...register("farmTypeId", { required: "Farm type is required" })} />
              {errors.farmTypeId && (
                <p className="text-xs text-red-500">{errors.farmTypeId.message}</p>
              )}
              {selectedType && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-500/5 px-3 py-2">
                  <IconPlant className="size-4 text-emerald-500" strokeWidth={1.75} />
                  <p className="text-xs text-muted-foreground">{selectedType.description}</p>
                </div>
              )}
            </div>
            </Reveal>

            <Separator />

            <Reveal delay={160} duration={400}>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="totalArea">Total Area *</Label>
                <div className="relative">
                  <IconArrowsMoveVertical className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" strokeWidth={1.75} />
                  <Input
                    id="totalArea"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="e.g. 5000"
                    className="pl-9"
                    {...register("totalArea", {
                      required: "Total area is required",
                      min: { value: 0.01, message: "Must be greater than 0" },
                    })}
                  />
                </div>
                {errors.totalArea && (
                  <p className="text-xs text-red-500">{errors.totalArea.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="areaUnit">Area Unit</Label>
                <select
                  id="areaUnit"
                  className="flex h-9 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                  {...register("areaUnit")}
                >
                  {areaUnits.map((unit) => (
                    <option key={unit.value} value={unit.value} className="bg-popover text-popover-foreground">
                      {unit.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <div className="relative">
                <IconNote className="absolute left-3 top-2.5 size-4 text-muted-foreground" strokeWidth={1.75} />
                <Textarea
                  id="notes"
                  placeholder="Any additional information about this farm..."
                  className="pl-9"
                  rows={3}
                  {...register("notes")}
                />
              </div>
            </div>
            </Reveal>
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-2 border-t border-border/40 pt-4 sm:flex-row sm:justify-end">
          {onClose && (
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button type="submit" disabled={isSubmitting} className="gap-2">
            <IconDeviceFloppy className="size-4" strokeWidth={2} />
            {isSubmitting ? "Creating..." : "Create Farm"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
