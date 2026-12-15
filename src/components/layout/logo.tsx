import Link from "next/link";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="brand-logo" aria-label="Kiregha Corp home">
      <span className="brand-mark" aria-hidden="true">
        <span>K</span>
      </span>
      <span className={inverse ? "brand-name inverse" : "brand-name"}>
        KIREGHA <b>CORP</b>
      </span>
    </Link>
  );
}
