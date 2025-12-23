import { Board } from "./board";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
      <div className="flex flex-col items-center gap-8 px-4 py-10 rounded-3xl bg-black/30 border border-white/5 shadow-[0_18px_60px_rgba(15,23,42,0.9)] backdrop-blur-xl">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-50">
            Tic-Tac-Toe
          </h1>
          <p className="text-sm md:text-base text-slate-400">
            Play a quick game of X and O on a clean, minimal board.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Board rows={4} cols={4} />
          <p className="text-xs text-slate-500">
            First player is{" "}
            <span className="font-semibold text-sky-400">X</span>.
          </p>
        </div>
      </div>
    </main>
  );
}