"use server"

import { revalidatePath } from "next/cache"
import { createClient} from "@/utils/supabase/server"
import { randomUUID } from "crypto"
import { redirect } from "next/navigation"
import { title } from "process"

export async function addQuestion(formData: FormData){

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    console.log("投稿ユーザー:", user?.id)
    if (!user) redirect("/login")


    const question_content = (formData.get("question_content") as string).trim()
    const question_title = question_content.slice(0, 30) //タイトルは質問内容の最初の30文字
    const question_genre = Number(formData.get("question_genre"))
    const image = formData.get("image") as File | null

    if (!question_content) return
    let imageUrl:string | null = null
    if (image && image.size > 0){
        const ext = image.name.split(".").pop()?.toLowerCase() ?? "png"
        const path =`${crypto.randomUUID()}.${ext}`
        const {error: uploadError} = await supabase.storage
        .from("question-images")
        .upload(path,image)
        if (uploadError) throw new Error(uploadError.message)
            imageUrl = supabase.storage.from("question-images").getPublicUrl(path).data.publicUrl

    }
    const {error} = await supabase.from("questions").insert({
        title: question_title,
        content: question_content,
        genre : question_genre,
        image_url: imageUrl,

    })

    if (error) throw new Error(error.message)
    
    revalidatePath("/question")
    redirect("/question")
}
