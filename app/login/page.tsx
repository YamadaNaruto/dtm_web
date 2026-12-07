import { Suspense } from "react"
import { login, signup} from "./action"

export default function LoginPage({
  searchParams,

}: {
  searchParams: Promise<{ error?: string}>

}) {
  return (
    <form className="flex flex-col">
      <label htmlFor="email">メールアドレス</label>
      <input id="email" name="email" type="email" required/>

      <label htmlFor="password">パスワード</label>
      <input id="password" name="password" type="password" required/>

      <Suspense fallback={null}>
        <ErrorMessage searchParams={searchParams} />
      </Suspense>

      <button formAction={login}>ログイン</button>
      <button formAction={signup}>新規登録</button>
    </form>
  )
}

async function ErrorMessage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string}>
}) {
  const { error } = await searchParams
  return error ? <p style={{color: "red"}}>{error}</p> : null
}
