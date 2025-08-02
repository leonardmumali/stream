import React, { useState, useEffect } from "react";
import {
  UserGroupIcon,
  DocumentTextIcon,
  SparklesIcon,
  AcademicCapIcon,
  ScaleIcon,
  HeartIcon,
  CogIcon,
  EyeIcon,
  ComputerDesktopIcon,
  GlobeAltIcon,
  WindowIcon,
} from "@heroicons/react/24/outline";

const AIMeetingAssistant = ({ settings, onSettingsChange }) => {
  const [attendees, setAttendees] = useState([
    { id: 1, name: "Dr. Sarah Johnson", role: "physician", isHost: true },
    { id: 2, name: "Mike Chen", role: "patient", isHost: false },
    { id: 3, name: "Nurse Lisa Rodriguez", role: "nurse", isHost: false },
  ]);

  const [displayMode, setDisplayMode] = useState("desktop");
  const [interfaceMode, setInterfaceMode] = useState("standard");
  const [aiSummary, setAiSummary] = useState({
    keyPoints: [],
    actionItems: [],
    recommendations: [],
  });

  const [captureStatus, setCaptureStatus] = useState({
    isCapturing: false,
    captureType: null,
    error: null,
  });

  const generateAISummary = () => {
    setAiSummary({
      keyPoints: [
        "Patient reported chest pain during physical activity",
        "Blood pressure readings elevated at 140/90",
        "Family history of cardiovascular disease noted",
      ],
      actionItems: [
        "Schedule stress test within 2 weeks",
        "Prescribe blood pressure medication",
        "Follow up in 1 month",
      ],
      recommendations: [
        "Implement daily exercise routine",
        "Reduce sodium intake",
        "Practice stress management techniques",
      ],
    });
  };

  const addAttendee = () => {
    const newAttendee = {
      id: attendees.length + 1,
      name: `Attendee ${attendees.length + 1}`,
      role: "participant",
      isHost: false,
    };
    setAttendees([...attendees, newAttendee]);
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "physician":
        return <AcademicCapIcon className="w-4 h-4" />;
      case "patient":
        return <HeartIcon className="w-4 h-4" />;
      case "nurse":
        return <UserGroupIcon className="w-4 h-4" />;
      case "lawyer":
        return <ScaleIcon className="w-4 h-4" />;
      default:
        return <UserGroupIcon className="w-4 h-4" />;
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "physician":
        return "bg-blue-100 text-blue-800";
      case "patient":
        return "bg-green-100 text-green-800";
      case "nurse":
        return "bg-purple-100 text-purple-800";
      case "lawyer":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getDisplayIcon = (mode) => {
    switch (mode) {
      case "desktop":
        return <ComputerDesktopIcon className="w-6 h-6" />;
      case "browser":
        return <GlobeAltIcon className="w-6 h-6" />;
      case "window":
        return <WindowIcon className="w-6 h-6" />;
      default:
        return <ComputerDesktopIcon className="w-6 h-6" />;
    }
  };

  const handleDisplayCapture = async (mode) => {
    setDisplayMode(mode);
    setCaptureStatus({ isCapturing: true, captureType: mode, error: null });

    try {
      let stream;

      switch (mode) {
        case "desktop":
          // Capture entire desktop (like OBS Studio)
          stream = await navigator.mediaDevices.getDisplayMedia({
            video: {
              displaySurface: "monitor",
              logicalSurface: true,
              cursor: "always",
            },
            audio: false,
          });
          break;

        case "browser":
          // Capture specific browser tab
          stream = await navigator.mediaDevices.getDisplayMedia({
            video: {
              displaySurface: "browser",
              logicalSurface: true,
              cursor: "always",
            },
            audio: false,
          });
          break;

        case "window":
          // Capture specific application window
          stream = await navigator.mediaDevices.getDisplayMedia({
            video: {
              displaySurface: "window",
              logicalSurface: true,
              cursor: "always",
            },
            audio: false,
          });
          break;

        default:
          throw new Error("Invalid display mode");
      }

      // Store the stream for use in video recording
      if (onSettingsChange) {
        onSettingsChange("display", "captureStream", stream);
        onSettingsChange("display", "captureMode", mode);
      }

      setCaptureStatus({
        isCapturing: false,
        captureType: mode,
        error: null,
      });

      // Show success message
      console.log(`${mode} capture started successfully`);
    } catch (error) {
      console.error(`Error starting ${mode} capture:`, error);
      setCaptureStatus({
        isCapturing: false,
        captureType: null,
        error: error.message,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Assistant Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-6">
        <div className="flex items-center space-x-3">
          <SparklesIcon className="w-8 h-8" />
          <div>
            <h3 className="text-xl font-bold">AI Meeting Assistant</h3>
            <p className="text-purple-100">
              Smart summaries and adaptive interfaces
            </p>
          </div>
        </div>
      </div>

      {/* Attendees Panel */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-indigo-600 text-white px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold flex items-center">
              <UserGroupIcon className="w-5 h-5 mr-2" />
              Meeting Attendees
            </h4>
            <button
              onClick={addAttendee}
              className="px-3 py-1 bg-white bg-opacity-20 rounded-lg text-sm hover:bg-opacity-30 transition-colors"
            >
              + Add Attendee
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {attendees.map((attendee) => (
              <div
                key={attendee.id}
                className={`p-4 rounded-lg border-2 ${
                  attendee.isHost
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-center space-x-2 mb-2">
                  {getRoleIcon(attendee.role)}
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(
                      attendee.role
                    )}`}
                  >
                    {attendee.role}
                  </span>
                </div>
                <h5 className="font-semibold text-gray-900">{attendee.name}</h5>
                {attendee.isHost && (
                  <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                    Host
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Display Mode Selector */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gray-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <CogIcon className="w-5 h-5 mr-2" />
            Display Configuration
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                mode: "desktop",
                name: "Desktop Display",
                desc: "Capture entire desktop like OBS Studio",
              },
              {
                mode: "browser",
                name: "Browser Display",
                desc: "Capture specific browser tab only",
              },
              {
                mode: "window",
                name: "Window Display",
                desc: "Capture specific application window",
              },
            ].map(({ mode, name, desc }) => (
              <button
                key={mode}
                onClick={() => handleDisplayCapture(mode)}
                disabled={captureStatus.isCapturing}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  displayMode === mode
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                } ${
                  captureStatus.isCapturing
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    {getDisplayIcon(mode)}
                  </div>
                  <h5 className="font-semibold text-gray-900">{name}</h5>
                  <p className="text-sm text-gray-600">{desc}</p>
                  {captureStatus.captureType === mode &&
                    !captureStatus.error && (
                      <span className="inline-block mt-2 px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                        ✓ Active
                      </span>
                    )}
                </div>
              </button>
            ))}
          </div>

          {/* Capture Status */}
          {captureStatus.isCapturing && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-sm text-blue-800">
                  Starting {captureStatus.captureType} capture...
                </span>
              </div>
            </div>
          )}

          {captureStatus.error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-red-800">
                  Error: {captureStatus.error}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Interface Adaptivity */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-green-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <EyeIcon className="w-5 h-5 mr-2" />
            Adaptive Interface
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["simplified", "standard", "expert"].map((mode) => (
              <button
                key={mode}
                onClick={() => setInterfaceMode(mode)}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  interfaceMode === mode
                    ? "border-green-500 bg-green-50"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="text-center">
                  <EyeIcon className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                  <h5 className="font-semibold text-gray-900 capitalize">
                    {mode}
                  </h5>
                  <p className="text-sm text-gray-600">
                    {mode === "simplified" &&
                      "Fewer controls, guided experience"}
                    {mode === "standard" && "Balanced features and simplicity"}
                    {mode === "expert" && "Advanced controls and features"}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* AI Summary */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-purple-600 text-white px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold flex items-center">
              <DocumentTextIcon className="w-5 h-5 mr-2" />
              AI-Generated Summary
            </h4>
            <button
              onClick={generateAISummary}
              className="px-4 py-2 bg-white bg-opacity-20 rounded-lg text-sm hover:bg-opacity-30 transition-colors"
            >
              Generate Summary
            </button>
          </div>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h5 className="font-semibold text-gray-900 mb-3">Key Points</h5>
              <ul className="space-y-2">
                {aiSummary.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 mb-3">Action Items</h5>
              <ul className="space-y-2">
                {aiSummary.actionItems.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMeetingAssistant;
