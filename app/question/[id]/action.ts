"use server"

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server";

export async function addComment(formData: FormData) {
    const supabase = await createClient();

    const questionId = formData.get("question_id") as string
    const parentId = formData.get("parent_id") as string | null
    const body = (formData.get("body") as string ).trim()

    if (!body) return

    const {error} = await supabase.from("comments").insert({
        question_id :Number(questionId),
        parent_id: parentId ? Number(parentId) : null,
        body,
    })
    if (error) throw new Error(error.message)

    revalidatePath(`/question/${questionId}`)  

}