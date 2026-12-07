import React from 'react'
import { Suspense } from 'react'
import { addComment } from './action'
import { createClient } from '@/utils/supabase/server'
import { connection } from 'next/server'

export default function QuestionDetailPage( {
  params,
}:{
    params:Promise<{id:string}>


  }) {
    return (
      
      <div className='flex flex-col gap-4 p-4'>
        <header>
          <h1 className="header-log">
          <a href="/">withDTM</a>
          </h1>
          <a href="/login">ログイン･新規登録</a>
        </header>
      
        {/*質問の本文*/ }
        <Suspense fallback = {<p>読み込み中...</p>}>
          <Question params={params}/>
        </Suspense>
        <h2 className='text-xl font-bold'>コメント</h2>
        <Suspense fallback = {<p>読み込み中...</p>}>
         
          <Comments params={params}/>
        </Suspense>
      </div>

    )
  }

  async function Question({params}: {params: Promise<{id:string}>}){
    const {id} = await params
    await connection()
    const supabase = await createClient()

    const {data: question} = await supabase
      .from("questions")
      .select("*")
      .eq("id",id)
      .single()

    if (!question) return <p>質問が見つかりません</p>

    return (
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-bold'>{question.title}</h1>
        <p className='whitespace-pre-wrap'>{question.content}</p>
        {question.image_url && (
          <img src={question.image_url} alt='添付画像' className='max-w-sm'/>
        )}
      </div>
    )
  }

  async function Comments({params}: {params: Promise<{id:string}>}){
    const {id} = await params
    await connection()
    const supabase = await createClient()

    const {data: comments} = await supabase
      .from("comments")
      .select("id, body, parent_id, created_at")
      .eq('question_id',id)
      .order("created_at")

    const all = comments ?? []
    const topLevel = all.filter((c) => c.parent_id === null)
    const repliesOf = (commentId: number) => all.filter((c) => c.parent_id === commentId)
  
    return(
      <>
    

      <ul className='flex flex-col gap-3'>
        {topLevel.map((comment) => (
          <li key={comment.id} className='rounded-md border border-gray-300 p-3'>
            <p>{comment.body}</p>

            {/*返信一覧(少し右にずらす) */}
            <ul className='ml-6 mt-2 flex flex-col gap-2 border-l-2 border-gray-200 pl-3'>
              {repliesOf(comment.id).map((reply) => (
                <li key={reply.id}>{reply.body}</li>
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
        <input type='hidden' name='question_id' value={questionId}/>
        {parentId && <input type='hidden' name='parent_id' value={parentId}/>}
        <textarea
         name='body'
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
  
  


