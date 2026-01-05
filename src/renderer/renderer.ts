// Type definitions for the exposed API
interface ElectronAPI {
  platform: string;
  versions: {
    node: string;
    chrome: string;
    electron: string;
  };
}

// Extend Window interface
interface Window {
  electronAPI: ElectronAPI;
}

// Message interface
interface Message {
  id: string;
  username: string;
  avatar: string;
  content: string;
  timestamp: string;
  color: string;
}

// Sample users
const users = [
  { name: 'Alice', color: 'bg-discord-primary', initial: 'A' },
  { name: 'Bob', color: 'bg-green-500', initial: 'B' },
  { name: 'Charlie', color: 'bg-purple-500', initial: 'C' },
  { name: 'Diana', color: 'bg-gray-500', initial: 'D' },
  { name: 'Eve', color: 'bg-gray-500', initial: 'E' },
];

// Generate random user
function getRandomUser() {
  return users[Math.floor(Math.random() * users.length)];
}

// Format timestamp
function formatTimestamp(): string {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  const minutesStr = minutes.toString().padStart(2, '0');
  return `Today at ${hours12}:${minutesStr} ${ampm}`;
}

// Create message element
function createMessageElement(message: Message): HTMLElement {
  const messageGroup = document.createElement('div');
  messageGroup.className = 'message-group';
  
  const user = users.find(u => u.name === message.username) || users[0];
  
  messageGroup.innerHTML = `
    <div class="flex gap-3">
      <div class="w-10 h-10 rounded-full ${user.color} flex items-center justify-center text-sm font-semibold flex-shrink-0">
        ${user.initial}
      </div>
      <div class="flex-1">
        <div class="flex items-center gap-2 mb-1">
          <span class="font-semibold text-white">${message.username}</span>
          <span class="text-xs text-discord-text-secondary">${message.timestamp}</span>
        </div>
        <div class="text-discord-text-primary">
          ${escapeHtml(message.content)}
        </div>
      </div>
    </div>
  `;
  
  return messageGroup;
}

// Escape HTML to prevent XSS
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Add message to chat
function addMessage(content: string): void {
  const messagesContainer = document.getElementById('messages-container');
  if (!messagesContainer) return;
  
  const user = getRandomUser();
  const message: Message = {
    id: Date.now().toString(),
    username: user.name,
    avatar: user.initial,
    content: content,
    timestamp: formatTimestamp(),
    color: user.color,
  };
  
  const messageElement = createMessageElement(message);
  messagesContainer.appendChild(messageElement);
  
  // Scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Handle message send
function handleSendMessage(): void {
  const messageInput = document.getElementById('message-input') as HTMLInputElement;
  const sendButton = document.getElementById('send-button');
  
  if (!messageInput || !sendButton) return;
  
  const sendMessage = () => {
    const content = messageInput.value.trim();
    if (content) {
      addMessage(content);
      messageInput.value = '';
    }
  };
  
  // Send button click
  sendButton.addEventListener('click', sendMessage);
  
  // Enter key press
  messageInput.addEventListener('keypress', (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
}

// Handle channel switching
function handleChannelSwitch(): void {
  const channelItems = document.querySelectorAll('.channel-item');
  
  channelItems.forEach(item => {
    item.addEventListener('click', () => {
      // Remove active class from all channels
      channelItems.forEach(ch => ch.classList.remove('active'));
      // Add active class to clicked channel
      item.classList.add('active');
      
      // Update channel name in header
      const channelName = item.querySelector('span:last-child')?.textContent || 'general';
      const chatHeader = document.querySelector('.h-12.px-4.flex.items-center.shadow-lg.border-b.border-discord-border h3');
      if (chatHeader) {
        chatHeader.textContent = channelName;
      }
      
      // Update header description
      const headerDesc = chatHeader?.nextElementSibling as HTMLElement;
      if (headerDesc) {
        headerDesc.textContent = `Welcome to the ${channelName} channel!`;
      }
      
      // Update input placeholder
      const messageInput = document.getElementById('message-input') as HTMLInputElement;
      if (messageInput) {
        messageInput.placeholder = `Message #${channelName}`;
      }
    });
  });
}

// Handle server icon clicks
function handleServerSwitch(): void {
  const serverIcons = document.querySelectorAll('.server-icon');
  
  serverIcons.forEach(icon => {
    icon.addEventListener('click', () => {
      // Remove active class from all servers
      serverIcons.forEach(si => si.classList.remove('active'));
      // Add active class to clicked server
      icon.classList.add('active');
    });
  });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  handleSendMessage();
  handleChannelSwitch();
  handleServerSwitch();
  
  // Add welcome message
  setTimeout(() => {
    addMessage('Type a message to start chatting! 💬');
  }, 500);
});
