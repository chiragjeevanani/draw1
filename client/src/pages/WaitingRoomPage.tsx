import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { WaitingRoom } from "@/components/WaitingRoom";
import { motion } from "framer-motion";

export default function WaitingRoomPage() {
  const [players] = useState([
    { id: "1", username: "Player123", isReady: true, isHost: true },
    { id: "2", username: "ArtMaster", isReady: true },
    { id: "3", username: "QuickGuesser", isReady: false },
  ]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar username="Player123" friendRequestsCount={0} />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <WaitingRoom
            roomCode="GAME42"
            players={players}
            isHost={true}
            onStartGame={() => console.log("Start game")}
            onToggleReady={() => console.log("Toggle ready")}
          />
        </motion.div>
      </main>
    </div>
  );
}
