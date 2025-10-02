import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Crown, Medal } from "lucide-react";
import { motion } from "framer-motion";

type Player = {
  id: string;
  username: string;
  score: number;
  roundPoints?: number;
};

type ScoreboardProps = {
  players?: Player[];
  showRoundPoints?: boolean;
};

export function Scoreboard({ players = [], showRoundPoints = false }: ScoreboardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  const getInitials = (username: string) => {
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getRankIcon = (index: number) => {
    if (index === 0) return <Crown className="w-5 h-5 text-warning" />;
    if (index === 1) return <Medal className="w-5 h-5 text-muted-foreground" />;
    if (index === 2) return <Medal className="w-5 h-5 text-[#CD7F32]" />;
    return null;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="w-5 h-5" />
          Scoreboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          {sortedPlayers.map((player, index) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                index === 0 ? "bg-warning/10 border border-warning/30" : "bg-muted"
              }`}
              data-testid={`scoreboard-player-${player.id}`}
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-6 text-center font-bold text-muted-foreground">
                  {index === 0 && <Crown className="w-5 h-5 text-warning mx-auto" />}
                  {index > 0 && `#${index + 1}`}
                </div>
                <Avatar className="w-8 h-8">
                  <AvatarFallback className="bg-purple text-purple-foreground text-xs">
                    {getInitials(player.username)}
                  </AvatarFallback>
                </Avatar>
                <span className="font-medium">{player.username}</span>
              </div>
              <div className="text-right">
                <div className="font-bold font-mono">{player.score}</div>
                {showRoundPoints && player.roundPoints !== undefined && (
                  <div className="text-xs text-success font-medium">
                    +{player.roundPoints}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
