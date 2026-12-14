import { Volume2Icon, VolumeOffIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

const mouseClickSound = new Audio("/sounds/mouse-click.mp3");

function SoundToggle({ className = "" }) {
  const { isSoundEnabled, toggleSound } = useChatStore();
  const label = isSoundEnabled ? "Turn sounds off" : "Turn sounds on";

  const handleClick = () => {
    mouseClickSound.currentTime = 0;
    mouseClickSound.play().catch((error) => console.log("Audio play failed:", error));
    toggleSound();
  };

  return (
    <button type="button" onClick={handleClick} className={className} aria-label={label} title={label}>
      {isSoundEnabled ? <Volume2Icon className="size-5" /> : <VolumeOffIcon className="size-5" />}
    </button>
  );
}

export default SoundToggle;
