import React, { useState, useRef } from 'react';
import { PhotoIcon, PlayIcon } from '@heroicons/react/24/outline';

const ImageUpload = ({ onImageSelect, onAnimationSettingsChange, onAudioSelect }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [selectedAudio, setSelectedAudio] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [animationSettings, setAnimationSettings] = useState({
    fadeIn: { enabled: true, duration: 1 },
    zoom: { enabled: true, max: 1.5, duration: 2 },
    pan: { enabled: true, xRange: 50, yRange: 50 },
    morphing: { enabled: true, intensity: 0.3 },
    audioSync: { enabled: true, sensitivity: 0.5 }
  });

  const fileInputRef = useRef(null);
  const audioInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(file);
        setImagePreview(e.target.result);
        onImageSelect?.(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAudioUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('audio/')) {
      setSelectedAudio(file);
      onAudioSelect?.(file);
    }
  };

  const updateAnimationSetting = (category, key, value) => {
    const newSettings = {
      ...animationSettings,
      [category]: { ...animationSettings[category], [key]: value }
    };
    setAnimationSettings(newSettings);
    onAnimationSettingsChange?.(newSettings);
  };

  return (
    <div className="space-y-6">
      {/* Image Upload */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Image Upload</h3>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          {imagePreview ? (
            <div className="space-y-4">
              <img src={imagePreview} alt="Preview" className="max-w-full h-48 object-contain mx-auto rounded-lg" />
              <div className="flex justify-center space-x-2">
                <button onClick={() => fileInputRef.current?.click()} className="btn-secondary">Change Image</button>
                <button onClick={() => {
                  setSelectedImage(null);
                  setImagePreview(null);
                  onImageSelect?.(null);
                }} className="btn-danger">Remove</button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Click to select an image for animation</p>
                <button onClick={() => fileInputRef.current?.click()} className="btn-primary mt-2">Select Image</button>
              </div>
            </div>
          )}
          
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </div>
      </div>

      {/* Audio Upload */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Audio Upload (Optional)</h3>
        
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          {selectedAudio ? (
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <PlayIcon className="h-6 w-6 text-green-600" />
                <span className="text-sm text-gray-600">{selectedAudio.name}</span>
              </div>
              <div className="flex justify-center space-x-2">
                <button onClick={() => audioInputRef.current?.click()} className="btn-secondary">Change Audio</button>
                <button onClick={() => {
                  setSelectedAudio(null);
                  onAudioSelect?.(null);
                }} className="btn-danger">Remove</button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <PlayIcon className="mx-auto h-8 w-8 text-gray-400" />
              <div>
                <p className="text-sm text-gray-600">Upload audio for lip-sync animation</p>
                <button onClick={() => audioInputRef.current?.click()} className="btn-primary mt-2">Select Audio</button>
              </div>
            </div>
          )}
          
          <input ref={audioInputRef} type="file" accept="audio/*" onChange={handleAudioUpload} className="hidden" />
        </div>
      </div>

      {/* Animation Settings */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Animation Settings</h3>
          <button onClick={() => setShowSettings(!showSettings)} className="btn-secondary">
            {showSettings ? 'Hide' : 'Show'} Settings
          </button>
        </div>

        {showSettings && (
          <div className="space-y-4">
            {/* Fade In */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Fade In</label>
                <input type="checkbox" checked={animationSettings.fadeIn.enabled} 
                       onChange={(e) => updateAnimationSetting('fadeIn', 'enabled', e.target.checked)} className="rounded" />
              </div>
              {animationSettings.fadeIn.enabled && (
                <div>
                  <label className="text-xs text-gray-600">Duration (seconds)</label>
                  <input type="range" min="0.1" max="3" step="0.1" value={animationSettings.fadeIn.duration}
                         onChange={(e) => updateAnimationSetting('fadeIn', 'duration', parseFloat(e.target.value))} className="w-full" />
                  <span className="text-xs text-gray-500">{animationSettings.fadeIn.duration}s</span>
                </div>
              )}
            </div>

            {/* Zoom */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Zoom Effect</label>
                <input type="checkbox" checked={animationSettings.zoom.enabled}
                       onChange={(e) => updateAnimationSetting('zoom', 'enabled', e.target.checked)} className="rounded" />
              </div>
              {animationSettings.zoom.enabled && (
                <div>
                  <label className="text-xs text-gray-600">Max Zoom</label>
                  <input type="range" min="1" max="3" step="0.1" value={animationSettings.zoom.max}
                         onChange={(e) => updateAnimationSetting('zoom', 'max', parseFloat(e.target.value))} className="w-full" />
                  <span className="text-xs text-gray-500">{animationSettings.zoom.max}x</span>
                </div>
              )}
            </div>

            {/* Morphing */}
            <div className="border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">Facial Morphing</label>
                <input type="checkbox" checked={animationSettings.morphing.enabled}
                       onChange={(e) => updateAnimationSetting('morphing', 'enabled', e.target.checked)} className="rounded" />
              </div>
              {animationSettings.morphing.enabled && (
                <div>
                  <label className="text-xs text-gray-600">Intensity</label>
                  <input type="range" min="0.1" max="1" step="0.1" value={animationSettings.morphing.intensity}
                         onChange={(e) => updateAnimationSetting('morphing', 'intensity', parseFloat(e.target.value))} className="w-full" />
                  <span className="text-xs text-gray-500">{animationSettings.morphing.intensity}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload; 