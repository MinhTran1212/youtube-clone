import { getFunctions, httpsCallable } from "firebase/functions";

const functions = getFunctions(undefined, "asia-east2");

const generateUploadUrl = httpsCallable(functions, 'generateUploadUrl');

export async function uploadVideo(file: File){
    const response: any = await generateUploadUrl({
        fileExtension: file.name.split('.').pop()
    });

    // upload the file
    await fetch(response?.data?.url, {
        method: 'PUT',
        body: file,
        headers: {
            'Content-Type': file.type
        }
    });
    return;
}