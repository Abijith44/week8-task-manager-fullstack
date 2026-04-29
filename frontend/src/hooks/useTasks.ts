import { useState, useCallback } from 'react';
import api from '../services/api';
import { Task } from '../types/task';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTasks = useCallback(async () => {
        setLoading(true);
        try {
            const response = await api.get('/tasks');
            setTasks(response.data); //
        } catch (err) {
            console.error("Fetch failed", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const createTask = async (task: Task) => {
        const response = await api.post('/tasks', task);
        setTasks(prev => [...prev, response.data]); //
    };

    return { tasks, loading, fetchTasks, createTask };
};