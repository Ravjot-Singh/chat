import { UsersIcon } from "lucide-react";
import Logo from "./Logo";

const NoConversationPlaceholder = () => {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-ci-chat p-6 text-center">
      <Logo className="size-16 rounded-2xl" iconClassName="size-9" />
      <h2 className="mt-4 text-2xl font-semibold text-ci-text-strong">Chat-In</h2>
      <p className="mt-1 text-ci-muted">Select a chat to start messaging</p>
      <p className="mt-6 flex items-center gap-2 text-sm text-ci-muted">
        <UsersIcon className="size-4" aria-hidden="true" />
        Find people in the Contacts tab
      </p>
    </div>
  );
};

export default NoConversationPlaceholder;
