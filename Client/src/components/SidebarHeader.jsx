import { useAuthStore } from "../store/useAuthStore";
import { useThemeStore } from "../store/useThemeStore";
import useProfilePhotoPicker from "../hooks/useProfilePhotoPicker";
import Avatar from "./Avatar";
import ThemeToggle from "./ThemeToggle";
import SoundToggle from "./SoundToggle";
import ProfileMenu from "./ProfileMenu";

const barButton = "grid size-10 place-items-center rounded-full transition-colors hover:bg-ci-bar-hover";

function SidebarHeader() {
  const { authUser } = useAuthStore();
  const isDark = useThemeStore((state) => state.theme === "dark");
  const { openPicker, pickerInput } = useProfilePhotoPicker();

  return (
    <>
      {isDark && (
        <div className="hidden h-14 shrink-0 items-center border-b border-ci-border px-4 text-base font-semibold text-ci-text-strong md:flex">
          Chat-In
        </div>
      )}

      <header
        className={`${isDark ? "md:hidden" : ""} flex h-14 shrink-0 items-center gap-1 bg-ci-bar px-3 text-ci-bar-text`}
      >
        <span className="text-lg font-semibold md:hidden">Chat-In</span>

        <button
          type="button"
          onClick={openPicker}
          className="hidden rounded-full md:block"
          aria-label="Change profile photo"
          title={authUser.fullName}
        >
          <Avatar src={authUser.profilePic} alt={authUser.fullName} className="size-10" />
        </button>
        {pickerInput}

        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle className={barButton} />
          <SoundToggle className={barButton} />
          <ProfileMenu onChangePhoto={openPicker} buttonClassName={barButton} />
        </div>
      </header>
    </>
  );
}

export default SidebarHeader;
