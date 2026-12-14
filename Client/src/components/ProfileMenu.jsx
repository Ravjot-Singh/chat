import { useEffect, useRef, useState } from "react";
import { CameraIcon, EllipsisVerticalIcon, LogOutIcon } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";

function ProfileMenu({ onChangePhoto, buttonClassName = "" }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const { logout } = useAuthStore();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const itemClass =
    "flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-ci-hover";

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className={buttonClassName}
        aria-label="Menu"
        aria-haspopup="menu"
        aria-expanded={open}
        title="Menu"
      >
        <EllipsisVerticalIcon className="size-5" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-lg bg-ci-popover py-1 text-sm text-ci-text shadow-lg ring-1 ring-ci-border"
        >
          <button
            type="button"
            role="menuitem"
            className={itemClass}
            onClick={() => {
              setOpen(false);
              onChangePhoto();
            }}
          >
            <CameraIcon className="size-4 text-ci-muted" />
            Change profile photo
          </button>
          <button
            type="button"
            role="menuitem"
            className={`${itemClass} text-ci-danger`}
            onClick={() => {
              setOpen(false);
              logout();
            }}
          >
            <LogOutIcon className="size-4" />
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default ProfileMenu;
