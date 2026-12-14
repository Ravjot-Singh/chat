import { CameraIcon, LogOutIcon, MessageCircleIcon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import useProfilePhotoPicker from "../hooks/useProfilePhotoPicker";
import ThemeToggle from "./ThemeToggle";
import SoundToggle from "./SoundToggle";

const railButton =
  "grid size-12 place-items-center rounded-full bg-ci-chat text-ci-muted transition-all duration-150 hover:rounded-2xl hover:bg-ci-accent hover:text-ci-on-accent";

function IconRail() {
  const { authUser, logout } = useAuthStore();
  const { setActiveTab } = useChatStore();
  const { openPicker, pickerInput } = useProfilePhotoPicker();

  return (
    <nav aria-label="Main" className="hidden w-18 shrink-0 flex-col items-center gap-2 bg-ci-rail py-3 md:flex">
      <button
        type="button"
        onClick={openPicker}
        className="group relative size-12 overflow-hidden rounded-full"
        aria-label="Change profile photo"
        title="Change profile photo"
      >
        <img
          src={authUser.profilePic || "/avatar.png"}
          alt={authUser.fullName}
          className="size-full object-cover"
        />
        <span className="absolute inset-0 grid place-items-center bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
          <CameraIcon className="size-5 text-white" />
        </span>
      </button>
      {pickerInput}

      <div className="h-0.5 w-8 rounded-full bg-ci-hover" />

      <button
        type="button"
        onClick={() => setActiveTab("chats")}
        className="grid size-12 place-items-center rounded-2xl bg-ci-accent text-ci-on-accent"
        aria-label="Chats"
        title="Chats"
      >
        <MessageCircleIcon className="size-6" />
      </button>

      <div className="mt-auto flex flex-col items-center gap-2">
        <ThemeToggle className={railButton} />
        <SoundToggle className={railButton} />
        <button
          type="button"
          onClick={logout}
          className="grid size-12 place-items-center rounded-full bg-ci-chat text-ci-danger transition-all duration-150 hover:rounded-2xl hover:bg-ci-danger hover:text-white"
          aria-label="Log out"
          title="Log out"
        >
          <LogOutIcon className="size-5" />
        </button>
      </div>
    </nav>
  );
}

export default IconRail;
