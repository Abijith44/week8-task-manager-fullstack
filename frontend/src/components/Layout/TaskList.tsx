import React, { useEffect, useState } from 'react';
import { Circle, Clock, AlertCircle } from 'lucide-react';

export const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('/api/tasks');
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error("Database sync failed:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
    const interval = setInterval(fetchTasks, 3000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4 w-full max-w-4xl">
      {tasks.length === 0 ? (
        <div className="p-12 border border-dashed border-white/10 rounded-[2.5rem] text-center bg-white/5">
          <AlertCircle className="w-10 h-10 text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500 italic font-medium">No active tasks in database.</p>
        </div>
      ) : (
        tasks.map((task: any) => (
          <div key={task.id} className="group flex items-center justify-between bg-white/5 border border-white/10 p-6 rounded-[1.5rem] backdrop-blur-md hover:bg-white/10 transition-all border-l-4 border-l-blue-500">
            <div className="flex items-center gap-5">
              <div className="w-5 h-5 rounded-full border-2 border-blue-500/30 flex items-center justify-center">
                 <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">{task.title}</h3>
                <div className="flex gap-3 mt-1 items-center">
                  <span className="text-[10px] bg-blue-500/20 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-black uppercase">
                    {task.priority || 'MEDIUM'}
                  </span>
                  <span className="text-slate-600 text-[10px] font-bold flex items-center gap-1 uppercase tracking-tighter">
                    <Clock className="w-3 h-3" /> Persistent Data
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};