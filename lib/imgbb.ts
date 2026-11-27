// DEMO: upload ছাড়াই browser-এর local preview URL
export const uploadImage = async (file: File): Promise<string> => URL.createObjectURL(file)
