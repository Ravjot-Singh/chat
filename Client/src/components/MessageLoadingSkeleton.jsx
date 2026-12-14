function MessagesLoadingSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-3 pt-3">
      {[...Array(6)].map((_, index) => (
        <div key={index} className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
          <div className={`h-9 animate-pulse rounded-lg bg-ci-skeleton ${index % 3 === 0 ? "w-48" : "w-32"}`}></div>
        </div>
      ))}
    </div>
  );
}
export default MessagesLoadingSkeleton;
