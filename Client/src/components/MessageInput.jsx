import { useLayoutEffect, useRef, useState } from "react";
import useKeyboardSound from "../hooks/useKeyboardSound";
import { useChatStore } from "../store/useChatStore";
import toast from "react-hot-toast";
import { PaperclipIcon, SendHorizontalIcon, XIcon } from "lucide-react";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const MAX_TEXTAREA_HEIGHT = 128; // about 5 lines

function MessageInput() {
  const { playRandomKeyStrokeSound } = useKeyboardSound();
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  const { sendMessage, isSoundEnabled } = useChatStore();
  const canSend = Boolean(text.trim() || imagePreview);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_TEXTAREA_HEIGHT)}px`;
  }, [text]);

  const submitMessage = () => {
    if (!canSend) return;
    if (isSoundEnabled) playRandomKeyStrokeSound();

    sendMessage({
      text: text.trim(),
      image: imagePreview,
    });
    setText("");
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submitMessage();
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image must be 5 MB or smaller");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="shrink-0 border-t border-ci-border bg-ci-input-area px-3 py-2 md:px-4">
      {imagePreview && (
        <div className="mb-2 flex items-center pl-12">
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="size-20 rounded-lg object-cover ring-1 ring-ci-border"
            />
            <button
              onClick={removeImage}
              className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-ci-popover text-ci-text shadow ring-1 ring-ci-border hover:bg-ci-hover"
              type="button"
              aria-label="Remove image"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-end gap-2">
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-ci-hover ${
            imagePreview ? "text-ci-accent" : "text-ci-muted hover:text-ci-text"
          }`}
          aria-label="Attach image"
          title="Attach image"
        >
          <PaperclipIcon className="size-5" />
        </button>

        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          maxLength={2000}
          onChange={(e) => {
            setText(e.target.value);
            isSoundEnabled && playRandomKeyStrokeSound();
          }}
          onKeyDown={handleKeyDown}
          className="min-h-11 flex-1 resize-none overflow-y-auto rounded-3xl bg-ci-input px-4 py-2.5 text-[15px] leading-6 text-ci-text outline-none placeholder:text-ci-placeholder focus:ring-2 focus:ring-ci-accent/40"
          placeholder="Type a message"
          aria-label="Message"
        />

        <button
          type="submit"
          disabled={!canSend}
          className="grid size-11 shrink-0 place-items-center rounded-full bg-ci-accent text-ci-on-accent transition-colors hover:bg-ci-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
          aria-label="Send message"
          title="Send"
        >
          <SendHorizontalIcon className="size-5" />
        </button>
      </form>
    </div>
  );
}
export default MessageInput;
