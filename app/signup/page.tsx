import { Field, FieldGroup, FieldLabel, FieldLegend } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SignUp() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-600 via-slate-700 to-slate-900">
      <div className="w-full max-w-md px-8 py-12 rounded-3xl bg-white/12 border border-white/20 shadow-[0_18px_60px_rgba(15,23,42,0.5)] backdrop-blur-2xl">
        <div className="flex flex-col gap-3 mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-slate-50">
            Create an account
          </h1>
          <p className="text-lg text-slate-100">
            Join the game and track your tic-tac-toe wins.
          </p>
        </div>

        <form className="flex flex-col gap-7">
          <FieldGroup>
            <FieldLegend className="text-slate-100 text-xl">Sign Up</FieldLegend>
            <div className="flex flex-col gap-5">
              <Field>
                <FieldLabel className="text-slate-100 text-base">Email address</FieldLabel>
                <Input
                  type="email"
                  placeholder="username@gmail.com"
                  required
                  className="bg-slate-900/40 border-slate-700 text-slate-100 placeholder:text-slate-400 text-base py-3"
                />
              </Field>

              <Field>
                <FieldLabel className="text-slate-100 text-base">Password</FieldLabel>
                <Input
                  type="password"
                  placeholder="••••••••"
                  required
                  className="bg-slate-900/40 border-slate-700 text-slate-100 placeholder:text-slate-400 text-base py-3"
                />
              </Field>
            </div>
          </FieldGroup>

          <Button
            type="submit"
            className="w-full rounded-xl bg-sky-500 text-white hover:bg-sky-400 shadow-lg shadow-sky-900/30 text-lg py-3.5"
          >
            Create Account
          </Button>

          <p className="text-center text-lg text-slate-100">
            Already have an account?{" "}
            <Link href="/login" className="text-sky-300 hover:text-sky-200 font-semibold">
              Log in
            </Link>
          </p>

          <p className="text-center text-base text-slate-200">
            <Link href="/" className="text-sky-300 hover:text-sky-200 font-semibold">Back to home</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
