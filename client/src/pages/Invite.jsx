import { useEffect, useState } from "react";
import { FiArrowLeft, FiMail, FiSend, FiCopy } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";

const Invite = ({ room }) => {
  const location = useLocation();
  const initialRoom = room || location.state?.room || "";
  const [email, setEmail] = useState("");
  const [roomCode, setRoomCode] = useState(initialRoom);
  const [message, setMessage] = useState(`Hey! Join my chat room using this code: ${initialRoom}`);
  const [status, setStatus] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (roomCode && !message.trim()) {
      setMessage(`Hey! Join my chat room using this code: ${roomCode}`);
    }
  }, [roomCode, message]);

  const handleSend = async () => {
    if (!email.trim() || !roomCode.trim()) {
      setStatus("Email and room code are required.");
      return;
    }

    try {
      setIsLoading(true);
      setStatus("");
      const authUser = JSON.parse(localStorage.getItem("authUser") || "null");
      const response = await fetch(`${import.meta.env.VITE_API_URL || "https://live-chat-application-byd9.onrender.com"}/invite`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: email.trim(),
          roomCode: roomCode.trim(),
          message: message.trim(),
          fromName: authUser?.name || "Your friend",
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatus(data.message || "Failed to send invite.");
        return;
      }

      setStatus(data.message || "Invite sent successfully.");
      setEmail("");
    } catch (error) {
      setStatus("Unable to connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyRoom = () => {
    navigator.clipboard.writeText(roomCode);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center text-white">

      <div className="w-full max-w-md p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 space-y-5">

        {/* Top Bar */}
        <div className="flex items-center gap-3 text-white/70 text-sm">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-md bg-white/10 hover:bg-white/20 transition"
          >
            <FiArrowLeft />
          </button>
          <span>Invite Friend</span>
        </div>

        {/* Room Code */}
        <div className="text-xs text-white/50">Room Code</div>

        <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-2 rounded-md">
          <input
            type="text"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
            placeholder="Enter chat code"
            className="flex-1 bg-transparent outline-none text-sm placeholder-white/50"
          />

          <button
            onClick={copyRoom}
            className="text-white/60 hover:text-white"
          >
            <FiCopy />
          </button>
        </div>

        {/* Email Input */}
        <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-2 rounded-md">
          <FiMail className="text-white/60" />
          <input
            type="email"
            placeholder="Friend's email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent outline-none text-sm placeholder-white/50"
          />
        </div>

        {/* Message */}
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50"
        />

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 py-2 rounded-md bg-blue-200/80 text-black text-sm hover:bg-blue-300 transition"
        >
          <FiSend />
          {isLoading ? "Sending..." : "Send Invite"}
        </button>

        {status && (
          <p className="text-xs text-center text-white/70">{status}</p>
        )}

      </div>
    </div>
  );
};

export default Invite;