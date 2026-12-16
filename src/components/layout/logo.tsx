import Link from "next/link";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link href="/" className="brand-logo" aria-label="Kiregha Corp home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brand-mark-image" src="/kiregha-mark.svg" alt="" width="42" height="42" />
      <span className={inverse ? "brand-name inverse" : "brand-name"}>
        KIREGHA <b>CORP</b>
      </span>
    </Link>
  );
}
