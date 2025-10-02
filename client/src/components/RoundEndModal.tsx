import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Sparkles } from "lucide-react";

type RoundEndModalProps = {
  open?: boolean;
  winner?: { username: string; points: number };
  word?: string;
  onContinue?: () => void;
};

export function RoundEndModal({
  open = false,
  winner,
  word = "GIRAFFE",
  onContinue,
}: RoundEndModalProps) {
  const getInitials = (username: string) => {
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Round Complete!</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="text-center space-y-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="flex justify-center"
            >
              <div className="relative">
                <Sparkles className="w-12 h-12 text-warning absolute -top-4 -left-4 animate-pulse" />
                <Trophy className="w-20 h-20 text-warning" />
                <Sparkles className="w-12 h-12 text-warning absolute -bottom-4 -right-4 animate-pulse" />
              </div>
            </motion.div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">The word was</p>
              <p className="text-3xl font-bold text-primary" data-testid="text-revealed-word">
                {word}
              </p>
            </div>
          </div>

          {winner && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-warning/10 border border-warning/30">
              <Avatar className="w-12 h-12">
                <AvatarFallback className="bg-warning text-warning-foreground">
                  {getInitials(winner.username)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">Round Winner</p>
                <p className="font-bold" data-testid="text-winner">
                  {winner.username}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-success" data-testid="text-winner-points">
                  +{winner.points}
                </p>
                <p className="text-xs text-muted-foreground">points</p>
              </div>
            </div>
          )}

          <Button
            onClick={() => {
              console.log("Continue to next round");
              onContinue?.();
            }}
            className="w-full"
            size="lg"
            data-testid="button-continue"
          >
            Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
