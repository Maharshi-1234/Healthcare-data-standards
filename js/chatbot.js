// ==========================================================
// CHATBOT WIDGET – Floating chat bubble with auto-replies
// ==========================================================

(function() {
    // ---- HTML template ----
    const widgetHTML = `
        <div id="chatbot-widget" style="position:fixed; bottom:30px; right:30px; z-index:9999; font-family:'Inter',sans-serif;">
            <!-- Chat bubble (trigger) -->
            <button id="chatbot-toggle" class="btn btn-primary rounded-circle shadow-lg" style="width:64px; height:64px; font-size:28px; display:flex; align-items:center; justify-content:center; border:none; background:linear-gradient(135deg,#2563EB,#14B8A6);">
                <i class="bi bi-chat-dots-fill"></i>
            </button>
            <!-- Chat window (hidden by default) -->
            <div id="chatbot-window" style="display:none; position:absolute; bottom:80px; right:0; width:360px; max-width:80vw; height:450px; background:#fff; border-radius:24px; box-shadow:0 20px 60px rgba(0,0,0,0.2); overflow:hidden; flex-direction:column; border:1px solid rgba(255,255,255,0.3); backdrop-filter:blur(10px);">
                <!-- Header -->
                <div style="background:linear-gradient(135deg,#2563EB,#14B8A6); color:#fff; padding:16px 20px; display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-weight:700;"><i class="bi bi-robot me-2"></i>PulseLearn Assistant</span>
                    <button id="chatbot-close" style="background:none; border:none; color:#fff; font-size:20px; cursor:pointer;">&times;</button>
                </div>
                <!-- Messages -->
                <div id="chatbot-messages" style="flex:1; padding:16px; overflow-y:auto; background:#f8fafc; display:flex; flex-direction:column; gap:8px;">
                    <div class="chat-message bot" style="background:#e2e8f0; padding:10px 14px; border-radius:18px 18px 18px 4px; max-width:85%; align-self:flex-start;">👋 Hi! I'm your learning assistant. Ask me anything about the course.</div>
                </div>
                <!-- Input -->
                <div style="padding:12px 16px; background:#fff; border-top:1px solid #e2e8f0; display:flex; gap:8px;">
                    <input id="chatbot-input" type="text" placeholder="Type your message..." style="flex:1; border:1px solid #e2e8f0; border-radius:40px; padding:10px 16px; outline:none; font-size:14px;">
                    <button id="chatbot-send" style="background:linear-gradient(135deg,#2563EB,#14B8A6); border:none; border-radius:40px; padding:10px 18px; color:#fff; font-weight:600; cursor:pointer;">Send</button>
                </div>
            </div>
        </div>
    `;

    // ---- Append widget to body ----
    const container = document.createElement('div');
    container.innerHTML = widgetHTML;
    document.body.appendChild(container.firstElementChild);

    // ---- DOM refs ----
    const toggleBtn = document.getElementById('chatbot-toggle');
    const closeBtn = document.getElementById('chatbot-close');
    const windowEl = document.getElementById('chatbot-window');
    const inputEl = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const messagesEl = document.getElementById('chatbot-messages');

    // ---- Toggle visibility ----
    function toggleChat() {
        const isHidden = windowEl.style.display === 'none' || windowEl.style.display === '';
        windowEl.style.display = isHidden ? 'flex' : 'none';
        if (isHidden) inputEl.focus();
    }

    toggleBtn.addEventListener('click', toggleChat);
    closeBtn.addEventListener('click', toggleChat);

    // ---- Auto-resize window on mobile ----
    function adjustWindow() {
        if (window.innerWidth < 480) {
            windowEl.style.width = '90vw';
            windowEl.style.right = '5vw';
            windowEl.style.height = '60vh';
        } else {
            windowEl.style.width = '360px';
            windowEl.style.right = '0';
            windowEl.style.height = '450px';
        }
    }
    window.addEventListener('resize', adjustWindow);
    adjustWindow();

    // ---- Chat logic ----
    function addMessage(text, sender) {
        const msg = document.createElement('div');
        msg.className = `chat-message ${sender}`;
        msg.style.padding = '10px 14px';
        msg.style.borderRadius = sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px';
        msg.style.maxWidth = '85%';
        msg.style.alignSelf = sender === 'user' ? 'flex-end' : 'flex-start';
        msg.style.background = sender === 'user' ? '#2563EB' : '#e2e8f0';
        msg.style.color = sender === 'user' ? '#fff' : '#1e293b';
        msg.style.marginBottom = '4px';
        msg.textContent = text;
        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    // ---- Backend config ----
    // Default: same-origin relative path, served by the Netlify Function at
    // netlify/functions/chat.js (mapped to /api/chat via netlify.toml redirect).
    // Works automatically both in production and with `netlify dev` locally.
    // Override window.PULSELEARN_CHAT_API_URL before this script loads if you
    // deploy the function somewhere else.
    const CHAT_API_URL = window.PULSELEARN_CHAT_API_URL || '/api/chat';
    let conversationHistory = []; // [{role:'user'|'assistant', content:string}, ...]
    let isWaitingForReply = false;

    // ---- Typing indicator ----
    function showTypingIndicator() {
        const el = document.createElement('div');
        el.id = 'chatbot-typing';
        el.className = 'chat-message bot';
        el.style.padding = '10px 14px';
        el.style.borderRadius = '18px 18px 18px 4px';
        el.style.maxWidth = '85%';
        el.style.alignSelf = 'flex-start';
        el.style.background = '#e2e8f0';
        el.style.color = '#1e293b';
        el.textContent = 'Typing…';
        messagesEl.appendChild(el);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }
    function hideTypingIndicator() {
        document.getElementById('chatbot-typing')?.remove();
    }

    // ---- Ask the LLM backend; falls back to canned replies if it's unavailable ----
    async function getReply(message) {
        try {
            const res = await fetch(CHAT_API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message, history: conversationHistory })
            });
            if (!res.ok) throw new Error(`Server responded ${res.status}`);
            const data = await res.json();
            if (!data.reply) throw new Error('Empty reply');
            return data.reply;
        } catch (err) {
            console.warn('Chatbot LLM backend unavailable, using offline reply:', err.message);
            return getBotReply(message); // offline keyword-based fallback, defined below
        }
    }
    function getBotReply(message) {
        const lower = message.toLowerCase();
        if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
            return "Hello! 👋 How can I assist you with your learning?";
        }
        if (lower.includes('help') || lower.includes('support')) {
            return "I'm here to help! You can ask me about:\n- Course navigation\n- Progress tracking\n- Certificate requirements\n- Module content";
        }
        if (lower.includes('certificate') || lower.includes('cert')) {
            return "To unlock your certificate, you need to score **80% or higher** on the final assessment. Keep going! 🎯";
        }
        if (lower.includes('progress') || lower.includes('xp') || lower.includes('badge')) {
            return "Your progress is saved automatically. Check your dashboard for XP, badges, and module completion status.";
        }
        if (lower.includes('module') || lower.includes('lesson')) {
            return "You can access all modules from the Course Map on the left. Complete each module to unlock the next one. 🚀";
        }
        if (lower.includes('thank')) {
            return "You're welcome! 😊 Keep learning and feel free to ask anything.";
        }
        return "Thank you for your message. Our support team will get back to you shortly. In the meantime, check the FAQ or ask me something else!";
    }

    // ---- Send message ----
    async function sendMessage() {
        const text = inputEl.value.trim();
        if (!text || isWaitingForReply) return;
        addMessage(text, 'user');
        inputEl.value = '';
        isWaitingForReply = true;
        sendBtn.disabled = true;
        showTypingIndicator();

        const reply = await getReply(text);

        hideTypingIndicator();
        addMessage(reply, 'bot');
        conversationHistory.push({ role: 'user', content: text });
        conversationHistory.push({ role: 'assistant', content: reply });
        if (conversationHistory.length > 20) {
            conversationHistory = conversationHistory.slice(-20);
        }
        isWaitingForReply = false;
        sendBtn.disabled = false;
        inputEl.focus();
    }

    sendBtn.addEventListener('click', sendMessage);
    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // ---- Expose toggle for "Help & Support" button ----
    window.toggleChatbot = toggleChat;
})();