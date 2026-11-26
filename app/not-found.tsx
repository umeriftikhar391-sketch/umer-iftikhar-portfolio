import Link from "next/link";
import { BookButton } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center pt-24">
      <div className="wrap text-center">
        <span className="eyebrow">404</span>
        <h1 className="h-sec mt-4">This page took a wrong turn.</h1>
        <p className="lede mx-auto mt-5 max-w-md">The link may be old. Try the homepage or book a call.</p>
        <div className="mt-8 flex justify-center gap-3"><Link href="/" className="btn btn-ghost">Go home</Link><BookButton loc="404" /></div>
      </div>
    </section>
  );
}
