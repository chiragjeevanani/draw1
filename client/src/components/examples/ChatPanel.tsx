import { ChatPanel } from "../ChatPanel";

const mockMessages = [
  { id: "1", username: "Player1", text: "Is it a cat?" },
  { id: "2", username: "Player2", text: "dog", isCorrect: false },
  { id: "3", username: "Player3", text: "elephant!" },
  { id: "4", username: "Player2", text: "giraffe", isCorrect: true },
  { id: "5", username: "System", text: "Player2 guessed correctly! +10 points", isSystem: true },
];

export default function ChatPanelExample() {
  return (
    <div className="h-[600px] w-80 border rounded-lg">
      <ChatPanel messages={mockMessages} />
    </div>
  );
}
