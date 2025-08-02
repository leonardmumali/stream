import React, { useRef, useEffect, useState, useCallback } from "react";
import { saveAs } from "file-saver";

const VideoRecorder = ({
  isRecording,
  setIsRecording,
  isPaused,
  setIsPaused,
  settings,
}) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const outputCanvasRef = useRef(null);
  const previewCanvasRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const recordedChunksRef = useRef([]);
  const animationFrameRef = useRef(null);
  const previewAnimationRef = useRef(null);

  const [isStreamActive, setIsStreamActive] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [logoImage, setLogoImage] = useState(null);
  const [processedStream, setProcessedStream] = useState(null);

  // Process video preview with overlays
  const processPreview = useCallback(() => {
    if (!videoRef.current || !previewCanvasRef.current) return;

    const video = videoRef.current;
    const previewCanvas = previewCanvasRef.current;
    const ctx = previewCanvas.getContext("2d", { willReadFrequently: true });

    // Set canvas dimensions to match video
    const videoWidth = video.videoWidth || 1280;
    const videoHeight = video.videoHeight || 720;
    previewCanvas.width = videoWidth;
    previewCanvas.height = videoHeight;

    // Clear canvas
    ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);

    // Draw the original video first
    ctx.drawImage(video, 0, 0, previewCanvas.width, previewCanvas.height);

    // Apply background effects based on settings
    if (settings.background.type === "color" && settings.background.value) {
      // Create a temporary canvas for background processing
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = previewCanvas.width;
      tempCanvas.height = previewCanvas.height;
      const tempCtx = tempCanvas.getContext("2d", { willReadFrequently: true });

      // Draw background color
      tempCtx.fillStyle = settings.background.value;
      tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

      // Get video frame data for chroma key removal
      const imageData = ctx.getImageData(
        0,
        0,
        previewCanvas.width,
        previewCanvas.height
      );
      const data = imageData.data;

      // Enhanced chroma key removal with better detection
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Enhanced green screen detection with multiple thresholds
        const greenThreshold = 40;
        const blueThreshold = 30;
        const whiteThreshold = 20;

        // Check for green screen (more sensitive)
        if (g > r + greenThreshold && g > b + greenThreshold && g > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for blue screen
        else if (b > r + blueThreshold && b > g + blueThreshold && b > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for white screen
        else if (r > 200 && g > 200 && b > 200) {
          data[i + 3] = 0; // Make transparent
        }
      }

      // Put the processed image data back
      ctx.putImageData(imageData, 0, 0);

      // Composite with background
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(tempCanvas, 0, 0);
    } else if (settings.background.type === "image" && backgroundImage) {
      // Create a temporary canvas for background processing
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = previewCanvas.width;
      tempCanvas.height = previewCanvas.height;
      const tempCtx = tempCanvas.getContext("2d", { willReadFrequently: true });

      // Draw background image
      tempCtx.drawImage(
        backgroundImage,
        0,
        0,
        tempCanvas.width,
        tempCanvas.height
      );

      // Get video frame data for chroma key removal
      const imageData = ctx.getImageData(
        0,
        0,
        previewCanvas.width,
        previewCanvas.height
      );
      const data = imageData.data;

      // Enhanced chroma key removal
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Enhanced green screen detection with multiple thresholds
        const greenThreshold = 40;
        const blueThreshold = 30;
        const whiteThreshold = 20;

        // Check for green screen (more sensitive)
        if (g > r + greenThreshold && g > b + greenThreshold && g > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for blue screen
        else if (b > r + blueThreshold && b > g + blueThreshold && b > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for white screen
        else if (r > 200 && g > 200 && b > 200) {
          data[i + 3] = 0; // Make transparent
        }
      }

      // Put the processed image data back
      ctx.putImageData(imageData, 0, 0);

      // Composite with background
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(tempCanvas, 0, 0);
    } else if (settings.background.type === "blur") {
      // For blur, create a blurred version of the background only
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = previewCanvas.width;
      tempCanvas.height = previewCanvas.height;
      const tempCtx = tempCanvas.getContext("2d", { willReadFrequently: true });

      // Draw original video to temp canvas
      tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);

      // Apply blur to temp canvas
      tempCtx.filter = `blur(${settings.background.blurLevel}px)`;
      tempCtx.drawImage(tempCanvas, 0, 0);
      tempCtx.filter = "none";

      // Get the blurred background
      const blurredBackground = tempCtx.getImageData(
        0,
        0,
        tempCanvas.width,
        tempCanvas.height
      );

      // Clear main canvas and draw blurred background
      ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
      ctx.putImageData(blurredBackground, 0, 0);

      // Now overlay the original video with chroma key removal
      const videoImageData = ctx.getImageData(
        0,
        0,
        previewCanvas.width,
        previewCanvas.height
      );
      const videoData = videoImageData.data;

      // Enhanced chroma key removal for blur background
      for (let i = 0; i < videoData.length; i += 4) {
        const r = videoData[i];
        const g = videoData[i + 1];
        const b = videoData[i + 2];

        const greenThreshold = 40;
        const blueThreshold = 30;

        if (g > r + greenThreshold && g > b + greenThreshold && g > 100) {
          videoData[i + 3] = 0; // Make transparent
        } else if (b > r + blueThreshold && b > g + blueThreshold && b > 100) {
          videoData[i + 3] = 0; // Make transparent
        }
      }

      // Draw original video with transparency
      const videoCanvas = document.createElement("canvas");
      videoCanvas.width = previewCanvas.width;
      videoCanvas.height = previewCanvas.height;
      const videoCtx = videoCanvas.getContext("2d", {
        willReadFrequently: true,
      });

      videoCtx.drawImage(video, 0, 0, videoCanvas.width, videoCanvas.height);
      videoCtx.putImageData(videoImageData, 0, 0);

      // Composite video over blurred background
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(videoCanvas, 0, 0);
    } else {
      // For "none" - just draw original video
      ctx.drawImage(video, 0, 0, previewCanvas.width, previewCanvas.height);
    }

    // Add branding overlays
    if (settings.branding.logo && logoImage) {
      const logoSize = Math.min(100, previewCanvas.width * 0.15);
      const logoX = settings.branding.logoPosition.includes("left")
        ? 20
        : previewCanvas.width - logoSize - 20;
      const logoY = settings.branding.logoPosition.includes("top")
        ? 20
        : previewCanvas.height - logoSize - 20;

      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
    }

    // Add lower third
    if (
      settings.branding.lowerThird.visible &&
      settings.branding.lowerThird.name
    ) {
      const lowerThirdHeight = 80;
      const lowerThirdY = previewCanvas.height - lowerThirdHeight;

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = settings.branding.lowerThird.backgroundColor;
      ctx.fillRect(0, lowerThirdY, previewCanvas.width, lowerThirdHeight);

      ctx.fillStyle = settings.branding.lowerThird.color;
      ctx.font = "bold 24px Arial";
      ctx.fillText(settings.branding.lowerThird.name, 20, lowerThirdY + 35);

      ctx.font = "18px Arial";
      ctx.fillText(settings.branding.lowerThird.title, 20, lowerThirdY + 60);
    }

    // Continue preview processing
    previewAnimationRef.current = requestAnimationFrame(processPreview);
  }, [settings, backgroundImage, logoImage]);

  // Start camera stream
  const startStream = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setIsStreamActive(true);
    } catch (error) {
      console.error("Error accessing camera:", error);
      alert("Unable to access camera. Please check permissions.");
    }
  }, []);

  // Stop camera stream
  const stopStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setIsStreamActive(false);
    }
  }, []);

  // Process video for recording with overlays
  const processVideo = useCallback(() => {
    if (!videoRef.current || !canvasRef.current || !outputCanvasRef.current)
      return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const outputCanvas = outputCanvasRef.current;
    const outputCtx = outputCanvas.getContext("2d", {
      willReadFrequently: true,
    });

    // Set output canvas dimensions based on settings
    outputCanvas.width = settings.output.width;
    outputCanvas.height = settings.output.height;

    // Clear the output canvas
    outputCtx.clearRect(0, 0, outputCanvas.width, outputCanvas.height);

    // Draw the original video first
    outputCtx.drawImage(video, 0, 0, outputCanvas.width, outputCanvas.height);

    // Apply background effects based on settings
    if (settings.background.type === "color" && settings.background.value) {
      // Create a temporary canvas for background processing
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = outputCanvas.width;
      tempCanvas.height = outputCanvas.height;
      const tempCtx = tempCanvas.getContext("2d", { willReadFrequently: true });

      // Draw background color
      tempCtx.fillStyle = settings.background.value;
      tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

      // Get video frame data for chroma key removal
      const imageData = outputCtx.getImageData(
        0,
        0,
        outputCanvas.width,
        outputCanvas.height
      );
      const data = imageData.data;

      // Enhanced chroma key removal with better detection
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Enhanced green screen detection with multiple thresholds
        const greenThreshold = 40;
        const blueThreshold = 30;
        const whiteThreshold = 20;

        // Check for green screen (more sensitive)
        if (g > r + greenThreshold && g > b + greenThreshold && g > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for blue screen
        else if (b > r + blueThreshold && b > g + blueThreshold && b > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for white screen
        else if (r > 200 && g > 200 && b > 200) {
          data[i + 3] = 0; // Make transparent
        }
      }

      // Put the processed image data back
      outputCtx.putImageData(imageData, 0, 0);

      // Composite with background
      outputCtx.globalCompositeOperation = "source-over";
      outputCtx.drawImage(tempCanvas, 0, 0);
    } else if (settings.background.type === "image" && backgroundImage) {
      // Create a temporary canvas for background processing
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = outputCanvas.width;
      tempCanvas.height = outputCanvas.height;
      const tempCtx = tempCanvas.getContext("2d", { willReadFrequently: true });

      // Draw background image
      tempCtx.drawImage(
        backgroundImage,
        0,
        0,
        tempCanvas.width,
        tempCanvas.height
      );

      // Get video frame data for chroma key removal
      const imageData = outputCtx.getImageData(
        0,
        0,
        outputCanvas.width,
        outputCanvas.height
      );
      const data = imageData.data;

      // Enhanced chroma key removal with better detection
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // Enhanced green screen detection with multiple thresholds
        const greenThreshold = 40;
        const blueThreshold = 30;
        const whiteThreshold = 20;

        // Check for green screen (more sensitive)
        if (g > r + greenThreshold && g > b + greenThreshold && g > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for blue screen
        else if (b > r + blueThreshold && b > g + blueThreshold && b > 100) {
          data[i + 3] = 0; // Make transparent
        }
        // Check for white screen
        else if (r > 200 && g > 200 && b > 200) {
          data[i + 3] = 0; // Make transparent
        }
      }

      // Put the processed image data back
      outputCtx.putImageData(imageData, 0, 0);

      // Composite with background
      outputCtx.globalCompositeOperation = "source-over";
      outputCtx.drawImage(tempCanvas, 0, 0);
    } else if (settings.background.type === "blur") {
      // For blur, create a blurred version of the background only
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = outputCanvas.width;
      tempCanvas.height = outputCanvas.height;
      const tempCtx = tempCanvas.getContext("2d", { willReadFrequently: true });

      // Draw original video to temp canvas
      tempCtx.drawImage(video, 0, 0, tempCanvas.width, tempCanvas.height);

      // Apply blur to temp canvas
      tempCtx.filter = `blur(${settings.background.blurLevel}px)`;
      tempCtx.drawImage(tempCanvas, 0, 0);
      tempCtx.filter = "none";

      // Get the blurred background
      const blurredBackground = tempCtx.getImageData(
        0,
        0,
        tempCanvas.width,
        tempCanvas.height
      );

      // Clear main canvas and draw blurred background
      outputCtx.clearRect(0, 0, outputCanvas.width, outputCanvas.height);
      outputCtx.putImageData(blurredBackground, 0, 0);

      // Now overlay the original video with chroma key removal
      const videoImageData = outputCtx.getImageData(
        0,
        0,
        outputCanvas.width,
        outputCanvas.height
      );
      const videoData = videoImageData.data;

      // Enhanced chroma key removal for blur background
      for (let i = 0; i < videoData.length; i += 4) {
        const r = videoData[i];
        const g = videoData[i + 1];
        const b = videoData[i + 2];

        const greenThreshold = 40;
        const blueThreshold = 30;

        if (g > r + greenThreshold && g > b + greenThreshold && g > 100) {
          videoData[i + 3] = 0; // Make transparent
        } else if (b > r + blueThreshold && b > g + blueThreshold && b > 100) {
          videoData[i + 3] = 0; // Make transparent
        }
      }

      // Draw original video with transparency
      const videoCanvas = document.createElement("canvas");
      videoCanvas.width = outputCanvas.width;
      videoCanvas.height = outputCanvas.height;
      const videoCtx = videoCanvas.getContext("2d", {
        willReadFrequently: true,
      });

      videoCtx.drawImage(video, 0, 0, videoCanvas.width, videoCanvas.height);
      videoCtx.putImageData(videoImageData, 0, 0);

      // Composite video over blurred background
      outputCtx.globalCompositeOperation = "source-over";
      outputCtx.drawImage(videoCanvas, 0, 0);
    } else {
      // For "none" - just draw original video
      outputCtx.drawImage(video, 0, 0, outputCanvas.width, outputCanvas.height);
    }

    // Add branding overlays
    if (settings.branding.logo && logoImage) {
      const logoSize = Math.min(outputCanvas.width, outputCanvas.height) * 0.1;
      const logoX = settings.branding.logoPosition.includes("right")
        ? outputCanvas.width - logoSize - 20
        : 20;
      const logoY = settings.branding.logoPosition.includes("bottom")
        ? outputCanvas.height - logoSize - 20
        : 20;

      outputCtx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
    }

    // Add lower third
    if (settings.branding.lowerThird.visible) {
      // Create background for lower third
      outputCtx.fillStyle = settings.branding.lowerThird.backgroundColor;
      outputCtx.fillRect(0, outputCanvas.height - 80, outputCanvas.width, 80);

      // Add text
      outputCtx.fillStyle = settings.branding.lowerThird.color;
      outputCtx.font = "bold 24px Arial";
      outputCtx.textAlign = "left";

      if (settings.branding.lowerThird.name) {
        outputCtx.fillText(
          settings.branding.lowerThird.name,
          20,
          outputCanvas.height - 45
        );
      }

      if (settings.branding.lowerThird.title) {
        outputCtx.font = "18px Arial";
        outputCtx.fillText(
          settings.branding.lowerThird.title,
          20,
          outputCanvas.height - 20
        );
      }
    }

    // Continue processing if recording and not paused
    if (isRecording && !isPaused) {
      // Use setTimeout instead of requestAnimationFrame for more consistent frame rate
      setTimeout(() => {
        processVideo();
      }, 1000 / 30); // 30 FPS for recording
    }
  }, [isRecording, isPaused, settings, backgroundImage, logoImage]);

  // Start recording with processed stream
  const startRecording = useCallback(async () => {
    if (!streamRef.current) {
      console.error("No stream available for recording");
      alert("No video stream available. Please check your camera permissions.");
      return;
    }

    recordedChunksRef.current = [];

    try {
      console.log("Starting recording...");

      // Use original stream for better performance (no complex processing)
      let recordingStream = streamRef.current;

      // Only use processed stream if complex effects are enabled
      if (
        settings.background.type !== "none" ||
        settings.branding.logo ||
        settings.branding.lowerThird.visible
      ) {
        if (!outputCanvasRef.current) {
          console.error("Output canvas not available");
          alert("Recording canvas not ready. Please try again.");
          return;
        }

        // Create a MediaStream from the processed canvas with optimized settings
        recordingStream = outputCanvasRef.current.captureStream(30); // 30 FPS
        console.log("Using processed stream for recording");
      } else {
        console.log("Using original stream for recording (better performance)");
      }

      // Check for supported MIME types
      const supportedTypes = [
        "video/webm;codecs=vp9,opus",
        "video/webm;codecs=vp8,opus",
        "video/webm;codecs=h264,opus",
        "video/webm",
        "video/mp4",
      ];

      let selectedType = null;
      for (const type of supportedTypes) {
        if (MediaRecorder.isTypeSupported(type)) {
          selectedType = type;
          console.log("Selected recording format:", selectedType);
          break;
        }
      }

      if (!selectedType) {
        throw new Error("No supported video format found");
      }

      const options = {
        mimeType: selectedType,
        videoBitsPerSecond: 2500000, // Reduced bitrate for better performance
      };

      const mediaRecorder = new MediaRecorder(recordingStream, options);
      mediaRecorderRef.current = mediaRecorder;
      console.log("MediaRecorder created successfully");

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
          console.log("Recording chunk received, size:", event.data.size);
        }
      };

      mediaRecorder.onstop = () => {
        console.log("Recording stopped, creating download...");
        const blob = new Blob(recordedChunksRef.current, {
          type: selectedType,
        });
        const url = URL.createObjectURL(blob);

        // Create download link
        const a = document.createElement("a");
        a.href = url;
        a.download = `recording-${new Date()
          .toISOString()
          .slice(0, 19)
          .replace(/:/g, "-")}.webm`;
        a.click();

        URL.revokeObjectURL(url);
        console.log("Recording saved successfully");
      };

      mediaRecorder.onerror = (event) => {
        console.error("MediaRecorder error:", event);
        alert("Recording error occurred. Please try again.");
      };

      mediaRecorder.start(1000); // Collect data every second
      console.log("MediaRecorder started");
      setIsRecording(true);
      setRecordingTime(0);

      // Start video processing only if using processed stream
      if (
        settings.background.type !== "none" ||
        settings.branding.logo ||
        settings.branding.lowerThird.visible
      ) {
        processVideo();
      }
    } catch (error) {
      console.error("Error starting recording:", error);
      alert("Error starting recording. Please try again.");
    }
  }, [processVideo, settings]);

  // Stop recording
  const stopRecording = useCallback(() => {
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== "inactive"
    ) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setRecordingTime(0);
    }

    // Stop video processing
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  // Handle pause/resume
  const handlePauseResume = useCallback(() => {
    if (isRecording && mediaRecorderRef.current) {
      if (isPaused) {
        // Resume recording
        if (mediaRecorderRef.current.state === "paused") {
          mediaRecorderRef.current.resume();
        }
        setIsPaused(false);
        // Restart video processing
        processVideo();
      } else {
        // Pause recording
        if (mediaRecorderRef.current.state === "recording") {
          mediaRecorderRef.current.pause();
        }
        setIsPaused(true);
        // Stop video processing
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
          animationFrameRef.current = null;
        }
      }
    }
  }, [isRecording, isPaused, processVideo]);

  // Handle recording timer
  useEffect(() => {
    let interval;
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, isPaused]);

  // Load background image
  useEffect(() => {
    if (settings.background.type === "image" && settings.background.value) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => setBackgroundImage(img);
      img.src = settings.background.value;
    } else {
      setBackgroundImage(null);
    }
  }, [settings.background.type, settings.background.value]);

  // Load logo image
  useEffect(() => {
    if (settings.branding.logo) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => setLogoImage(img);
      img.src = settings.branding.logo;
    } else {
      setLogoImage(null);
    }
  }, [settings.branding.logo]);

  // Initialize stream on mount
  useEffect(() => {
    startStream();
    return () => stopStream();
  }, [startStream, stopStream]);

  // Start preview processing when video is ready
  useEffect(() => {
    const video = videoRef.current;
    if (video && isStreamActive) {
      const handleVideoReady = () => {
        // Start preview processing immediately
        processPreview();
      };

      // Try multiple events to ensure we catch when video is ready
      video.addEventListener("loadeddata", handleVideoReady);
      video.addEventListener("canplay", handleVideoReady);
      video.addEventListener("play", handleVideoReady);

      // Also start immediately if video is already ready
      if (video.readyState >= 2) {
        processPreview();
      }

      return () => {
        video.removeEventListener("loadeddata", handleVideoReady);
        video.removeEventListener("canplay", handleVideoReady);
        video.removeEventListener("play", handleVideoReady);
      };
    }
  }, [isStreamActive, processPreview]);

  // Force restart preview when settings change
  useEffect(() => {
    if (isStreamActive && previewAnimationRef.current) {
      // Restart preview processing when settings change
      cancelAnimationFrame(previewAnimationRef.current);
      processPreview();
    }
  }, [settings, backgroundImage, logoImage, processPreview]);

  // Cleanup animation frames
  useEffect(() => {
    return () => {
      if (previewAnimationRef.current) {
        cancelAnimationFrame(previewAnimationRef.current);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Handle recording state changes
  useEffect(() => {
    if (isRecording && !mediaRecorderRef.current) {
      startRecording();
    } else if (!isRecording && mediaRecorderRef.current) {
      stopRecording();
    }
  }, [isRecording, startRecording, stopRecording]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div>
      {/* Video Preview with Overlays */}
      <div className="relative">
        <div className="relative w-full" style={{ aspectRatio: "16/9" }}>
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full rounded-lg shadow-lg"
            style={{ aspectRatio: "16/9" }}
          />

          {/* Preview Canvas (overlay on video) */}
          <canvas
            ref={previewCanvasRef}
            className="absolute inset-0 w-full h-full rounded-lg pointer-events-none"
            style={{ aspectRatio: "16/9" }}
          />
        </div>

        {/* Output Canvas (hidden, used for processing) */}
        <canvas ref={outputCanvasRef} className="hidden" />

        {/* Processing Canvas (hidden, used for background removal) */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Overlay for recording status */}
        {isRecording && (
          <div className="absolute top-4 right-4">
            <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
              {isPaused ? "PAUSED" : "REC"}
            </span>
          </div>
        )}

        {/* Live Preview Indicator */}
        <div className="absolute top-4 left-4">
          <span className="bg-green-600 text-white px-2 py-1 rounded text-xs font-medium">
            Live Preview ✓
          </span>
        </div>

        {/* Recording Timer */}
        {isRecording && (
          <div className="absolute bottom-4 right-4">
            <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-medium">
              {formatTime(recordingTime)}
            </span>
          </div>
        )}
      </div>

      {/* Status Messages */}
      {!isStreamActive && (
        <div className="text-center text-gray-600 mt-3">
          <p>Camera access required. Please allow camera permissions.</p>
        </div>
      )}
    </div>
  );
};

export default VideoRecorder;
