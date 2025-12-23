import Link from "next/link";
import { Board } from "./board";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-600 via-slate-700 to-slate-900">
      <div className="flex flex-col items-center gap-10 px-7 py-14 rounded-3xl bg-white/12 border border-white/20 shadow-[0_18px_60px_rgba(15,23,42,0.5)] backdrop-blur-2xl">
        <div className="flex flex-col items-center gap-3">
          <h1 className="text-5xl md:text-6xl font-semibold tracking-tight text-slate-50">
            Tic-Tac-Toe
          </h1>
          <p className="text-lg md:text-xl text-slate-100 text-center">
            Play a quick game of X and O on a clean, minimal board.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <Board rows={4} cols={4} />
          <p className="text-base md:text-lg text-slate-100">
            First player is <span className="font-semibold text-sky-300">X</span>.
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 text-xl md:text-xl text-slate-100">
          <Link href="/login" className="text-sky-300 hover:text-sky-200 font-semibold">
            Log in
          </Link>
          <Link href="/signup" className="text-sky-300 hover:text-sky-200 font-semibold">
            Sign up
          </Link>
        </div>
      </div>
    </main>
  );
}
