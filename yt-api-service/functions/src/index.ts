import * as functions from "firebase-functions/v1";
import {initializeApp} from "firebase-admin/app";
import {Firestore} from "firebase-admin/firestore";
import * as logger from "firebase-functions/logger";

initializeApp();

const firestore = new Firestore();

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
