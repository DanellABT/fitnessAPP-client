import { useState, useEffect } from 'react';
import api from '../api';

export default function Workouts() {
    const [workouts, setWorkouts] = useState([]);

    // Fetch Workouts
    const fetchWorkouts = async () => {
        try {
            const res = await api.get('/workouts/getMyWorkouts');
            setWorkouts(res.data.workouts);
        } catch (error) {
            console.error("Error fetching workouts");
        }
    };

    useEffect(() => {
        fetchWorkouts();
    }, []);

    // Complete Workout
    const completeWorkout = async (id) => {
        try {
            await api.patch(`/workouts/completeWorkoutStatus/${id}`);
            fetchWorkouts(); // Refresh list
        } catch (error) {
            alert("Failed to complete workout");
        }
    };

    // Delete Workout
    const deleteWorkout = async (id) => {
        if(window.confirm("Are you sure you want to delete this workout?")) {
            try {
                await api.delete(`/workouts/deleteWorkout/${id}`);
                fetchWorkouts(); // Refresh list
            } catch (error) {
                alert("Failed to delete workout");
            }
        }
    };

    // Update Workout
    const updateWorkout = async (id, oldName, oldDuration) => {
        const newName = window.prompt("Enter new name:", oldName);
        const newDuration = window.prompt("Enter new duration:", oldDuration);
        
        if (newName && newDuration) {
            try {
                await api.put(`/workouts/updateWorkout/${id}`, { name: newName, duration: newDuration });
                fetchWorkouts();
            } catch (error) {
                alert("Failed to update workout");
            }
        }
    };

    return (
        <div className="mt-4">
            <h2 className="text-center mb-4">My Workouts</h2>
            <div className="row">
                {workouts.length > 0 ? workouts.map(workout => (
                    <div className="col-md-4 mb-4" key={workout._id}>
                        <div className="card shadow-sm h-100">
                            <div className="card-body">
                                <h5 className="card-title text-primary">{workout.name}</h5>
                                <p className="card-text mb-1"><strong>Duration:</strong> {workout.duration}</p>
                                <p className="card-text">
                                    <strong>Status:</strong> 
                                    <span className={workout.status === 'completed' ? 'text-success ms-2 fw-bold' : 'text-warning ms-2 fw-bold'}>
                                        {workout.status}
                                    </span>
                                </p>
                            </div>
                            <div className="card-footer bg-white border-0 d-flex justify-content-between pb-3">
                                <button className="btn btn-sm btn-success" onClick={() => completeWorkout(workout._id)} disabled={workout.status === 'completed'}>
                                    Complete
                                </button>
                                <button className="btn btn-sm btn-secondary" onClick={() => updateWorkout(workout._id, workout.name, workout.duration)}>
                                    Edit
                                </button>
                                <button className="btn btn-sm btn-danger" onClick={() => deleteWorkout(workout._id)}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                )) : (
                    <h5 className="text-center text-muted">No workouts found. Add one!</h5>
                )}
            </div>
        </div>
    );
}