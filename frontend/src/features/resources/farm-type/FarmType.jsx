import { farmTypes } from "@/data/mock";
import FarmTypeCard from "./FarmTypeCard";
import FarmTypeCardSkeleton from "./FarmTypeCardSkeleton";

const FarmType = () => {
  const loading = false;
  return (
    <div className="space-y-6">
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <FarmTypeCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {farmTypes.map((type) => (
            <FarmTypeCard key={type.id} type={type} />
          ))}
        </div>
      )}
    </div>
  );
};

export default FarmType;
