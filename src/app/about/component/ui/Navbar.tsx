import Link from "next/link";
import Admin from "@/app/admin/page";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/admin">Admin</Link>
    </nav>
  );
}
