import { WaitingRoom } from "../WaitingRoom";

const mockPlayers = [
  { id: "1", username: "HostPlayer", isReady: true, isHost: true },
  { id: "2", username: "Player2", isReady: true },
  { id: "3", username: "Player3", isReady: false },
];

export default function WaitingRoomExample() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <WaitingRoom roomCode="GAME42" players={mockPlayers} isHost={true} />
    </div>
  );
}
