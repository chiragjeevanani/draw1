import { Card } from "@/components/ui/card";
import { Eye, EyeOff } from "lucide-react";

type WordDisplayProps = {
  word?: string;
  isDrawer?: boolean;
  wordLength?: number;
};

export function WordDisplay({ word = "GIRAFFE", isDrawer = false, wordLength = 7 }: WordDisplayProps) {
  return (
    <Card className={`p-6 ${isDrawer ? "bg-primary/10 border-primary" : ""}`}>
      <div className="flex items-center justify-center gap-3">
        {isDrawer ? (
          <>
            <Eye className="w-5 h-5 text-primary" />
            <span className="text-2xl font-bold" data-testid="text-secret-word">
              {word}
            </span>
          </>
        ) : (
          <>
            <EyeOff className="w-5 h-5 text-muted-foreground" />
            <div className="flex gap-2" data-testid="text-word-hint">
              {Array.from({ length: wordLength }).map((_, i) => (
                <div key={i} className="w-3 h-1 bg-foreground rounded" />
              ))}
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
