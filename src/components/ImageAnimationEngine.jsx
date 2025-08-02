import React, { useRef, useEffect, useState, useCallback } from 'react';
import { FaceMesh } from '@mediapipe/face_mesh';
import { Camera } from '@mediapipe/camera_utils';
import { gsap } from 'gsap';

const ImageAnimationEngine = ({ imageUrl, audioBlob, settings = {}, onAnimationComplete }) => {
  const canvasRef = useRef(null);
  const faceMeshRef = useRef(null);
  const cameraRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animationTimelineRef = useRef(null);

  const [isAnimating, setIsAnimating] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [audioData, setAudioData] = useState(null);
  const [facialLandmarks, setFacialLandmarks] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const animationSettings = {
    fadeIn: { duration: 1, ease: "power2.out", ...settings.fadeIn },
    fadeOut: { duration: 1, ease: "power2.in", ...settings.fadeOut },
    zoom: { min: 1, max: 1.5, duration: 2, ease: "power1.inOut", ...settings.zoom },
    pan: { xRange: 50, yRange: 50, duration: 3, ease: "power1.inOut", ...settings.pan },
    colorTransition: { duration: 2, ease: "power2.inOut", ...settings.colorTransition },
    morphing: { enabled: true, intensity: 0.3, ...settings.morphing },
    audioSync: { enabled: true, sensitivity: 0.5, ...settings.audioSync }
  };

  const initializeFaceMesh = useCallback(async () => {
    if (!canvasRef.current) return;

    const faceMesh = new FaceMesh({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5
    });

    faceMesh.onResults((results) => {
      if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        setFacialLandmarks(results.multiFaceLandmarks[0]);
        applyFacialAnimation(results.multiFaceLandmarks[0]);
      }
    });

    faceMeshRef.current = faceMesh;

    const camera = new Camera(canvasRef.current, {
      onFrame: async () => {
        if (faceMeshRef.current) {
          await faceMeshRef.current.send({ image: canvasRef.current });
        }
      },
      width: 640,
      height: 480
    });

    cameraRef.current = camera;
    await camera.start();
  }, []);

  const initializeAudioAnalysis = useCallback(async () => {
    if (!audioBlob) return;

    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.8;

    const audioBuffer = await audioContext.decodeAudioData(await audioBlob.arrayBuffer());
    const source = audioContext.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    audioContextRef.current = audioContext;
    analyserRef.current = analyser;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const analyzeAudio = () => {
      analyser.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
      setAudioData(average / 255);
      requestAnimationFrame(analyzeAudio);
    };
    analyzeAudio();
  }, [audioBlob]);

  const applyFacialAnimation = useCallback((landmarks) => {
    if (!canvasRef.current || !imageLoaded) return;

    const ctx = canvasRef.current.getContext('2d');
    const canvas = canvasRef.current;

    const upperLip = landmarks[13];
    const lowerLip = landmarks[14];
    const leftMouth = landmarks[61];
    const rightMouth = landmarks[291];

    const mouthOpenness = Math.abs(upperLip.y - lowerLip.y);
    const mouthWidth = Math.abs(leftMouth.x - rightMouth.x);

    if (animationSettings.morphing.enabled) {
      applyMouthMorphing(ctx, canvas, mouthOpenness, mouthWidth);
    }

    if (audioData && animationSettings.audioSync.enabled) {
      const audioIntensity = audioData * animationSettings.audioSync.sensitivity;
      applyAudioSyncMorphing(ctx, canvas, audioIntensity);
    }
  }, [imageLoaded, audioData, animationSettings]);

  const applyMouthMorphing = useCallback((ctx, canvas, mouthOpenness, mouthWidth) => {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    for (let y = centerY - 50; y < centerY + 50; y++) {
      for (let x = centerX - 50; x < centerX + 50; x++) {
        const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
        if (distance < 50) {
          const intensity = (50 - distance) / 50;
          const displacement = mouthOpenness * intensity * 0.1;
          
          const sourceX = Math.floor(x + displacement);
          const sourceY = Math.floor(y + displacement);
          
          if (sourceX >= 0 && sourceX < canvas.width && sourceY >= 0 && sourceY < canvas.height) {
            const sourceIndex = (sourceY * canvas.width + sourceX) * 4;
            const targetIndex = (y * canvas.width + x) * 4;
            
            data[targetIndex] = data[sourceIndex];
            data[targetIndex + 1] = data[sourceIndex + 1];
            data[targetIndex + 2] = data[sourceIndex + 2];
            data[targetIndex + 3] = data[sourceIndex + 3];
          }
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  const applyAudioSyncMorphing = useCallback((ctx, canvas, audioIntensity) => {
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const wave = Math.sin(x * 0.02 + audioIntensity * 10) * audioIntensity * 5;
        const sourceY = Math.floor(y + wave);
        
        if (sourceY >= 0 && sourceY < canvas.height) {
          const sourceIndex = (sourceY * canvas.width + x) * 4;
          const targetIndex = (y * canvas.width + x) * 4;
          
          data[targetIndex] = data[sourceIndex];
          data[targetIndex + 1] = data[sourceIndex + 1];
          data[targetIndex + 2] = data[sourceIndex + 2];
          data[targetIndex + 3] = data[sourceIndex + 3];
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
  }, []);

  const loadImage = useCallback(() => {
    if (!imageUrl || !canvasRef.current) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      
      canvas.width = 640;
      canvas.height = 480;
      
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setImageLoaded(true);
    };
    img.src = imageUrl;
  }, [imageUrl]);

  const createAnimationTimeline = useCallback(() => {
    if (!canvasRef.current) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        setIsAnimating(false);
        onAnimationComplete?.();
      }
    });

    const canvas = canvasRef.current;

    if (animationSettings.fadeIn) {
      timeline.to(canvas, {
        opacity: 1,
        duration: animationSettings.fadeIn.duration,
        ease: animationSettings.fadeIn.ease
      }, 0);
    }

    if (animationSettings.zoom) {
      timeline.to(canvas, {
        scale: animationSettings.zoom.max,
        duration: animationSettings.zoom.duration,
        ease: animationSettings.zoom.ease,
        transformOrigin: "center center"
      }, animationSettings.fadeIn?.duration || 0);
    }

    if (animationSettings.pan) {
      timeline.to(canvas, {
        x: animationSettings.pan.xRange,
        y: animationSettings.pan.yRange,
        duration: animationSettings.pan.duration,
        ease: animationSettings.pan.ease
      }, animationSettings.fadeIn?.duration || 0);
    }

    if (animationSettings.colorTransition) {
      timeline.to(canvas, {
        filter: "hue-rotate(180deg) saturate(1.5)",
        duration: animationSettings.colorTransition.duration,
        ease: animationSettings.colorTransition.ease
      }, animationSettings.fadeIn?.duration || 0);
    }

    if (animationSettings.fadeOut) {
      const totalDuration = timeline.duration();
      timeline.to(canvas, {
        opacity: 0,
        duration: animationSettings.fadeOut.duration,
        ease: animationSettings.fadeOut.ease
      }, totalDuration - animationSettings.fadeOut.duration);
    }

    animationTimelineRef.current = timeline;
    return timeline;
  }, [animationSettings, onAnimationComplete]);

  const startAnimation = useCallback(async () => {
    if (!imageLoaded) return;

    setIsAnimating(true);
    setCurrentFrame(0);

    if (audioBlob) {
      await initializeAudioAnalysis();
    }

    if (animationSettings.morphing.enabled) {
      await initializeFaceMesh();
    }

    const timeline = createAnimationTimeline();
    timeline.play();

    const animateFrame = () => {
      if (!isAnimating) return;

      setCurrentFrame(prev => prev + 1);
      
      if (facialLandmarks && animationSettings.morphing.enabled) {
        applyFacialAnimation(facialLandmarks);
      }

      requestAnimationFrame(animateFrame);
    };

    animateFrame();
  }, [imageLoaded, audioBlob, animationSettings, facialLandmarks, applyFacialAnimation]);

  const stopAnimation = useCallback(() => {
    setIsAnimating(false);
    
    if (animationTimelineRef.current) {
      animationTimelineRef.current.kill();
    }
    
    if (cameraRef.current) {
      cameraRef.current.stop();
    }
  }, []);

  useEffect(() => {
    loadImage();
  }, [loadImage]);

  useEffect(() => {
    return () => {
      stopAnimation();
    };
  }, [stopAnimation]);

  return (
    <div className="image-animation-engine">
      <div className="relative">
        <canvas
          ref={canvasRef}
          className="w-full h-auto border border-gray-300 rounded-lg"
          style={{ opacity: 0 }}
        />
        
        {isAnimating && (
          <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs">
            Animating... Frame: {currentFrame}
          </div>
        )}
        
        {audioData && (
          <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 rounded text-xs">
            Audio: {Math.round(audioData * 100)}%
          </div>
        )}
      </div>

      <div className="mt-4 flex space-x-2">
        <button
          onClick={startAnimation}
          disabled={!imageLoaded || isAnimating}
          className="btn-primary disabled:opacity-50"
        >
          Start Animation
        </button>
        
        <button
          onClick={stopAnimation}
          disabled={!isAnimating}
          className="btn-secondary disabled:opacity-50"
        >
          Stop Animation
        </button>
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Animation Settings:
        </h3>
        <div className="text-xs text-gray-600 space-y-1">
          <p>Fade In: {animationSettings.fadeIn.duration}s</p>
          <p>Zoom: {animationSettings.zoom.max}x</p>
          <p>Pan: {animationSettings.pan.xRange}px</p>
          <p>Morphing: {animationSettings.morphing.enabled ? 'Enabled' : 'Disabled'}</p>
          <p>Audio Sync: {animationSettings.audioSync.enabled ? 'Enabled' : 'Disabled'}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageAnimationEngine;
