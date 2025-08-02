import React, { useState, useEffect, useRef } from "react";

const Teleprompter = ({
  settings,
  onChange,
  isRecording,
  onScrollingStateChange,
}) => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollRef = useRef(null);
  const scrollIntervalRef = useRef(null);

  // Get teleprompter settings from the full settings object
  const teleprompterSettings = settings.teleprompter || settings;

  // Auto-scroll functionality
  useEffect(() => {
    if (isScrolling && teleprompterSettings.text) {
      // Convert speed (1-100) to pixels per frame (1-10)
      const scrollSpeed = Math.max(1, teleprompterSettings.speed / 10);
      const interval = setInterval(() => {
        setScrollPosition((prev) => {
          const newPosition = prev + scrollSpeed;
          if (scrollRef.current) {
            scrollRef.current.scrollTop = newPosition;
          }
          return newPosition;
        });
      }, 50); // Update every 50ms for smooth scrolling

      scrollIntervalRef.current = interval;
    } else {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
        scrollIntervalRef.current = null;
      }
    }

    return () => {
      if (scrollIntervalRef.current) {
        clearInterval(scrollIntervalRef.current);
      }
    };
  }, [isScrolling, teleprompterSettings.speed, teleprompterSettings.text]);

  // Notify parent of scrolling state changes
  useEffect(() => {
    if (onScrollingStateChange) {
      onScrollingStateChange({ isScrolling, scrollPosition });
    }
  }, [isScrolling, scrollPosition, onScrollingStateChange]);

  // Create scrolling text effect
  const getScrollingText = () => {
    if (!teleprompterSettings.text) return "Your script will appear here...";

    const text = teleprompterSettings.text;
    const repeatCount = Math.ceil(scrollPosition / 50 + 2); // Repeat text to create continuous scroll
    return text.repeat(repeatCount);
  };

  // Reset scroll position when text changes
  useEffect(() => {
    setScrollPosition(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [teleprompterSettings.text]);

  const handleTextChange = (e) => {
    onChange("text", e.target.value);
  };

  const handleSpeedChange = (e) => {
    onChange("speed", parseInt(e.target.value));
  };

  const handleFontSizeChange = (e) => {
    onChange("fontSize", parseInt(e.target.value));
  };

  const handleColorChange = (e) => {
    onChange("color", e.target.value);
  };

  const handlePositionChange = (e) => {
    onChange("position", e.target.value);
  };

  const toggleScrolling = () => {
    setIsScrolling(!isScrolling);
  };

  const resetScroll = () => {
    setScrollPosition(0);
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  };

  // Render teleprompter based on position
  const renderTeleprompter = () => {
    const teleprompterContent = (
      <div
        ref={scrollRef}
        className="bg-gray-900 rounded-lg p-3 overflow-hidden"
        style={{
          fontSize: `${teleprompterSettings.fontSize}px`,
          color: teleprompterSettings.color,
          height:
            teleprompterSettings.position === "overlay" ? "200px" : "128px",
        }}
      >
        <div
          className="teleprompter-text"
          style={{
            whiteSpace: "pre-wrap",
            transform: isScrolling
              ? `translateY(-${scrollPosition}px)`
              : "translateY(0)",
            transition: isScrolling ? "none" : "transform 0.3s ease",
          }}
        >
          {getScrollingText()}
        </div>
      </div>
    );

    switch (teleprompterSettings.position) {
      case "overlay":
        return (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
            <span className="text-sm text-blue-700">
              Teleprompter overlay is active. Text will appear on the video
              during recording.
            </span>
            <br />
            <span className="text-sm text-gray-500">
              Use the controls below to edit text and settings.
            </span>
          </div>
        );
      case "side":
        return (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="text-center mb-4">
              <span className="text-sm text-blue-700 font-medium">
                Teleprompter preview is displayed on the right side of the
                screen.
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Script Text
              </label>
              <textarea
                value={teleprompterSettings.text}
                onChange={handleTextChange}
                placeholder="Paste or type your script here..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                style={{ height: "128px", resize: "none" }}
                disabled={isRecording}
              />
            </div>
          </div>
        );
      default: // bottom
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Script Text
              </label>
              <textarea
                value={teleprompterSettings.text}
                onChange={handleTextChange}
                placeholder="Paste or type your script here..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                style={{ height: "128px", resize: "none" }}
                disabled={isRecording}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Preview
              </label>
              {teleprompterContent}
            </div>
          </div>
        );
    }
  };

  return (
    <div>
      {/* Header with Controls */}
      <div className="flex justify-between items-center mb-4">
        <h5 className="text-lg font-semibold text-gray-900 mb-0">
          Teleprompter Controls
        </h5>
        <div className="flex space-x-2">
          <button
            onClick={toggleScrolling}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              isScrolling
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-300"
            }`}
          >
            {isScrolling ? "Stop Scroll" : "Start Scroll"}
          </button>
          <button
            onClick={resetScroll}
            className="px-3 py-1 rounded-lg text-sm font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 border border-blue-300 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Teleprompter Display */}
      {renderTeleprompter()}

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Scroll Speed
          </label>
          <input
            type="range"
            min="1"
            max="100"
            value={teleprompterSettings.speed}
            onChange={handleSpeedChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            disabled={isRecording}
          />
          <div className="text-sm text-gray-500 mt-1">
            {teleprompterSettings.speed}%
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Font Size
          </label>
          <input
            type="range"
            min="12"
            max="48"
            value={teleprompterSettings.fontSize}
            onChange={handleFontSizeChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            disabled={isRecording}
          />
          <div className="text-sm text-gray-500 mt-1">
            {teleprompterSettings.fontSize}px
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Text Color
          </label>
          <input
            type="color"
            value={teleprompterSettings.color}
            onChange={handleColorChange}
            className="w-full h-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isRecording}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Position
          </label>
          <select
            value={teleprompterSettings.position}
            onChange={handlePositionChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            disabled={isRecording}
          >
            <option value="bottom">Below Video</option>
            <option value="side">Right Side Preview</option>
            <option value="overlay">Overlay</option>
          </select>
        </div>
      </div>

      {/* Recording Status */}
      {isRecording && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-2">
            <div
              className="recording-indicator"
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: "#0dcaf0",
                borderRadius: "50%",
              }}
            ></div>
            <span className="text-sm text-blue-700">
              Teleprompter is {isScrolling ? "scrolling" : "paused"} during
              recording
            </span>
          </div>
        </div>
      )}

      {/* Position Help */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h6 className="font-semibold text-yellow-800 mb-2">Position Guide:</h6>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>
            <strong>Below Video:</strong> Teleprompter appears below the video
            preview
          </li>
          <li>
            <strong>Beside Video:</strong> Teleprompter preview appears on the
            right side of the screen
          </li>
          <li>
            <strong>Overlay:</strong> Teleprompter appears as an overlay on the
            video during recording
          </li>
        </ul>
      </div>

      {/* Settings Preview */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h6 className="font-semibold text-gray-800 mb-2">Current Settings:</h6>
        <div className="text-xs text-gray-600 space-y-1">
          <p>Background: {settings.background?.type || "none"}</p>
          <p>Logo: {settings.branding?.logo ? "Uploaded" : "None"}</p>
          <p>
            Lower Third:{" "}
            {settings.branding?.lowerThird?.visible ? "Visible" : "Hidden"}
          </p>
          <p>
            Output: {settings.output?.width || 1280}x
            {settings.output?.height || 720} {settings.output?.format || "webm"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Teleprompter;
