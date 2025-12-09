import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';

const Home = () => {
  const [username, setUsername] = useState('');
  const [roomId, setRoomId] = useState('');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Auto-fill Username from LocalStorage
    const savedName = localStorage.getItem('stream_username');
    if (savedName) setUsername(savedName);

    // 2. Auto-fill Room ID from URL (Deep Link from Room redirect)
    const roomRef = searchParams.get('roomRef');
    if (roomRef) {
        setRoomId(roomRef);
    }
  }, [searchParams]);

  const joinRoom = (e) => {
    e.preventDefault();
    if (!username || !roomId) return alert("Please fill in all fields");

    // Save username so they don't have to type it again
    localStorage.setItem('stream_username', username);

    navigate(`/room/${roomId}`, { state: { username } });
  };

  const createNewRoom = (e) => {
    e.preventDefault();
    const id = uuidv4();
    setRoomId(id);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-950 text-white font-sans selection:bg-blue-500 selection:text-white relative">
      
      {/* Back to Landing Page Button */}
      <button 
        onClick={() => navigate('/')} 
        className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 transition-colors z-20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path fillRule="evenodd" d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z" clipRule="evenodd" /></svg>
        Back to Home
      </button>

      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl border border-gray-800 w-96 relative overflow-hidden animate-fade-in-up">
        
        {/* Decorative Background Blobs */}
        <div className="absolute top-[-50px] left-[-50px] w-32 h-32 bg-blue-600 rounded-full blur-[80px] opacity-20"></div>
        <div className="absolute bottom-[-50px] right-[-50px] w-32 h-32 bg-purple-600 rounded-full blur-[80px] opacity-20"></div>

        <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            StreamConnect
            </h1>
            <p className="text-gray-400 text-center mb-8 text-sm">Secure P2P Video & Chat</p>

            <form onSubmit={joinRoom} className="flex flex-col gap-4">
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Display Name</label>
                <input
                type="text"
                placeholder="Ex: John Doe"
                className="w-full mt-1 p-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-white placeholder-gray-600"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                />
            </div>

            <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Room ID</label>
                <input
                type="text"
                placeholder="Ex: room-123"
                className={`w-full mt-1 p-3 rounded-xl bg-gray-800 border focus:outline-none transition-all text-white placeholder-gray-600 ${roomId ? 'border-green-500/50 ring-1 ring-green-500/20' : 'border-gray-700 focus:border-blue-500 focus:ring-1 focus:ring-blue-500'}`}
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                />
            </div>

            <button type="submit" className="bg-blue-600 p-3 rounded-xl hover:bg-blue-500 transition-all font-bold shadow-lg shadow-blue-600/20 transform hover:scale-[1.02] active:scale-95 mt-2">
                {roomId ? "Join Existing Room" : "Enter Room"}
            </button>
            
            <button onClick={createNewRoom} type="button" className="text-sm text-gray-500 hover:text-blue-400 transition-colors text-center mt-2">
                Generate Unique Room ID
            </button>
            </form>
        </div>
      </div>
    </div>
  );
};

export default Home;