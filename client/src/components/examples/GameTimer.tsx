import { GameTimer } from "../GameTimer";

export default function GameTimerExample() {
  return (
    <div className="p-8 max-w-md mx-auto space-y-8">
      <div>
        <h3 className="text-sm font-medium mb-4">Normal Timer</h3>
        <GameTimer timeLeft={45} totalTime={90} />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-4">Urgent Timer (≤10s)</h3>
        <GameTimer timeLeft={8} totalTime={90} />
      </div>
    </div>
  );
}
