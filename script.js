const contacts = [
  {
    id: 1,
    name: "Yash",
    status: "Online",
    messages: [
      { text: "Hey, how are you?", type: "received" },
      { text: "I am good! You?", type: "sent" },
      { text: "Are you done with the project?", type: "received" }
    ]
  },
  {
    id: 2,
    name: "Rocky",
    status: "Typing...",
    messages: [
      { text: "Lets meet tomorrow?", type: "received" }
    ]
  },
  {
    id: 3,
    name: "Maxy",
    status: "Online",
    messages: [
      { text: "Come to hyderabad tomorrow.", type: "sent" },
      { text: "Sure.", type: "received" }
    ]
  },
  {
    id: 4,
    name: "Leo",
    status: "Offline",
    messages: [
      { text: "Come to banglore tomorrow.", type: "sent" },
      { text: "Sure.", type: "received" }
    ]
  }
];

let activeContactId = contacts[0].id;

const contactList = document.getElementById("contactList");
const chatName = document.getElementById("chatName");
const chatStatus = document.getElementById("chatStatus");
const messageArea = document.getElementById("messageArea");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");
const audioButton = document.getElementById("audioButton");
const videoButton = document.getElementById("videoButton");

function renderContacts() {
  contactList.innerHTML = "";
  contacts.forEach(contact => {
    const item = document.createElement("div");
    item.className = `contact${contact.id === activeContactId ? " active" : ""}`;
    item.innerHTML = `
      <div class="contact-avatar"></div>
      <div class="contact-details">
        <div class="contact-name">${contact.name}</div>
        <div class="contact-last">${contact.messages.slice(-1)[0]?.text || "No messages yet"}</div>
      </div>
    `;
    item.addEventListener("click", () => {
      activeContactId = contact.id;
      renderContacts();
      renderChat();
    });
    contactList.appendChild(item);
  });
}

function renderChat() {
  const contact = contacts.find(c => c.id === activeContactId);
  chatName.textContent = contact.name;
  chatStatus.textContent = contact.status;
  messageArea.innerHTML = "";

  contact.messages.forEach(msg => {
    const bubble = document.createElement("div");
    bubble.className = `message ${msg.type}`;
    bubble.textContent = msg.text;
    messageArea.appendChild(bubble);
  });

  messageArea.scrollTop = messageArea.scrollHeight;
}

if (audioButton) {
  audioButton.addEventListener('click', () => {
    const contact = contacts.find(c => c.id === activeContactId);
    if (!contact) return;
    contact.messages.push({ text: `Started audio call with ${contact.name}`, type: 'system' });
    renderChat();
    // simple feedback for now
    setTimeout(() => alert(`Audio call: ${contact.name}`), 50);
  });
}

if (videoButton) {
  videoButton.addEventListener('click', () => {
    const contact = contacts.find(c => c.id === activeContactId);
    if (!contact) return;
    contact.messages.push({ text: `Started video call with ${contact.name}`, type: 'system' });
    renderChat();
    setTimeout(() => alert(`Video call: ${contact.name}`), 50);
  });
}

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  const contact = contacts.find(c => c.id === activeContactId);
  contact.messages.push({ text, type: "sent" });
  messageInput.value = "";
  renderChat();
}

sendButton.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    sendMessage();
  }
});

renderContacts();
renderChat();
