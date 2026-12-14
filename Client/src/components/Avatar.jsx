function Avatar({ src, alt = "", className = "size-12", online = false, dotClassName = "border-ci-sidebar" }) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <img src={src || "/avatar.png"} alt={alt} className="size-full rounded-full object-cover" />
      {online && (
        <span
          className={`absolute bottom-0 right-0 size-3.5 rounded-full border-2 bg-ci-online ${dotClassName}`}
          aria-label="Online"
        />
      )}
    </div>
  );
}

export default Avatar;
