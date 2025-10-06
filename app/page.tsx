import Image from "next/image";

export default function Page() {
  return (
    <>
      <h1>Kezdőoldal</h1>
      <p>Egyszerű Next.js frontendes projekt.</p>

      <Image src="/logo.png" alt="Logó" width={120} height={120} />
    </>
  );
}
