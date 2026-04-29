import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { LayoutDashboard, Plus, X, Trash2, LogOut } from 'lucide-react'; // <-- Added LogOut

const Dashboard = () => {
    const [tasks, setTasks] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTask, setNewTask] = useState({ title: '', description: '' });

    const fetchTasks = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/tasks');
            setTasks(res.data);
        } catch (err) { console.error("Load Error", err); }
    };

    useEffect(() => { fetchTasks(); }, []);

    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/tasks', {
                title: newTask.title,
                description: newTask.description || "No description",
                status: "TODO",
                priority: "MEDIUM"
            });
            setIsModalOpen(false);
            setNewTask({ title: '', description: '' });
            fetchTasks();
        } catch (err) { alert("Failed to create task."); }
    };

    const handleDeleteTask = async (taskId: number) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        try {
            await axios.delete(`http://localhost:8080/api/tasks/${taskId}`);
            fetchTasks(); 
        } catch (err) { alert("Failed to delete task. Check backend connection."); }
    };

    // --- NEW: LOGOUT LOGIC ---
    const handleLogout = () => {
        // 1. Destroy the saved token
        localStorage.removeItem('token');
        // 2. Force a hard redirect back to the public login screen
        window.location.href = '/'; 
    };

    const onDragEnd = async (result: any) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;
        if (destination.droppableId === source.droppableId && destination.index === source.index) return;

        const newStatus = destination.droppableId;
        const taskId = parseInt(draggableId);

        setTasks(prevTasks => 
            prevTasks.map(task => 
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );

        try {
            await axios.put(`http://localhost:8080/api/tasks/${taskId}/status`, { status: newStatus });
        } catch (err) {
            alert("Failed to save new status.");
            fetchTasks(); 
        }
    };

    const columns = ['TODO', 'IN_PROGRESS', 'COMPLETED'];

    return (
        <div className="min-h-screen bg-[#0b0f1a] p-10 text-white">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <LayoutDashboard className="text-blue-500" /> Task Board
                    </h1>
                    <p className="text-slate-400 mt-2">Stats: {tasks.length} Total Tasks</p>
                </div>
                
                {/* NEW: Button Container for Logout & New Task */}
                <div className="flex gap-4">
                    <button 
                        onClick={handleLogout} 
                        className="bg-slate-800 border border-slate-700 px-6 py-2 rounded-xl flex items-center gap-2 font-bold hover:bg-red-500/20 hover:text-red-500 hover:border-red-500 transition"
                    >
                        <LogOut size={20} /> Logout
                    </button>
                    <button 
                        onClick={() => setIsModalOpen(true)} 
                        className="bg-blue-600 px-6 py-2 rounded-xl flex items-center gap-2 font-bold hover:bg-blue-500 transition"
                    >
                        <Plus size={20} /> New Task
                    </button>
                </div>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {columns.map((columnId) => (
                        <div key={columnId} className="bg-[#111827] rounded-2xl p-4 border border-slate-800 flex flex-col min-h-[70vh]">
                            <h2 className="font-bold text-slate-300 mb-4 px-2 tracking-wider text-sm">
                                {columnId.replace('_', ' ')}
                            </h2>
                            
                            <Droppable droppableId={columnId}>
                                {(provided, snapshot) => (
                                    <div 
                                        {...provided.droppableProps} 
                                        ref={provided.innerRef}
                                        className={`flex-1 rounded-xl p-2 transition ${snapshot.isDraggingOver ? 'bg-slate-800/50' : ''}`}
                                    >
                                        {tasks.filter(t => t.status === columnId).map((task, index) => (
                                            <Draggable key={task.id.toString()} draggableId={task.id.toString()} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className={`bg-slate-900 p-4 mb-3 rounded-xl border border-slate-700 shadow-sm transition ${snapshot.isDragging ? 'shadow-blue-500/20 border-blue-500 scale-105' : 'hover:border-slate-600'}`}
                                                    >
                                                        <div className="flex justify-between items-start mb-1">
                                                            <h3 className="font-bold">{task.title}</h3>
                                                            <button 
                                                                onClick={() => handleDeleteTask(task.id)} 
                                                                className="text-slate-600 hover:text-red-500 transition"
                                                                title="Delete Task"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                        <p className="text-slate-400 text-xs line-clamp-2">{task.description}</p>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>
                        </div>
                    ))}
                </div>
            </DragDropContext>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                    <div className="bg-[#111827] w-full max-w-md rounded-2xl p-8 border border-slate-800">
                        <div className="flex justify-between mb-6">
                            <h2 className="text-2xl font-bold">New Task</h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white"><X /></button>
                        </div>
                        <form onSubmit={handleAddTask} className="space-y-4">
                            <input 
                                className="w-full bg-slate-900 border border-slate-800 p-4 rounded-xl outline-none focus:border-blue-500" 
                                placeholder="Task Title" 
                                value={newTask.title} 
                                onChange={(e) => setNewTask({...newTask, title: e.target.value})} 
                                required 
                            />
                            <textarea 
                                className="w-full bg-slate-900 border border-slate-800 p-4 rounded-xl h-32 outline-none focus:border-blue-500" 
                                placeholder="Description" 
                                value={newTask.description} 
                                onChange={(e) => setNewTask({...newTask, description: e.target.value})} 
                            />
                            <button className="w-full bg-blue-600 p-4 rounded-xl font-bold hover:bg-blue-500 transition">
                                Create Task
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;