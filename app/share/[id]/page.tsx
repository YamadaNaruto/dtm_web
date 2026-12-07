import { createClient } from '@/utils/supabase/server'
import React, { Suspense } from 'react'
import { FEEDBACK_TYPES, GENRES } from '../option'
import { connection } from 'next/server'
import { addComment } from './action'

export default function MusicDetail({
  params,
}:{
params:Promise<{id:string}>

})
{
  return(
     <div className='flex flex-col gap-4 p-4'>
             <header>
               <h1 className="header-log">
               <a href="/">withDTM</a>
               </h1>
               <a href="/login">ログイン･新規登録</a>
             </header>
           
             {/*質問の本文*/ }
             <Suspense fallback = {<p>読み込み中...</p>}>
               <Music params={params}/>
             </Suspense>
             <h2 className='text-xl font-bold'>コメント</h2>
             <Suspense fallback = {<p>読み込み中...</p>}>
              
               <Comments params={params}/>
             </Suspense>
      </div>
  )


}
async function Music({params}:{params: Promise<{id:string}>} ) {
  const {id} = await params
  await connection()
  const supabase = await createClient()
  const {data: detail} = await supabase
  .from("posts")
  .select("*")
  .eq("id",id)
  .single()

  if (!detail) return <p>曲がありません</p>
  return (
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-bold'>{detail.title}</h1>
        <a
        href={detail.url}
        className="text-blue-600 hover:text-blue-800 underline underline-offset-2" target='_blank' rel='noopener noreferrer'
        >曲へのリンク</a>
        <p>{GENRES.find((g) => g.id === detail.genre)?.name}</p>
        <p>{FEEDBACK_TYPES.find((f) => f.id === detail.feedback_type)?.name}</p>
        
      </div>
    )
  
}
async function Comments({params}: {params: Promise<{id:string}>}){
    const {id} = await params
    await connection()
    const supabase = await createClient()

    const {data: comments} = await supabase
      .from("m_comments")
      .select("id, comment, parent_id, created_at")
      .eq('music_id',id)
      .order("created_at")

    const all = comments ?? []
    const topLevel = all.filter((c) => c.parent_id === null)
    const repliesOf = (commentId: number) => all.filter((c) => c.parent_id === commentId)
  
    return(
      <>
    

      <ul className='flex flex-col gap-3'>
        {topLevel.map((comment) => (
          <li key={comment.id} className='rounded-md border border-gray-300 p-3'>
            <p>{comment.comment}</p>

            {/*返信一覧(少し右にずらす) */}
            <ul className='ml-6 mt-2 flex flex-col gap-2 border-l-2 border-gray-200 pl-3'>
              {repliesOf(comment.id).map((reply) => (
                <li key={reply.id}>{reply.comment}</li>
              ))}
        
      </ul>

      {/*返信フォーム(クリックで開く) */}
      <details className='mt-2'>
        <summary className='cursor-pointer text-sm text-blue-600'>返信する</summary>
        <CommentForm questionId={id} parentId={comment.id}/>
      </details>
    </li>
        ))}
        </ul>
        {/*新しいコメント */}
        <CommentForm questionId={id}/>
  
  </>
  )
  }
function CommentForm({ questionId, parentId}: {questionId: string; parentId?:number}){
    return (
      <form action={addComment} className='mt-2 flex flex-col gap-2'>
        <input type='hidden' name='music_id' value={questionId}/>
        {parentId && <input type='hidden' name='parent_id' value={parentId}/>}
        <textarea
         name='comment'
         rows={3}
         required
         placeholder={parentId ? "返信を書く":"コメントを書く"}
         className='w-full rounded-md border border-gray-300 px-3 py-2'
         />
         <button type='submit' className='self-end rounded-md border border-black px-4 py-2'>
          {parentId ? "返信" :"コメントする"}
         </button>
      </form>
    )
  }
  