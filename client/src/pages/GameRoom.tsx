import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { DrawingCanvas } from "@/components/DrawingCanvas";
import { ChatPanel } from "@/components/ChatPanel";
import { PlayerList } from "@/components/PlayerList";
import { GameTimer } from "@/components/GameTimer";
import { WordDisplay } from "@/components/WordDisplay";
import { RoundEndModal } from "@/components/RoundEndModal";
import { motion } from "framer-motion";

export default function GameRoom() {
  const [showRoundEnd, setShowRoundEnd] = useState(false);
  const [isDrawer] = useState(true);

  const mockPlayers = [
    { id: "1", username: "Player123", score: 150, isDrawing: true, isOnline: true },
    { id: "2", username: "ArtMaster", score: 120, isDrawing: false, isOnline: true },
    { id: "3", username: "QuickGuesser", score: 95, isDrawing: false, isOnline: true },
  ];

  const mockMessages = [
    { id: "1", username: "ArtMaster", text: "Is it a cat?" },
    { id: "2", username: "QuickGuesser", text: "dog" },
    { id: "3", username: "ArtMaster", text: "giraffe!", isCorrect: true },
    { id: "4", username: "System", text: "ArtMaster guessed correctly! +10 points", isSystem: true },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar username="Player123" friendRequestsCount={0} />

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
                <PlayerList players={mockPlayers} />
              </div>
            </div>

            <div className="space-y-4">
              <GameTimer timeLeft={45} totalTime={90} />
              <WordDisplay word="GIRAFFE" isDrawer={isDrawer} wordLength={7} />
              <DrawingCanvas isDrawer={isDrawer} />
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-20 h-[calc(100vh-8rem)]">
                <ChatPanel messages={mockMessages} />
              </div>
            </div>
          </div>

          <div className="lg:hidden mt-4 grid grid-cols-2 gap-4">
            <div className="h-[400px]">
              <PlayerList players={mockPlayers} />
            </div>
            <div className="h-[400px]">
              <ChatPanel messages={mockMessages} />
            </div>
          </div>
        </motion.div>
      </main>

      <RoundEndModal
        open={showRoundEnd}
        winner={{ username: "ArtMaster", points: 50 }}
        word="GIRAFFE"
        onContinue={() => setShowRoundEnd(false)}
      />
    </div>
  );
}
