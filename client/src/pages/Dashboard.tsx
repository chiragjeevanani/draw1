import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { GameLobby } from "@/components/GameLobby";
import { FriendsList } from "@/components/FriendsList";
import { UserProfile } from "@/components/UserProfile";
import { motion } from "framer-motion";

export default function Dashboard() {
  const [view, setView] = useState<"lobby" | "friends" | "profile">("lobby");

  const mockFriends = [
    { id: "1", username: "ArtMaster", isOnline: true },
    { id: "2", username: "QuickGuesser", isOnline: true },
    { id: "3", username: "SketchPro", isOnline: false },
  ];

  const mockRequests = [
    { id: "1", username: "NewPlayer", type: "incoming" as const },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        username="Player123"
        friendRequestsCount={1}
        onProfile={() => setView("profile")}
        onFriends={() => setView("friends")}
        onLogout={() => console.log("Logout")}
      />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center"
        >
          {view === "lobby" && <GameLobby />}
          {view === "friends" && <FriendsList friends={mockFriends} friendRequests={mockRequests} />}
          {view === "profile" && (
            <UserProfile
              username="Player123"
              email="player@example.com"
              gamesPlayed={42}
              wins={15}
              friendsCount={3}
            />
          )}
        </motion.div>
      </main>
    </div>
  );
}
