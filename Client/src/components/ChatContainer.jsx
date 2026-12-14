import { Fragment, useEffect, useRef } from "react";
import { useAuthStore } from "../store/useAuthStore.js";
import { useChatStore } from "../store/useChatStore.js";
import { isSameDay } from "../lib/date";
import ChatHeader from "./ChatHeader";
import NoChatHistoryPlaceholder from "./NoChatHistoryPlaceholder";
import MessageInput from "./MessageInput";
import MessagesLoadingSkeleton from "./MessageLoadingSkeleton.jsx";
import DateSeparator from "./DateSeparator";
import MessageBubble from "./MessageBubble";

function ChatContainer() {
  const {
    selectedUser,
    getMessagesByUserId,
    messages,
    isMessagesLoading,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();
  const { authUser } = useAuthStore();
  const messageEndRef = useRef(null);

  useEffect(() => {
    if (!selectedUser?._id) return;

    getMessagesByUserId(selectedUser._id);
    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser?._id]);

  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages]);

  return (
    <>
      <ChatHeader />
      <div className="flex-1 overflow-y-auto bg-ci-chat px-4 py-3 md:px-[6%]">
        {messages.length > 0 && !isMessagesLoading ? (
          <>
            {messages.map((msg, index) => {
              const prev = messages[index - 1];
              const startsNewDay = !prev || !isSameDay(prev.createdAt, msg.createdAt);
              const senderChanged = prev && prev.senderId !== msg.senderId;

              return (
                <Fragment key={msg._id}>
                  {startsNewDay && <DateSeparator date={msg.createdAt} />}
                  <MessageBubble
                    message={msg}
                    isMine={msg.senderId === authUser._id}
                    spaced={senderChanged && !startsNewDay}
                  />
                </Fragment>
              );
            })}
            <div ref={messageEndRef} className="h-1" />
          </>
        ) : isMessagesLoading ? (
          <MessagesLoadingSkeleton />
        ) : (
          <NoChatHistoryPlaceholder />
        )}
      </div>

      <MessageInput />
    </>
  );
}

export default ChatContainer;
