import TaskCard from "./TaskCard";
import AddTaskInput from "./AddTaskInput";
import { useState } from "react";
import { useDrop } from "react-dnd";

const Column = ({
  column,
  onDeleteColumn,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onEditColumn,
  onMoveTask,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);

  const [{ isOver }, drop] = useDrop({
    accept: "task",
    drop: (item, monitor) => {
      const didDrop = monitor.didDrop();
      if (!didDrop) {
        onMoveTask(item.id, column.id);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver({ shallow: true }),
    }),
  });

  const moveTaskWithinColumn = (dragIndex, hoverIndex) => {
    const draggedTask = column.tasks[dragIndex];
    onMoveTask(draggedTask.id, column.id, hoverIndex);
  };

  const handleEditSubmit = () => {
    if (editTitle.trim()) {
      onEditColumn(column.id, editTitle);
      setIsEditing(false);
    }
  };

  return (
    <div className="w-80 shrink-0">
      <div
        ref={drop}
        className={`backdrop-blur-lg bg-slate-800/30 border border-slate-700/50 rounded-xl p-4 shadow-xl transition-all duration-200 ${
          isOver ? "border-cyan-500/50 bg-slate-700/40" : ""
        }`}
      >
        {/* Column Header */}
        <div className="flex items-center justify-between mb-4">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleEditSubmit}
              onKeyDown={(e) => e.key === "Enter" && handleEditSubmit()}
              className="font-semibold text-slate-200 text-lg bg-transparent border-b border-cyan-500 focus:outline-none"
              autoFocus
            />
          ) : (
            <h3
              className="font-semibold text-slate-200 text-lg cursor-pointer hover:text-cyan-400 transition-colors"
              onClick={() => setIsEditing(true)}
            >
              {column.title}
            </h3>
          )}
          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 text-xs bg-slate-700/50 text-slate-400 rounded-full">
              {column.tasks.length}
            </span>
            <button
              onClick={() => onDeleteColumn(column.id)}
              className="text-slate-400 hover:text-red-400 transition-colors p-1 rounded hover:bg-slate-700/50"
            >
              ×
            </button>
          </div>
        </div>

        {/* Tasks */}
        <div className="space-y-3 mb-4 min-h-50">
          {column.tasks.length === 0 ? (
            <div className="text-center py-8 text-slate-500">
              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-slate-700/30 flex items-center justify-center">
                📋
              </div>
              <p className="text-sm">No tasks yet</p>
            </div>
          ) : (
            column.tasks.map((task, index) => (
              <TaskCard
                key={task.id}
                task={task}
                index={index}
                onEdit={(newTitle) => onEditTask(column.id, task.id, newTitle)}
                onDelete={() => onDeleteTask(column.id, task.id)}
                onMove={moveTaskWithinColumn}
              />
            ))
          )}
        </div>

        <AddTaskInput onAddTask={(title) => onAddTask(column.id, title)} />
      </div>
    </div>
  );
};

export default Column;
