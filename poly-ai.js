
export default function register(ctx) {
  ctx.addPage({
    path: 'poly-ai',
    title: 'PolyDock AI',

    async mount(el, { api }) {
      el.innerHTML = `
        <div style="
          background:#0f172a;
          color:white;
          min-height:500px;
          padding:25px;
          border-radius:14px;
          font-family:Arial,sans-serif;
        ">
          <h2 style="color:#a3e635">🤖 PolyDock AI</h2>
          <p style="color:#94a3b8">
            Your personal assistant
          </p>

          <div id="chat" style="
            background:#1e293b;
            padding:15px;
            border-radius:10px;
            min-height:280px;
            margin:20px 0;
          ">
            <p style="color:#a3e635">
              PolyDock AI
            </p>
            <p>Hello! I'm your new assistant.
            Ask me something!</p>
          </div>

          <div style="display:flex;gap:10px">
            <input id="message"
              placeholder="Type your message..."
              style="
                flex:1;
                padding:13px;
                border:1px solid #334155;
                border-radius:8px;
                background:#1e293b;
                color:white;
                min-width:0;
              "
            />

            <button id="send" style="
              background:#a3e635;
              color:#0f172a;
              border:0;
              border-radius:8px;
              padding:12px 20px;
              cursor:pointer;
              font-weight:bold;
            ">Send</button>
          </div>

          <p style="color:#64748b;font-size:12px">
            Phase 1 • Interface prototype
          </p>
        </div>
      `;

      const chat = el.querySelector('#chat');
      const input = el.querySelector('#message');
      const send = el.querySelector('#send');

      function sendMessage() {
        const message = input.value.trim();
        if (!message) return;

        const user = document.createElement('p');
        user.textContent = 'You: ' + message;
        chat.appendChild(user);

        const reply = document.createElement('p');
        reply.textContent =
          'AI: Your chat interface is working! Real AI connection will be added in Phase 2.';
        chat.appendChild(reply);

        input.value = '';
      }

      send.addEventListener('click', sendMessage);

      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') sendMessage();
      });
    }
  });
}
