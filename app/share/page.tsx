import { createClient } from "@/utils/supabase/server"
import Link from "next/link"
import { connection } from "next/server"
import { Suspense } from "react"
import { AuthStatus } from "../page"

export default function page() {
  return (
    //ポストされた曲をリストする
    <div className="content">
      <header className="flex items-center gap-4 py-2">
      <h1 className="header-log">
        <a href="/">withDTM</a>
      </h1>
      <Suspense fallback={null}>
        <AuthStatus/>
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
      <h1>投稿された曲</h1>
      <Link href="/share/music_post">曲をポストする</Link>
      <Suspense fallback={<p>読み込み中...</p>}>
        <Musiclist/>
      </Suspense>

    </div>
  )
}

async function Musiclist() {
  //postsから投稿された曲を持ってきて表示する
  await connection()
  const supabase = await createClient()

  const {data: musics,error} = await supabase
  .from("posts")
  .select("*")
  .order("created_at",{ascending: false})

  if (error) return<p>読み込みに失敗しました</p>

  if (musics.length === 0) return <p>まだ質問がありません</p>

  return(
    <ul className="flex flex-col gap-2">
      {musics.map((music) =>(
        <li key={music.id}>
          <Link href={`share/${music.id}`} className="rounded-md border border-gray-300 p-1 hover:bg-gray-50 active:bg-gray-100">{music.title}</Link>
        </li>

      ))

      }
    </ul>
  )
  
}