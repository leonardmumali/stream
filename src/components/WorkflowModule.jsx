import React, { useState } from "react";
import {
  DocumentTextIcon,
  ClipboardDocumentListIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

const WorkflowModule = ({ settings, onSettingsChange }) => {
  const [activeWorkflow, setActiveWorkflow] = useState("consent");
  const [workflowData, setWorkflowData] = useState({
    consent: { signed: false, timestamp: null },
    patientInfo: { name: "", dob: "", contact: "", insurance: "" },
    legalContract: { clientName: "", caseNumber: "", signed: false },
    assessment: { symptoms: "", duration: "", severity: "" },
  });

  const workflows = {
    consent: { name: "Consent Forms", icon: "📋", color: "blue" },
    patientInfo: { name: "Patient Info", icon: "👤", color: "green" },
    legalContract: { name: "Legal Contract", icon: "⚖️", color: "purple" },
    assessment: { name: "Assessment", icon: "📊", color: "orange" },
  };

  const handleWorkflowDataChange = (workflow, field, value) => {
    setWorkflowData((prev) => ({
      ...prev,
      [workflow]: { ...prev[workflow], [field]: value },
    }));
  };

  const handleConsentSign = () => {
    setWorkflowData((prev) => ({
      ...prev,
      consent: { signed: true, timestamp: new Date().toISOString() },
    }));
  };

  return (
    <div className="space-y-6">
      {/* Workflow Selection */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <DocumentTextIcon className="w-5 h-5 mr-2" />
            Embedded Workflows
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(workflows).map(([key, workflow]) => (
              <button
                key={key}
                onClick={() => setActiveWorkflow(key)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  activeWorkflow === key
                    ? "border-blue-500 bg-blue-50 shadow-lg"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">{workflow.icon}</div>
                  <h5 className="font-semibold text-gray-900 text-sm">
                    {workflow.name}
                  </h5>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Workflow Form */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-gray-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <span className="text-2xl mr-2">
              {workflows[activeWorkflow].icon}
            </span>
            {workflows[activeWorkflow].name} Form
          </h4>
        </div>
        <div className="p-6">
          {activeWorkflow === "consent" && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h5 className="font-semibold text-blue-800 mb-2">
                  Consent Agreement
                </h5>
                <p className="text-sm text-blue-700">
                  By signing this form, you consent to video recording, audio
                  recording, and storage of session data in compliance with
                  regulations.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleConsentSign}
                disabled={workflowData.consent.signed}
                className={`w-full py-3 px-4 rounded-lg font-semibold ${
                  workflowData.consent.signed
                    ? "bg-green-600 text-white cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {workflowData.consent.signed
                  ? "✓ Consent Signed"
                  : "Sign Consent Form"}
              </button>
            </div>
          )}

          {activeWorkflow === "patientInfo" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={workflowData.patientInfo.name}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "patientInfo",
                      "name",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="date"
                  value={workflowData.patientInfo.dob}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "patientInfo",
                      "dob",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="tel"
                  placeholder="Contact Number"
                  value={workflowData.patientInfo.contact}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "patientInfo",
                      "contact",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <input
                  type="text"
                  placeholder="Insurance Provider"
                  value={workflowData.patientInfo.insurance}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "patientInfo",
                      "insurance",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>
          )}

          {activeWorkflow === "legalContract" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Client Name"
                  value={workflowData.legalContract.clientName}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "legalContract",
                      "clientName",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="text"
                  placeholder="Case Number"
                  value={workflowData.legalContract.caseNumber}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "legalContract",
                      "caseNumber",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <textarea
                placeholder="Scope of Work"
                rows="4"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}

          {activeWorkflow === "assessment" && (
            <div className="space-y-4">
              <textarea
                placeholder="Primary Symptoms"
                value={workflowData.assessment.symptoms}
                onChange={(e) =>
                  handleWorkflowDataChange(
                    "assessment",
                    "symptoms",
                    e.target.value
                  )
                }
                rows="3"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Duration"
                  value={workflowData.assessment.duration}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "assessment",
                      "duration",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <select
                  value={workflowData.assessment.severity}
                  onChange={(e) =>
                    handleWorkflowDataChange(
                      "assessment",
                      "severity",
                      e.target.value
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="">Select Severity</option>
                  <option value="mild">Mild</option>
                  <option value="moderate">Moderate</option>
                  <option value="severe">Severe</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Workflow Actions */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="bg-green-600 text-white px-6 py-4 rounded-t-lg">
          <h4 className="text-lg font-semibold flex items-center">
            <ClipboardDocumentListIcon className="w-5 h-5 mr-2" />
            Workflow Actions
          </h4>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
              <div className="text-center">
                <DocumentTextIcon className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <h5 className="font-semibold text-gray-900">Save Draft</h5>
                <p className="text-sm text-gray-600">Save progress</p>
              </div>
            </button>
            <button className="p-4 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors">
              <div className="text-center">
                <CheckCircleIcon className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <h5 className="font-semibold text-gray-900">Complete</h5>
                <p className="text-sm text-gray-600">Mark complete</p>
              </div>
            </button>
            <button className="p-4 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
              <div className="text-center">
                <ClockIcon className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <h5 className="font-semibold text-gray-900">Schedule</h5>
                <p className="text-sm text-gray-600">Set follow-up</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkflowModule;
