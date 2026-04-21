import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import io from 'socket.io-client';
import Chatbox from './components/Chatbox.jsx';
import Home from './pages/Home.jsx';
import SignIn from './pages/SignIn.jsx';
import SignUp from './pages/SignUp.jsx';
import Features from './components/Features.jsx';
import Invite from './pages/Invite.jsx';
import { SOCKET_URL } from './config/endpoints.js';


const socket = io.connect(SOCKET_URL);

const getStoredChatSession = () => {
  try {
    return JSON.parse(localStorage.getItem('chatSession') || 'null');
  } catch {
    return null;
  }
};

function ChatRoute() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const storedChatSession = getStoredChatSession();
  const normalizeRoom = (value = '') => value.trim().toLowerCase();

  const username = (location.state?.username || searchParams.get('username') || storedChatSession?.username || '').trim();
  const room = normalizeRoom(location.state?.room || searchParams.get('room') || storedChatSession?.room || '');

  if (!username || !room) {
    return <Home socket={socket} />;
  }

  return <Chatbox socket={socket} username={username} room={room} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home socket={socket} />} />
        <Route path="/chat" element={<ChatRoute />} />
        <Route path='/signin' element={<SignIn />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/feature' element={<Features />} />
        <Route path='/invite' element={<Invite />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;