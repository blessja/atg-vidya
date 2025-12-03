"use client";
import React, { useEffect, useRef, useState } from "react";

interface ChromaVideoProps {
  src: string;
  muted?: boolean;
}

const ChromaVideo: React.FC<ChromaVideoProps> = ({ src, muted = true }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  console.log(isReady);
  // Render video frames to canvas with chroma key
  const renderFrame = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (video.paused || video.ended) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    try {
      const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const l = frame.data.length / 4;

      for (let i = 0; i < l; i++) {
        const r = frame.data[i * 4 + 0];
        const g = frame.data[i * 4 + 1];
        const b = frame.data[i * 4 + 2];

        // Chroma key: remove green screen
        if (g > 150 && r < 120 && b < 120) {
          frame.data[i * 4 + 3] = 0;
        }
      }

      ctx.putImageData(frame, 0, 0);
    } catch (err) {
      // Likely a CORS error; skip
      console.warn("Canvas is tainted, skipping frame:", err);
    }

    requestAnimationFrame(renderFrame);
  };

  // Initialize video and canvas whenever src changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const handleLoaded = async () => {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      setIsReady(true);

      try {
        await video.play();
        renderFrame();
      } catch (err) {
        console.warn("Autoplay blocked, waiting for user interaction:", err);
      }
    };

    video.addEventListener("loadeddata", handleLoaded);

    // Reload video src to trigger loadeddata
    video.load();

    return () => {
      video.removeEventListener("loadeddata", handleLoaded);
    };
  }, [src]);

  // Retry play when muted state changes (for user toggle)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (err) {
        console.warn("Play failed on mute toggle:", err);
      }
    };

    playVideo();
  }, [muted]);

  return (
    <div className="relative h-full w-full">
      {/* Invisible video for iOS & autoplay */}
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted={muted}
        playsInline
        crossOrigin="anonymous"
        style={{
          width: 1,
          height: 1,
          opacity: 0,
          position: "absolute",
          left: 0,
          top: 0,
        }}
      />
      {/* Canvas where chroma key is applied */}
      <canvas ref={canvasRef} className="h-full w-full md:max-h-[674px] md:max-w-[674px]" />
    </div>
  );
};

export default ChromaVideo;
