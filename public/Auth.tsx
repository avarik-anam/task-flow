import { useState } from "react";

export default function Auth({ setToken, setUser }: { setToken: (token: string) => void; setUser: (user: { name: string, email: string } | null) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (isLogin) {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        setToken(data.token);
        setUser({ name: data.user.name, email: data.user.email });
        localStorage.setItem("token", data.token);
      } else {
        setError(data.error || "Login failed");
      }
    } else {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (data.user) {
        setToken(data.token);
        setUser({ name: data.user.name, email: data.user.email });
        localStorage.setItem("token", data.token);
        setIsLogin(true);
        setName("");
        setEmail("");
        setPassword("");
      } else {
        setError(data.error || "Register failed");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-8 border border-gray-300 rounded-lg shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-6 text-center">{isLogin ? "Login" : "Register"}</h2>
      
      {error && <div className="text-red-600 py-2 bg-red-100 rounded text-center mb-4">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Name"
            className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring focus:ring-blue-400"
          />
        )}
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          type="email"
          className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring focus:ring-blue-400"
        />
        <input
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          type="password"
          className="w-full px-4 py-2 border border-slate-300 rounded focus:outline-none focus:ring focus:ring-blue-400"
        />
        <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          {isLogin ? "Login" : "Register"}
        </button>
      </form>
      <button
        onClick={() => { setIsLogin(!isLogin); setError(""); }}
        className="w-full py-2 mt-4 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition"
      >
        {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
      </button>
    </div>
  );
}
