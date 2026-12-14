import { useChatStore } from "../store/useChatStore.js";

const tabs = [
  { id: "chats", label: "Chats" },
  { id: "contacts", label: "Contacts" },
];

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = useChatStore();

  return (
    <div role="tablist" className="flex gap-2 px-3 py-3">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              isActive
                ? "bg-ci-selected font-medium text-ci-tab-active-text"
                : "text-ci-muted hover:bg-ci-hover hover:text-ci-text"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
export default ActiveTabSwitch;
