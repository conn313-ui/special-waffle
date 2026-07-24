import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-20 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
        <Compass size={22} />
      </span>
      <h1 className="text-xl font-bold">Page not found</h1>
      <p className="max-w-sm text-sm text-zinc-500">
        That page doesn&apos;t exist — might be an old link.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
      >
        Back to Trip Home
      </Link>
    </div>
  );
}
