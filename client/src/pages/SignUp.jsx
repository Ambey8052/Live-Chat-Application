import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async () => {
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError("Please fill all fields.");
      return;
    }

    try {
      setError("");
      setIsLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL || "https://live-chat-application-byd9.onrender.com"}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: username.trim(),
          email: email.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Signup failed.");
        return;
      }

      window.alert(data.message || "Signup successful");
      navigate("/signin");
    } catch (err) {
      setError("Unable to connect to server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">

      <div className="w-full max-w-sm p-6 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white space-y-5">

        <h1 className="text-lg font-medium text-white/80">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-blue-300"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-blue-300"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-white/10 border border-white/20 px-3 py-2 rounded-md text-sm outline-none placeholder-white/50 focus:border-blue-300"
        />

        <button
          onClick={handleSignUp}
          disabled={isLoading}
          className="w-full py-2 rounded-md bg-blue-200/80 text-black text-sm hover:bg-blue-300 transition"
        >
          {isLoading ? "Creating account..." : "Sign Up"}
        </button>

        {error && <p className="text-xs text-red-300 text-center">{error}</p>}

        <p className="text-xs text-white/50 text-center">
          Already have an account? <Link to="/signin" className="text-blue-300 cursor-pointer">Sign In</Link>
        </p>

      </div>

    </div>
  );
};

export default SignUp;