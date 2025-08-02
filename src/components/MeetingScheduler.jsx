import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarIcon,
  ClockIcon,
  UsersIcon,
  VideoCameraIcon,
  LinkIcon,
  PlusIcon,
  TrashIcon,
  PencilIcon,
  SparklesIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import { format, addDays } from "date-fns";
// import toast from "react-hot-toast";

const MeetingScheduler = ({ onJoinMeeting }) => {
  const [meetings, setMeetings] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [personalMeetingId] = useState("123-456-789");

  const [meetingForm, setMeetingForm] = useState({
    title: "",
    description: "",
    date: format(new Date(), "yyyy-MM-dd"),
    startTime: "09:00",
    endTime: "10:00",
    participants: [],
    password: "",
    waitingRoom: true,
    recording: false,
    aiFeatures: {
      smartSummaries: false,
      liveTranscription: false,
      aiNotes: false,
    },
  });

  useEffect(() => {
    const sampleMeetings = [
      {
        id: "1",
        title: "Weekly Team Standup",
        description: "Daily standup meeting for the development team",
        date: new Date(),
        startTime: "09:00",
        endTime: "09:30",
        participants: ["john@example.com", "jane@example.com"],
        status: "upcoming",
        meetingId: "standup-123",
        aiFeatures: {
          smartSummaries: true,
          liveTranscription: true,
          aiNotes: true,
        },
      },
      {
        id: "2",
        title: "Client Presentation",
        description: "Presenting quarterly results to client",
        date: addDays(new Date(), 1),
        startTime: "14:00",
        endTime: "15:00",
        participants: ["client@company.com"],
        status: "upcoming",
        meetingId: "client-456",
        aiFeatures: {
          smartSummaries: true,
          liveTranscription: false,
          aiNotes: true,
        },
      },
    ];
    setMeetings(sampleMeetings);
  }, []);

  const handleCreateMeeting = () => {
    const newMeeting = {
      id: Date.now().toString(),
      ...meetingForm,
      status: "upcoming",
      meetingId: `meeting-${Date.now()}`,
      date: new Date(meetingForm.date),
    };

    setMeetings((prev) => [...prev, newMeeting]);
    setShowCreateForm(false);
    // toast.success("Meeting created successfully!");
  };

  const handleDeleteMeeting = (meetingId) => {
    setMeetings((prev) => prev.filter((meeting) => meeting.id !== meetingId));
    // toast.success("Meeting deleted successfully!");
  };

  const copyMeetingLink = (meetingId) => {
    const link = `${window.location.origin}/meeting/${meetingId}`;
    navigator.clipboard.writeText(link);
    // toast.success("Meeting link copied to clipboard!");
  };

  const filteredMeetings = meetings.filter(
    (meeting) =>
      meeting.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      meeting.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderMeetingCard = (meeting) => (
    <motion.div
      key={meeting.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {meeting.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">{meeting.description}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <CalendarIcon className="w-4 h-4" />
              <span>{format(meeting.date, "MMM dd, yyyy")}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ClockIcon className="w-4 h-4" />
              <span>
                {meeting.startTime} - {meeting.endTime}
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <UsersIcon className="w-4 h-4" />
              <span>{meeting.participants.length} participants</span>
            </div>
          </div>
        </div>
        <span
          className={`px-2 py-1 rounded text-xs ${
            meeting.status === "upcoming"
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-800"
          }`}
        >
          {meeting.status}
        </span>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onJoinMeeting && onJoinMeeting(meeting)}
            className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
          >
            <VideoCameraIcon className="w-4 h-4" />
            <span>Join</span>
          </button>
          <button
            onClick={() => copyMeetingLink(meeting.meetingId)}
            className="flex items-center space-x-1 px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors"
          >
            <LinkIcon className="w-4 h-4" />
            <span>Copy Link</span>
          </button>
        </div>
        <button
          onClick={() => handleDeleteMeeting(meeting.id)}
          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Meeting Scheduler
          </h1>
          <p className="text-gray-600">
            Schedule and manage your video meetings
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          <span>Create Meeting</span>
        </button>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Personal Meeting ID
            </h3>
            <p className="text-gray-600">
              Your permanent meeting room for quick access
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="bg-white px-4 py-2 rounded-lg border">
              <span className="font-mono text-lg font-semibold">
                {personalMeetingId}
              </span>
            </div>
            <button
              onClick={() => copyMeetingLink(personalMeetingId)}
              className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <LinkIcon className="w-4 h-4" />
              <span>Copy Link</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search meetings..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid gap-4">
        <AnimatePresence>
          {filteredMeetings.map((meeting) => renderMeetingCard(meeting))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showCreateForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Create New Meeting
                  </h2>
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <XCircleIcon className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Meeting Title
                    </label>
                    <input
                      type="text"
                      value={meetingForm.title}
                      onChange={(e) =>
                        setMeetingForm((prev) => ({
                          ...prev,
                          title: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter meeting title"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={meetingForm.description}
                      onChange={(e) =>
                        setMeetingForm((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows={3}
                      placeholder="Enter meeting description"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        value={meetingForm.date}
                        onChange={(e) =>
                          setMeetingForm((prev) => ({
                            ...prev,
                            date: e.target.value,
                          }))
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time
                      </label>
                      <div className="flex space-x-2">
                        <input
                          type="time"
                          value={meetingForm.startTime}
                          onChange={(e) =>
                            setMeetingForm((prev) => ({
                              ...prev,
                              startTime: e.target.value,
                            }))
                          }
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <span className="flex items-center">to</span>
                        <input
                          type="time"
                          value={meetingForm.endTime}
                          onChange={(e) =>
                            setMeetingForm((prev) => ({
                              ...prev,
                              endTime: e.target.value,
                            }))
                          }
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Participants (email addresses)
                    </label>
                    <input
                      type="text"
                      value={meetingForm.participants.join(", ")}
                      onChange={(e) =>
                        setMeetingForm((prev) => ({
                          ...prev,
                          participants: e.target.value
                            .split(",")
                            .map((email) => email.trim())
                            .filter((email) => email),
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="email1@example.com, email2@example.com"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateMeeting}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Meeting
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MeetingScheduler;
