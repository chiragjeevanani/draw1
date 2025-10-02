import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, Lock, Globe } from "lucide-react";

type GameLobbyProps = {
  onCreateRoom?: (isPrivate: boolean) => void;
  onJoinRoom?: (roomCode: string) => void;
  onJoinPublic?: () => void;
};

export function GameLobby({ onCreateRoom, onJoinRoom, onJoinPublic }: GameLobbyProps) {
  const [roomCode, setRoomCode] = useState("");

  const handleCreatePrivate = () => {
    console.log("Creating private room");
    onCreateRoom?.(true);
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (roomCode.trim()) {
      console.log("Joining room:", roomCode);
      onJoinRoom?.(roomCode);
    }
  };

  const handleJoinPublic = () => {
    console.log("Joining public lobby");
    onJoinPublic?.();
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-pink to-purple bg-clip-text text-transparent">
          DrawGuess
        </h1>
        <p className="text-muted-foreground">Choose how you want to play</p>
      </div>

      <Tabs defaultValue="create" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="create" data-testid="tab-create">
            <Lock className="w-4 h-4 mr-2" />
            Create
          </TabsTrigger>
          <TabsTrigger value="join" data-testid="tab-join">
            <Users className="w-4 h-4 mr-2" />
            Join
          </TabsTrigger>
          <TabsTrigger value="public" data-testid="tab-public">
            <Globe className="w-4 h-4 mr-2" />
            Public
          </TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create Private Room</CardTitle>
              <CardDescription>
                Invite friends to play with a room code
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleCreatePrivate}
                className="w-full"
                size="lg"
                data-testid="button-create-private"
              >
                Create Private Room
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="join" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Join with Room Code</CardTitle>
              <CardDescription>
                Enter the code shared by your friend
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleJoinRoom} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="room-code">Room Code</Label>
                  <Input
                    id="room-code"
                    placeholder="Enter 6-digit code"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                    maxLength={6}
                    className="font-mono text-center text-lg"
                    data-testid="input-room-code"
                  />
                </div>
                <Button type="submit" className="w-full" size="lg" data-testid="button-join-room">
                  Join Room
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="public" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Join Public Lobby</CardTitle>
              <CardDescription>
                Play with random players from around the world
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleJoinPublic}
                className="w-full"
                size="lg"
                data-testid="button-join-public"
              >
                Find Game
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
