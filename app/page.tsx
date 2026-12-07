import { createClient } from "@/utils/supabase/server";
import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

export default function Home() {
  return (

    //仮サイト名withDTM
    <div className="content">
      <header className="flex items-center justify-between px-4 py-2" >
        <h1 className="header-log">
        <a href="/">withDTM</a>
      </h1>
      <Suspense fallback={null}>
        <AuthStatus />
      </Suspense>
      </header>

      <div className="image-logo">
        <Image src="/free-dtmsource.jpeg" alt="DTM" width={600} height={400} loading="eager"/>
      </div>
      <ul className="category">
        <li>
          <a href="/share">音楽共有</a>
        </li>

        <li>
          <a href="/question">質問</a>
        </li>
      </ul>




    </div>
  );
}

//ログインしてるかどうかを判断してログインしてたらメールアドレスを表示，してなかったらログイン，新規登録を表示
export async function AuthStatus() {
  await connection()
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser()

  if (user) {
    const initial = user.email?.charAt(0).toUpperCase() ?? "?"

    return (
      <Link
        href="/profile"
        title={user.email}
        aria-label="プロフィール"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white hover:bg-blue-700"
        >
          {initial}
        </Link>
      )
  }
  return <a href="/login">ログイン･新規登録</a>
}
