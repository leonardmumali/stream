import React from "react";
import {
  PlayIcon,
  StopIcon,
  PauseIcon,
  CameraIcon,
  MicrophoneIcon,
  VideoCameraIcon,
} from "@heroicons/react/24/outline";

const Controls = ({ isRecording, setIsRecording, isPaused, setIsPaused }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleStartRecording = () => {
    setIsRecording(true);
    setIsPaused(false);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    setIsPaused(false);
  };

  const handlePauseResume = () => {
    if (isRecording) {
      setIsPaused(!isPaused);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="bg-blue-600 text-white px-6 py-4 rounded-t-lg">
        <h5 className="text-lg font-semibold mb-0 flex items-center">
          <VideoCameraIcon className="w-5 h-5 mr-2" />
          Recording Controls
        </h5>
      </div>
      <div className="p-6">
        {/* Main Recording Controls */}
        <div className="flex justify-center space-x-4 mb-6">
          {!isRecording ? (
            <button
              onClick={handleStartRecording}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
            >
              <VideoCameraIcon className="w-5 h-5" />
              <span>Start Recording</span>
            </button>
          ) : (
            <>
              <button
                onClick={handlePauseResume}
                className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
              >
                {isPaused ? (
                  <>
                    <PlayIcon className="w-5 h-5" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <PauseIcon className="w-5 h-5" />
                    <span>Pause</span>
                  </>
                )}
              </button>
              <button
                onClick={handleStopRecording}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-colors"
              >
                <StopIcon className="w-5 h-5" />
                <span>Stop</span>
              </button>
            </>
          )}
        </div>

        {/* Recording Status */}
        {isRecording && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <div
                  className="recording-indicator"
                  style={{
                    width: "12px",
                    height: "12px",
                    backgroundColor: "#dc3545",
                    borderRadius: "50%",
                  }}
                ></div>
                <span className="font-semibold text-red-800">
                  {isPaused ? "Recording Paused" : "Recording"}
                </span>
              </div>
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {formatTime(0)}
                {/* This would be connected to actual recording time */}
              </span>
            </div>
          </div>
        )}

        {/* Device Status */}
        <div className="mb-6">
          <h6 className="font-semibold text-gray-900 mb-3 flex items-center">
            <CameraIcon className="w-4 h-4 mr-2" />
            Device Status
          </h6>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <VideoCameraIcon className="w-4 h-4 text-green-600" />
                <span className="text-gray-600">Camera: Connected</span>
              </div>
              <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Active
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MicrophoneIcon className="w-4 h-4 text-green-600" />
                <span className="text-gray-600">Microphone: Connected</span>
              </div>
              <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs font-semibold">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="border-t border-gray-200 pt-4">
          <h6 className="font-semibold text-gray-900 mb-3 flex items-center">
            <CameraIcon className="w-4 h-4 mr-2" />
            Quick Actions
          </h6>
          <div className="grid grid-cols-2 gap-2">
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1">
              <CameraIcon className="w-4 h-4" />
              <span>Screenshot</span>
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-1">
              <MicrophoneIcon className="w-4 h-4" />
              <span>Test Audio</span>
            </button>
          </div>
        </div>

        {/* Pause/Resume Help */}
        {isRecording && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
            <h6 className="font-semibold text-blue-800 mb-2 flex items-center">
              <VideoCameraIcon className="w-4 h-4 mr-2" />
              Recording Controls
            </h6>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>
                <strong>Pause:</strong> Temporarily stops recording (timer
                pauses)
              </li>
              <li>
                <strong>Resume:</strong> Continues recording from where you left
                off
              </li>
              <li>
                <strong>Stop:</strong> Ends recording and downloads the video
                file
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Controls;
