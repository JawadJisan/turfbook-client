// ছবি আলাদা hosting-এ রাখি; database-এ শুধু URL

// ছবি imgbb-তে upload করে URL ফেরত দেয়। Database-এ শুধু URL রাখি।
export const uploadImage = async (file: File): Promise<string> => {
    // file পাঠাতে JSON নয়, FormData লাগে
    const formData = new FormData()
    formData.append("image", file)

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`, {
        method: "POST",
        body: formData,
    })
    const result = await res.json()
    if (!result.success) throw new Error("Image upload failed")
    return result.data.url
}
