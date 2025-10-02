import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { DrawingCanvas } from "@/components/DrawingCanvas";
import { ChatPanel } from "@/components/ChatPanel";
import { PlayerList } from "@/components/PlayerList";
import { GameTimer } from "@/components/GameTimer";
import { WordDisplay } from "@/components/WordDisplay";
import { RoundEndModal } from "@/components/RoundEndModal";
import { useAuth } from "@/lib/auth";
import { useSocket } from "@/lib/socket";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

type Player = {
  id: string;
  username: string;
  score: number;
  isDrawing: boolean;
  isOnline: boolean;
};

type Message = {
  id: string;
  username: string;
  text: string;
  isCorrect?: boolean;
  isSystem?: boolean;
};

type Stroke = {
  color: string;
  brushSize: number;
  path: { x: number; y: number }[];
};

export default function GameRoom() {
  const { user } = useAuth();
  const { socket } = useSocket();
  const { toast } = useToast();
  const [roomId, setRoomId] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentDrawer, setCurrentDrawer] = useState<string | null>(null);
  const [secretWord, setSecretWord] = useState("");
  const [wordLength, setWordLength] = useState(0);
  const [timeLeft, setTimeLeft] = useState(90);
  const [totalTime, setTotalTime] = useState(90);
  const [roundNumber, setRoundNumber] = useState(1);
  const [showRoundEnd, setShowRoundEnd] = useState(false);
  const [roundEndData, setRoundEndData] = useState<{
    word: string;
    winner: { userId: string; points: number };
    scores: Record<string, number>;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("roomId");
    if (id) setRoomId(id);
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on("game:round-start", ({ drawerId, wordLength: wl, roundNumber: rn, timeLimit }: {
      drawerId: string;
      wordLength: number;
      roundNumber: number;
      timeLimit: number;
    }) => {
      setCurrentDrawer(drawerId);
      setWordLength(wl);
      setRoundNumber(rn);
      setTimeLeft(timeLimit);
      setTotalTime(timeLimit);
      setSecretWord("");
      setShowRoundEnd(false);
    });

    socket.on("game:secret-word", ({ word }: { word: string }) => {
      setSecretWord(word);
    });

    socket.on("draw:stroke", ({ stroke }: { stroke: Stroke }) => {
      drawStrokeOnCanvas(stroke);
    });

    socket.on("draw:clear", () => {
      clearCanvas();
    });

    socket.on("chat:message", ({ id, username, text, isCorrect }: Message) => {
      setMessages(prev => [...prev, { id, username, text, isCorrect }]);
    });

    socket.on("game:correct-guess", ({ userId, username, points, scores }: {
      userId: string;
      username: string;
      points: number;
      scores: Record<string, number>;
    }) => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          username: "System",
          text: `${username} guessed correctly! +${points} points`,
          isSystem: true,
        }
      ]);
      updatePlayerScores(scores);
    });

    socket.on("game:round-end", ({ word, winner, scores }: {
      word: string;
      winner: { userId: string; points: number };
      scores: Record<string, number>;
    }) => {
      setRoundEndData({ word, winner, scores });
      setShowRoundEnd(true);
      updatePlayerScores(scores);
    });

    socket.on("game:end", ({ scores }: { scores: Record<string, number> }) => {
      updatePlayerScores(scores);
      toast({
        title: "Game Over!",
        description: "Thanks for playing!",
      });
    });

    return () => {
      socket.off("game:round-start");
      socket.off("game:secret-word");
      socket.off("draw:stroke");
      socket.off("draw:clear");
      socket.off("chat:message");
      socket.off("game:correct-guess");
      socket.off("game:round-end");
      socket.off("game:end");
    };
  }, [socket, toast]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const drawStrokeOnCanvas = (stroke: Stroke) => {
    const canvas = document.querySelector('[data-testid="canvas-drawing"]') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = stroke.brushSize;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    stroke.path.forEach((point, index) => {
      if (index === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    });
    ctx.stroke();
  };

  const clearCanvas = () => {
    const canvas = document.querySelector('[data-testid="canvas-drawing"]') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const updatePlayerScores = (scores: Record<string, number>) => {
    setPlayers(prev => prev.map(p => ({
      ...p,
      score: scores[p.id] || p.score,
    })));
  };

  const handleStrokeComplete = (stroke: Stroke) => {
    if (!socket) return;
    socket.emit("draw:stroke", { roomId, stroke });
  };

  const handleSendMessage = (text: string) => {
    if (!socket || !user) return;
    socket.emit("chat:message", {
      roomId,
      userId: user.id,
      username: user.username,
      message: text,
    });
  };

  const handleContinue = () => {
    setShowRoundEnd(false);
  };

  const isDrawer = currentDrawer === user?.id;

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar username={user.username} friendRequestsCount={0} />

      <main className="flex-1 container mx-auto px-4 py-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr_320px] gap-4 h-full">
            <div className="hidden lg:block">
              <div className="sticky top-20 h-[calc(100vh-8rem)]">
                <PlayerList players={players} />
              </div>
            </div>

            <div className="space-y-4">
              <GameTimer timeLeft={timeLeft} totalTime={totalTime} />
              <WordDisplay
                word={secretWord}
                isDrawer={isDrawer}
                wordLength={wordLength}
              />
              <DrawingCanvas
                isDrawer={isDrawer}
                onStrokeComplete={handleStrokeComplete}
              />
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-20 h-[calc(100vh-8rem)]">
                <ChatPanel
                  messages={messages}
                  onSendMessage={handleSendMessage}
                />
              </div>
            </div>
          </div>

          <div className="lg:hidden mt-4 grid grid-cols-2 gap-4">
            <div className="h-[400px]">
              <PlayerList players={players} />
            </div>
            <div className="h-[400px]">
              <ChatPanel
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            </div>
          </div>
        </motion.div>
      </main>

      {roundEndData && (
        <RoundEndModal
          open={showRoundEnd}
          winner={{
            username: players.find(p => p.id === roundEndData.winner.userId)?.username || "Unknown",
            points: roundEndData.winner.points,
          }}
          word={roundEndData.word}
          onContinue={handleContinue}
        />
      )}
    </div>
  );
}
