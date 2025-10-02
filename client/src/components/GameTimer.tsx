import { Progress } from "@/components/ui/progress";
import { Clock } from "lucide-react";

type GameTimerProps = {
  timeLeft?: number;
  totalTime?: number;
};

export function GameTimer({ timeLeft = 60, totalTime = 90 }: GameTimerProps) {
  const percentage = (timeLeft / totalTime) * 100;
  const isUrgent = timeLeft <= 10;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className={`w-5 h-5 ${isUrgent ? "text-warning" : "text-muted-foreground"}`} />
          <span className="text-sm text-muted-foreground">Time Remaining</span>
        </div>
        <span
          className={`text-2xl font-mono font-bold ${isUrgent ? "text-warning animate-pulse" : ""}`}
          data-testid="text-time-left"
        >
          {timeLeft}s
        </span>
      </div>
      <Progress
        value={percentage}
        className={`h-2 ${isUrgent ? "[&>div]:bg-warning" : ""}`}
      />
    </div>
  );
}
