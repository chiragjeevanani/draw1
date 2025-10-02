import { WordDisplay } from "../WordDisplay";

export default function WordDisplayExample() {
  return (
    <div className="p-8 max-w-md mx-auto space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-4">Drawer View (Secret Word)</h3>
        <WordDisplay word="ELEPHANT" isDrawer={true} />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-4">Guesser View (Hidden)</h3>
        <WordDisplay isDrawer={false} wordLength={8} />
      </div>
    </div>
  );
}
