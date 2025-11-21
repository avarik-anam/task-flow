import Task from "./Task";
import { Navbar } from "./Navbar";


export default function Dashboard({ token, user }: { token: string; user: any }) {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="container mx-auto mt-8 px-4">
        <Task token={token} />
      </main>
    </div>
  );
}