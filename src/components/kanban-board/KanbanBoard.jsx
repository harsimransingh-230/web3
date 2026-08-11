import { useEffect, useMemo, useState } from "react";
import {
  FaCheckCircle,
  FaClipboardList,
  FaEdit,
  FaFilter,
  FaGripVertical,
  FaHourglassHalf,
  FaPlus,
  FaTimes,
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
    description:
      "Write clear acceptance criteria for the dashboard tasks.",
    developer: "Alex",
    status: "todo",
    priority: "High",
  },
  {
    id: "task-2",
    title: "Design board columns",
    description:
      "Set up the status lanes for To Do, In Progress, and Done.",
    developer: "Sarah",
    status: "todo",
    priority: "Medium",
  },
  {
    id: "task-3",
    title: "Build drag handlers",
    description:
      "Move cards between status columns with native browser drag events.",
    developer: "David",
    status: "inProgress",
    priority: "High",
  },
  {
    id: "task-4",
    title: "Review responsive layout",
    description:
      "Make sure the board is comfortable on smaller screens.",
    developer: "Emma",
    status: "inProgress",
    priority: "Medium",
  },
  {
    id: "task-5",
    title: "Prepare sidebar navigation",
    description:
      "Connect the Kanban Board menu item to the working page.",
    developer: "John",
    status: "done",
    priority: "Low",
  },
];

