import { PlayerList } from "../PlayerList";

const mockPlayers = [
  { id: "1", username: "ArtMaster", score: 150, isDrawing: false, isOnline: true },
  { id: "2", username: "QuickGuesser", score: 120, isDrawing: true, isOnline: true },
  { id: "3", username: "SketchPro", score: 95, isDrawing: false, isOnline: true },
  { id: "4", username: "ColorKing", score: 80, isDrawing: false, isOnline: false },
];

export default function PlayerListExample() {
  return (
    <div className="h-[600px] w-64 border rounded-lg">
      <PlayerList players={mockPlayers} />
    </div>
  );
}
