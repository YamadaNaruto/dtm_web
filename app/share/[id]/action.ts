"use server"

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addComment(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect("/login")

    const music_id = formData.get("music_id") as string
    const parentId = formData.get("parent_id") as string | null
    const comment = (formData.get("comment") as string ).trim()

    if (!comment) return

    const {error} = await supabase.from("m_comments").insert({
        music_id :Number(music_id),
        parent_id: parentId ? Number(parentId) : null,
        comment,
    })
    if (error) throw new Error(error.message)

    revalidatePath(`/share/${music_id}`)  

}
