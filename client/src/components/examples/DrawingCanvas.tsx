import { DrawingCanvas } from "../DrawingCanvas";

export default function DrawingCanvasExample() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <DrawingCanvas isDrawer={true} />
    </div>
  );
}
