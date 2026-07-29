import { Link } from "react-router-dom";
import { IconArrowLeft, IconBuildingWarehouse } from "@tabler/icons-react";
import { Reveal } from "@/components/effects";
import FarmTypeCard from "./FarmTypeCard";
import FarmTypeCardSkeleton from "./FarmTypeCardSkeleton";
import { useGetFarmTypesQuery } from "./api/farmTypeApi";

const FarmType = () => {
  const farmTypeResponse = useGetFarmTypesQuery();
  const { isLoading, data = {} } = farmTypeResponse;
  const { farmTypes = [], total = 0 } = data;

  return (
    <div className="space-y-6">
      <Reveal duration={450}>
        <div>
          <Link
            to="/app/farms"
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <IconArrowLeft className="size-4" strokeWidth={1.75} />
            Back to Farms
          </Link>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/15 text-leaf ring-1 ring-leaf/20 ring-inset">
                <IconBuildingWarehouse className="size-6" strokeWidth={1.7} />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold tracking-tight">
                  Farm Types
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  Explore every growing environment — from open fields to
                  greenhouses, indoor warehouses, and mixed setups.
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
          {Array.from({ length: 4 }).map((_, i) => (
            <FarmTypeCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {farmTypes.map((type) => (
            <FarmTypeCard key={type.id} type={type} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmType;
