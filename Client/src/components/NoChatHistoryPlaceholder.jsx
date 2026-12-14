const NoChatHistoryPlaceholder = () => {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <p className="rounded-lg bg-ci-pill px-4 py-2 text-sm text-ci-pill-text shadow-sm">
        No messages yet — say hi 👋
      </p>
    </div>
  );
};

export default NoChatHistoryPlaceholder;
