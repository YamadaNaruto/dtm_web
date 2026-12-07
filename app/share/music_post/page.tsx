import React from 'react'
import { addmusic } from './action'
import { redirect } from 'next/navigation'

export default function post() {
    //曲をポストする処理
  return (
    
    //見出し，曲へのurl,ジャンル，アドバイス欲しいか褒められたいか選ぶ
    <div>
      <form className='flex flex-col gap-4' action={addmusic}>
        <div className='flex flex-col gap-1'>
          <h1 className='text-2xl font-bold'>曲の投稿</h1>
          <label htmlFor='title'>見出し</label>
          <input id='title' name='title' type='text' maxLength={30} required/>
        </div>
        <div className='flex flex-col gap-1'>
          <label htmlFor='url'>曲へのURL</label>
          <input id='url' name='url' type='url' placeholder='https://...' required/>
        </div>
        <div className='flex flex-col gap-1'>
          <label htmlFor='genre'>ジャンル</label>
            <select name='genre' required>
            <option value="">選択してください</option>
            <option value="1">EDM</option>
            <option value="2">ボカロ</option>
            <option value="3">バラード</option>
            <option value="4">hiphop</option>
            <option value="5">ロック</option>

            </select>
        </div>
        <div className='flex flex-col gap-1'>

          <label htmlFor='feedback'>フィードバックタイプ</label>
            <select name='feedback'>
            <option value="1">易しい</option>
            <option value="2">普通</option>
            <option value="3">厳しめ</option>
            </select>
        </div>
        <button className='self-center rounded-md' type='submit'>共有</button>
        
      </form>
    </div>
  )
}
