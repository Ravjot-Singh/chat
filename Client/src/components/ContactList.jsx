import { useEffect } from "react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";
import UsersLoadingSkeleton from "./UserLoadingSkeleton";
import UserRow from "./UserRow";

function ContactList() {
  const { getAllContacts, allContacts, selectedUser, setSelectedUser, isUsersLoading } = useChatStore();
  const { onlineUsers } = useAuthStore();

  useEffect(() => {
    getAllContacts();
  }, [getAllContacts]);

  if (isUsersLoading) return <UsersLoadingSkeleton />;

  return (
    <>
      {allContacts.map((contact) => (
        <UserRow
          key={contact._id}
          user={contact}
          isOnline={onlineUsers.includes(contact._id)}
          isSelected={selectedUser?._id === contact._id}
          onClick={() => setSelectedUser(contact)}
        />
      ))}
    </>
  );
}

export default ContactList;
