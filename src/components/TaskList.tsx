
import { useState } from "react";
import type { Task } from "../types/task.type";
import { Trash2, Pencil } from "lucide-react";

interface TaskListProps {
  allTasks: Task[];
  onToggleTask: (id: number) => void;
  onDeleteTask: (id:number) => void;
}

const TaskList = ({ allTasks, onToggleTask,onDeleteTask }: TaskListProps) => {
  const [editingTaskId, setEditingTaskId] = useState<number|null>(null);
  const [editTask, setEditTask] = useState<string>('')
  console.log(editTask)
  console.log(editingTaskId)
  return (
    <div className="dg-card min-w-0">

      {/* Task header */}

      <div className="flex flex-wrap items-center justify-between gap-3">

        <div>
          <h2 className="dg-section-title">
            Today's Tasks
          </h2>

          <p className="dg-description mt-1">
            Your daily commitments
          </p>
        </div>

        <p
          className="
            rounded-full
            bg-primary/10
            border border-primary/15
            px-3 py-1.5
            text-xs font-medium
            text-primary
            tabular-nums
          "
        >
          {allTasks.filter(task => task.completed).length}/
          {allTasks.length} completed
        </p>

      </div>

      <div className="dg-divider my-5" />

      {/* Task list */}
      <div className="flex flex-col gap-3">
        {allTasks.map(task => (
          <div
            key={task.id}
            className="
              group flex flex-wrap sm:flex-nowrap
              items-center gap-3
              rounded-control
              border border-border
              bg-elevated
              p-3 sm:p-4
              transition-colors duration-200
              hover:border-primary/30
              has-checked:border-primary/20
              has-checked:bg-primary/5
              focus-within:border-focus/50
            "
          >

            <input
              type="checkbox"
              id={task.id.toString()}
              checked={task.completed}
              onChange={() => onToggleTask(task.id)}
              className="
                peer size-5 shrink-0
                cursor-pointer
                accent-primary
                rounded-md
              "
            />

            {editingTaskId === task.id? 
              <div className="
                flex flex-1 min-w-0
                flex-col xl:flex-row
                xl:items-center gap-3
              ">
                <input
                  type="text"
                  aria-label="Edit task title"
                  className="
                    dg-input
                    w-full min-w-0 xl:flex-1
                    border-focus/40
                    bg-app
                    text-sm font-medium
                    focus:border-focus
                    focus:ring-2 focus:ring-focus/10
                    transition-colors duration-200
                  "
                  value={task.title}
                  onChange={(e)=>setEditTask(e.target.value)}
                /> 

                <div className="
                  flex items-center justify-end
                  gap-2 shrink-0
                ">
                  <button
                    onClick={()=>setEditingTaskId(null)}
                    className="
                      dg-btn dg-btn-secondary
                      flex-1 xl:flex-none
                      whitespace-nowrap
                      active:scale-95
                    "
                  >
                    Cancel
                  </button>

                  <button
                    className="
                      dg-btn dg-btn-primary
                      flex-1 xl:flex-none
                      whitespace-nowrap
                      active:scale-95
                      capitalize
                    "
                  >
                    save
                  </button>
                </div>
              </div>
              : <label
                htmlFor={task.id.toString()}
                className="
                  flex-1 min-w-0
                  cursor-pointer
                  text-sm font-medium
                  text-heading
                  break-words
                  transition-colors
                  peer-checked:line-through
                  peer-checked:text-muted
                "
              >
                {task.title}
              </label>
            }

            {/* Task actions */}
            <div className="flex shrink-0 items-center gap-1">

              {/* Edit button */}
              <button
                type="button"
                aria-label={`Edit ${task.title}`}
                className="
                  dg-icon-btn shrink-0
                  hover:bg-focus/10
                  hover:text-focus
                  active:scale-95
                  transition-all duration-200
                  motion-reduce:transition-none
                "
                onClick={()=>setEditingTaskId(task.id)}
              >
                <Pencil size={18} strokeWidth={1.8} />
              </button>

              {/* Delete button */}
              <button
                type="button"
                aria-label={`Delete ${task.title}`}
                className="
                  dg-icon-btn shrink-0
                  hover:bg-danger/10
                  hover:text-danger
                  active:scale-95
                  transition-all duration-200
                  motion-reduce:transition-none
                "
                onClick={()=>onDeleteTask(task.id)}
              >
                <Trash2 size={18} strokeWidth={1.8} />
              </button>

            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default TaskList;
