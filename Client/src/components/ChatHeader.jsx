import { ArrowLeftIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import Avatar from "./Avatar";

function ChatHeader() {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();
  const isOnline = onlineUsers.includes(selectedUser._id);

  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === "Escape") setSelectedUser(null);
    };

    window.addEventListener("keydown", handleEscKey);
    return () => window.removeEventListener("keydown", handleEscKey);
  }, [setSelectedUser]);

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-ci-chat-bar-border bg-ci-chat-bar px-3 text-ci-bar-text md:px-4">
      <button
        type="button"
        onClick={() => setSelectedUser(null)}
        className="-ml-1 grid size-9 place-items-center rounded-full transition-colors hover:bg-ci-bar-hover md:hidden"
        aria-label="Back to chats"
      >
        <ArrowLeftIcon className="size-5" />
      </button>

      <Avatar src={selectedUser.profilePic} alt={selectedUser.fullName} className="size-10" />

      <div className="min-w-0">
        <h2 className="truncate font-medium leading-tight">{selectedUser.fullName}</h2>
        <p className={`text-xs ${isOnline ? "text-ci-bar-status" : "text-ci-bar-muted"}`}>
          {isOnline ? "Online" : "Offline"}
        </p>
      </div>
    </header>
  );
}
export default ChatHeader;
