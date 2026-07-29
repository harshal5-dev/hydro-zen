import { Reveal } from "@/components/effects";
import { IconArrowLeft, IconShovel } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import SoilTypeCard from "./SoilTypeCard";
import SoilTypeCardSkeleton from "./SoilTypeCardSkeleton";
import { useGetSoilTypesQuery } from "./api/soilTypeApi";

const SoilType = () => {
  const soilResponse = useGetSoilTypesQuery();
  console.log("soilResponse", soilResponse);
  const { isLoading, data = {} } = soilResponse;
  const { soilTypes = [], total = 0 } = data;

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
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-wheat/20 text-wheat ring-1 ring-wheat/20 ring-inset">
                <IconShovel className="size-6" strokeWidth={1.7} />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold tracking-tight">
                  Soil Types
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Understand the soils in your fields — drainage, nutrients, and
                  what each type loves to grow.
                </p>
              </div>
            </div>
            <span className="hidden shrink-0 rounded-full border border-border/50 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground sm:inline-flex">
              {total} types
            </span>
          </div>
        </div>
      </Reveal>

      {isLoading ? (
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
  );
};

export default SoilType;
