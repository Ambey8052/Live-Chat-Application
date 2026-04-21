import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AuthNavbar from '../components/AuthNavbar';
import Footer from '../components/Footer';
import Features from '../components/Features';
import music from  '../assets/game.mp3';

function Home({ socket }) {
    const [username, setUsername] = useState('');
    const [room, setRoom] = useState('');
    const [authUser, setAuthUser] = useState(null);
    const navigate = useNavigate();
    
    const notificationSound = new Audio(music);

    useEffect(() => {
        const storedUser = localStorage.getItem('authUser');
        if (storedUser) {
            try {
                setAuthUser(JSON.parse(storedUser));
            } catch {
                setAuthUser(null);
            }
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('authUser');
        localStorage.removeItem('chatSession');
        setAuthUser(null);
        navigate('/signin');
    };


    const enterChat = () => {
        if (!username.trim() || !room.trim()) return;

        localStorage.setItem(
            'chatSession',
            JSON.stringify({ username: username.trim(), room: room.trim() })
        );
        socket.emit('join_room', room.trim());
        notificationSound.play();
        navigate('/chat', {
            state: {
                username: username.trim(),
                room: room.trim(),
            },
        });
    };

    return (
        <>
        {authUser ? <AuthNavbar user={authUser} onLogout={handleLogout} /> : <Navbar />}
        <div className="min-h-screen bg-black flex items-center justify-center">

            <div className="w-full max-w-sm p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-4">

                <h1 className="text-lg font-medium text-white/80">
                    Join Room
                </h1>

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-white/40"
                />
                <input
                    type="text"
                    placeholder="Room code"
                    value={room}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            enterChat();
                        }
                    }}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-white/40"
                />

                <button
                    onClick={enterChat}
                    className="w-full py-2 rounded-md bg-white/20 hover:bg-white hover:text-black transition text-sm"
                >
                    Enter
                </button>

            </div>
                    
        </div>
        <Features />
        <Footer />
        </>
    );
}

export default Home;