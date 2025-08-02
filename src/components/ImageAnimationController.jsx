import React, { useState, useRef } from "react";
import ImageAnimationEngine from "./ImageAnimationEngine";

const ImageAnimationController = () => {
  const [imageFile, setImageFile] = useState(null);
  const [audioFile, setAudioFile] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationSettings, setAnimationSettings] = useState({
    fadeIn: { duration: 1, ease: "power2.out" },
    fadeOut: { duration: 1, ease: "power2.in" },
    zoom: { min: 1, max: 1.5, duration: 2, ease: "power1.inOut" },
    pan: { range: 50, duration: 3, ease: "power1.inOut" },
    colorTransition: { duration: 2, ease: "power2.inOut" },
    morphing: { enabled: true, intensity: 0.5 },
  });

  const imageInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
    } else {
      alert("Please select a valid image file.");
    }
  };

  const handleAudioUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith("audio/")) {
      setAudioFile(file);
    } else {
      alert("Please select a valid audio file.");
    }
  };

  const handleStartAnimation = () => {
    if (!imageFile || !audioFile) {
      alert("Please upload both an image and audio file.");
      return;
    }
    setIsAnimating(true);
  };

  const handleStopAnimation = () => {
    setIsAnimating(false);
  };

  const handleAnimationComplete = () => {
    setIsAnimating(false);
    console.log("Animation completed!");
  };

  const updateSetting = (category, key, value) => {
    setAnimationSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  const resetFiles = () => {
    setImageFile(null);
    setAudioFile(null);
    setIsAnimating(false);
    if (imageInputRef.current) imageInputRef.current.value = "";
    if (audioInputRef.current) audioInputRef.current.value = "";
  };

  return (
    <div className="image-animation-controller">
      <div className="card mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Image Animation Engine
        </h2>

        {/* File Upload Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Image Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Image Upload
            </h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <button
                onClick={() => imageInputRef.current?.click()}
                className="btn-secondary mb-2"
              >
                Choose Image
              </button>
              {imageFile && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600">
                    Selected: {imageFile.name}
                  </p>
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt="Preview"
                    className="mt-2 max-w-full h-32 object-cover rounded"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Audio Upload */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Audio Upload
            </h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="hidden"
              />
              <button
                onClick={() => audioInputRef.current?.click()}
                className="btn-secondary mb-2"
              >
                Choose Audio
              </button>
              {audioFile && (
                <div className="mt-2">
                  <p className="text-sm text-gray-600">
                    Selected: {audioFile.name}
                  </p>
                  <audio
                    controls
                    className="mt-2 w-full"
                    src={URL.createObjectURL(audioFile)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={handleStartAnimation}
            disabled={!imageFile || !audioFile || isAnimating}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start Animation
          </button>
          <button
            onClick={handleStopAnimation}
            disabled={!isAnimating}
            className="btn-danger disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Stop Animation
          </button>
          <button onClick={resetFiles} className="btn-secondary">
            Reset Files
          </button>
        </div>
      </div>

      {/* Animation Engine */}
      {imageFile && audioFile && (
        <div className="card">
          <ImageAnimationEngine
            imageFile={imageFile}
            audioFile={audioFile}
            isAnimating={isAnimating}
            onAnimationComplete={handleAnimationComplete}
            settings={animationSettings}
          />
        </div>
      )}

      {/* Instructions */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="text-sm font-medium text-blue-800 mb-2">
          How to Use the Image Animation Engine
        </h3>
        <div className="text-xs text-blue-700 space-y-1">
          <p>1. Upload an image file (JPG, PNG, GIF supported)</p>
          <p>2. Upload an audio file (MP3, WAV, OGG supported)</p>
          <p>3. Click "Start Animation" to begin the synchronized animation</p>
          <p>
            4. The image will animate in sync with the audio using facial
            detection
          </p>
          <p>
            5. Use the control buttons to trigger additional effects during
            playback
          </p>
        </div>
      </div>
    </div>
  );
};

export default ImageAnimationController;
