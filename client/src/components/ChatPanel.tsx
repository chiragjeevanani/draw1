import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send } from "lucide-react";

type Message = {
  id: string;
  username: string;
  text: string;
  isCorrect?: boolean;
  isSystem?: boolean;
};

type ChatPanelProps = {
  messages?: Message[];
  onSendMessage?: (text: string) => void;
};

export function ChatPanel({ messages = [], onSendMessage }: ChatPanelProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      console.log("Message sent:", input);
      onSendMessage?.(input);
      setInput("");
    }
  };

  const getInitials = (username: string) => {
    return username
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold">Game Chat</h3>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-2 ${msg.isSystem ? "justify-center" : ""}`}
              data-testid={`message-${msg.id}`}
            >
              {msg.isSystem ? (
                <div className="text-xs text-muted-foreground italic">{msg.text}</div>
              ) : (
                <>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="text-xs bg-primary text-primary-foreground">
                      {getInitials(msg.username)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium">{msg.username}</span>
                    </div>
                    <div
                      className={`text-sm rounded-lg p-2 mt-1 inline-block ${
                        msg.isCorrect
                          ? "bg-success/20 text-success font-semibold"
                          : "bg-muted"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <form onSubmit={handleSubmit} className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your guess..."
            data-testid="input-chat"
          />
          <Button type="submit" size="icon" data-testid="button-send">
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </form>
    </div>
  );
}
