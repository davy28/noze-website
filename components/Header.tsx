"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function Header() {
  const { count } = useCart();
  return (
    <header className="header">
      <div className="wrap">
        <Link href="/" className="logo">NOZÉ</Link>
        <nav aria-label="Main" className="nav">
          <Link href="/#build">Build your Bar</Link>
          <Link href="/#refills">Refills</Link>
          <Link href="/#scents">Scents</Link>
          <Link href="/#business">For business</Link>
        </nav>
        <Link href="/cart" className="cart-link" aria-label={`Cart, ${count} items`}>
          <span>Cart</span>
          <span className="cart-count">{count}</span>
        </Link>
      </div>
    </header>
  );
}
