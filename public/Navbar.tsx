import { useEffect, useRef, useState } from "react";

export function Navbar({ user, onLogout }: { user: { name?: string; email: string }; onLogout: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref]);

  return (
    <nav className="bg-blue-600 text-white">
      <div className="flex items-center justify-between container mx-auto py-2 px-4">
        <div className="font-bold text-xl">TaskFlow</div>
        <div className="relative" ref={ref}>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded hover:bg-blue-700"
            onClick={() => setOpen(!open)}
          >
            <span className="font-medium">{user.name || user.email}</span>
            <svg width="20" height="20" fill="currentColor" className="inline"><path d="M7 10l5 5 5-5z" /></svg>
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded border border-slate-300 shadow-lg z-10">
              <div className="px-4 py-2 border-b border-slate-300">{user.email}</div>
              <button
                className="w-full text-left px-4 py-2 hover:bg-gray-100"
                onClick={onLogout}
              >Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}