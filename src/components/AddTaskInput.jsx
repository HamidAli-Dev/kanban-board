import { useState } from 'react';
import Button from './Button';

const AddTaskInput = ({ onAddTask }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [taskTitle, setTaskTitle] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskTitle.trim()) {
      onAddTask(taskTitle);
      setTaskTitle('');
      setIsAdding(false);
    }
  };

  if (isAdding) {
    return (
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          placeholder="Enter task title..."
          className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-sm"
          autoFocus
        />
        <div className="flex space-x-2">
          <Button type="submit" variant="primary" size="sm" className="flex-1">
            Add
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={() => { setIsAdding(false); setTaskTitle(''); }}
          >
            Cancel
          </Button>
        </div>
      </form>
    );
  }

  return (
    <button
      onClick={() => setIsAdding(true)}
      className="w-full px-3 py-2 border-2 border-dashed border-slate-600/50 hover:border-cyan-500/50 text-slate-400 hover:text-cyan-400 rounded-lg transition-all duration-200 text-sm font-medium hover:bg-slate-700/20"
    >
      + Add Task
    </button>
  );
};

export default AddTaskInput;