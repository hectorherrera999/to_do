'use client';

import { useState } from 'react';
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline';

export default function Page() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, newTask]);
      setNewTask('');
    }
  };

  const deleteTask = (index: number) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#1f1f1f] text-white px-8 py-6">
      {/* HEADER */}
      <header className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
          <span className="text-xl font-bold">✓</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-wide">To Do</h1>
      </header>

      {/* CONTENEDOR CENTRAL */}
      <div className="flex flex-col max-w-3xl w-full mx-auto">
        
        {/* INPUT + BOTÓN */}
        <div className="flex gap-3 items-center mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Agregar una tarea"
            className="flex-1 bg-[#2b2b2b] border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
          />

          <button
            onClick={addTask}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-3 rounded-lg font-medium flex items-center gap-2"
          >
            <PlusIcon className="w-5 h-5" /> Añadir
          </button>
        </div>

        {/* LISTA */}
        <ul className="space-y-3">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="bg-[#2b2b2b] px-4 py-3 rounded-lg flex justify-between items-center hover:bg-[#353535] transition"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="w-5 h-5 rounded-full border-gray-500 bg-gray-800"
                />
                <span className="text-base">{task}</span>
              </div>

              <button
                onClick={() => deleteTask(index)}
                className="text-gray-400 hover:text-red-400 transition"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* BOTÓN FLOTANTE */}
      <button
        onClick={addTask}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-500 p-4 rounded-full shadow-lg"
      >
        <PlusIcon className="w-7 h-7" />
      </button>
    </main>
  );
}
