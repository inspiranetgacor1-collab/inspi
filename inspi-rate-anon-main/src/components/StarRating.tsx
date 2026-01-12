import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
};

const ratingLabels = [
  "",
  "Sangat Kurang",
  "Kurang",
  "Cukup",
  "Baik",
  "Sangat Baik",
];

export function StarRating({
  rating,
  onRatingChange,
  readonly = false,
  size = "md",
}: StarRatingProps) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => onRatingChange?.(star)}
            className={cn(
              "transition-all duration-200",
              !readonly && "hover:scale-110 cursor-pointer",
              readonly && "cursor-default"
            )}
          >
            <Star
              className={cn(
                sizeClasses[size],
                "transition-colors duration-200",
                star <= rating
                  ? "fill-primary text-primary"
                  : "fill-muted text-muted-foreground/30"
              )}
            />
          </button>
        ))}
      </div>
      {rating > 0 && (
        <span className="text-sm text-muted-foreground">
          {ratingLabels[rating]}
        </span>
      )}
    </div>
  );
}
