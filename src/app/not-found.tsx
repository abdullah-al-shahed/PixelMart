import Link from "next/link";
import { linkOutline, linkPrimary } from "@/lib/button-styles";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-bold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted-foreground">
        The page you are looking for does not exist or may have been removed.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className={linkPrimary}>Go Home</Link>
        <Link href="/products" className={linkOutline}>Explore Products</Link>
      </div>
    </div>
  );
}