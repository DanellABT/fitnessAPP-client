import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AddWorkout() {
    const [name, setName] = useState('');
    const [duration, setDuration] = useState('');
    const navigate = useNavigate();

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/workouts/addWorkout', { name, duration });
            alert("Workout added!");
            navigate('/workouts');
        } catch (error) {
            alert("Failed to add workout");
        }
    };

    return (
        <div className="card mx-auto mt-5 p-4 shadow-sm" style={{ maxWidth: '400px' }}>
            <h2 className="text-center mb-4">Add Workout</h2>
            <form onSubmit={handleAdd}>
                <input type="text" placeholder="Workout Name (e.g. Pushups)" className="form-control mb-3" required onChange={e => setName(e.target.value)} />
                <input type="text" placeholder="Duration (e.g. 30 mins)" className="form-control mb-3" required onChange={e => setDuration(e.target.value)} />
                <button type="submit" className="btn btn-success w-100">Add Workout</button>
            </form>
        </div>
    );
}