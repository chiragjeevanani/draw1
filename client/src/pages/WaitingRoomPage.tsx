import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { WaitingRoom } from "@/components/WaitingRoom";
import { useAuth } from "@/lib/auth";
import { useSocket } from "@/lib/socket";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

type Player = {
  userId: string;
  username: string;
  isReady: boolean;
  isHost: boolean;
};

export default function WaitingRoomPage() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { socket } = useSocket();
  const { toast } = useToast();
  const [players, setPlayers] = useState<Player[]>([]);
  const [roomCode, setRoomCode] = useState("");
  const [roomId, setRoomId] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const id = params.get("roomId");
    
    if (code) setRoomCode(code);
    if (id) setRoomId(id);
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on("room:player-joined", ({ players: updatedPlayers }: { players: Player[] }) => {
      setPlayers(updatedPlayers);
    });

    socket.on("room:player-ready", ({ players: updatedPlayers }: { players: Player[] }) => {
      setPlayers(updatedPlayers);
    });

    socket.on("game:round-start", ({ drawerId, wordLength, roundNumber, timeLimit }: {
      drawerId: string;
      wordLength: number;
      roundNumber: number;
      timeLimit: number;
    }) => {
      setLocation(`/game?roomId=${roomId}`);
    });

    socket.on("room:error", ({ message }: { message: string }) => {
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    });

    return () => {
      socket.off("room:player-joined");
      socket.off("room:player-ready");
      socket.off("game:round-start");
      socket.off("room:error");
    };
  }, [socket, roomId, setLocation, toast]);

  const handleToggleReady = () => {
    if (!socket || !user) return;
    socket.emit("room:ready", { roomId, userId: user.id });
  };

  const handleStartGame = () => {
    if (!socket) return;
    socket.emit("game:start", { roomId });
  };

  const isHost = players.find(p => p.userId === user?.id)?.isHost || false;

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar username={user.username} friendRequestsCount={0} />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <WaitingRoom
            roomCode={roomCode}
            players={players.map(p => ({
              id: p.userId,
              username: p.username,
              isReady: p.isReady,
              isHost: p.isHost,
            }))}
            isHost={isHost}
            onStartGame={handleStartGame}
            onToggleReady={handleToggleReady}
          />
        </motion.div>
      </main>
    </div>
  );
}
