import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await api.post('/users/register', { email, password });
            alert("Registered successfully!");
            navigate('/login');
        } catch (error) {
            alert("Registration failed");
        }
    };

    return (
        <div className="card mx-auto mt-5 p-4 shadow-sm" style={{ maxWidth: '400px' }}>
            <h2 className="text-center mb-4">Register</h2>
            <form onSubmit={handleRegister}>
                <input type="email" placeholder="Email" className="form-control mb-3" required onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className="form-control mb-3" required onChange={e => setPassword(e.target.value)} />
                <button type="submit" className="btn btn-primary w-100">Register</button>
            </form>
        </div>
    );
}