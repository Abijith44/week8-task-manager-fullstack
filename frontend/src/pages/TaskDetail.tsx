import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LayoutDashboard, Clock, CheckCircle2, Plus, LogOut, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [tasks, setTasks] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', description: '', priority: 'MEDIUM' });
    const navigate = useNavigate();

    const fetchTasks = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/tasks');
            setTasks(Array.isArray(res.data) ? res.data : []);
        } catch (err) { console.error("API Error", err); }
    };

    useEffect(() => { fetchTasks(); }, []);

    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/tasks', { ...newTask, status: 'TODO' });
            setIsModalOpen(false);
            setNewTask({ title: '', description: '', priority: 'MEDIUM' });
            fetchTasks();
        } catch (err) { alert("Failed to save task!"); }
    };

    return (
        <div className="flex min-h-screen bg-[#0b0f1a] text-slate-200">
            <aside className="w-64 bg-[#111827] border-r border-slate-800 p-6 flex flex-col">
                <div className="flex items-center gap-3 mb-10 text-blue-500 font-bold text-xl"><LayoutDashboard size={20} /> TaskAI</div>
                <nav className="flex-1 space-y-2">
                    <button className="flex items-center gap-3 w-full p-3 bg-blue-600/10 text-blue-500 rounded-xl font-medium"><LayoutDashboard size={18}/> Dashboard</button>
                    <button className="flex items-center gap-3 w-full p-3 text-slate-400 hover:bg-slate-800/50 rounded-xl"><Clock size={18}/> Pending</button>
                    <button className="flex items-center gap-3 w-full p-3 text-slate-400 hover:bg-slate-800/50 rounded-xl"><CheckCircle2 size={18}/> Completed</button>
                </nav>
                <button onClick={() => navigate('/')} className="flex items-center gap-3 p-3 text-slate-500 hover:text-red-400 transition mt-auto"><LogOut size={18}/> Logout</button>
            </aside>

            <main className="flex-1 p-10">
                <header className="flex justify-between items-center mb-10">
                    <h1 className="text-3xl font-bold text-white">Overview</h1>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl transition font-bold">
                        <Plus size={20} /> New Task
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {tasks.map(t => (
                        <div key={t.id} className="p-5 bg-[#111827] border border-slate-800 rounded-2xl">
                            <h4 className="font-bold text-white">{t.title}</h4>
                            <p className="text-slate-500 text-sm mt-2">{t.description}</p>
                            <span className="inline-block mt-4 text-[10px] px-2 py-1 bg-blue-500/10 text-blue-500 rounded uppercase font-bold">{t.priority}</span>
                        </div>
                    ))}
                </div>
            </main>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#111827] w-full max-w-md rounded-3xl border border-slate-800 p-8">
                        <div className="flex justify-between items-center mb-6"><h2 className="text-2xl font-bold">Create Task</h2><button onClick={() => setIsModalOpen(false)}><X/></button></div>
                        <form onSubmit={handleAddTask} className="space-y-4">
                            <input className="w-full bg-slate-900 border border-slate-800 p-4 rounded-xl text-white outline-none" placeholder="Title" value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} required />
                            <textarea className="w-full bg-slate-900 border border-slate-800 p-4 rounded-xl h-32 text-white outline-none" placeholder="Description" value={newTask.description} onChange={(e) => setNewTask({...newTask, description: e.target.value})} />
                            <button className="w-full bg-blue-600 p-4 rounded-xl font-bold hover:bg-blue-500 transition">Save Task</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
export default Dashboard;