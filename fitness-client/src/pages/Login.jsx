import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/users/login', { email, password });
            localStorage.setItem('token', res.data.access);
            navigate('/workouts');
        } catch (error) {
            alert("Login failed. Check your credentials.");
        }
    };

    return (
        <div className="card mx-auto mt-5 p-4 shadow-sm" style={{ maxWidth: '400px' }}>
            <h2 className="text-center mb-4">Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" className="form-control mb-3" required onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className="form-control mb-3" required onChange={e => setPassword(e.target.value)} />
                <button type="submit" className="btn btn-primary w-100">Login</button>
            </form>
        </div>
    );
}