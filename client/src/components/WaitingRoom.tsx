import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Copy, Check } from "lucide-react";
import { useState } from "react";

type Player = {
  id: string;
  username: string;
  isReady: boolean;
  isHost?: boolean;
};

type WaitingRoomProps = {
  roomCode?: string;
  players?: Player[];
  isHost?: boolean;
  onStartGame?: () => void;
  onToggleReady?: () => void;
};

export function WaitingRoom({
  roomCode = "ABC123",
  players = [],
  isHost = false,
  onStartGame,
  onToggleReady,
}: WaitingRoomProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    console.log("Room code copied:", roomCode);
    setTimeout(() => setCopied(false), 2000);
  };

  const getInitials = (username: string) => {
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const allReady = players.length >= 2 && players.every((p) => p.isReady);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Waiting Room</CardTitle>
          <CardDescription>
            Share the room code with friends to invite them
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-center gap-4 p-6 bg-muted rounded-lg">
            <div className="text-center space-y-2">
              <div className="text-sm text-muted-foreground">Room Code</div>
              <div className="text-4xl font-mono font-bold tracking-wider" data-testid="text-room-code">
                {roomCode}
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={handleCopy}
              data-testid="button-copy-code"
            >
              {copied ? (
                <Check className="w-4 h-4 text-success" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold">
              Players ({players.length}/8)
            </h3>
            <div className="grid gap-3">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-card border border-card-border"
                  data-testid={`player-${player.id}`}
                >
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getInitials(player.username)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{player.username}</span>
                      {player.isHost && (
                        <Badge variant="secondary" className="text-xs">
                          Host
                        </Badge>
                      )}
                    </div>
                  </div>
                  {player.isReady && (
                    <Badge className="bg-success text-white">
                      Ready
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            {!isHost && (
              <Button
                onClick={() => {
                  console.log("Toggle ready");
                  onToggleReady?.();
                }}
                className="flex-1"
                data-testid="button-toggle-ready"
              >
                Toggle Ready
              </Button>
            )}
            {isHost && (
              <Button
                onClick={() => {
                  console.log("Start game");
                  onStartGame?.();
                }}
                className="flex-1"
                disabled={!allReady}
                data-testid="button-start-game"
              >
                Start Game {!allReady && "(Waiting for players)"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
