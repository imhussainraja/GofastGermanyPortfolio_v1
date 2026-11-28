import Link from "next/link";

export default function NotFound() {
  return (
    <main className="error-page">
      <p className="eyebrow">404 / Page not found</p>
      <h1>Let&apos;s head home.</h1>
      <p>The page you are looking for could not be found.</p>
      <Link href="/" className="home-link">Back to GoFast Germany</Link>
    </main>
  );
}
