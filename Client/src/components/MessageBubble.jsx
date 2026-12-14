import { formatTime } from "../lib/date";

function MessageBubble({ message, isMine, spaced }) {
  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"} ${spaced ? "mt-3" : "mt-1"}`}>
      <div
        className={`ci-bubble ${
          isMine ? "ci-bubble-out bg-ci-bubble-out" : "ci-bubble-in bg-ci-bubble-in"
        } max-w-[80%] rounded-lg px-2.5 py-1.5 text-[15px] leading-snug text-ci-bubble-text shadow-[0_1px_0.5px_rgb(0_0_0/0.13)] md:max-w-[65%]`}
      >
        {message.image && (
          <img
            src={message.image}
            alt="Shared image"
            className={`block max-h-72 max-w-full rounded-md object-cover ${message.text ? "mb-1" : ""}`}
          />
        )}
        {message.text && <span className="whitespace-pre-wrap wrap-break-word">{message.text}</span>}
        <span className="float-right -mb-1 ml-3 mt-1.5 text-[11px] leading-none text-ci-time">
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
}

export default MessageBubble;
