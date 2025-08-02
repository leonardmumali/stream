import React, { useState } from "react";
import {
  ScaleIcon,
  AcademicCapIcon,
  HeartIcon,
  BuildingOfficeIcon,
  BeakerIcon,
  CogIcon,
  PaintBrushIcon,
  DocumentTextIcon,
  EyeIcon,
} from "@heroicons/react/24/outline";

const IndustryBranding = ({ settings, onSettingsChange }) => {
  const [selectedIndustry, setSelectedIndustry] = useState("healthcare");
  const [brandingConfig, setBrandingConfig] = useState({
    healthcare: {
      name: "Healthcare",
      color: "#10B981",
      accentColor: "#059669",
      logo: "🏥",
      features: [
        "HIPAA Compliance",
        "Patient Records",
        "Vital Signs",
        "Clinical Notes",
      ],
      templates: ["Consultation", "Follow-up", "Emergency", "Routine Check"],
    },
    legal: {
      name: "Legal",
      color: "#6366F1",
      accentColor: "#4F46E5",
      logo: "⚖️",
      features: [
        "Attorney-Client Privilege",
        "Case Management",
        "Document Review",
        "Court Preparation",
      ],
      templates: [
        "Client Meeting",
        "Deposition",
        "Court Hearing",
        "Document Review",
      ],
    },
    education: {
      name: "Education",
      color: "#F59E0B",
      accentColor: "#D97706",
      logo: "🎓",
      features: [
        "Student Records",
        "Lesson Plans",
        "Assessment Tools",
        "Parent Communication",
      ],
      templates: [
        "Class Session",
        "Parent Conference",
        "Student Assessment",
        "Professional Development",
      ],
    },
    therapy: {
      name: "Therapy",
      color: "#8B5CF6",
      accentColor: "#7C3AED",
      logo: "🧠",
      features: [
        "Confidentiality",
        "Session Notes",
        "Progress Tracking",
        "Treatment Plans",
      ],
      templates: [
        "Individual Session",
        "Group Therapy",
        "Family Session",
        "Assessment",
      ],
    },
    business: {
      name: "Business",
      color: "#EF4444",
      accentColor: "#DC2626",
      logo: "💼",
      features: [
        "Meeting Management",
        "Project Collaboration",
        "Client Presentations",
        "Team Building",
      ],
      templates: [
        "Client Meeting",
        "Team Standup",
        "Project Review",
        "Sales Presentation",
      ],
    },
    research: {
      name: "Research",
      color: "#06B6D4",
      accentColor: "#0891B2",
      logo: "🔬",
      features: [
        "Data Collection",
        "Experiment Recording",
        "Collaboration",
        "Publication Prep",
      ],
      templates: [
        "Lab Meeting",
        "Data Review",
        "Collaboration",
        "Presentation",
      ],
    },
  });

  const [customBranding, setCustomBranding] = useState({
    companyName: "",
    primaryColor: "#3B82F6",
    secondaryColor: "#1D4ED8",
    logo: null,
    tagline: "",
  });

  const handleIndustryChange = (industry) => {
    setSelectedIndustry(industry);
    // Update global settings with industry-specific branding
    onSettingsChange("branding", "industry", industry);
  };

  const getIndustryConfig = () => {
    return brandingConfig[selectedIndustry] || brandingConfig.healthcare;
  };

  const currentConfig = getIndustryConfig();

  return (
    <div className="space-y-6">
      {/* Industry Selection */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <BuildingOfficeIcon className="w-5 h-5 mr-2" />
            Industry-Specific Branding
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(brandingConfig).map(([key, config]) => (
              <button
                key={key}
                onClick={() => handleIndustryChange(key)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedIndustry === key
                    ? "border-blue-500 bg-blue-50 shadow-lg"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">{config.logo}</div>
                  <h5 className="font-semibold text-gray-900 text-sm">
                    {config.name}
                  </h5>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Current Industry Configuration */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div
          className="text-white px-6 py-4 rounded-t-lg"
          style={{ backgroundColor: currentConfig.color }}
        >
          <h4 className="text-lg font-semibold flex items-center">
            <span className="text-2xl mr-2">{currentConfig.logo}</span>
            {currentConfig.name} Environment
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h5 className="font-semibold text-gray-900 mb-3">
                Industry Features
              </h5>
              <ul className="space-y-2">
                {currentConfig.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: currentConfig.color }}
                    ></span>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-semibold text-gray-900 mb-3">
                Meeting Templates
              </h5>
              <div className="grid grid-cols-2 gap-2">
                {currentConfig.templates.map((template, index) => (
                  <button
                    key={index}
                    className="p-2 text-xs bg-gray-100 hover:bg-gray-200 rounded border border-gray-200 transition-colors"
                    style={{
                      borderColor: currentConfig.color,
                      color: currentConfig.color,
                    }}
                  >
                    {template}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Branding */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gray-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <PaintBrushIcon className="w-5 h-5 mr-2" />
            Custom Branding
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company Name
              </label>
              <input
                type="text"
                value={customBranding.companyName}
                onChange={(e) =>
                  setCustomBranding((prev) => ({
                    ...prev,
                    companyName: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter company name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tagline
              </label>
              <input
                type="text"
                value={customBranding.tagline}
                onChange={(e) =>
                  setCustomBranding((prev) => ({
                    ...prev,
                    tagline: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter company tagline"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Primary Color
              </label>
              <input
                type="color"
                value={customBranding.primaryColor}
                onChange={(e) =>
                  setCustomBranding((prev) => ({
                    ...prev,
                    primaryColor: e.target.value,
                  }))
                }
                className="w-full h-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Secondary Color
              </label>
              <input
                type="color"
                value={customBranding.secondaryColor}
                onChange={(e) =>
                  setCustomBranding((prev) => ({
                    ...prev,
                    secondaryColor: e.target.value,
                  }))
                }
                className="w-full h-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (e) => {
                    setCustomBranding((prev) => ({
                      ...prev,
                      logo: e.target.result,
                    }));
                  };
                  reader.readAsDataURL(file);
                }
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Branding Preview */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gray-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <EyeIcon className="w-5 h-5 mr-2" />
            Branding Preview
          </h4>
        </div>
        <div className="p-6">
          <div
            className="p-6 rounded-lg text-white"
            style={{
              background: `linear-gradient(135deg, ${currentConfig.color} 0%, ${currentConfig.accentColor} 100%)`,
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{currentConfig.logo}</span>
                <div>
                  <h3 className="text-xl font-bold">
                    {customBranding.companyName || currentConfig.name}
                  </h3>
                  {customBranding.tagline && (
                    <p className="text-sm opacity-90">
                      {customBranding.tagline}
                    </p>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Professional Environment</p>
                <p className="text-xs opacity-75">
                  {currentConfig.name} Optimized
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <h4 className="font-semibold mb-2">Security</h4>
                <p className="text-sm opacity-90">
                  Industry-standard encryption
                </p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <h4 className="font-semibold mb-2">Compliance</h4>
                <p className="text-sm opacity-90">
                  Regulatory requirements met
                </p>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3">
                <h4 className="font-semibold mb-2">Features</h4>
                <p className="text-sm opacity-90">Specialized tools enabled</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industry-Specific Settings */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-green-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <CogIcon className="w-5 h-5 mr-2" />
            Industry Settings
          </h4>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Auto-record sessions
              </span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Enable transcription
              </span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Generate meeting summaries
              </span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">
                Export to industry systems
              </span>
              <input type="checkbox" className="rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustryBranding;
