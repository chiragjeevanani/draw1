import { Scoreboard } from "../Scoreboard";

const mockPlayers = [
  { id: "1", username: "ArtMaster", score: 250, roundPoints: 50 },
  { id: "2", username: "QuickGuesser", score: 220, roundPoints: 30 },
  { id: "3", username: "SketchPro", score: 180, roundPoints: 20 },
  { id: "4", username: "ColorKing", score: 150, roundPoints: 10 },
];

export default function ScoreboardExample() {
  return (
    <div className="p-8 max-w-md mx-auto">
      <Scoreboard players={mockPlayers} showRoundPoints={true} />
    </div>
  );
}
