"use client"

import { useState } from "react"

export default function ImageInput(){
    const [preview, setPreview] = useState<string | null>(null)
    const [fileName,setFileName] = useState("")
    return (
        
        <div className="flex flex-col gap-1">
            <span>画像を添付 (任意)</span>
        

        <label
            htmlFor="image"
            className="flex h-48 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-gray-400 bg-gray-50 hover:border-blue-500 hover:bg-blue-50"
         >
            {preview ? (
                <img src={preview} alt="プレビュー" className="h-full object-contain"/>
            ) : (
                <>
                <span className="text-3xl"></span>
                <span>クリックして画像を選択</span>
                <span className="text-sm text-gray-500">PNG/ JPGなど</span>

                </>
            )
            }
            </label>

            <input 
                id="image"
                name="image"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                    const file = e.target.files?.[0]
                    setPreview(file ? URL.createObjectURL(file):null)
                    setFileName(file?.name ?? "")
                }}
            />

            {fileName && <p className="text-sm text-gray-600">選択中 : {fileName}</p>}
            </div>
    
    )
}