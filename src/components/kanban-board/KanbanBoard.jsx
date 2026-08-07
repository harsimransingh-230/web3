import { useMemo, useState } from "react";
import {
  FaCheckCircle,
  FaClipboardList,
  FaGripVertical,
  FaHourglassHalf,
} from "react-icons/fa";
import "./KanbanBoard.css";

const columns = [
  {
    id: "todo",
    title: "To Do",
    icon: <FaClipboardList />,
  },
  {
    id: "inProgress",
    title: "In Progress",
    icon: <FaHourglassHalf />,
  },
  {
    id: "done",
    title: "Done",
    icon: <FaCheckCircle />,
  },
];

const initialTasks = [
  {
    id: "task-1",
    title: "Create project requirements",
    description: "Write clear acceptance criteria for the dashboard tasks.",
    status: "todo",
    priority: "High",
  },
  {
    id: "task-2",
    title: "Design board columns",
    description: "Set up the status lanes for To Do, In Progress, and Done.",
    status: "todo",
    priority: "Medium",
  },
  {
    id: "task-3",
    title: "Build drag handlers",
    description: "Move cards between status columns with native browser drag events.",
    status: "inProgress",
    priority: "High",
  },
  {
    id: "task-4",
    title: "Review responsive layout",
    description: "Make sure the board is comfortable on smaller screens.",
    status: "inProgress",
    priority: "Medium",
  },
  {
    id: "task-5",
    title: "Prepare sidebar navigation",
    description: "Connect the Kanban Board menu item to the working page.",
    status: "done",
    priority: "Low",
  },
];

const KanbanBoard = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [activeColumn, setActiveColumn] = useState(null);

  const tasksByStatus = useMemo(() => {
    return columns.reduce((groupedTasks, column) => {
      groupedTasks[column.id] = tasks.filter((task) => task.status === column.id);
      return groupedTasks;
    }, {});
  }, [tasks]);

  const handleDragStart = (event, taskId) => {
    setDraggedTaskId(taskId);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", taskId);
  };

  const handleDragEnd = () => {
    setDraggedTaskId(null);
    setActiveColumn(null);
  };

  const handleDragOver = (event, columnId) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    setActiveColumn(columnId);
  };

  const handleDrop = (event, columnId) => {
    event.preventDefault();
    const taskId = event.dataTransfer.getData("text/plain") || draggedTaskId;

    if (!taskId) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, status: columnId } : task,
      ),
    );
    handleDragEnd();
  };

  return (
    <section className="kanban-board">
      <div className="kanban-heading">
        <div>
          <p className="kanban-eyebrow">Task 7</p>
          <h1>Kanban Board</h1>
        </div>
        <div className="kanban-summary">
          <strong>{tasks.length}</strong>
          <span>Tasks</span>
        </div>
      </div>

      <div className="kanban-columns">
        {columns.map((column) => (
          <div
            key={column.id}
            className={`kanban-column ${
              activeColumn === column.id ? "is-drag-over" : ""
            }`}
            onDragOver={(event) => handleDragOver(event, column.id)}
            onDragLeave={() => setActiveColumn(null)}
            onDrop={(event) => handleDrop(event, column.id)}
          >
            <div className="column-header">
              <div>
                <span className="column-icon">{column.icon}</span>
                <h2>{column.title}</h2>
              </div>
              <strong>{tasksByStatus[column.id].length}</strong>
            </div>

            <div className="task-list">
              {tasksByStatus[column.id].map((task) => (
                <article
                  key={task.id}
                  className={`task-card ${
                    draggedTaskId === task.id ? "is-dragging" : ""
                  }`}
                  draggable
                  onDragStart={(event) => handleDragStart(event, task.id)}
                  onDragEnd={handleDragEnd}
                >
                  <div className="task-card-top">
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                    <FaGripVertical className="drag-icon" />
                  </div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                </article>
              ))}

              {tasksByStatus[column.id].length === 0 && (
                <div className="empty-column">Drop a task here</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KanbanBoard;
