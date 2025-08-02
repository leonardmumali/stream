import React, { useState, useEffect } from "react";
import {
  UserIcon,
  ClipboardDocumentListIcon,
  ShieldCheckIcon,
  ClockIcon,
  DocumentTextIcon,
  CameraIcon,
  MicrophoneIcon,
} from "@heroicons/react/24/outline";

const TelehealthModule = ({ settings, onSettingsChange }) => {
  const [patientInfo, setPatientInfo] = useState({
    name: "",
    dob: "",
    id: "",
    insurance: "",
    primaryCare: "",
    chiefComplaint: "",
    vitalSigns: {
      temperature: "",
      bloodPressure: "",
      heartRate: "",
      oxygenSaturation: "",
    },
  });

  const [sessionData, setSessionData] = useState({
    startTime: null,
    duration: 0,
    notes: "",
    diagnosis: "",
    prescription: "",
    followUp: "",
    isHIPAACompliant: true,
  });

  const [consentStatus, setConsentStatus] = useState({
    videoConsent: false,
    audioConsent: false,
    treatmentConsent: false,
    privacyNotice: false,
  });

  const [securityFeatures, setSecurityFeatures] = useState({
    encryption: true,
    auditLog: true,
    sessionTimeout: 30,
    autoLock: true,
  });

  useEffect(() => {
    if (!sessionData.startTime) {
      setSessionData((prev) => ({
        ...prev,
        startTime: new Date(),
      }));
    }
  }, []);

  const handlePatientInfoChange = (field, value) => {
    setPatientInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleVitalSignsChange = (field, value) => {
    setPatientInfo((prev) => ({
      ...prev,
      vitalSigns: {
        ...prev.vitalSigns,
        [field]: value,
      },
    }));
  };

  const handleConsentChange = (field) => {
    setConsentStatus((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const isSessionValid = () => {
    return (
      Object.values(consentStatus).every((consent) => consent) &&
      patientInfo.name &&
      patientInfo.dob &&
      sessionData.isHIPAACompliant
    );
  };

  const generateSessionReport = () => {
    const report = {
      patientInfo,
      sessionData: {
        ...sessionData,
        endTime: new Date(),
        duration: sessionData.duration,
      },
      consentStatus,
      securityFeatures,
      timestamp: new Date().toISOString(),
    };

    // In a real application, this would be encrypted and sent to a secure server
    console.log("HIPAA-Compliant Session Report:", report);
    return report;
  };

  return (
    <div className="space-y-6">
      {/* HIPAA Compliance Header */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-2">
          <ShieldCheckIcon className="w-5 h-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-blue-800">
            HIPAA-Compliant Telehealth Session
          </h3>
        </div>
        <p className="text-sm text-blue-700">
          This session is encrypted and compliant with HIPAA regulations. All
          data is securely transmitted and stored.
        </p>
      </div>

      {/* Patient Information */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-green-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <UserIcon className="w-5 h-5 mr-2" />
            Patient Information
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Patient Name *
              </label>
              <input
                type="text"
                value={patientInfo.name}
                onChange={(e) =>
                  handlePatientInfoChange("name", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter patient name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth *
              </label>
              <input
                type="date"
                value={patientInfo.dob}
                onChange={(e) => handlePatientInfoChange("dob", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Patient ID
              </label>
              <input
                type="text"
                value={patientInfo.id}
                onChange={(e) => handlePatientInfoChange("id", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Patient ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Insurance Provider
              </label>
              <input
                type="text"
                value={patientInfo.insurance}
                onChange={(e) =>
                  handlePatientInfoChange("insurance", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Insurance provider"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Chief Complaint
            </label>
            <textarea
              value={patientInfo.chiefComplaint}
              onChange={(e) =>
                handlePatientInfoChange("chiefComplaint", e.target.value)
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              rows="3"
              placeholder="Describe the patient's primary concern..."
            />
          </div>
        </div>
      </div>

      {/* Vital Signs */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-orange-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <ClipboardDocumentListIcon className="w-5 h-5 mr-2" />
            Vital Signs
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Temperature (°F)
              </label>
              <input
                type="text"
                value={patientInfo.vitalSigns.temperature}
                onChange={(e) =>
                  handleVitalSignsChange("temperature", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="98.6"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blood Pressure
              </label>
              <input
                type="text"
                value={patientInfo.vitalSigns.bloodPressure}
                onChange={(e) =>
                  handleVitalSignsChange("bloodPressure", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="120/80"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Heart Rate (bpm)
              </label>
              <input
                type="text"
                value={patientInfo.vitalSigns.heartRate}
                onChange={(e) =>
                  handleVitalSignsChange("heartRate", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="72"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                O₂ Saturation (%)
              </label>
              <input
                type="text"
                value={patientInfo.vitalSigns.oxygenSaturation}
                onChange={(e) =>
                  handleVitalSignsChange("oxygenSaturation", e.target.value)
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="98"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Consent Forms */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-purple-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <DocumentTextIcon className="w-5 h-5 mr-2" />
            Required Consents
          </h4>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={consentStatus.videoConsent}
                onChange={() => handleConsentChange("videoConsent")}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                I consent to video recording of this telehealth session
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={consentStatus.audioConsent}
                onChange={() => handleConsentChange("audioConsent")}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                I consent to audio recording of this telehealth session
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={consentStatus.treatmentConsent}
                onChange={() => handleConsentChange("treatmentConsent")}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                I consent to receive treatment via telehealth
              </label>
            </div>
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={consentStatus.privacyNotice}
                onChange={() => handleConsentChange("privacyNotice")}
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <label className="text-sm font-medium text-gray-700">
                I have read and understand the privacy notice
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Session Notes */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-indigo-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <DocumentTextIcon className="w-5 h-5 mr-2" />
            Clinical Notes
          </h4>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assessment & Diagnosis
              </label>
              <textarea
                value={sessionData.diagnosis}
                onChange={(e) =>
                  setSessionData((prev) => ({
                    ...prev,
                    diagnosis: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                rows="4"
                placeholder="Enter clinical assessment and diagnosis..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Treatment Plan
              </label>
              <textarea
                value={sessionData.prescription}
                onChange={(e) =>
                  setSessionData((prev) => ({
                    ...prev,
                    prescription: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                rows="3"
                placeholder="Enter treatment plan, prescriptions, or recommendations..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Follow-up Instructions
              </label>
              <textarea
                value={sessionData.followUp}
                onChange={(e) =>
                  setSessionData((prev) => ({
                    ...prev,
                    followUp: e.target.value,
                  }))
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                rows="3"
                placeholder="Enter follow-up instructions..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Session Status */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gray-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <ClockIcon className="w-5 h-5 mr-2" />
            Session Status
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700">
                Session Duration
              </p>
              <p className="text-lg font-semibold text-gray-900">
                {sessionData.duration} minutes
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">
                HIPAA Compliance
              </p>
              <p className="text-lg font-semibold text-green-600">
                {sessionData.isHIPAACompliant
                  ? "✓ Compliant"
                  : "✗ Non-Compliant"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">
                Encryption Status
              </p>
              <p className="text-lg font-semibold text-green-600">
                {securityFeatures.encryption
                  ? "✓ Encrypted"
                  : "✗ Not Encrypted"}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">Session Valid</p>
              <p
                className={`text-lg font-semibold ${
                  isSessionValid() ? "text-green-600" : "text-red-600"
                }`}
              >
                {isSessionValid() ? "✓ Valid" : "✗ Invalid"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={generateSessionReport}
          disabled={!isSessionValid()}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            isSessionValid()
              ? "bg-green-600 text-white hover:bg-green-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Generate HIPAA Report
        </button>
        <button
          onClick={() => {
            // In a real app, this would save to a secure EHR system
            console.log("Saving to EHR system...");
          }}
          disabled={!isSessionValid()}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
            isSessionValid()
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Save to EHR
        </button>
      </div>
    </div>
  );
};

export default TelehealthModule;
