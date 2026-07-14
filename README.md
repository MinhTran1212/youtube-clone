# youtube-clone

A full-stack YouTube-inspired application that allows users to upload, process, and stream videos using an event-driven architecture on Google Cloud.

## Features

* User authentication with Firebase Authentication
* Secure video uploads
* Video metadata storage with Firestore
* Asynchronous video processing using FFmpeg
* Automatic video resizing to streaming-friendly resolutions
* Event-driven processing with Google Cloud Pub/Sub
* Scalable video processing on Google Cloud Run
* Containerized services using Docker
* Responsive frontend built with Next.js

---

## Tech Stack

### Frontend

* Next.js
* TypeScript

### Backend

* Express.js
* Firebase Functions

### Cloud & Infrastructure

* Google Cloud Storage
* Google Cloud Pub/Sub
* Google Cloud Run
* Docker

### Database & Authentication

* Firebase Firestore
* Firebase Authentication

### Media Processing

* FFmpeg

---

## Architecture

```text
                   User
                     │
                     ▼
              Next.js Frontend
                     │
                     ▼
               Express Backend
                     │
      ┌──────────────┴──────────────┐
      │                             │
      ▼                             ▼
Firebase Auth               Cloud Storage
(Authentication)             (Raw Videos)
                                     │
                                     ▼
                          Storage Event Notification
                                     │
                                     ▼
                              Google Cloud Pub/Sub
                                     │
                                     ▼
                             Google Cloud Run
                           (Video Processing Service)
                                     │
                               FFmpeg Processing
                                     │
                                     ▼
                       Cloud Storage (Processed Videos)
                                     │
                                     ▼
                           Firebase Firestore
                           (Video Metadata)
                                     │
                                     ▼
                              Next.js Frontend
```

---

## Project Structure

```text
youtube-clone/
│
├── yt-web-client/                  # Next.js application
├── backend/                   # Express API
├── video-processing-service/  # Cloud Run + FFmpeg service
│
├── README.md
├── .gitignore
└── .env.example
```

---

## How It Works

1. A user signs in using Firebase Authentication.
2. The frontend requests an upload URL from the backend.
3. The video is uploaded to a Google Cloud Storage bucket.
4. Cloud Storage publishes an event to a Pub/Sub topic.
5. Pub/Sub sends the event to a Cloud Run service.
6. Cloud Run downloads the video and processes it with FFmpeg.
7. The processed video is uploaded back to Cloud Storage.
8. Firestore stores metadata about the processed video.
9. The frontend displays the processed video to users.

---

## Local Development

### Clone the repository

```bash
git clone <repository-url>
cd youtube-clone
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file using `.env.example`.

Example:

```env
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=

RAW_VIDEO_BUCKET=
PROCESSED_VIDEO_BUCKET=

PUBSUB_TOPIC=

PORT=3000
```

### Start the application

```bash
npm run dev
```

---

## Deployment

The project is designed for deployment on Google Cloud.

Services used:

* Google Cloud Storage
* Google Cloud Pub/Sub
* Google Cloud Run
* Firebase Authentication
* Firebase Firestore
* Firebase Functions

The video processing service is packaged with Docker and deployed to Cloud Run.

---

## Future Improvements

* Multiple video resolutions (360p, 720p, 1080p)
* Adaptive bitrate streaming (HLS/DASH)
* Add a title and description to videos 
* Video thumbnails
* Like and comment system
* Search functionality
* User subscriptions
* Watch history
* Recommendation algorithm
* Video analytics
* CDN integration
* CI/CD pipeline with GitHub Actions

---

## Skills Demonstrated

* Full-stack web development
* REST API design
* Authentication and authorization
* Event-driven architecture
* Asynchronous processing
* Cloud-native application development
* Docker containerization
* Serverless computing
* Media processing with FFmpeg
* Google Cloud services integration
* Scalable backend design
* TypeScript development
