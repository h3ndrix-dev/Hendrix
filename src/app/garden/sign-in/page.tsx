import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createPageMetadata } from "@/lib/page-metadata";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { signInWithPassword } from "./actions";
import styles from "./sign-in.module.css";

export const metadata = {
  ...createPageMetadata("Owner sign in — HENDRIX", "Sign in to the private HENDRIX Garden editor."),
  robots: { index: false, follow: false },
};

type SignInPageProps = {
  searchParams: Promise<{ error?: string }>;
};

async function SignInContent({ searchParams }: SignInPageProps) {
  await connection();
  const params = await searchParams;
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getUser();
  if (data.user) redirect("/garden/editor");

  const errorMessage = params.error === "unavailable"
    ? "Sign in is temporarily unavailable. Please try again shortly."
    : params.error
      ? "Those sign-in details could not be verified. Please try again."
      : null;

  return (
    <section className={"container " + styles.signInPage} aria-labelledby="garden-sign-in-title">
      <div className={styles.signInPanel}>
        <p className="eyebrow">HENDRIX / PRIVATE GARDEN</p>
        <h1 id="garden-sign-in-title">Welcome back.</h1>
        <p className={styles.intro}>Sign in to write and tend to your ideas.</p>

        {errorMessage && (
          <p className={styles.formError} role="alert">{errorMessage}</p>
        )}

        <form action={signInWithPassword} className={styles.form}>
          <label htmlFor="garden-email">Email address</label>
          <input
            id="garden-email"
            name="email"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            required
          />

          <label htmlFor="garden-password">Password</label>
          <input
            id="garden-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />

          <button className={styles.primaryButton} type="submit">Sign in</button>
        </form>

        <Link className={styles.backLink} href="/garden">Back to the public Garden</Link>
      </div>
    </section>
  );
}

function SignInLoading() {
  return (
    <div className={"container " + styles.signInPage}>
      <p className="eyebrow" role="status">Opening owner sign in…</p>
    </div>
  );
}

export default function GardenSignInPage(props: SignInPageProps) {
  return (
    <Suspense fallback={<SignInLoading />}>
      <SignInContent searchParams={props.searchParams} />
    </Suspense>
  );
}
