import Link from "next/link";

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16 bg-cream">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block text-3xl font-black" style={{ fontFamily: "Georgia,serif" }}>
            LUXE<span className="text-brand">SHOP</span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