const KanbanBoard = () => {
  
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("kanbanTasks");

      if (savedTasks) {
        return JSON.parse(savedTasks);
      }

      return initialTasks;
    } catch (error) {
      console.error("Could not load tasks:", error);
      return initialTasks;
    }
  });

  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [activeColumn, setActiveColumn] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const [selectedDeveloper, setSelectedDeveloper] =
    useState("all");

  const [showFilter, setShowFilter] = useState(false);

  const [formData, setFormData] = useState({
    developer: "",
    title: "",
    description: "",
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        "kanbanTasks",
        JSON.stringify(tasks),
      );
    } catch (error) {
      console.error("Could not save tasks:", error);
    }
  }, [tasks]);

  /*
   * Get unique developers.
   */
  const developers = useMemo(() => {
    return [
      ...new Set(
        tasks
          .map((task) => task.developer)
          .filter(Boolean),
      ),
    ];
  }, [tasks]);

  
  const filteredTasks = useMemo(() => {
    if (selectedDeveloper === "all") {
      return tasks;
    }

    return tasks.filter(
      (task) => task.developer === selectedDeveloper,
    );
  }, [tasks, selectedDeveloper]);

  
  const tasksByStatus = useMemo(() => {
    return columns.reduce((groupedTasks, column) => {
      groupedTasks[column.id] = filteredTasks.filter(
        (task) => task.status === column.id,
      );

      return groupedTasks;
    }, {});
  }, [filteredTasks]);

  const openAddModal = () => {
    setEditingTaskId(null);

    setFormData({
      developer: "",
      title: "",
      description: "",
    });

    setIsModalOpen(true);
  };


  const openEditModal = (task) => {
    setEditingTaskId(task.id);

    setFormData({
      developer: task.developer || "",
      title: task.title || "",
      description: task.description || "",
    });

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTaskId(null);

    setFormData({
      developer: "",
      title: "",
      description: "",
    });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };

  
  const handleTaskSubmit = (event) => {
    event.preventDefault();

    const developer = formData.developer.trim();
    const title = formData.title.trim();
    const description = formData.description.trim();

    if (!developer || !title || !description) {
      return;
    }

    if (editingTaskId) {
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === editingTaskId
            ? {
                ...task,
                developer,
                title,
                description,
              }
            : task,
        ),
      );
    } else {
      
      const newTask = {
        id: `task-${Date.now()}`,
        developer,
        title,
        description,
        status: "todo",
        priority: "Medium",
      };

      setTasks((currentTasks) => [
        newTask,
        ...currentTasks,
      ]);
    }

    closeModal();
  };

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

    const taskId =
      event.dataTransfer.getData("text/plain") ||
      draggedTaskId;

    if (!taskId) {
      return;
    }

    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: columnId,
            }
          : task,
      ),
    );

    handleDragEnd();
  };

  
  const handleDeveloperFilter = (developer) => {
    setSelectedDeveloper(developer);
    setShowFilter(false);
  };

  return (
    <section className="kanban-board">

      <div className="kanban-header">
        <div>
          <span className="task-label">Task 7</span>
          <h1>Kanban Board</h1>
        </div>

        <div className="kanban-header-right">
          <div className="task-count">
            <strong>{filteredTasks.length}</strong>

            <span>
              {selectedDeveloper === "all"
                ? "Tasks"
                : `${selectedDeveloper}'s Tasks`}
            </span>
          </div>

          <div className="kanban-actions">

            <div className="filter-wrapper">
              <button
                type="button"
                className="filter-button"
                onClick={() =>
                  setShowFilter((current) => !current)
                }
              >
                <FaFilter />
                Filter

                {selectedDeveloper !== "all" && (
                  <span className="filter-active-dot" />
                )}
              </button>

              {showFilter && (
                <div className="developer-filter-menu">

                  <button
                    type="button"
                    className={`developer-filter-item ${
                      selectedDeveloper === "all"
                        ? "active"
                        : ""
                    }`}
                    onClick={() =>
                      handleDeveloperFilter("all")
                    }
                  >
                    <span>All Developers</span>

                    <small>{tasks.length}</small>
                  </button>


                  {developers.map((developer) => {
                    const count = tasks.filter(
                      (task) =>
                        task.developer === developer,
                    ).length;

                    return (
                      <button
                        type="button"
                        key={developer}
                        className={`developer-filter-item ${
                          selectedDeveloper === developer
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          handleDeveloperFilter(developer)
                        }
                      >
                        <span>{developer}</span>

                        <small>{count}</small>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>


            <button
              type="button"
              className="add-task-button"
              onClick={openAddModal}
            >
              <FaPlus />
              Add Task
            </button>
          </div>
        </div>
      </div>


      {selectedDeveloper !== "all" && (
        <div className="active-filter">
          <span>
            Showing tasks for{" "}
            <strong>{selectedDeveloper}</strong>
          </span>

          <button
            type="button"
            onClick={() => setSelectedDeveloper("all")}
          >
            <FaTimes />
            Clear Filter
          </button>
        </div>
      )}


      <div className="kanban-columns">
        {columns.map((column) => (
          <div
            key={column.id}
            className={`kanban-column ${
              activeColumn === column.id
                ? "is-drag-over"
                : ""
            }`}
            onDragOver={(event) =>
              handleDragOver(event, column.id)
            }
            onDragLeave={() => setActiveColumn(null)}
            onDrop={(event) =>
              handleDrop(event, column.id)
            }
          >

            <div className="column-header">
              <div>
                <span className="column-icon">
                  {column.icon}
                </span>

                <h2>{column.title}</h2>
              </div>

              <strong>
                {tasksByStatus[column.id].length}
              </strong>
            </div>


            <div className="task-list">
              {tasksByStatus[column.id].map((task) => (
                <article
                  key={task.id}
                  className={`task-card ${
                    draggedTaskId === task.id
                      ? "is-dragging"
                      : ""
                  }`}
                  draggable
                  onDragStart={(event) =>
                    handleDragStart(event, task.id)
                  }
                  onDragEnd={handleDragEnd}
                >

                  <div className="task-card-top">
                    <span
                      className={`priority ${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>

                    <div className="task-card-actions">
                      <button
                        type="button"
                        className="edit-task-button"
                        onClick={() =>
                          openEditModal(task)
                        }
                        onMouseDown={(event) =>
                          event.stopPropagation()
                        }
                        title="Edit task"
                      >
                        <FaEdit />
                      </button>

                      <FaGripVertical className="drag-icon" />
                    </div>
                  </div>


                  <h3>{task.title}</h3>


                  <p>{task.description}</p>


                  <div className="task-developer">
                    <span>Developer</span>

                    <strong>{task.developer}</strong>
                  </div>
                </article>
              ))}

              {tasksByStatus[column.id].length === 0 && (
                <div className="empty-column">
                  {selectedDeveloper === "all"
                    ? "Drop a task here"
                    : "No tasks for this developer"}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>


      {isModalOpen && (
        <div
          className="task-modal-overlay"
          onClick={closeModal}
        >
          <div
            className="task-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
          

            <div className="modal-header">
              <div>
                <span>
                  {editingTaskId
                    ? "Edit Task"
                    : "New Task"}
                </span>

                <h2>
                  {editingTaskId
                    ? "Edit task details"
                    : "Add a new task"}
                </h2>
              </div>

              <button
                type="button"
                className="close-modal-button"
                onClick={closeModal}
              >
                <FaTimes />
              </button>
            </div>

            {/* FORM */}

            <form onSubmit={handleTaskSubmit}>
              {/* DEVELOPER NAME */}

              <div className="form-group">
                <label htmlFor="developer">
                  Developer Name
                </label>

                <input
                  id="developer"
                  name="developer"
                  type="text"
                  placeholder="Enter developer name"
                  value={formData.developer}
                  onChange={handleInputChange}
                  autoFocus
                />
              </div>

              {/* TASK NAME */}

              <div className="form-group">
                <label htmlFor="title">
                  Task Name
                </label>

                <input
                  id="title"
                  name="title"
                  type="text"
                  placeholder="Enter task name"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>


              <div className="form-group">
                <label htmlFor="description">
                  Description
                </label>

                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="Write a description for this task..."
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>


              {/* <div className="modal-info">
                {editingTaskId
                  ? "Update the task details and save your changes."
                  : "New tasks will be added to the To Do column."}
              </div> */}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-task-button"
                >
                  {editingTaskId
                    ? "Save Changes"
                    : "Add Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default KanbanBoard;