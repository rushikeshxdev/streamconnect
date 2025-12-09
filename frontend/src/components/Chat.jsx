import { useState, useEffect, useRef } from 'react';

const Chat = ({ socket, roomId, username }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      socket.emit('send-message', {
        roomId,
        sender: username,
        text: message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      setMessage('');
    }
  };

  useEffect(() => {
    const handleMessage = (data) => {
      // Add timestamp if missing from backend
      if (!data.timestamp) {
        data.timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      setMessages((prev) => [...prev, data]);
    };

    socket.on('receive-message', handleMessage);
    socket.on('chat-history', (history) => setMessages(history));

    return () => {
      socket.off('receive-message', handleMessage);
      socket.off('chat-history');
    };
  }, [socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-full bg-gray-900 border-l border-gray-800 shadow-2xl">
      {/* Header */}
      <div className="bg-gray-800 p-4 border-b border-gray-700 shadow-md z-10">
        <h3 className="font-bold text-white text-lg tracking-wide flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Room: <span className="text-blue-400">{roomId}</span>
        </h3>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-900 scrollbar-thin scrollbar-thumb-gray-700">
        {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-10 text-sm">
                No messages yet. Start the conversation!
            </div>
        )}
        {messages.map((msg, index) => {
            const isMe = msg.sender === username;
            return (
                <div key={index} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} animate-fade-in-up`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl shadow-lg relative ${
                        isMe 
                        ? 'bg-blue-600 text-white rounded-br-none' 
                        : 'bg-gray-700 text-gray-100 rounded-bl-none'
                    }`}>
                        {!isMe && <p className="text-xs font-bold text-blue-300 mb-1">{msg.sender}</p>}
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                        <span className={`text-[10px] absolute bottom-1 right-2 opacity-70 ${isMe ? 'text-blue-200' : 'text-gray-400'}`}>
                            {msg.timestamp || ''}
                        </span>
                    </div>
                </div>
            );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={sendMessage} className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="relative flex items-center">
            <input
            type="text"
            className="w-full bg-gray-700 text-white rounded-full py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all shadow-inner"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            />
            <button 
                type="submit" 
                className="absolute right-2 bg-blue-600 p-2 rounded-full hover:bg-blue-500 transition-transform hover:scale-105 shadow-md"
            >
                {/* SVG Send Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
            </button>
        </div>
      </form>
    </div>
  );
};

export default Chat;