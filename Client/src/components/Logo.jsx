import { MessageCircleIcon } from "lucide-react";

function Logo({ className = "size-10 rounded-xl", iconClassName = "size-6" }) {
  return (
    <div className={`grid shrink-0 place-items-center bg-ci-accent text-ci-on-accent ${className}`}>
      <MessageCircleIcon className={iconClassName} aria-hidden="true" />
    </div>
  );
}

export default Logo;
