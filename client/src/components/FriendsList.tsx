import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserPlus, MessageSquare, Users, Send, X, Check } from "lucide-react";

type Friend = {
  id: string;
  username: string;
  isOnline: boolean;
};

type FriendRequest = {
  id: string;
  username: string;
  type: "incoming" | "outgoing";
};

type FriendsListProps = {
  friends?: Friend[];
  friendRequests?: FriendRequest[];
  onSearchUser?: (query: string) => void;
  onSendRequest?: (userId: string) => void;
  onAcceptRequest?: (requestId: string) => void;
  onRejectRequest?: (requestId: string) => void;
  onInviteToGame?: (friendId: string) => void;
  onSendMessage?: (friendId: string) => void;
};

export function FriendsList({
  friends = [],
  friendRequests = [],
  onSearchUser,
  onSendRequest,
  onAcceptRequest,
  onRejectRequest,
  onInviteToGame,
  onSendMessage,
}: FriendsListProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const getInitials = (username: string) => {
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Searching for user:", searchQuery);
    onSearchUser?.(searchQuery);
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          Friends
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="friends" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="friends" data-testid="tab-friends">
              Friends ({friends.length})
            </TabsTrigger>
            <TabsTrigger value="requests" data-testid="tab-requests">
              Requests
              {friendRequests.length > 0 && (
                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                  {friendRequests.length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="friends" className="space-y-4">
            <form onSubmit={handleSearch} className="flex gap-2">
              <Input
                placeholder="Search username..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="input-search-friends"
              />
              <Button type="submit" size="icon" data-testid="button-search">
                <UserPlus className="w-4 h-4" />
              </Button>
            </form>

            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {friends.map((friend) => (
                  <div
                    key={friend.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted hover-elevate"
                    data-testid={`friend-${friend.id}`}
                  >
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getInitials(friend.username)}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-muted ${
                          friend.isOnline ? "bg-status-online" : "bg-status-offline"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{friend.username}</div>
                      <div className="text-xs text-muted-foreground">
                        {friend.isOnline ? "Online" : "Offline"}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          console.log("Send message to", friend.id);
                          onSendMessage?.(friend.id);
                        }}
                        data-testid={`button-message-${friend.id}`}
                      >
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => {
                          console.log("Invite to game", friend.id);
                          onInviteToGame?.(friend.id);
                        }}
                        data-testid={`button-invite-${friend.id}`}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
                {friends.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No friends yet. Search for users to add!
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>

          <TabsContent value="requests" className="space-y-4">
            <ScrollArea className="h-[400px]">
              <div className="space-y-2">
                {friendRequests.map((request) => (
                  <div
                    key={request.id}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted"
                    data-testid={`request-${request.id}`}
                  >
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-purple text-purple-foreground">
                        {getInitials(request.username)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-medium">{request.username}</div>
                      <div className="text-xs text-muted-foreground">
                        {request.type === "incoming" ? "Wants to be friends" : "Request sent"}
                      </div>
                    </div>
                    {request.type === "incoming" ? (
                      <div className="flex gap-1">
                        <Button
                          size="icon"
                          variant="default"
                          onClick={() => {
                            console.log("Accept request", request.id);
                            onAcceptRequest?.(request.id);
                          }}
                          data-testid={`button-accept-${request.id}`}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="destructive"
                          onClick={() => {
                            console.log("Reject request", request.id);
                            onRejectRequest?.(request.id);
                          }}
                          data-testid={`button-reject-${request.id}`}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <Badge variant="secondary">Pending</Badge>
                    )}
                  </div>
                ))}
                {friendRequests.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    No pending friend requests
                  </div>
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
