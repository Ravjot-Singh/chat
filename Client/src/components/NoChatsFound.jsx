import { MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

function NoChatsFound() {
  const { setActiveTab } = useChatStore();

  return (
    <div className="flex flex-col items-center justify-center gap-4 px-6 py-10 text-center">
      <div className="grid size-14 place-items-center rounded-full bg-ci-selected">
        <MessageCircleIcon className="size-7 text-ci-accent" />
      </div>
      <div>
        <h4 className="mb-1 font-medium text-ci-text-strong">No conversations yet</h4>
        <p className="text-sm text-ci-muted">Pick someone from the Contacts tab to start chatting.</p>
      </div>
      <button
        type="button"
        onClick={() => setActiveTab("contacts")}
        className="rounded-full bg-ci-accent px-4 py-2 text-sm font-medium text-ci-on-accent transition-colors hover:bg-ci-accent-hover"
      >
        Find contacts
      </button>
    </div>
  );
}
export default NoChatsFound;
