import { useRef } from "react";
import { useAuthStore } from "../store/useAuthStore";

function useProfilePhotoPicker() {
  const { updateProfile } = useAuthStore();
  const inputRef = useRef(null);

  const openPicker = () => inputRef.current?.click();

  const handleChange = (e) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      await updateProfile({ profilePic: reader.result });
      input.value = "";
    };
    reader.readAsDataURL(file);
  };

  const pickerInput = (
    <input type="file" accept="image/*" ref={inputRef} onChange={handleChange} className="hidden" />
  );

  return { openPicker, pickerInput };
}

export default useProfilePhotoPicker;
