import { RoundEndModal } from "../RoundEndModal";

export default function RoundEndModalExample() {
  return (
    <div className="p-8">
      <RoundEndModal
        open={true}
        winner={{ username: "QuickGuesser", points: 50 }}
        word="ELEPHANT"
      />
    </div>
  );
}
