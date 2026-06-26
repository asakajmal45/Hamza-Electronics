import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold gradient-text">404</h1>
        <p className="text-foreground/50 mt-4 text-lg">Page not found</p>
        <Link
          href="/"
          className="inline-block mt-8 px-6 py-3 rounded-xl bg-gold text-black font-semibold hover:bg-gold-light transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
