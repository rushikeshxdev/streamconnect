// frontend/src/pages/Landing.jsx
import { useNavigate } from 'react-router-dom';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-blue-500 selection:text-white overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white"><path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.065v11.38c0 1.341-1.617 2.01-2.56 1.065z" /></svg>
                </div>
                <span className="text-xl font-bold tracking-tight">StreamConnect</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
                <a href="#features" className="hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
                <a href="#testimonials" className="hover:text-white transition-colors">Why Us?</a>
            </div>

            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/join')} className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                    Log In
                </button>
                <button onClick={() => navigate('/join')} className="bg-white text-gray-950 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors shadow-lg shadow-white/10">
                    Get Started
                </button>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-60 md:pb-32 flex flex-col items-center text-center px-6">
        {/* Background Gradients */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10"></div>
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] -z-10"></div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-bold mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            NEW: Screen Sharing is now live
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 max-w-4xl bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            Video calls that simply <br /> work everywhere.
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 leading-relaxed">
            No downloads. No sign-ups. Just secure, high-quality video calling powered by peer-to-peer technology.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
            <button onClick={() => navigate('/join')} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-xl shadow-blue-600/20">
                Start a Free Call
            </button>
            <button href="#how-it-works" className="px-8 py-4 rounded-full font-bold text-lg border border-gray-700 hover:bg-gray-800 transition-all">
                Learn More
            </button>
        </div>

       {/* Hero Image / UI Mockup */}
        <div className="mt-20 relative w-full max-w-5xl group">
            {/* Gradient Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            
            {/* Main Image Container */}
            <div className="relative bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
                 
                 {/* REPLACE THE SRC BELOW WITH YOUR COPIED BEHANCE IMAGE URL */}
                 <img 
                    src="https://cdn.dribbble.com/userupload/9793050/file/original-1def79989cf476e2b5c61b5b3e01383c.png?resize=1024x768" 
                    alt="StreamConnect App Interface" 
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-[1.01]"
                 />

                 {/* Optional: Overlay to make it look embedded */}
                 <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent pointer-events-none"></div>
            </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-900/50 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need</h2>
                <p className="text-gray-400">Built for developers, teams, and friends.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div className="p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-blue-500/50 transition-colors group">
                    <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 text-blue-500 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-3">Secure P2P</h3>
                    <p className="text-gray-400 leading-relaxed">Your video stream flows directly between users. No servers recording your data. Maximum privacy guaranteed.</p>
                </div>

                {/* Feature 2 */}
                <div className="p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-purple-500/50 transition-colors group">
                    <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 text-purple-500 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-3">Low Latency</h3>
                    <p className="text-gray-400 leading-relaxed">Powered by WebRTC, get the fastest possible connection speeds with real-time HD video and audio.</p>
                </div>

                {/* Feature 3 */}
                <div className="p-8 bg-gray-900 rounded-2xl border border-gray-800 hover:border-green-500/50 transition-colors group">
                    <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 text-green-500 group-hover:scale-110 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-3">Persistent Chat</h3>
                    <p className="text-gray-400 leading-relaxed">Don't lose your notes. Chat history is saved automatically so you can pick up where you left off.</p>
                </div>
            </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-16">Start a call in 3 seconds</h2>
            
            <div className="grid md:grid-cols-3 gap-12">
                <div className="relative">
                    <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 border border-gray-700">1</div>
                    <h3 className="text-lg font-bold mb-2">Create Room</h3>
                    <p className="text-gray-400 text-sm">Enter your name and generate a unique room ID.</p>
                </div>
                <div className="relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-8 -left-1/2 w-full h-0.5 bg-gray-800 -z-10"></div>
                    
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-blue-600/30">2</div>
                    <h3 className="text-lg font-bold mb-2">Join Call</h3>
                    <p className="text-gray-400 text-sm">Enter the secure video room instantly.</p>
                </div>
                <div className="relative">
                     {/* Connecting Line (Desktop) */}
                     <div className="hidden md:block absolute top-8 -left-1/2 w-full h-0.5 bg-gray-800 -z-10"></div>

                    <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 border border-gray-700">3</div>
                    <h3 className="text-lg font-bold mb-2">Share Link</h3>
                    <p className="text-gray-400 text-sm">Send the Room ID to a friend to connect P2P.</p>
                </div>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} StreamConnect. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Landing;