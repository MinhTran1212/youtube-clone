import * as functions from "firebase-functions/v1";
import {initializeApp} from "firebase-admin/app";
import {Firestore} from "firebase-admin/firestore";
import * as logger from "firebase-functions/logger";
import {Storage} from "@google-cloud/storage";
import {onCall} from "firebase-functions/v2/https";

initializeApp();

const firestore = new Firestore();
const storage = new Storage();


const rawVideoBucketName = "minhtran-yt-raw-video";

export const createUser = functions
  .region("asia-east2")
  .auth
  .user()
  .onCreate(async (user: functions.auth.UserRecord): Promise<void> => {
    const userInfo = {
      uid: user.uid,
      email: user.email || null,
      photoUrl: user.photoURL || null,
    };

    try {
      await firestore.collection("users").doc(user.uid).set(userInfo);
      logger.info(`User Created: ${JSON.stringify(userInfo)}`);
    } catch (error) {
      logger.error("Error saving user to Firestore", error);
    }
  });

export const generateUploadUrl = onCall({region: "asia-east2",
  maxInstances: 1}, async (request) => {
  if (!request.auth) {
    throw new functions.https.HttpsError(
      "failed-precondition",
      "The function must be called while authenticated",
    );
  }

  const auth = request.auth;
  const data = request.data;
  const bucket = storage.bucket(rawVideoBucketName);

  const fileName = `${auth.uid}-${Date.now()}.${data.fileExtension}`;

  const [url] = await bucket.file(fileName).getSignedUrl({
    version: "v4",
    action: "write",
    expires: Date.now() + 15 * 60 * 1000,
  });

  return {url, fileName};
});

const videoCollectionId = "videos";

export interface Video {
  id?: string,
  uid?: string,
  filename?: string,
  status?: "processing" | "processed",
  title?: string,
  description?: string
}

export const getVideos = onCall({region: "asia-east2", maxInstances: 1},
  async () => {
    const querySnapshot =
    await firestore.collection(videoCollectionId).limit(10).get();
    return querySnapshot.docs.map((doc) => doc.data());
  });
