import { useState, useRef } from "react";
import { useDrag, useDrop } from 'react-dnd';

const TaskCard = ({ task, index, onEdit, onDelete, onMove }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const ref = useRef(null);

  const [{ isDragging }, drag] = useDrag({
    type: 'task',
    item: { id: task.id, title: task.title, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'task',
    hover: (item, monitor) => {
      if (!ref.current) return;
      
      const dragIndex = item.index;
      const hoverIndex = index;
      
      if (dragIndex === hoverIndex) return;
      
      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;
      
      if (onMove) {
        onMove(dragIndex, hoverIndex);
        item.index = hoverIndex;
      }
    },
  });

  drag(drop(ref));

  const handleEditSubmit = () => {
    if (editTitle.trim()) {
      onEdit(editTitle);
      setIsEditing(false);
    }
  };

  return (
    <div 
      ref={ref}
      className={`backdrop-blur-sm bg-slate-700/40 border border-slate-600/50 rounded-lg p-3 cursor-grab hover:bg-slate-700/60 transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/10 group ${
        isDragging ? 'opacity-50 cursor-grabbing' : ''
      }`}
    >
      {isEditing ? (
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={(e) => e.key === "Enter" && handleEditSubmit()}
          className="w-full text-slate-200 text-sm font-medium bg-transparent border-b border-cyan-500 focus:outline-none mb-2"
          autoFocus
        />
      ) : (
        <p
          className="text-slate-200 text-sm font-medium mb-2 cursor-pointer hover:text-cyan-400 transition-colors"
          onClick={() => setIsEditing(true)}
        >
          {task.title}
        </p>
      )}
      <div className="flex items-center justify-end">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
          <button
            onClick={() => setIsEditing(true)}
            className="text-slate-400 hover:text-cyan-400 text-xs px-1"
          >
            ✏️
          </button>
          <button
            onClick={() => {
              if (
                window.confirm("Are you sure you want to delete this task?")
              ) {
                onDelete();
              }
            }}
            className="text-slate-400 hover:text-red-400 text-xs px-1"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
