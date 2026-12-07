import React from 'react'
import ImageInput from './ImageInput'
import { addQuestion } from './action'

export default function post() {
    //質問を投稿する
  return (
    //質問内容，画像が添付できる,質問ジャンルを選択
    <div className='content' >
      <h1>質問投稿</h1>
      <form className='flex flex-col gap-4' action={addQuestion}>
        <div className='flex flex-col gap-1'>
          <label htmlFor='question_genre'>ジャンル</label>
          <select id='question_genre' name='question_genre' required className='border border-black'>
            <option value="">選択してください</option>
            <option value="1">ミックス・マスタリング</option>
            <option value="2">作曲・アレンジ</option>
            <option value="3">DAW・ソフトの使い方</option>
            <option value="4">その他</option>
          </select>
        
          <label htmlFor='question_content'>質問</label>
          <textarea name='question_content' id='question_content'  className='border border-black' required rows={6}/>
        </div>
        <ImageInput/>
        <button className='self-center rounded-md border border-block px-4 py-2' type='submit'>送信</button>

        

      </form>

    </div>

   
  )
}
