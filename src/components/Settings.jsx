import React, { useState } from "react";
import {
  CogIcon,
  PhotoIcon,
  VideoCameraIcon,
  PaintBrushIcon,
  EyeSlashIcon,
  EyeIcon,
  CheckCircleIcon,
  EyeDropperIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  ChatBubbleLeftRightIcon,
  LightBulbIcon,
  ClockIcon,
  CalendarIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  SparklesIcon,
  ChartBarIcon,
  AcademicCapIcon,
  HeartIcon,
  BriefcaseIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/outline";

const Settings = ({ settings, onSettingsChange, onNestedSettingsChange }) => {
  const [activeTab, setActiveTab] = useState("background");
  const [uploadStatus, setUploadStatus] = useState({});

  const handleFileUpload = (type, event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadStatus({ [type]: "uploading" });
      const reader = new FileReader();
      reader.onload = (e) => {
        if (type === "logo") {
          onSettingsChange("branding", "logo", e.target.result);
        } else if (type === "background") {
          onSettingsChange("background", "value", e.target.result);
          onSettingsChange("background", "type", "image");
        }
        setUploadStatus({ [type]: "success" });
        setTimeout(() => setUploadStatus({}), 2000);
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: "background", name: "Background", icon: PhotoIcon },
    { id: "branding", name: "Branding", icon: CogIcon },
    { id: "output", name: "Output", icon: VideoCameraIcon },
    { id: "integrations", name: "Integrations", icon: BuildingOfficeIcon },
    { id: "coaching", name: "AI Coaching", icon: AcademicCapIcon },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-green-600 text-white px-6 py-4">
        <div className="flex items-center justify-between">
          <h5 className="text-xl font-bold mb-0 flex items-center">
            <CogIcon className="w-6 h-6 mr-3" />
            Professional Settings
          </h5>
          <span className="bg-yellow-500 text-yellow-900 px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-lg">
            <EyeIcon className="w-4 h-4 mr-2" />
            Live Preview Active
          </span>
        </div>
      </div>
      <div className="p-6">
        {/* Tab Navigation */}
        <div className="border-b-2 border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-3 text-sm font-semibold border-b-2 transition-all duration-200 rounded-t-lg ${
                    activeTab === tab.id
                      ? "border-green-500 text-green-600 bg-green-50"
                      : "border-transparent text-gray-500 hover:text-green-600 hover:border-green-300 hover:bg-green-25"
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Background Settings */}
        {activeTab === "background" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
                <PhotoIcon className="w-5 h-5 mr-2 text-green-600" />
                Background Type
              </label>
              <select
                value={settings.background.type}
                onChange={(e) =>
                  onSettingsChange("background", "type", e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              >
                <option value="none">None (Original)</option>
                <option value="image">Image</option>
                <option value="video">Video</option>
                <option value="color">Solid Color</option>
                <option value="blur">Blur Background</option>
              </select>
            </div>

            {settings.background.type === "image" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
                  <PhotoIcon className="w-5 h-5 mr-2 text-green-600" />
                  Upload Background Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload("background", e)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
                {uploadStatus.background === "uploading" && (
                  <div className="flex items-center space-x-3 mt-3 text-yellow-600">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-600"></div>
                    <span className="text-sm font-medium">Uploading...</span>
                  </div>
                )}
                {uploadStatus.background === "success" && (
                  <div className="flex items-center space-x-3 mt-3 text-green-600">
                    <CheckCircleIcon className="w-5 h-5" />
                    <span className="text-sm font-medium">
                      Upload successful! Applied to video preview.
                    </span>
                  </div>
                )}
              </div>
            )}

            {settings.background.type === "video" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
                  <VideoCameraIcon className="w-5 h-5 mr-2 text-green-600" />
                  Upload Background Video
                </label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => handleFileUpload("background", e)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
              </div>
            )}

            {settings.background.type === "color" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
                  <PaintBrushIcon className="w-5 h-5 mr-2 text-green-600" />
                  Background Color
                </label>
                <input
                  type="color"
                  value={settings.background.value || "#000000"}
                  onChange={(e) =>
                    onSettingsChange("background", "value", e.target.value)
                  }
                  className="w-full h-12 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                />
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  Color applied to video preview in real-time
                </div>
              </div>
            )}

            {settings.background.type === "blur" && (
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <label className="block text-sm font-semibold text-gray-800 mb-3 flex items-center">
                  <EyeSlashIcon className="w-5 h-5 mr-2 text-green-600" />
                  Blur Level: {settings.background.blurLevel}px
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={settings.background.blurLevel}
                  onChange={(e) =>
                    onSettingsChange(
                      "background",
                      "blurLevel",
                      parseInt(e.target.value)
                    )
                  }
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-green"
                />
                <div className="text-sm text-gray-600 mt-2 font-medium">
                  Blur effect applied to video preview in real-time
                </div>
              </div>
            )}

            {/* Background Preview */}
            {settings.background.type !== "none" && (
              <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-lg p-6">
                <h6 className="font-bold text-green-800 mb-3 flex items-center">
                  <EyeIcon className="w-5 h-5 mr-2" />
                  Background Preview
                </h6>
                <div className="text-sm text-green-700 space-y-2">
                  <p className="font-medium">
                    Type: {settings.background.type}
                  </p>
                  {settings.background.type === "color" && (
                    <p className="font-medium">
                      Color: {settings.background.value}
                    </p>
                  )}
                  {settings.background.type === "blur" && (
                    <p className="font-medium">
                      Blur Level: {settings.background.blurLevel}px
                    </p>
                  )}
                  {settings.background.type === "image" &&
                    settings.background.value && (
                      <p className="font-medium">Image: Uploaded ✓</p>
                    )}
                  <p className="text-green-600 font-bold">
                    ✓ Applied to video preview
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Branding Settings */}
        {activeTab === "branding" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Upload Logo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload("logo", e)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              />
              {uploadStatus.logo === "uploading" && (
                <div className="flex items-center space-x-3 mt-3 text-yellow-600">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-yellow-600"></div>
                  <span className="text-sm font-medium">Uploading...</span>
                </div>
              )}
              {uploadStatus.logo === "success" && (
                <div className="flex items-center space-x-3 mt-3 text-green-600">
                  <CheckCircleIcon className="w-5 h-5" />
                  <span className="text-sm font-medium">
                    Logo uploaded successfully! Applied to video preview.
                  </span>
                </div>
              )}
            </div>

            {settings.branding.logo && (
              <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
                <label className="block text-sm font-semibold text-gray-800 mb-3">
                  Logo Position
                </label>
                <select
                  value={settings.branding.logoPosition}
                  onChange={(e) =>
                    onSettingsChange("branding", "logoPosition", e.target.value)
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                >
                  <option value="top-left">Top Left</option>
                  <option value="top-right">Top Right</option>
                  <option value="bottom-left">Bottom Left</option>
                  <option value="bottom-right">Bottom Right</option>
                </select>
                <p className="text-xs text-gray-600 mt-2 font-medium">
                  Position applied to video preview in real-time
                </p>
              </div>
            )}

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-semibold text-gray-800">
                  Lower Third
                </label>
                <button
                  onClick={() =>
                    onNestedSettingsChange(
                      "branding",
                      "lowerThird",
                      "visible",
                      !settings.branding.lowerThird.visible
                    )
                  }
                  className="text-green-600 hover:text-green-700 transition-colors"
                >
                  {settings.branding.lowerThird.visible ? (
                    <EyeIcon className="w-5 h-5" />
                  ) : (
                    <EyeSlashIcon className="w-5 h-5" />
                  )}
                </button>
              </div>

              {settings.branding.lowerThird.visible && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={settings.branding.lowerThird.name}
                      onChange={(e) =>
                        onNestedSettingsChange(
                          "branding",
                          "lowerThird",
                          "name",
                          e.target.value
                        )
                      }
                      placeholder="Your Name"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={settings.branding.lowerThird.title}
                      onChange={(e) =>
                        onNestedSettingsChange(
                          "branding",
                          "lowerThird",
                          "title",
                          e.target.value
                        )
                      }
                      placeholder="Your Title"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Text Color
                      </label>
                      <input
                        type="color"
                        value={settings.branding.lowerThird.color}
                        onChange={(e) =>
                          onNestedSettingsChange(
                            "branding",
                            "lowerThird",
                            "color",
                            e.target.value
                          )
                        }
                        className="w-full h-10 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Background
                      </label>
                      <input
                        type="color"
                        value={settings.branding.lowerThird.backgroundColor
                          .replace(/[^\d,]/g, "")
                          .split(",")
                          .slice(0, 3)
                          .join(",")}
                        onChange={(e) =>
                          onNestedSettingsChange(
                            "branding",
                            "lowerThird",
                            "backgroundColor",
                            `rgba(${e.target.value}, 0.7)`
                          )
                        }
                        className="w-full h-10 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Branding Preview */}
            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-200 rounded-lg p-6">
              <h4 className="text-sm font-bold text-yellow-800 mb-3">
                Branding Preview
              </h4>
              <div className="text-sm text-yellow-700 space-y-2">
                <p className="font-medium">
                  Logo: {settings.branding.logo ? "Uploaded ✓" : "None"}
                </p>
                {settings.branding.logo && (
                  <p className="font-medium">
                    Position: {settings.branding.logoPosition}
                  </p>
                )}
                <p className="font-medium">
                  Lower Third:{" "}
                  {settings.branding.lowerThird.visible ? "Visible" : "Hidden"}
                </p>
                {settings.branding.lowerThird.visible && (
                  <>
                    <p className="font-medium">
                      Name: {settings.branding.lowerThird.name || "Not set"}
                    </p>
                    <p className="font-medium">
                      Title: {settings.branding.lowerThird.title || "Not set"}
                    </p>
                  </>
                )}
                <p className="text-green-600 font-bold mt-2">
                  ✓ Applied to video preview
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Output Settings */}
        {activeTab === "output" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Output Resolution
              </label>
              <select
                value={`${settings.output.width}x${settings.output.height}`}
                onChange={(e) => {
                  const [width, height] = e.target.value.split("x").map(Number);
                  onSettingsChange("output", "width", width);
                  onSettingsChange("output", "height", height);
                }}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              >
                <option value="1280x720">HD (1280x720)</option>
                <option value="1920x1080">Full HD (1920x1080)</option>
                <option value="854x480">SD (854x480)</option>
              </select>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm">
              <label className="block text-sm font-semibold text-gray-800 mb-3">
                Output Format
              </label>
              <select
                value={settings.output.format}
                onChange={(e) =>
                  onSettingsChange("output", "format", e.target.value)
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
              >
                <option value="webm">WebM (Recommended)</option>
                <option value="mp4">MP4</option>
              </select>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-lg p-6">
              <h4 className="text-sm font-bold text-green-800 mb-2">
                Output Information
              </h4>
              <p className="text-sm text-green-700 font-medium">
                Files will be saved in {settings.output.format.toUpperCase()}{" "}
                format at {settings.output.width}x{settings.output.height}{" "}
                resolution.
              </p>
            </div>
          </div>
        )}

        {/* Integrations Settings */}
        {activeTab === "integrations" && (
          <div className="space-y-6">
            {/* CRM Integration */}
            <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h6 className="text-lg font-bold text-gray-800 flex items-center">
                  <BuildingOfficeIcon className="w-6 h-6 mr-3 text-green-600" />
                  CRM Integration
                </h6>
                <div className="flex items-center space-x-2">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                    Connected
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    CRM Platform
                  </label>
                  <select
                    value={settings.integrations?.crm?.platform || "salesforce"}
                    onChange={(e) =>
                      onSettingsChange(
                        "integrations",
                        "crm",
                        "platform",
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="salesforce">Salesforce</option>
                    <option value="hubspot">HubSpot</option>
                    <option value="pipedrive">Pipedrive</option>
                    <option value="zoho">Zoho CRM</option>
                    <option value="freshsales">Freshsales</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    API Key
                  </label>
                  <input
                    type="password"
                    placeholder="Enter your CRM API key"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Auto-sync Contacts
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.integrations?.crm?.autoSync || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "integrations",
                            "crm",
                            "autoSync",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Sync contact data in real-time
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Meeting Notes
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.integrations?.crm?.meetingNotes || false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "integrations",
                            "crm",
                            "meetingNotes",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Auto-save meeting notes
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Management Tools */}
            <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h6 className="text-lg font-bold text-gray-800 flex items-center">
                  <BriefcaseIcon className="w-6 h-6 mr-3 text-yellow-600" />
                  Project Management
                </h6>
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
                    Available
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Project Tool
                  </label>
                  <select
                    value={
                      settings.integrations?.projectManagement?.tool || "asana"
                    }
                    onChange={(e) =>
                      onSettingsChange(
                        "integrations",
                        "projectManagement",
                        "tool",
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="asana">Asana</option>
                    <option value="trello">Trello</option>
                    <option value="jira">Jira</option>
                    <option value="monday">Monday.com</option>
                    <option value="clickup">ClickUp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Workspace ID
                  </label>
                  <input
                    type="text"
                    placeholder="Enter workspace/project ID"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Task Creation
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.integrations?.projectManagement
                            ?.taskCreation || false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "integrations",
                            "projectManagement",
                            "taskCreation",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Create tasks from meetings
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Progress Tracking
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.integrations?.projectManagement
                            ?.progressTracking || false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "integrations",
                            "projectManagement",
                            "progressTracking",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Track meeting outcomes
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Previous Meetings Context */}
            <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h6 className="text-lg font-bold text-gray-800 flex items-center">
                  <ClockIcon className="w-6 h-6 mr-3 text-red-600" />
                  Meeting History
                </h6>
                <div className="flex items-center space-x-2">
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold">
                    Active
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Context Depth
                  </label>
                  <select
                    value={
                      settings.integrations?.meetingHistory?.contextDepth ||
                      "recent"
                    }
                    onChange={(e) =>
                      onSettingsChange(
                        "integrations",
                        "meetingHistory",
                        "contextDepth",
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="recent">Last 5 meetings</option>
                    <option value="month">Last month</option>
                    <option value="quarter">Last quarter</option>
                    <option value="all">All meetings</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Auto-load Context
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.integrations?.meetingHistory?.autoLoad ||
                          false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "integrations",
                            "meetingHistory",
                            "autoLoad",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Load previous meeting context
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Smart Suggestions
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.integrations?.meetingHistory
                            ?.smartSuggestions || false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "integrations",
                            "meetingHistory",
                            "smartSuggestions",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Suggest follow-up topics
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* AI Coaching Settings */}
        {activeTab === "coaching" && (
          <div className="space-y-6">
            {/* Real-time Coaching */}
            <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h6 className="text-lg font-bold text-gray-800 flex items-center">
                  <SparklesIcon className="w-6 h-6 mr-3 text-green-600" />
                  Real-time Coaching
                </h6>
                <div className="flex items-center space-x-2">
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                    AI Powered
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Coaching Mode
                  </label>
                  <select
                    value={settings.coaching?.mode || "sales"}
                    onChange={(e) =>
                      onSettingsChange("coaching", "mode", e.target.value)
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="sales">Sales Coaching</option>
                    <option value="hiring">Hiring/Interview</option>
                    <option value="therapy">Therapy/Counseling</option>
                    <option value="presentation">Presentation</option>
                    <option value="negotiation">Negotiation</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Voice Analysis
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.coaching?.voiceAnalysis || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "voiceAnalysis",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Analyze tone and pace
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Sentiment Tracking
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.coaching?.sentimentTracking || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "sentimentTracking",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Track emotional cues
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart Prompts */}
            <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h6 className="text-lg font-bold text-gray-800 flex items-center">
                  <LightBulbIcon className="w-6 h-6 mr-3 text-yellow-600" />
                  Smart Prompts
                </h6>
                <div className="flex items-center space-x-2">
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
                    Decision Driven
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prompt Style
                  </label>
                  <select
                    value={settings.coaching?.promptStyle || "subtle"}
                    onChange={(e) =>
                      onSettingsChange(
                        "coaching",
                        "promptStyle",
                        e.target.value
                      )
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  >
                    <option value="subtle">Subtle suggestions</option>
                    <option value="direct">Direct prompts</option>
                    <option value="questions">Question-based</option>
                    <option value="strategic">Strategic insights</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Timing Alerts
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.coaching?.timingAlerts || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "timingAlerts",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Alert on timing issues
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Key Moment Detection
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.coaching?.keyMomentDetection || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "keyMomentDetection",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Detect critical moments
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Custom Prompts
                  </label>
                  <textarea
                    placeholder="Enter custom prompts for your specific use case..."
                    rows="3"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Conversation Dynamics */}
            <div className="bg-white rounded-lg border-2 border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h6 className="text-lg font-bold text-gray-800 flex items-center">
                  <ChatBubbleLeftRightIcon className="w-6 h-6 mr-3 text-red-600" />
                  Conversation Dynamics
                </h6>
                <div className="flex items-center space-x-2">
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-bold">
                    Active
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Speaking Time
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.coaching?.speakingTime || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "speakingTime",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Track speaking balance
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Interruption Detection
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.coaching?.interruptionDetection || false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "interruptionDetection",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Detect interruptions
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Engagement Scoring
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={settings.coaching?.engagementScoring || false}
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "engagementScoring",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Score engagement levels
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Follow-up Suggestions
                    </label>
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={
                          settings.coaching?.followUpSuggestions || false
                        }
                        onChange={(e) =>
                          onSettingsChange(
                            "coaching",
                            "followUpSuggestions",
                            e.target.checked
                          )
                        }
                        className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                      />
                      <label className="ml-3 text-sm text-gray-700 font-medium">
                        Suggest follow-up actions
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coaching Preview */}
            <div className="bg-gradient-to-r from-green-50 to-yellow-50 border-2 border-green-200 rounded-lg p-6">
              <h6 className="font-bold text-green-800 mb-3 flex items-center">
                <SparklesIcon className="w-5 h-5 mr-2" />
                AI Coaching Preview
              </h6>
              <div className="text-sm text-green-700 space-y-2">
                <p className="font-medium">
                  Mode: {settings.coaching?.mode || "Sales"} Coaching
                </p>
                <p className="font-medium">
                  Voice Analysis:{" "}
                  {settings.coaching?.voiceAnalysis ? "Active" : "Inactive"}
                </p>
                <p className="font-medium">
                  Smart Prompts: {settings.coaching?.promptStyle || "Subtle"}{" "}
                  style
                </p>
                <p className="font-medium">Real-time feedback enabled ✓</p>
                <p className="text-green-600 font-bold mt-2">
                  ✓ AI coaching active during calls
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Live Preview Notice */}
        <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-200 rounded-lg p-6 mt-8">
          <div className="flex items-start space-x-4">
            <EyeIcon className="w-6 h-6 text-green-600 mt-1" />
            <div>
              <h6 className="font-bold text-green-800 mb-3">
                Live Preview Active
              </h6>
              <p className="text-sm text-green-700 font-medium">
                All changes are applied to the video preview in real-time. You
                can see the effects immediately without starting a recording.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
