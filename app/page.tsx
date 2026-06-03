import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#dceaf0] flex items-center justify-center">
      <div className="text-center">

        <p className="font-bold tracking-widest text-orange-500">
          GACHA MESSAGE MAKER
        </p>

        <h1 className="text-6xl font-black mt-4">
          Build a tiny
          <br />
          message gacha
        </h1>

        <Link
          href="/create"
          className="mt-10 inline-block px-8 py-4 border-4 border-black rounded-full"
        >
          Create Yours
        </Link>

      </div>
    </main>
  );
}