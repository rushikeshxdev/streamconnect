# StreamConnect 🎥

StreamConnect is a secure, peer-to-peer (P2P) video conferencing and real-time chat application. It enables instant, low-latency video calls directly between browsers without storing media on a central server, ensuring maximum privacy.

![StreamConnect Screenshot](https://mir-s3-cdn-cf.behance.net/project_modules/fs/52d878232606727.671a5ff68153c.png)

## 🚀 Features

- **1-on-1 HD Video & Audio:** Powered by WebRTC (Mesh Architecture).
- **Real-Time Chat:** Instant messaging with persistence (MongoDB).
- **Screen Sharing:** seamless switching between camera and screen.
- **Smart Deep Linking:** Share a room URL (e.g., `/room/123`) to invite friends instantly.
- **Privacy First:** Video streams are P2P and never touch the server.
- **Interactive UI:** Dark mode, glassmorphism design, and custom ringtones.

## 🛠️ Tech Stack

- **Frontend:** React.js (Vite), Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express.js
- **Real-Time:** Socket.io (Signaling & Chat)
- **Video Protocol:** WebRTC (Simple-Peer)
- **Database:** MongoDB (Chat History & persistence)

## ⚙️ Installation & Run

1. **Clone the repo**
   ```bash
   git clone [https://github.com/yourusername/streamconnect.git](https://github.com/yourusername/streamconnect.git)
   cd streamconnect

2. **Setup Backend**
    cd backend
    npm install
# Create .env file with: MONGO_URI=your_mongodb_url
    npm run start

3. **Setup Frontend**
    cd frontend
    npm install
    npm run dev

3. **Access the App**
    Open http://localhost:5173 in your browser.


    ![alt text](image.png)
    ![alt text](image-1.png)
    ![alt text](image-2.png)

**🤝 Contributing**
This project was built as a capstone to master WebSockets and WebRTC. Contributions to migrate to an SFU architecture (for group calling) are welcome.

