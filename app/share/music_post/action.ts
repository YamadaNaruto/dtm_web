"use server"

import { createClient } from "@/utils/supabase/server"
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addmusic(formData: FormData) {
    const supabase = await createClient();
    //ユーザ登録してるのか確認
    const { data: { user } } = await supabase.auth.getUser()
        console.log("投稿ユーザー:", user?.id)
        if (!user) redirect("/login")

    const user_id = user?.id
    const title = formData.get("title")as string
    const url = formData.get("url") as string
    const genre = Number(formData.get("genre"))
    const feedback_type = Number(formData.get('feedback') as string)

    if ( !title || !url || !genre) return

    const {error} = await supabase.from("posts").insert({
        title,
        url,
        genre,
        feedback_type,
        user_id
    })
    if (error) throw new Error(error.message)

    revalidatePath("/share")
    redirect("/share")


}