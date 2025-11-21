import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Auth from './Auth';
import Dashboard from './Dashboard';

function App() {
	const [user, setUser] = useState<{ name: string; email: string } | null>(null);
	const [token, setToken] = useState<string | null>(null);

	useEffect(() => {
		const storedToken = localStorage.getItem('token');
		if (storedToken) {
			setToken(storedToken);
			const parts = storedToken.split('.');
			if (parts.length === 3) {
				const payload = JSON.parse(atob(parts[1]));
				setUser({ name: payload.name, email: payload.email });
			}
		}
	}, []);

	if (token) {
		return <Dashboard token={token} user={user} />;
	} else {
		return <Auth setToken={setToken} setUser={setUser} />;
	}
}

const root = createRoot(document.getElementById('root')!)
root.render(<App />)