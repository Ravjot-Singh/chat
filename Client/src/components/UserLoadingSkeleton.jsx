function UsersLoadingSkeleton() {
  return (
    <div aria-hidden="true">
      {[1, 2, 3, 4].map((item) => (
        <div key={item} className="flex animate-pulse items-center gap-3 px-3 py-3">
          <div className="size-12 rounded-full bg-ci-skeleton"></div>
          <div className="h-4 w-1/2 rounded bg-ci-skeleton"></div>
        </div>
      ))}
    </div>
  );
}
export default UsersLoadingSkeleton;
