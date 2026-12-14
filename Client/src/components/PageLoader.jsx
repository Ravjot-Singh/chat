import { LoaderIcon } from 'lucide-react';

function PageLoader() {
  return (
    <div className="flex h-dvh items-center justify-center bg-ci-page">
      <LoaderIcon className="size-10 animate-spin text-ci-accent" />
    </div>
  )
}

export default PageLoader
