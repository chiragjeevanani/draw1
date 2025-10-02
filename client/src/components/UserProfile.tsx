import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Users, Target, TrendingUp } from "lucide-react";

type UserProfileProps = {
  username?: string;
  email?: string;
  gamesPlayed?: number;
  wins?: number;
  friendsCount?: number;
};

export function UserProfile({
  username = "Player123",
  email = "player@example.com",
  gamesPlayed = 42,
  wins = 15,
  friendsCount = 8,
}: UserProfileProps) {
  const winRate = gamesPlayed > 0 ? Math.round((wins / gamesPlayed) * 100) : 0;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const stats = [
    { icon: Target, label: "Games Played", value: gamesPlayed, color: "text-primary" },
    { icon: Trophy, label: "Wins", value: wins, color: "text-warning" },
    { icon: TrendingUp, label: "Win Rate", value: `${winRate}%`, color: "text-success" },
    { icon: Users, label: "Friends", value: friendsCount, color: "text-pink" },
  ];

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center gap-4">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="bg-gradient-to-br from-primary to-purple text-primary-foreground text-2xl">
              {getInitials(username)}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold" data-testid="text-username">
              {username}
            </h2>
            <p className="text-sm text-muted-foreground" data-testid="text-email">
              {email}
            </p>
            <Badge variant="secondary" className="mt-1">
              Level {Math.floor(gamesPlayed / 10) + 1}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6 text-center space-y-2">
                <stat.icon className={`w-8 h-8 mx-auto ${stat.color}`} />
                <div className="text-2xl font-bold font-mono" data-testid={`stat-${stat.label}`}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
