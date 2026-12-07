import React, { Suspense } from 'react'
import { AuthStatus } from '../page'

export default function page() {
  return (
    <div>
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
        <div>
            {/*プロフィール編集ボタン，プロフィール画面， */}
            <AuthStatus/>
            <a href='/edit_profil'>プロフィール編集</a>
        </div>
    </div>
  )
}
