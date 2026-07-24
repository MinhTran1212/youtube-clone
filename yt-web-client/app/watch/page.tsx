'use client';

import { useSearchParams } from 'next/navigation'

export default function Watch() {
  const videoPrefix = 'https://storage.googleapis.com/minhtran-yt-processed-video/';
  const videoSrc = useSearchParams().get('v');
  const videoUrl = videoSrc ? `${videoPrefix}${videoSrc}` : null;

  return (
    <div>
      <h1>Watch Page</h1>
      {videoUrl ? <video controls src={videoUrl} /> : <p>No video selected.</p>}
    </div>
  );
}