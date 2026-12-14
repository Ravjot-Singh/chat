import Avatar from "./Avatar";

function UserRow({ user, isOnline, isSelected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={isSelected ? "true" : undefined}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors ${
        isSelected ? "bg-ci-selected" : "hover:bg-ci-hover"
      }`}
    >
      <Avatar
        src={user.profilePic}
        alt={user.fullName}
        online={isOnline}
        dotClassName={isSelected ? "border-ci-selected" : "border-ci-sidebar"}
      />
      <span className="truncate font-medium text-ci-text-strong">{user.fullName}</span>
    </button>
  );
}

export default UserRow;
