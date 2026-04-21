import React, { useEffect, useState, useRef } from 'react';
import music from '../assets/iphone-sms.mp3';

const Chatbox = ({ socket, username, room }) => {

    const [currentMsg, setcurrMsg] = useState("");
    const [msgList, setmsgList] = useState([]);
    const endRef = useRef(null);
    const notificationSound = new Audio(music);
    const normalizedRoom = room?.trim().toLowerCase() || "";

    useEffect(() => {
      if (!normalizedRoom) {
        return;
      }

      const joinRoom = () => {
        socket.emit("join_room", normalizedRoom);
      };

      // Join once on mount and also after reconnection.
      joinRoom();
      socket.on("connect", joinRoom);

      return () => {
        socket.off("connect", joinRoom);
      };
    }, [socket, normalizedRoom]);

    const sendmsg = async () => {
        if (currentMsg.trim() !== "") {
            const now = new Date();

            const msgData = {
                id: Math.random(),
              room: normalizedRoom,
                author: username,
                msg: currentMsg,
                time: `${now.getHours() % 12 || 12}:${now.getMinutes().toString().padStart(2, "0")}`
            };

            socket.emit("send_msg", msgData);

            notificationSound.play();
            setmsgList((list) => [...list, msgData]);
            setcurrMsg("");
        }
    };

    useEffect(() => {
        const handleRecieveMsg = (data) => {
            notificationSound.play();
            setmsgList((list) => [...list, data]);
        };

        socket.on("receive_msg", handleRecieveMsg);

        return () => {
            socket.off("receive_msg", handleRecieveMsg);
        };
    }, [socket]);

    // auto scroll
    useEffect(() => {
        endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [msgList]);

    return (
        <div className="h-screen bg-black flex items-center justify-center text-white">

  <div className="w-full max-w-xl h-[90vh] flex flex-col rounded-xl bg-white/10 backdrop-blur-md border border-white/20">

    {/* Header */}
    <div className="px-4 py-3 border-b border-white/20 text-sm text-white/70">
      {username} • room {normalizedRoom}
    </div>

    {/* Messages */}
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">

      {msgList.map((data) => (
        <div
          key={data.id}
          className={`flex ${
            data.author === username ? "justify-end" : "justify-start"
          }`}
        >
          <div className="max-w-[70%]">

            <div
              className={`px-3 py-2 rounded-lg text-sm ${
                data.author === username
                  ? "bg-blue-200/80 text-black"
                  : "bg-white/20 text-white"
              }`}
            >
              {data.msg}
            </div>

            <div className="text-[10px] text-white/50 mt-1 flex gap-2">
              <span>{data.author}</span>
              <span>{data.time}</span>
            </div>

          </div>
        </div>
      ))}

      <div ref={endRef} />
    </div>

    {/* Input */}
    <div className="px-4 py-3 border-t border-white/20 flex gap-2">

      <input
        value={currentMsg}
        type="text"
        placeholder="Don't think, just message"
        className="flex-1 bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-blue-300"
        onChange={(e) => setcurrMsg(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendmsg()}
      />

      <button
        onClick={sendmsg}
        className="px-4 py-2 rounded-md bg-blue-200/70 hover:bg-blue-400 text-black text-sm transition"
      >
        Send
      </button>

    </div>

  </div>
</div>
    );
};

export default Chatbox;