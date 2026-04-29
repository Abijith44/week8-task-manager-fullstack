import React, { useState } from 'react';
import { PlusCircle, Loader2 } from 'lucide-react';

export const TaskForm = () => {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title,
          description: "User Task",
          priority: "MEDIUM",
          status: "TODO"
        })
      });

      if (response.ok) {
        setTitle(''); // Clear input box
        console.log("Success: Task stored in PostgreSQL");
      } else {
        alert("Error: Backend rejected the request. Check SecurityConfig.java");
      }
    } catch (error) {
      console.error("Connection Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 w-full">
      <input
        type="text"
        disabled={isSubmitting}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Type a new objective..."
        className="flex-1 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all disabled:opacity-50"
      />
      <button 
        type="submit" 
        disabled={isSubmitting}
        className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-600/30 transition-all active:scale-95 flex items-center gap-2 disabled:bg-slate-700"
      >
        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlusCircle className="w-5 h-5" />}
        <span>Add Task</span>
      </button>
    </form>
  );
};