const appEvents = require("../events/appEvents");

const initChatSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("joinRoom", (data) => {
      const room = typeof data === "string" ? data : data.room || "general";
      const username = typeof data === "object" && data.username ? data.username : socket.id;

      if (socket.room) {
        socket.leave(socket.room);
      }

      socket.join(room);
      socket.room = room;
      socket.username = username;
      console.log(`${socket.id} joined room ${room}`);

      socket.to(room).emit("systemMessage", `${username} joined ${room}`);
    });

    socket.on("chatMessage", ({ room, username, message }) => {
      const targetRoom = room || socket.room || "general";
      const sender = username || socket.username || "Anonymous";
      if (!message || !message.trim()) return;

      const msgData = {
        room: targetRoom,
        username: sender,
        message: message.trim(),
        senderId: socket.id,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      appEvents.emit("chatMessage", msgData);
      io.to(targetRoom).emit("chatMessage", msgData);
    });

    socket.on("disconnect", () => {
      if (socket.room && socket.username) {
        socket.to(socket.room).emit("systemMessage", `${socket.username} left ${socket.room}`);
      }
      console.log(`User disconnected: ${socket.id}`);
    });
  });
};

module.exports = initChatSocket;
