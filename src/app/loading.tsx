import Image from "next/image";

export default function Loading() {
  return (
    <main className="kiregha-loader" role="status" aria-label="Loading Kiregha Corp">
      <div className="kiregha-loader-orbit" aria-hidden="true" />
      <Image className="kiregha-loader-mark" src="/kiregha-mark.svg" alt="" width={72} height={72} priority />
      <div className="kiregha-loader-name">KIREGHA <b>CORP</b></div>
      <div className="kiregha-loader-tagline">Elements of progress</div>
      <div className="kiregha-loader-line" aria-hidden="true"><span /></div>
    </main>
  );
}
