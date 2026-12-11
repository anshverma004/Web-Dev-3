const EventEmitter = require("events");

const appEvents = new EventEmitter();

appEvents.on("userSignup", (user) => {
  console.log(`New user signed up: ${user.username} (${user.email})`);
});

appEvents.on("userLogin", (user) => {
  console.log(`User logged in: ${user.username}`);
});

appEvents.on("noteCreated", (note) => {
  console.log(`Note created: ${note.title}`);
});

appEvents.on("chatMessage", ({ room, username, message }) => {
  console.log(`[${room}] ${username}: ${message}`);
});

module.exports = appEvents;
