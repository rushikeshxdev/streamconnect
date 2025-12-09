import { useEffect, useState, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import SimplePeer from 'simple-peer';
import Chat from '../components/Chat';

// Deployment Support: Uses VITE_SERVER_URL if available, else localhost
const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

const Room = () => {
  const { roomId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // 1. PERSISTENCE FIX: Try getting username from State, then LocalStorage
  const [username, setUsername] = useState(location.state?.username || localStorage.getItem('stream_username') || '');

  // --- State ---
  const [socket, setSocket] = useState(null);
  const [me, setMe] = useState('');
  const [stream, setStream] = useState(null);
  const [receivingCall, setReceivingCall] = useState(false);
  const [caller, setCaller] = useState('');
  const [callerSignal, setCallerSignal] = useState(null);
  const [callAccepted, setCallAccepted] = useState(false);
  const [idToCall, setIdToCall] = useState('');
  const [callEnded, setCallEnded] = useState(false);
  const [name, setName] = useState('');
  
  // Media States
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [isVideoStopped, setIsVideoStopped] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  // --- Refs ---
  const myVideo = useRef();
  const userVideo = useRef();
  const connectionRef = useRef();
  const screenTrackRef = useRef();
  
  // 2. RINGTONE REF (Standard Phone Ringing Sound)
  const ringtoneRef = useRef(new Audio('https://upload.wikimedia.org/wikipedia/commons/c/cd/Cell_Phone_Ring_-_Sound_Effect_%28HD%29.mp3'));

  // --- Effects ---

  // Handle Ringtones
  useEffect(() => {
    ringtoneRef.current.loop = true;
    if (receivingCall && !callAccepted) {
        ringtoneRef.current.play().catch(e => console.log("Audio play failed (browser blocked):", e));
    } else {
        ringtoneRef.current.pause();
        ringtoneRef.current.currentTime = 0;
    }
  }, [receivingCall, callAccepted]);

  useEffect(() => {
    // 3. REDIRECT FIX: If no username, go to JOIN PAGE (not Landing) with Room ID
    if (!username) { 
        navigate(`/join?roomRef=${roomId}`); 
        return;
    }
    // Save for next time
    localStorage.setItem('stream_username', username);

    const newSocket = io(SERVER_URL);
    setSocket(newSocket);
    
    newSocket.on('connect', () => setMe(newSocket.id));

    // Get Media
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((currentStream) => {
        setStream(currentStream);
        if (myVideo.current) {
          myVideo.current.srcObject = currentStream;
        }
      })
      .catch((err) => {
        console.error("Media Error:", err);
        alert("Could not access Camera/Mic. Please allow permissions.");
      });

    newSocket.emit('join-room', { roomId, username });

    newSocket.on('user-joined', (data) => {
        if (data.userId) setIdToCall(data.userId); 
    });

    newSocket.on('call-user', (data) => {
      setReceivingCall(true);
      setCaller(data.from);
      setName(data.name);
      setCallerSignal(data.signal);
    });

    newSocket.on('call-ended', () => {
        setCallEnded(true);
        if(connectionRef.current) connectionRef.current.destroy();
        window.location.reload(); 
    });

    return () => {
        newSocket.disconnect();
        ringtoneRef.current.pause();
    };
  }, [roomId, username, navigate]);

  // --- Features ---

  const toggleMute = () => {
    if (stream) {
        const audioTrack = stream.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            setIsAudioMuted(!audioTrack.enabled);
        }
    }
  };

  const toggleVideo = () => {
    if (stream) {
        const videoTrack = stream.getVideoTracks()[0];
        if (videoTrack) {
            videoTrack.enabled = !videoTrack.enabled;
            setIsVideoStopped(!videoTrack.enabled);
        }
    }
  };

  const toggleScreenShare = () => {
    if (!isScreenSharing) {
        navigator.mediaDevices.getDisplayMedia({ cursor: true })
            .then((screenStream) => {
                const screenTrack = screenStream.getTracks()[0];
                screenTrackRef.current = screenTrack;
                screenTrack.onended = () => stopScreenShare();

                if (connectionRef.current) {
                    const videoTrack = stream.getVideoTracks()[0];
                    connectionRef.current.replaceTrack(videoTrack, screenTrack, stream);
                }
                
                if (myVideo.current) myVideo.current.srcObject = screenStream;
                setIsScreenSharing(true);
            })
            .catch(err => console.log("Screen share cancelled", err));
    } else {
        stopScreenShare();
    }
  };

  const stopScreenShare = () => {
    if (screenTrackRef.current) screenTrackRef.current.stop();
    const videoTrack = stream.getVideoTracks()[0];
    if (connectionRef.current) {
        connectionRef.current.replaceTrack(screenTrackRef.current, videoTrack, stream);
    }
    if (myVideo.current) myVideo.current.srcObject = stream;
    setIsScreenSharing(false);
  };

  // --- WebRTC Logic ---

  const callUser = (id) => {
    const peer = new SimplePeer({
      initiator: true,
      trickle: false,
      stream: stream,
    });

    peer.on('signal', (data) => {
      socket.emit('call-user', {
        userToCall: id,
        signalData: data,
        from: me,
        name: username,
      });
    });

    peer.on('stream', (currentStream) => {
      if (userVideo.current) userVideo.current.srcObject = currentStream;
    });

    socket.on('call-accepted', (signal) => {
      setCallAccepted(true);
      peer.signal(signal);
    });

    connectionRef.current = peer;
  };

  const answerCall = () => {
    setCallAccepted(true);
    const peer = new SimplePeer({
      initiator: false,
      trickle: false,
      stream: stream,
    });

    peer.on('signal', (data) => {
      socket.emit('answer-call', { signal: data, to: caller });
    });

    peer.on('stream', (currentStream) => {
      if (userVideo.current) userVideo.current.srcObject = currentStream;
    });

    peer.signal(callerSignal);
    connectionRef.current = peer;
  };

  const leaveCall = () => {
    setCallEnded(true);
    if (connectionRef.current) connectionRef.current.destroy();
    window.location.reload();
  };

  if (!username || !socket) return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-950 text-white gap-4">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="animate-pulse text-lg font-mono">Initializing StreamConnect...</p>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden font-sans selection:bg-blue-500 selection:text-white">
      
      {/* LEFT: Video Area */}
      <div className="flex-1 flex flex-col p-4 md:p-6 gap-6 relative">
        
        {/* Video Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 relative z-0">
            
            {/* My Video Card */}
            <div className="relative bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800 group transition-all hover:border-blue-500/30">
                <video 
                    playsInline 
                    muted 
                    ref={myVideo} 
                    autoPlay 
                    className={`w-full h-full object-cover transition-transform duration-500 ${!isScreenSharing ? 'scale-x-[-1]' : ''} ${isVideoStopped ? 'opacity-0' : 'opacity-100'}`} 
                />
                
                {/* Fallback for Camera Off */}
                {isVideoStopped && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-800 text-gray-400 gap-2">
                        <div className="p-4 bg-gray-700 rounded-full">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M12 15a3 3 0 100-6 3 3 0 000 6z" /><path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" /></svg>
                        </div>
                        <p className="font-medium">Camera Off</p>
                    </div>
                )}

                {/* Badges */}
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2 border border-white/10">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-semibold tracking-wide">{username} (You)</span>
                </div>
                {isAudioMuted && (
                    <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur-md p-2 rounded-full shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white"><path d="M12.403 16.257l2.585 2.696A6.974 6.974 0 0112 19.5c-3.866 0-7-3.134-7-7 0-1.392.41-2.69 1.127-3.79l2.702 2.818a4.015 4.015 0 00-.079.972 3.25 3.25 0 003.25 3.25c.338 0 .66-.062.956-.176.082.261.205.511.36.744.114.17.243.332.387.483zM15.25 12c0 .324-.037.639-.108.94l1.498 1.562A5.228 5.228 0 0017.25 12a5.25 5.25 0 00-7.85-4.566l1.583 1.652A3.235 3.235 0 0115.25 12z" /><path d="M5.06 2.843A.75.75 0 015.59 1.562h.001a.75.75 0 01.53.22L20.842 16.99a.75.75 0 01-1.06 1.06l-2.658-2.772a8.531 8.531 0 00-3.21.996.75.75 0 11-.708-1.328 7.03 7.03 0 012.396-.757l-1.928-2.012a5.25 5.25 0 00-6.85-6.85L3.998 2.416a.75.75 0 011.062.427z" /></svg>
                    </div>
                )}
            </div>

            {/* Peer Video Card */}
            {callAccepted && !callEnded ? (
                <div className="relative bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800">
                    <video playsInline ref={userVideo} autoPlay className="w-full h-full object-cover" />
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                        <span className="text-sm font-semibold">{name || 'Peer'}</span>
                    </div>
                </div>
            ) : (
                /* DASHBOARD UI: The Professional "Waiting Room" */
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/95 backdrop-blur-sm z-20 rounded-3xl border border-gray-800">
                    <div className="bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700 max-w-md w-full text-center">
                        
                        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                            </svg>
                        </div>

                        <h2 className="text-2xl font-bold text-white mb-2">Ready to Connect</h2>
                        <p className="text-gray-400 mb-8 flex items-center justify-center gap-2">
                            Share Room ID: <span className="font-mono bg-black px-2 py-1 rounded text-blue-400 select-all border border-gray-700">{roomId}</span>
                        </p>

                        {receivingCall ? (
                            <div className="animate-bounce">
                                <p className="text-xl text-green-400 font-bold mb-4">{name} is calling...</p>
                                <button onClick={answerCall} className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-green-500/30 w-full transition transform hover:scale-[1.02]">
                                    Answer Now
                                </button>
                            </div>
                        ) : idToCall ? (
                            <button onClick={() => callUser(idToCall)} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-blue-600/30 w-full transition transform hover:scale-[1.02] flex items-center justify-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 5.25V4.5z" clipRule="evenodd" /></svg>
                                Call Peer
                            </button>
                        ) : (
                            <div className="text-sm text-gray-500 bg-gray-900/50 p-4 rounded-xl border border-gray-800">
                                Waiting for someone to join this room...
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>

        {/* Floating Control Bar */}
        <div className="bg-gray-800/80 backdrop-blur-lg border border-white/10 p-4 rounded-2xl flex items-center justify-between shadow-2xl max-w-4xl mx-auto w-full z-30">
            
            <div className="flex items-center gap-4">
                <button 
                    onClick={toggleMute} 
                    className={`p-4 rounded-2xl transition-all duration-300 ${isAudioMuted ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
                    title="Mute Audio"
                >
                    {isAudioMuted ? 
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12.403 16.257l2.585 2.696A6.974 6.974 0 0112 19.5c-3.866 0-7-3.134-7-7 0-1.392.41-2.69 1.127-3.79l2.702 2.818a4.015 4.015 0 00-.079.972 3.25 3.25 0 003.25 3.25c.338 0 .66-.062.956-.176.082.261.205.511.36.744.114.17.243.332.387.483zM15.25 12c0 .324-.037.639-.108.94l1.498 1.562A5.228 5.228 0 0017.25 12a5.25 5.25 0 00-7.85-4.566l1.583 1.652A3.235 3.235 0 0115.25 12z" /><path d="M5.06 2.843A.75.75 0 015.59 1.562h.001a.75.75 0 01.53.22L20.842 16.99a.75.75 0 01-1.06 1.06l-2.658-2.772a8.531 8.531 0 00-3.21.996.75.75 0 11-.708-1.328 7.03 7.03 0 012.396-.757l-1.928-2.012a5.25 5.25 0 00-6.85-6.85L3.998 2.416a.75.75 0 011.062.427z" /></svg>
                        : 
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" /><path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" /></svg>
                    }
                </button>

                <button 
                    onClick={toggleVideo} 
                    className={`p-4 rounded-2xl transition-all duration-300 ${isVideoStopped ? 'bg-red-500 text-white shadow-lg shadow-red-500/30' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
                    title="Toggle Video"
                >
                    {isVideoStopped ? 
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 15a3 3 0 100-6 3 3 0 000 6z" /><path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" /></svg>
                        : 
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.065v11.38c0 1.341-1.617 2.01-2.56 1.065z" /></svg>
                    }
                </button>

                <button 
                    onClick={toggleScreenShare} 
                    className={`p-4 rounded-2xl transition-all duration-300 ${isScreenSharing ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
                    title="Screen Share"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path fillRule="evenodd" d="M1.5 5.625c0-1.036.84-1.875 1.875-1.875h17.25c1.035 0 1.875.84 1.875 1.875v12.75c0 1.035-.84 1.875-1.875 1.875H3.375A1.875 1.875 0 011.5 18.375V5.625zM21 9.375A.375.375 0 0020.625 9h-7.5a.375.375 0 00-.375.375v1.5c0 .207.168.375.375.375h4.298l-5.948 5.948a.375.375 0 00.53.53l5.948-5.948v4.298c0 .207.168.375.375.375h1.5a.375.375 0 00.375-.375V9.375z" clipRule="evenodd" /></svg>
                </button>
            </div>

            {callAccepted && !callEnded && (
                <button onClick={leaveCall} className="bg-red-500 hover:bg-red-400 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-red-500/20 transition-all hover:scale-105 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>
                    End Call
                </button>
            )}

        </div>
      </div>

      {/* RIGHT: Chat Area */}
      <div className="w-[350px] hidden lg:block bg-gray-900 border-l border-gray-800">
        <Chat socket={socket} roomId={roomId} username={username} />
      </div>
    </div>
  );
};

export default Room;