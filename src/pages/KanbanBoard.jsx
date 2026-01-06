import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Column from "../components/Column";
import Modal from "../components/Modal";
import Button from "../components/Button";

const KanbanBoard = () => {
  const getInitialColumns = () => {
    const saved = localStorage.getItem("kanban-columns");
    return saved ? JSON.parse(saved) : [];
  };

  const [columns, setColumns] = useState(getInitialColumns);

  const [showAddColumn, setShowAddColumn] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  useEffect(() => {
    localStorage.setItem("kanban-columns", JSON.stringify(columns));
  }, [columns]);

  const addColumn = () => {
    if (newColumnTitle.trim()) {
      setColumns([
        ...columns,
        {
          id: Date.now(),
          title: newColumnTitle,
          tasks: [],
        },
      ]);
      setNewColumnTitle("");
      setShowAddColumn(false);
    }
  };

  const deleteColumn = (columnId) => {
    // if column has tasks, confirm before deleting
    const column = columns.find((col) => col.id === columnId);
    if (column.tasks.length > 0) {
      if (
        !window.confirm(
          "This column have tasks, move them or you will lost your data"
        )
      ) {
        return;
      }
    }

    setColumns(columns.filter((col) => col.id !== columnId));
    setShowDeleteModal(null);
  };

  const addTask = (columnId, taskTitle) => {
    if (taskTitle.trim()) {
      setColumns(
        columns.map((col) =>
          col.id === columnId
            ? {
                ...col,
                tasks: [...col.tasks, { id: Date.now(), title: taskTitle }],
              }
            : col
        )
      );
    }
  };

  const editTask = (columnId, taskId, newTitle) => {
    setColumns(
      columns.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.map((task) =>
                task.id === taskId ? { ...task, title: newTitle } : task
              ),
            }
          : col
      )
    );
  };

  const deleteTask = (columnId, taskId) => {
    setColumns(
      columns.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.filter((task) => task.id !== taskId),
            }
          : col
      )
    );
  };

  const editColumn = (columnId, newTitle) => {
    setColumns(
      columns.map((col) =>
        col.id === columnId ? { ...col, title: newTitle } : col
      )
    );
  };

  const moveTask = (taskId, targetColumnId, targetIndex = null) => {
    setColumns((prevColumns) => {
      let sourceColumnId = null;
      let task = null;
      let sourceIndex = null;

      prevColumns.forEach((col) => {
        const foundIndex = col.tasks.findIndex((t) => t.id === taskId);
        if (foundIndex !== -1) {
          sourceColumnId = col.id;
          task = col.tasks[foundIndex];
          sourceIndex = foundIndex;
        }
      });

      if (!sourceColumnId || !task) return prevColumns;

      return prevColumns.map((col) => {
        if (col.id === sourceColumnId && sourceColumnId === targetColumnId) {
          if (targetIndex !== null && targetIndex !== sourceIndex) {
            const newTasks = [...col.tasks];
            newTasks.splice(sourceIndex, 1);
            newTasks.splice(targetIndex, 0, task);
            return { ...col, tasks: newTasks };
          }
          return col;
        }

        if (col.id === sourceColumnId) {
          return { ...col, tasks: col.tasks.filter((t) => t.id !== taskId) };
        }

        if (col.id === targetColumnId) {
          const newTasks = [...col.tasks];
          if (targetIndex !== null) {
            newTasks.splice(targetIndex, 0, task);
          } else {
            newTasks.push(task);
          }
          return { ...col, tasks: newTasks };
        }

        return col;
      });
    });
  };

  return (
    <div className="bg-linear-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="max-w-7xl mx-auto min-h-screen">
        <Navbar onAddColumn={() => setShowAddColumn(true)} />

        <div className="p-6 overflow-x-auto scrollbar-hide">
          <div className="flex space-x-6 min-w-max pb-4">
            {columns.map((column) => (
              <Column
                key={column.id}
                column={column}
                onDeleteColumn={setShowDeleteModal}
                onAddTask={addTask}
                onEditTask={editTask}
                onDeleteTask={deleteTask}
                onEditColumn={editColumn}
                onMoveTask={moveTask}
              />
            ))}
          </div>
          {columns.length === 0 && (
            <div className="text-center py-8 text-slate-500">
              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-slate-700/30 flex items-center justify-center">
                📋
              </div>
              <p className="text-sm">No columns yet</p>
            </div>
          )}
        </div>

        <Modal isOpen={showAddColumn} title="Add New Column">
          <input
            type="text"
            value={newColumnTitle}
            onChange={(e) => setNewColumnTitle(e.target.value)}
            placeholder="Enter column title..."
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-lg text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
            autoFocus
          />
          <div className="flex space-x-3 mt-6">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowAddColumn(false)}
            >
              Cancel
            </Button>
            <Button variant="primary" className="flex-1" onClick={addColumn}>
              Add Column
            </Button>
          </div>
        </Modal>

        <Modal isOpen={showDeleteModal} title="Delete Column">
          <p className="text-slate-400 mb-6">
            Are you sure you want to delete this column? All tasks will be lost.
          </p>
          <div className="flex space-x-3">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              className="flex-1"
              onClick={() => deleteColumn(showDeleteModal)}
            >
              Delete
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default KanbanBoard;
