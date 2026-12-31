import { useState, type ChangeEvent, type FormEvent } from "react"

type AddNewTaskProps =  {
 addNewTask : (task:string)=>void
}

const CreateTask = ({addNewTask}:AddNewTaskProps) => {
  const [taskTitle, setTaskTitle] = useState<string>('');
  const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
   e.preventDefault();
   const trimmedTitle = taskTitle.trim();
   if(!trimmedTitle) {
    alert("Empty taks cant be add.")
    return;
   };
   addNewTask(trimmedTitle)
   setTaskTitle('')
  }

  return (
    <div className="dg-card min-w-0">

      <div className="mb-5">
        <p className="dg-label mb-2">
          Daily commitment
        </p>

        <h2 className="dg-section-title">
          Create New Task
        </h2>

        <p className="dg-description mt-1">
          Turn your intentions into commitments.
        </p>
      </div>

      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="min-w-0 flex-1">
          <input
            type="text"
            placeholder="add your taks"
            value={taskTitle}
            onChange={(e:ChangeEvent<HTMLInputElement>)=>setTaskTitle(e.target.value)}
            aria-label="Task title"
            className="
              dg-input
              transition-colors duration-200
              hover:border-primary/30
              focus:border-primary
            "
          />
        </div>

        <button
          type="submit"
          className="
            dg-btn dg-btn-primary
            w-full sm:w-auto
            shrink-0 whitespace-nowrap
            active:scale-[0.98]
          "
        >
          <span aria-hidden="true" className="text-xl leading-none">
            +
          </span>
          Add Task
        </button>
      </form>

    </div>
  )
}

export default CreateTask