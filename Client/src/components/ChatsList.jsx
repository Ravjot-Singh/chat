import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import NoChatsFound from "./NoChatsFound";
import { useAuthStore } from "../store/useAuthStore";
import UsersLoadingSkeleton from "./UserLoadingSkeleton";
import UserRow from "./UserRow";

function ChatsList() {
  const { getMyChatPartners, chats, isUsersLoading, selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getMyChatPartners();
  }, [getMyChatPartners]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;
  if (chats.length === 0) return <NoChatsFound />;

  return (
    <>
      {chats.map((chat) => (
        <UserRow
          key={chat._id}
          user={chat}
          isOnline={onlineUsers.includes(chat._id)}
          isSelected={selectedUser?._id === chat._id}
          onClick={() => setSelectedUser(chat)}
        />
      ))}
    </>
  );
}

export default ChatsList;
