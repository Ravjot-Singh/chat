import { useChatStore } from "../store/useChatStore";
import { useThemeStore } from "../store/useThemeStore";

import IconRail from "../components/IconRail";
import SidebarHeader from "../components/SidebarHeader";
import ActiveTabSwitch from "../components/ActiveTabSwitch";
import ChatsList from "../components/ChatsList";
import ContactList from "../components/ContactList";
import ChatContainer from "../components/ChatContainer";
import NoConversationPlaceholder from "../components/NoConversationPlaceholder";


function ChatPage() {
  const { activeTab, selectedUser } = useChatStore();
  const isDark = useThemeStore((state) => state.theme === "dark");

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-ci-chat text-ci-text">
      {isDark && <IconRail />}

      <aside
        className={`${selectedUser ? "hidden md:flex" : "flex"} w-full shrink-0 flex-col border-r border-ci-border bg-ci-sidebar ${
          isDark ? "md:w-75" : "md:w-90"
        }`}
      >
        <SidebarHeader />
        <ActiveTabSwitch />

        <div className="flex-1 overflow-y-auto px-2 pb-2">
          {activeTab === "chats" ? <ChatsList /> : <ContactList />}
        </div>
      </aside>

      <main className={`${selectedUser ? "flex" : "hidden md:flex"} min-w-0 flex-1 flex-col`}>
        {selectedUser ? <ChatContainer /> : <NoConversationPlaceholder />}
      </main>
    </div>
  );
}
export default ChatPage;
