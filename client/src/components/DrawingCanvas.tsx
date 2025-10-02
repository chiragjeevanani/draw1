import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Eraser, Trash2 } from "lucide-react";

type DrawingCanvasProps = {
  isDrawer?: boolean;
  onStrokeComplete?: (stroke: any) => void;
};

const COLORS = [
  "#000000", "#FFFFFF", "#EF4444", "#F97316", "#F59E0B",
  "#84CC16", "#10B981", "#06B6D4", "#3B82F6", "#8B5CF6",
  "#EC4899", "#A855F7"
];

export function DrawingCanvas({ isDrawer = true, onStrokeComplete }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState("#000000");
  const [brushSize, setBrushSize] = useState([4]);
  const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * 2;
    canvas.height = rect.height * 2;
    ctx.scale(2, 2);

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawer) return;
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCurrentPath([{ x, y }]);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !isDrawer) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize[0];
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    const lastPoint = currentPath[currentPath.length - 1];
    ctx.moveTo(lastPoint.x, lastPoint.y);
    ctx.lineTo(x, y);
    ctx.stroke();

    setCurrentPath([...currentPath, { x, y }]);
  };

  const stopDrawing = () => {
    if (isDrawing && currentPath.length > 0) {
      console.log("Stroke complete", { color, brushSize: brushSize[0], path: currentPath });
      onStrokeComplete?.({ color, brushSize: brushSize[0], path: currentPath });
    }
    setIsDrawing(false);
    setCurrentPath([]);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    console.log("Canvas cleared");
  };

  return (
    <div className="flex flex-col gap-4">
      <canvas
        ref={canvasRef}
        className="w-full aspect-[4/3] bg-white rounded-lg border-2 border-primary cursor-crosshair touch-none"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        data-testid="canvas-drawing"
      />
      {isDrawer && (
        <div className="flex flex-col gap-4 p-4 bg-card rounded-lg border border-card-border">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-muted-foreground min-w-[60px]">Colors:</span>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((c) => (
                <button
                  key={c}
                  className={`w-8 h-8 rounded-md border-2 transition-all hover-elevate ${
                    color === c ? "border-primary scale-110" : "border-border"
                  }`}
                  style={{ backgroundColor: c }}
                  onClick={() => {
                    setColor(c);
                    console.log("Color changed to", c);
                  }}
                  data-testid={`button-color-${c}`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground min-w-[60px]">Brush:</span>
            <Slider
              value={brushSize}
              onValueChange={setBrushSize}
              min={1}
              max={20}
              step={1}
              className="flex-1"
              data-testid="slider-brush-size"
            />
            <span className="text-sm font-mono min-w-[30px]">{brushSize[0]}px</span>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setColor("#FFFFFF")}
              data-testid="button-eraser"
            >
              <Eraser className="w-4 h-4 mr-2" />
              Eraser
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={clearCanvas}
              data-testid="button-clear"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
