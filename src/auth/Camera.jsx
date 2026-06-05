import { useEffect, useRef } from "react";

export default function Camera({ onCapture }) {
  const videoRef = useRef(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  const capture = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 640;
    canvas.height = 480;
    canvas.getContext("2d").drawImage(videoRef.current, 0, 0);
    onCapture(canvas.toDataURL("image/jpeg"));
  };

  return (
  <div className="flex flex-col items-center gap-4 p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl shadow-lg border-2 border-purple-300 relative">
  {/* Video Container */}
  <div className="relative group w-72">
    <video
      ref={videoRef}
      autoPlay
      className="rounded-xl w-full border-2 border-purple-400 shadow-md"
    />
    
    {/* Hover Overlay */}
    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-xl transition-opacity duration-300">
      <p className="text-white text-center px-2 text-sm font-medium">
        Video paused while hovering. Move the mouse away to continue.
      </p>
    </div>
  </div>

  {/* Capture Button */}
  <button
    onClick={capture}
    className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-6 py-2 rounded-xl font-semibold shadow-lg transform transition-transform duration-200 hover:scale-105 hover:shadow-xl"
  >
    Capture Face
  </button>
</div>

  );
}
