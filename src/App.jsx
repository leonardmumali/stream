import React, { useState } from "react";
import VideoRecorder from "./components/VideoRecorder";
import Teleprompter from "./components/Teleprompter";
import BackgroundRemover from "./components/BackgroundRemover";
import VirtualBackground from "./components/VirtualBackground";
import BrandingOverlay from "./components/BrandingOverlay";
import Controls from "./components/Controls";
import Settings from "./components/Settings";
import TelehealthModule from "./components/TelehealthModule";
import AIMeetingAssistant from "./components/AIMeetingAssistant";
import IndustryBranding from "./components/IndustryBranding";
import MeetingDashboard from "./components/MeetingDashboard";
// import { Toaster } from "react-hot-toast";

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState("settings");
  const [teleprompterScrolling, setTeleprompterScrolling] = useState({
    isScrolling: false,
    scrollPosition: 0,
  });
  const [settings, setSettings] = useState({
    teleprompter: {
      text: "",
      speed: 50,
      fontSize: 24,
      color: "#ffffff",
      position: "bottom",
    },
    background: {
      type: "none", // none, image, video, color, blur
      value: null,
      blurLevel: 10,
    },
    branding: {
      logo: null,
      logoPosition: "top-left",
      industry: "healthcare",
      lowerThird: {
        name: "",
        title: "",
        visible: true,
        color: "#ffffff",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
      },
    },
    output: {
      width: 1280,
      height: 720,
      format: "webm",
    },
    display: {
      captureStream: null,
      captureMode: null,
    },
  });

  const handleSettingsChange = (category, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  const handleNestedSettingsChange = (category, subCategory, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subCategory]: {
          ...prev[category][subCategory],
          [key]: value,
        },
      },
    }));
  };

  // Create scrolling text effect for side preview
  const getScrollingText = () => {
    if (!settings.teleprompter.text) return "Your script will appear here...";

    const text = settings.teleprompter.text;
    const repeatCount = Math.ceil(
      teleprompterScrolling.scrollPosition / 50 + 2
    );
    return text.repeat(repeatCount);
  };

  const tabs = [
    { id: "settings", name: "Settings", icon: "⚙️" },
    { id: "meetings", name: "Meetings", icon: "📹" },
    { id: "ai", name: "AI Assistant", icon: "🤖" },
    { id: "industry", name: "Industry", icon: "🏢" },
    { id: "telehealth", name: "Telehealth", icon: "🏥" },
    { id: "workflow", name: "Workflows", icon: "📋" },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case "meetings":
        return <MeetingDashboard />;
      case "ai":
        return (
          <div className="card mb-6">
            <AIMeetingAssistant
              settings={settings}
              onSettingsChange={handleSettingsChange}
            />
          </div>
        );
      case "industry":
        return (
          <IndustryBranding
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case "telehealth":
        return (
          <TelehealthModule
            settings={settings}
            onSettingsChange={handleSettingsChange}
          />
        );
      case "workflow":
        return (
          <div className="p-6">
            <h5 className="text-lg font-semibold text-gray-900 mb-4">
              Workflow Management
            </h5>
            <p className="text-gray-600">
              Configure automated workflows and processes for your video
              recordings.
            </p>
          </div>
        );
      default:
        return (
          <Settings
            settings={settings}
            onSettingsChange={handleSettingsChange}
            onNestedSettingsChange={handleNestedSettingsChange}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* <Toaster position="top-right" /> */}

      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Stream Video Platform
          </h1>
          <p className="text-gray-600">
            Professional video recording and meeting platform with AI
            assistance, industry-specific branding, and comprehensive meeting
            management
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-lg shadow-lg border border-gray-200 mb-8">
          <div className="bg-gray-600 text-white px-6 py-4 rounded-t-lg">
            <h4 className="text-lg font-semibold">Platform Features</h4>
          </div>
          <div className="p-4">
            <div className="flex flex-wrap gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        {activeTab === "meetings" ? (
          // Full screen for meetings
          <MeetingDashboard />
        ) : (
          // Original layout for other tabs
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Recording Area */}
            <div className="lg:col-span-2">
              <div className="card mb-6 relative">
                <VideoRecorder
                  isRecording={isRecording}
                  setIsRecording={setIsRecording}
                  isPaused={isPaused}
                  setIsPaused={setIsPaused}
                  settings={settings}
                />

                {/* Teleprompter Overlay */}
                {settings.teleprompter.position === "overlay" && (
                  <div className="absolute inset-0 pointer-events-none z-10">
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 p-4">
                      <div
                        className="text-white font-bold leading-relaxed overflow-hidden"
                        style={{
                          fontSize: `${settings.teleprompter.fontSize}px`,
                          color: settings.teleprompter.color,
                          height: "200px",
                        }}
                      >
                        <div
                          className="whitespace-pre-wrap"
                          style={{
                            transform: teleprompterScrolling.isScrolling
                              ? `translateY(-${teleprompterScrolling.scrollPosition}px)`
                              : "translateY(0)",
                            transition: teleprompterScrolling.isScrolling
                              ? "none"
                              : "transform 0.3s ease",
                          }}
                        >
                          {getScrollingText()}
                        </div>
                      </div>
                    </div>
                    {/* Overlay Indicator */}
                    <div className="absolute top-4 left-4 bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                      Teleprompter Overlay
                    </div>
                  </div>
                )}

                {/* Side Preview Teleprompter Overlay (during recording) */}
                {settings.teleprompter.position === "side" && isRecording && (
                  <div className="absolute top-4 right-4 w-80 bg-black bg-opacity-90 rounded-lg p-4 pointer-events-none z-10">
                    <div
                      className="text-white font-bold leading-relaxed overflow-hidden"
                      style={{
                        fontSize: `${settings.teleprompter.fontSize}px`,
                        color: settings.teleprompter.color,
                        height: "200px",
                      }}
                    >
                      <div
                        className="whitespace-pre-wrap"
                        style={{
                          transform: teleprompterScrolling.isScrolling
                            ? `translateY(-${teleprompterScrolling.scrollPosition}px)`
                            : "translateY(0)",
                          transition: teleprompterScrolling.isScrolling
                            ? "none"
                            : "transform 0.3s ease",
                        }}
                      >
                        {getScrollingText()}
                      </div>
                    </div>
                    {/* Side Preview Indicator */}
                    <div className="absolute top-2 left-2 bg-orange-600 text-white px-2 py-1 rounded text-xs font-medium">
                      Teleprompter Side
                    </div>
                  </div>
                )}
              </div>

              {/* AI Assistant Settings - Now under the video */}
              {activeTab === "ai" && (
                <div className="card mb-6">
                  <AIMeetingAssistant
                    settings={settings}
                    onSettingsChange={handleSettingsChange}
                  />
                </div>
              )}

              {/* Teleprompter (always show controls) */}
              <div className="card mb-6">
                <Teleprompter
                  settings={settings}
                  onChange={(key, value) =>
                    handleSettingsChange("teleprompter", key, value)
                  }
                  isRecording={isRecording}
                  onScrollingStateChange={setTeleprompterScrolling}
                />
              </div>
            </div>

            {/* Controls and Settings Sidebar */}
            <div className="space-y-6">
              <Controls
                isRecording={isRecording}
                setIsRecording={setIsRecording}
                isPaused={isPaused}
                setIsPaused={setIsPaused}
              />

              {/* Teleprompter Preview Overlay on Right Side */}
              {settings.teleprompter.position === "side" && (
                <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4">
                  <h6 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                    <span className="mr-2">📝</span>
                    Teleprompter Preview
                  </h6>
                  <div
                    className="bg-gray-900 rounded-lg p-3 overflow-hidden"
                    style={{
                      fontSize: `${settings.teleprompter.fontSize}px`,
                      color: settings.teleprompter.color,
                      height: "200px",
                    }}
                  >
                    <div
                      className="teleprompter-text"
                      style={{
                        whiteSpace: "pre-wrap",
                        transform: teleprompterScrolling.isScrolling
                          ? `translateY(-${teleprompterScrolling.scrollPosition}px)`
                          : "translateY(0)",
                        transition: teleprompterScrolling.isScrolling
                          ? "none"
                          : "transform 0.3s ease",
                      }}
                    >
                      {getScrollingText()}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab Content */}
              <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                {renderTabContent()}
              </div>
            </div>
          </div>
        )}

        {/* Background Processing Components */}
        <BackgroundRemover settings={settings} />
        <VirtualBackground settings={settings} />
        <BrandingOverlay settings={settings} />

        {/* Teleprompter Position Info */}
        {settings.teleprompter.position === "overlay" && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-sm font-medium text-blue-800 mb-2">
              Teleprompter Overlay Active
            </h3>
            <p className="text-xs text-blue-700">
              The teleprompter is currently set to overlay mode and will appear
              on the video during recording. You can still edit the text and
              settings in the sidebar.
            </p>
            <div className="mt-2 text-xs text-blue-600">
              <p>• Text appears as overlay on video preview</p>
              <p>• Adjust font size and color in teleprompter settings</p>
              <p>
                • Change position to "Below Video" or "Beside Video" to edit
                text
              </p>
            </div>
          </div>
        )}

        {/* Live Preview Status */}
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-sm font-medium text-green-800 mb-2">
            Live Preview Features
          </h3>
          <div className="text-xs text-green-700 space-y-1">
            <p>
              ✓ Video feed composited on top of selected background in real-time
            </p>
            <p>
              ✓ Background removal (green/blue screen) applied to live preview
            </p>
            <p>✓ Logo and lower third overlays visible immediately</p>
            <p>✓ Teleprompter overlay shows on video when enabled</p>
            <p>✓ All changes visible before starting recording</p>
          </div>
        </div>

        {/* Platform Features Status */}
        <div className="mt-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
          <h3 className="text-sm font-medium text-purple-800 mb-2">
            Platform Features
          </h3>
          <div className="text-xs text-purple-700 space-y-1">
            <p>✓ Professional video recording with advanced controls</p>
            <p>✓ Comprehensive meeting platform with Zoom-like features</p>
            <p>✓ AI-powered meeting summaries and insights</p>
            <p>✓ Industry-specific branding and compliance features</p>
            <p>
              ✓ Specialized modules for telehealth, legal, education, and more
            </p>
            <p>✓ Display mode switching (desktop, browser, window)</p>
            <p>✓ Embedded workflows with forms, contracts, and assessments</p>
            <p>✓ HD video & audio conferencing with up to 1,000 participants</p>
            <p>✓ Screen sharing with annotation tools</p>
            <p>✓ End-to-end encryption and enterprise-grade security</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
