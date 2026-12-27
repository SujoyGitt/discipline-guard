
import type { Task } from "../types/task.type";

interface TaskListProps {
  allTasks: Task[];
  onToggleTask: (id: Number) => void;
}

const TaskList = ({ allTasks, onToggleTask }: TaskListProps) => {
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
              group flex items-center gap-3
              rounded-control
              border border-border
              bg-elevated
              p-4
              transition-colors duration-200
              hover:border-primary/30
              has-checked:border-primary/20
              has-checked:bg-primary/5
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

            <label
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

          </div>
        ))}

      </div>

    </div>
  );
};

export default TaskList;
