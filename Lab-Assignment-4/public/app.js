const socket = io();

const usernameInput = document.getElementById("username");
const roomInput = document.getElementById("room");
const joinBtn = document.getElementById("joinBtn");
const chatForm = document.getElementById("chatForm");
const msgInput = document.getElementById("msgInput");
const messagesBox = document.getElementById("messages");
const roomStatus = document.getElementById("roomStatus");
const roomBadge = document.getElementById("roomBadge");

let currentRoom = "";

function addSystemMessage(text) {
  const div = document.createElement("div");
  div.className = "system-msg";
  div.textContent = text;
  messagesBox.appendChild(div);
  messagesBox.scrollTop = messagesBox.scrollHeight;
}

function addChatMessage(data) {
  const isOwn = data.senderId === socket.id;
  const wrapper = document.createElement("div");
  wrapper.className = isOwn ? "msg own" : "msg";

  const meta = document.createElement("div");
  meta.className = "msg-meta";

  const name = document.createElement("strong");
  name.textContent = data.username;

  const time = document.createElement("span");
  time.textContent = data.time || "";

  meta.appendChild(name);
  meta.appendChild(time);

  const text = document.createElement("div");
  text.className = "msg-text";
  text.textContent = data.message;

  wrapper.appendChild(meta);
  wrapper.appendChild(text);
  messagesBox.appendChild(wrapper);
  messagesBox.scrollTop = messagesBox.scrollHeight;
}

joinBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim() || "Anonymous";
  const room = roomInput.value.trim() || "general";

  currentRoom = room;
  socket.emit("joinRoom", { room, username });

  roomStatus.textContent = `Connected as ${username}`;
  roomBadge.textContent = `#${room}`;
  roomBadge.classList.add("active");
  addSystemMessage(`You joined #${room}`);
  msgInput.focus();
});

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const message = msgInput.value.trim();
  if (!message) return;

  if (!currentRoom) {
    addSystemMessage("Join a room first");
    return;
  }

  socket.emit("chatMessage", {
    room: currentRoom,
    username: usernameInput.value.trim() || "Anonymous",
    message,
  });

  msgInput.value = "";
});

socket.on("chatMessage", (data) => {
  addChatMessage(data);
});

socket.on("systemMessage", (text) => {
  addSystemMessage(text);
});
