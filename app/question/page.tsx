import { createClient } from "@/utils/supabase/server";
import Link from "next/link"
import { connection } from "next/server";
import { Suspense } from "react";
import { AuthStatus } from "../page";

export default function page() {
  //質問がリストされてる，質問投稿ボタンがあり，遷移できるようにする
  return (
    <div>
      <header className="flex items-center gap-4 py-2">
      <h1 className="header-log">
        <a href="/">withDTM</a>
      </h1>
      <Suspense fallback={null}>
        <AuthStatus />
      </Suspense>
     
       <ul className="category">
        <li>
          <a href="/share">音楽共有</a>
        </li>
      
        <li>
          <a href="/question">質問</a>
        </li>
      </ul>
       </header>

       
      <div className="flex flex-col gap-4 p-4">
         <h1 className="text-2xl font-bold">最新の質問</h1>
        <Link href="/question/q_post">質問を投稿する</Link>

        <Suspense fallback={<p>読み込み中...</p>}>
          <QuestionList />
        </Suspense>
      </div>
     
      
      

    </div>
  )
}

async function QuestionList() {
  await connection()
  const supabase = await createClient();

  const { data: questions,error } = await supabase
    .from("questions")
    .select("*")
    .order("created_at", {ascending: false})

  if (error) return <p>読み込みに失敗しました:{error.message}</p>
  if (questions.length === 0) return <p>まだ質問がありません</p>

  return (
    <ul className="flex flex-col gap-2">
      {questions.map((question) => (
        <li key={question.id} >
          <Link href={`/question/${question.id}`} className="rounded-md border border-gray-300 p-1 hover:bg-gray-50 active:bg-gray-100">{question.title}</Link>
        </li>
      ))}
    </ul>
  )

}