import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MicrophoneIcon,
  VideoCameraIcon,
  VideoCameraSlashIcon,
  ComputerDesktopIcon,
  ChatBubbleLeftRightIcon,
  UsersIcon,
  Cog6ToothIcon,
  HandRaisedIcon,
  EllipsisHorizontalIcon,
  PhoneIcon,
  PhoneXMarkIcon,
  PresentationChartLineIcon,
  DocumentTextIcon,
  ClockIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import {
  MicrophoneIcon as MicrophoneSolidIcon,
  VideoCameraIcon as VideoCameraSolidIcon,
  HandRaisedIcon as HandRaisedSolidIcon,
} from "@heroicons/react/24/solid";
// import toast from "react-hot-toast";

const MeetingRoom = ({ meetingId, isHost = false, onLeave }) => {
  const [participants, setParticipants] = useState([]);
  const [localStream, setLocalStream] = useState(null);
  const [screenStream, setScreenStream] = useState(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isParticipantsOpen, setIsParticipantsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [viewMode, setViewMode] = useState("grid"); // grid, speaker, spotlight
  const [chatMessages, setChatMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [meetingDuration, setMeetingDuration] = useState(0);
  const [waitingRoom, setWaitingRoom] = useState([]);
  const [breakoutRooms, setBreakoutRooms] = useState([]);
  const [polls, setPolls] = useState([]);
  const [whiteboard, setWhiteboard] = useState(false);
  const [transcription, setTranscription] = useState([]);
  const [aiFeatures, setAiFeatures] = useState({
    smartSummaries: false,
    liveTranscription: false,
    aiNotes: false,
    smartScheduling: false,
  });

  const localVideoRef = useRef(null);
  const screenVideoRef = useRef(null);
  const chatRef = useRef(null);
  const durationIntervalRef = useRef(null);

  // Initialize meeting
  useEffect(() => {
    initializeMeeting();
    startDurationTimer();

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current);
      }
      cleanupStreams();
    };
  }, []);

  const initializeMeeting = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setLocalStream(stream);

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      // Initialize with mock participants for demo
      setParticipants([
        {
          id: "local",
          name: "You",
          isHost: isHost,
          isAudioEnabled: true,
          isVideoEnabled: true,
          isScreenSharing: false,
          isHandRaised: false,
          stream: stream,
        },
        {
          id: "participant-1",
          name: "John Doe",
          isHost: false,
          isAudioEnabled: true,
          isVideoEnabled: true,
          isScreenSharing: false,
          isHandRaised: false,
          stream: null,
        },
        {
          id: "participant-2",
          name: "Jane Smith",
          isHost: false,
          isAudioEnabled: false,
          isVideoEnabled: true,
          isScreenSharing: false,
          isHandRaised: true,
          stream: null,
        },
      ]);

      // toast.success("Meeting joined successfully!");
    } catch (error) {
      console.error("Error accessing media devices:", error);
      // toast.error("Failed to access camera/microphone");
    }
  };

  const startDurationTimer = () => {
    durationIntervalRef.current = setInterval(() => {
      setMeetingDuration((prev) => prev + 1);
    }, 1000);
  };

  const cleanupStreams = () => {
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop());
    }
    if (screenStream) {
      screenStream.getTracks().forEach((track) => track.stop());
    }
  };

  const toggleAudio = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0];
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled;
        setIsAudioEnabled(audioTrack.enabled);
        // toast(audioTrack.enabled ? "Microphone enabled" : "Microphone disabled");
      }
    }
  };

  const toggleVideo = () => {
    if (localStream) {
      const videoTrack = localStream.getVideoTracks()[0];
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled;
        setIsVideoEnabled(videoTrack.enabled);
        // toast(videoTrack.enabled ? "Camera enabled" : "Camera disabled");
      }
    }
  };

  const toggleScreenShare = async () => {
    try {
      if (!isScreenSharing) {
        const stream = await navigator.mediaDevices.getDisplayMedia({
          video: true,
          audio: true,
        });
        setScreenStream(stream);
        setIsScreenSharing(true);

        if (screenVideoRef.current) {
          screenVideoRef.current.srcObject = stream;
        }

        // toast.success("Screen sharing started");
      } else {
        if (screenStream) {
          screenStream.getTracks().forEach((track) => track.stop());
          setScreenStream(null);
        }
        setIsScreenSharing(false);
        // toast.success("Screen sharing stopped");
      }
    } catch (error) {
      console.error("Error sharing screen:", error);
      // toast.error("Failed to start screen sharing");
    }
  };

  const toggleHandRaise = () => {
    setIsHandRaised(!isHandRaised);
    // toast(isHandRaised ? "Hand lowered" : "Hand raised");
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // toast(isRecording ? "Recording stopped" : "Recording started");
  };

  const leaveMeeting = () => {
    cleanupStreams();
    onLeave && onLeave();
  };

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: Date.now(),
        sender: "You",
        text: newMessage,
        timestamp: new Date(),
        type: "message",
      };
      setChatMessages((prev) => [...prev, message]);
      setNewMessage("");
    }
  };

  const renderParticipant = (participant, index) => (
    <motion.div
      key={participant.id}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`relative bg-gray-900 rounded-lg overflow-hidden ${
        viewMode === "speaker" && index === 0 ? "col-span-2 row-span-2" : ""
      }`}
    >
      <video
        ref={participant.id === "local" ? localVideoRef : null}
        autoPlay
        muted={participant.id === "local"}
        playsInline
        className="w-full h-full object-cover"
      />

      {/* Participant Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <div className="flex items-center justify-between text-white text-sm">
          <div className="flex items-center space-x-2">
            <span className="font-medium">{participant.name}</span>
            {participant.isHost && (
              <span className="bg-blue-600 px-2 py-1 rounded text-xs">
                Host
              </span>
            )}
          </div>
          <div className="flex items-center space-x-1">
            {!participant.isAudioEnabled && (
              <MicrophoneIcon className="w-4 h-4 text-red-400" />
            )}
            {!participant.isVideoEnabled && (
              <VideoCameraSlashIcon className="w-4 h-4 text-red-400" />
            )}
            {participant.isHandRaised && (
              <HandRaisedSolidIcon className="w-4 h-4 text-yellow-400" />
            )}
          </div>
        </div>
      </div>

      {/* Screen Sharing Indicator */}
      {participant.isScreenSharing && (
        <div className="absolute top-2 left-2 bg-orange-600 text-white px-2 py-1 rounded text-xs">
          Screen Sharing
        </div>
      )}
    </motion.div>
  );

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 text-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-lg font-semibold">Meeting Room</h1>
          <div className="flex items-center space-x-2 text-sm">
            <ClockIcon className="w-4 h-4" />
            <span>{formatDuration(meetingDuration)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <UsersIcon className="w-4 h-4" />
            <span>{participants.length} participants</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isRecording && (
            <div className="flex items-center space-x-1 bg-red-600 px-2 py-1 rounded text-xs">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
              <span>REC</span>
            </div>
          )}
          <button
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <Cog6ToothIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Video Grid */}
        <div className="flex-1 p-4">
          <div
            className={`grid gap-4 h-full ${
              viewMode === "grid"
                ? "grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : viewMode === "speaker"
                ? "grid-cols-1"
                : "grid-cols-1"
            }`}
          >
            <AnimatePresence>
              {participants.map((participant, index) =>
                renderParticipant(participant, index)
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar */}
        <AnimatePresence>
          {(isChatOpen || isParticipantsOpen || isSettingsOpen) && (
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 320 }}
              exit={{ width: 0 }}
              className="bg-gray-800 border-l border-gray-700 overflow-hidden"
            >
              {isChatOpen && (
                <div className="h-full flex flex-col">
                  <div className="bg-gray-700 px-4 py-3 border-b border-gray-600">
                    <h3 className="text-white font-semibold">Chat</h3>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {chatMessages.map((message) => (
                      <div key={message.id} className="text-white">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-medium text-blue-400">
                            {message.sender}
                          </span>
                          <span className="text-xs text-gray-400">
                            {message.timestamp.toLocaleTimeString()}
                          </span>
                        </div>
                        <p className="text-sm">{message.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t border-gray-600">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                        placeholder="Type a message..."
                        className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={sendMessage}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {isParticipantsOpen && (
                <div className="h-full flex flex-col">
                  <div className="bg-gray-700 px-4 py-3 border-b border-gray-600">
                    <h3 className="text-white font-semibold">
                      Participants ({participants.length})
                    </h3>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {participants.map((participant) => (
                      <div
                        key={participant.id}
                        className="flex items-center justify-between text-white p-2 rounded hover:bg-gray-700"
                      >
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                            {participant.name.charAt(0)}
                          </div>
                          <span>{participant.name}</span>
                          {participant.isHost && (
                            <span className="bg-blue-600 px-2 py-1 rounded text-xs">
                              Host
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-1">
                          {!participant.isAudioEnabled && (
                            <MicrophoneIcon className="w-4 h-4 text-red-400" />
                          )}
                          {!participant.isVideoEnabled && (
                            <VideoCameraSlashIcon className="w-4 h-4 text-red-400" />
                          )}
                          {participant.isHandRaised && (
                            <HandRaisedSolidIcon className="w-4 h-4 text-yellow-400" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {isSettingsOpen && (
                <div className="h-full flex flex-col">
                  <div className="bg-gray-700 px-4 py-3 border-b border-gray-600">
                    <h3 className="text-white font-semibold">Settings</h3>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    <div className="text-white">
                      <h4 className="font-medium mb-2">View Mode</h4>
                      <div className="space-y-2">
                        {["grid", "speaker", "spotlight"].map((mode) => (
                          <button
                            key={mode}
                            onClick={() => setViewMode(mode)}
                            className={`w-full px-3 py-2 rounded text-left capitalize ${
                              viewMode === mode
                                ? "bg-blue-600"
                                : "bg-gray-700 hover:bg-gray-600"
                            }`}
                          >
                            {mode} View
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="text-white">
                      <h4 className="font-medium mb-2">AI Features</h4>
                      <div className="space-y-2">
                        {Object.entries(aiFeatures).map(
                          ([feature, enabled]) => (
                            <label
                              key={feature}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="checkbox"
                                checked={enabled}
                                onChange={(e) =>
                                  setAiFeatures((prev) => ({
                                    ...prev,
                                    [feature]: e.target.checked,
                                  }))
                                }
                                className="rounded"
                              />
                              <span className="text-sm capitalize">
                                {feature.replace(/([A-Z])/g, " $1").trim()}
                              </span>
                            </label>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="bg-gray-800 px-6 py-4">
        <div className="flex items-center justify-center space-x-4">
          {/* Audio Control */}
          <button
            onClick={toggleAudio}
            className={`p-3 rounded-full transition-colors ${
              isAudioEnabled
                ? "bg-gray-600 hover:bg-gray-500 text-white"
                : "bg-red-600 hover:bg-red-700 text-white"
            }`}
          >
            {isAudioEnabled ? (
              <MicrophoneIcon className="w-6 h-6" />
            ) : (
              <MicrophoneIcon className="w-6 h-6" />
            )}
          </button>

          {/* Video Control */}
          <button
            onClick={toggleVideo}
            className={`p-3 rounded-full transition-colors ${
              isVideoEnabled
                ? "bg-gray-600 hover:bg-gray-500 text-white"
                : "bg-red-600 hover:bg-red-700 text-white"
            }`}
          >
            {isVideoEnabled ? (
              <VideoCameraIcon className="w-6 h-6" />
            ) : (
              <VideoCameraSlashIcon className="w-6 h-6" />
            )}
          </button>

          {/* Screen Share */}
          <button
            onClick={toggleScreenShare}
            className={`p-3 rounded-full transition-colors ${
              isScreenSharing
                ? "bg-orange-600 hover:bg-orange-700 text-white"
                : "bg-gray-600 hover:bg-gray-500 text-white"
            }`}
          >
            <ComputerDesktopIcon className="w-6 h-6" />
          </button>

          {/* Hand Raise */}
          <button
            onClick={toggleHandRaise}
            className={`p-3 rounded-full transition-colors ${
              isHandRaised
                ? "bg-yellow-600 hover:bg-yellow-700 text-white"
                : "bg-gray-600 hover:bg-gray-500 text-white"
            }`}
          >
            <HandRaisedIcon className="w-6 h-6" />
          </button>

          {/* Chat */}
          <button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className={`p-3 rounded-full transition-colors ${
              isChatOpen
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-600 hover:bg-gray-500 text-white"
            }`}
          >
            <ChatBubbleLeftRightIcon className="w-6 h-6" />
          </button>

          {/* Participants */}
          <button
            onClick={() => setIsParticipantsOpen(!isParticipantsOpen)}
            className={`p-3 rounded-full transition-colors ${
              isParticipantsOpen
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "bg-gray-600 hover:bg-gray-500 text-white"
            }`}
          >
            <UsersIcon className="w-6 h-6" />
          </button>

          {/* Recording */}
          {isHost && (
            <button
              onClick={toggleRecording}
              className={`p-3 rounded-full transition-colors ${
                isRecording
                  ? "bg-red-600 hover:bg-red-700 text-white"
                  : "bg-gray-600 hover:bg-gray-500 text-white"
              }`}
            >
              <PresentationChartLineIcon className="w-6 h-6" />
            </button>
          )}

          {/* More Options */}
          <button className="p-3 rounded-full bg-gray-600 hover:bg-gray-500 text-white transition-colors">
            <EllipsisHorizontalIcon className="w-6 h-6" />
          </button>

          {/* Leave Meeting */}
          <button
            onClick={leaveMeeting}
            className="p-3 rounded-full bg-red-600 hover:bg-red-700 text-white transition-colors"
          >
            <PhoneXMarkIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Screen Sharing Video */}
      {isScreenSharing && (
        <div className="absolute top-4 right-4 w-64 h-48 bg-gray-900 rounded-lg overflow-hidden border-2 border-orange-500">
          <video
            ref={screenVideoRef}
            autoPlay
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-orange-600 text-white px-2 py-1 rounded text-xs">
            Screen Share
          </div>
        </div>
      )}
    </div>
  );
};

export default MeetingRoom;
