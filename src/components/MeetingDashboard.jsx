import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  VideoCameraIcon,
  CalendarIcon,
  ClockIcon,
  UsersIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  BellIcon,
  PlusIcon,
  ArrowRightIcon,
  SparklesIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  MicrophoneIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/outline";
import MeetingRoom from "./MeetingRoom";
import MeetingScheduler from "./MeetingScheduler";
// import toast from "react-hot-toast";

const MeetingDashboard = () => {
  const [currentView, setCurrentView] = useState("dashboard"); // dashboard, scheduler, meeting
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [isHost, setIsHost] = useState(false);
  const [meetingStats, setMeetingStats] = useState({
    totalMeetings: 24,
    thisWeek: 8,
    totalParticipants: 156,
    totalDuration: "48h 32m",
    averageRating: 4.6,
    recordings: 18,
    transcriptions: 12,
  });

  const [recentMeetings] = useState([
    {
      id: "1",
      title: "Weekly Team Standup",
      date: new Date(),
      duration: "30m",
      participants: 8,
      status: "completed",
      recording: true,
    },
    {
      id: "2",
      title: "Client Presentation",
      date: new Date(Date.now() - 86400000),
      duration: "1h 15m",
      participants: 12,
      status: "completed",
      recording: true,
    },
    {
      id: "3",
      title: "Project Review",
      date: new Date(Date.now() - 172800000),
      duration: "45m",
      participants: 6,
      status: "completed",
      recording: false,
    },
  ]);

  const [upcomingMeetings] = useState([
    {
      id: "4",
      title: "Monthly All-Hands",
      date: new Date(Date.now() + 86400000),
      time: "10:00 AM",
      participants: 45,
      isHost: true,
    },
    {
      id: "5",
      title: "Design Review",
      date: new Date(Date.now() + 172800000),
      time: "2:00 PM",
      participants: 8,
      isHost: false,
    },
  ]);

  const handleJoinMeeting = (meeting) => {
    setSelectedMeeting(meeting);
    setIsHost(meeting.isHost || false);
    setCurrentView("meeting");
  };

  const handleLeaveMeeting = () => {
    setCurrentView("dashboard");
    setSelectedMeeting(null);
    // toast.success("Meeting ended");
  };

  const handleQuickStart = () => {
    setSelectedMeeting({
      id: "quick-start",
      title: "Quick Meeting",
      meetingId: "quick-" + Date.now(),
    });
    setIsHost(true);
    setCurrentView("meeting");
  };

  const renderDashboard = () => (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Meeting Dashboard
          </h1>
          <p className="text-gray-600">
            Manage your video meetings and collaborations
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleQuickStart}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <VideoCameraIcon className="w-5 h-5" />
            <span>Quick Start</span>
          </button>
          <button
            onClick={() => setCurrentView("scheduler")}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusIcon className="w-5 h-5" />
            <span>Schedule Meeting</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Meetings
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {meetingStats.totalMeetings}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <VideoCameraIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Week</p>
              <p className="text-2xl font-bold text-gray-900">
                {meetingStats.thisWeek}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CalendarIcon className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Participants
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {meetingStats.totalParticipants}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <UsersIcon className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Duration
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {meetingStats.totalDuration}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <ClockIcon className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Meetings */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Recent Meetings
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentMeetings.map((meeting) => (
                  <motion.div
                    key={meeting.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <VideoCameraIcon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {meeting.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                          <span>{meeting.date.toLocaleDateString()}</span>
                          <span>{meeting.duration}</span>
                          <span>{meeting.participants} participants</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {meeting.recording && (
                        <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-xs">
                          Recorded
                        </span>
                      )}
                      <span
                        className={`px-2 py-1 rounded text-xs ${
                          meeting.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {meeting.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Meetings */}
        <div>
          <div className="bg-white rounded-lg shadow-md border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Upcoming Meetings
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {upcomingMeetings.map((meeting) => (
                  <motion.div
                    key={meeting.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-medium text-gray-900">
                        {meeting.title}
                      </h3>
                      {meeting.isHost && (
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs">
                          Host
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex items-center space-x-2">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{meeting.date.toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <ClockIcon className="w-4 h-4" />
                        <span>{meeting.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <UsersIcon className="w-4 h-4" />
                        <span>{meeting.participants} participants</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleJoinMeeting(meeting)}
                      className="mt-3 w-full flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      <VideoCameraIcon className="w-4 h-4" />
                      <span>Join</span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-6 bg-white rounded-lg shadow-md border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Quick Actions
              </h2>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                <button
                  onClick={handleQuickStart}
                  className="w-full flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <VideoCameraIcon className="w-5 h-5 text-green-600" />
                    <span className="font-medium text-gray-900">
                      Start Instant Meeting
                    </span>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-green-600" />
                </button>

                <button
                  onClick={() => setCurrentView("scheduler")}
                  className="w-full flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <CalendarIcon className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-gray-900">
                      Schedule Meeting
                    </span>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-blue-600" />
                </button>

                <button className="w-full flex items-center justify-between p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                  <div className="flex items-center space-x-3">
                    <SparklesIcon className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-gray-900">
                      AI Assistant
                    </span>
                  </div>
                  <ArrowRightIcon className="w-4 h-4 text-purple-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Overview */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center space-x-3 mb-3">
            <VideoCameraIcon className="w-6 h-6" />
            <h3 className="font-semibold">HD Video & Audio</h3>
          </div>
          <p className="text-blue-100 text-sm">
            Crystal clear video and audio conferencing with up to 1,000
            participants
          </p>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex items-center space-x-3 mb-3">
            <ComputerDesktopIcon className="w-6 h-6" />
            <h3 className="font-semibold">Screen Sharing</h3>
          </div>
          <p className="text-green-100 text-sm">
            Share your screen, specific apps, or multiple screens with
            annotation tools
          </p>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center space-x-3 mb-3">
            <SparklesIcon className="w-6 h-6" />
            <h3 className="font-semibold">AI Features</h3>
          </div>
          <p className="text-purple-100 text-sm">
            Smart summaries, live transcription, and AI-powered meeting notes
          </p>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <div className="flex items-center space-x-3 mb-3">
            <ShieldCheckIcon className="w-6 h-6" />
            <h3 className="font-semibold">Security</h3>
          </div>
          <p className="text-orange-100 text-sm">
            End-to-end encryption, waiting rooms, and enterprise-grade security
          </p>
        </div>
      </div>
    </div>
  );

  const renderScheduler = () => (
    <MeetingScheduler onJoinMeeting={handleJoinMeeting} />
  );

  const renderMeeting = () => (
    <MeetingRoom
      meetingId={selectedMeeting?.meetingId}
      isHost={isHost}
      onLeave={handleLeaveMeeting}
    />
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence mode="wait">
        {currentView === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderDashboard()}
          </motion.div>
        )}

        {currentView === "scheduler" && (
          <motion.div
            key="scheduler"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderScheduler()}
          </motion.div>
        )}

        {currentView === "meeting" && (
          <motion.div
            key="meeting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderMeeting()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MeetingDashboard;
