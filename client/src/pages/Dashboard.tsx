import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/Navbar";
import { GameLobby } from "@/components/GameLobby";
import { FriendsList } from "@/components/FriendsList";
import { UserProfile } from "@/components/UserProfile";
import { useAuth } from "@/lib/auth";
import { useSocket } from "@/lib/socket";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

type Friend = {
  id: string;
  username: string;
  email: string;
  isOnline: boolean;
};

type FriendRequest = {
  id: string;
  username: string;
  type: "incoming" | "outgoing";
};

export default function Dashboard() {
  const [view, setView] = useState<"lobby" | "friends" | "profile">("lobby");
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const { socket } = useSocket();
  const { toast } = useToast();

  const { data: friends = [], isLoading: friendsLoading } = useQuery<Friend[]>({
    queryKey: ["/api/friends"],
  });

  const { data: friendRequests = [], isLoading: requestsLoading } = useQuery<FriendRequest[]>({
    queryKey: ["/api/friend-requests"],
  });

  const acceptRequestMutation = useMutation({
    mutationFn: async (requestId: string) => {
      return apiRequest("POST", `/api/friends/accept/${requestId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/friends"] });
      queryClient.invalidateQueries({ queryKey: ["/api/friend-requests"] });
      toast({
        title: "Friend request accepted",
        description: "You are now friends!",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to accept friend request",
        variant: "destructive",
      });
    },
  });

  const rejectRequestMutation = useMutation({
    mutationFn: async (requestId: string) => {
      return apiRequest("POST", `/api/friends/reject/${requestId}`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/friend-requests"] });
      toast({
        title: "Friend request rejected",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to reject friend request",
        variant: "destructive",
      });
    },
  });

  useEffect(() => {
    if (!socket) return;

    socket.on("room:created", ({ roomCode, roomId }: { roomCode: string; roomId: string }) => {
      setLocation(`/waiting?code=${roomCode}&roomId=${roomId}`);
    });

    socket.on("room:joined", ({ roomCode, roomId }: { roomCode: string; roomId: string }) => {
      setLocation(`/waiting?code=${roomCode}&roomId=${roomId}`);
    });

    socket.on("room:error", ({ message }: { message: string }) => {
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    });

    return () => {
      socket.off("room:created");
      socket.off("room:joined");
      socket.off("room:error");
    };
  }, [socket, setLocation, toast]);

  const handleCreateRoom = (isPrivate: boolean) => {
    if (!socket || !user) return;
    socket.emit("room:create", { userId: user.id, isPrivate });
  };

  const handleJoinRoom = (roomCode: string) => {
    if (!socket || !user) return;
    socket.emit("room:join", { roomCode, userId: user.id, username: user.username });
  };

  const handleAcceptRequest = (requestId: string) => {
    acceptRequestMutation.mutate(requestId);
  };

  const handleRejectRequest = (requestId: string) => {
    rejectRequestMutation.mutate(requestId);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        username={user.username}
        friendRequestsCount={friendRequests.filter(r => r.type === "incoming").length}
        onProfile={() => setView("profile")}
        onFriends={() => setView("friends")}
        onLogout={logout}
      />

      <main className="container mx-auto px-4 py-8">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center"
        >
          {view === "lobby" && (
            <GameLobby
              onCreateRoom={handleCreateRoom}
              onJoinRoom={handleJoinRoom}
            />
          )}
          {view === "friends" && (
            <FriendsList
              friends={friends}
              friendRequests={friendRequests}
              onAcceptRequest={handleAcceptRequest}
              onRejectRequest={handleRejectRequest}
            />
          )}
          {view === "profile" && (
            <UserProfile
              username={user.username}
              email={user.email}
              gamesPlayed={user.gamesPlayed || 0}
              wins={user.wins || 0}
              friendsCount={friends.length}
            />
          )}
        </motion.div>
      </main>
    </div>
  );
}
