import { FriendsList } from "../FriendsList";

const mockFriends = [
  { id: "1", username: "ArtMaster", isOnline: true },
  { id: "2", username: "QuickGuesser", isOnline: true },
  { id: "3", username: "SketchPro", isOnline: false },
];

const mockRequests = [
  { id: "1", username: "NewPlayer", type: "incoming" as const },
  { id: "2", username: "ProArtist", type: "outgoing" as const },
];

export default function FriendsListExample() {
  return (
    <div className="p-8 flex justify-center">
      <FriendsList friends={mockFriends} friendRequests={mockRequests} />
    </div>
  );
}
