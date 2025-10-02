import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Crown, Pencil } from "lucide-react";

type Player = {
  id: string;
  username: string;
  score: number;
  isDrawing?: boolean;
  isOnline?: boolean;
};

type PlayerListProps = {
  players?: Player[];
};

export function PlayerList({ players = [] }: PlayerListProps) {
  const getInitials = (username: string) => {
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold">Players ({players.length})</h3>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-2">
          {sortedPlayers.map((player, index) => (
            <div
              key={player.id}
              className={`flex items-center gap-3 p-3 rounded-lg ${
                player.isDrawing ? "bg-primary/10 border border-primary" : "bg-card"
              }`}
              data-testid={`player-${player.id}`}
            >
              <div className="relative">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-purple text-purple-foreground">
                    {getInitials(player.username)}
                  </AvatarFallback>
                </Avatar>
                {player.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-status-online rounded-full border-2 border-card" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium truncate">{player.username}</span>
                  {index === 0 && player.score > 0 && (
                    <Crown className="w-4 h-4 text-warning" />
                  )}
                  {player.isDrawing && (
                    <Pencil className="w-4 h-4 text-primary" />
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {player.score} points
                </div>
              </div>
              {player.isDrawing && (
                <Badge variant="outline" className="text-xs">
                  Drawing
                </Badge>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
