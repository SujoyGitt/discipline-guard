
import { useState } from 'react';
import StatCard from './StatCard'
import TaskList from './TaskList'
import type { FilterStatus, Task } from '../types/task.type';
import CreateTask from './CreateTask';


const Dashboard = () => {

  const [tasks, setTasks] = useState<Task[]>([
    {id:1, title:'Practice React interview', completed:false},
    {id:2, title:'Study TypeScript', completed:false},
    {id:3, title:'Build Disipline Guard', completed:false},
  ])   
  const completedTask = tasks.filter(task=>task.completed).length;

  const dashboardStats  = [{title:'Total Tasks', value:tasks.length}, {title:'Completed Tasks', value:completedTask}, {title:'Focus Hours', value: "4.5h"}, {title:"Discipline Score", value:"75%"}];

  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
 
  const handleChecked = (id:number)=>{
    setTasks(prev=>prev.map(newTask=> newTask.id === id? {...newTask,completed:!newTask.completed} : newTask))
  }

  // add new task
  const addTask = (task: string) => {
    setTasks(prev => [...prev, {id:Date.now(),title:task,completed:false}]);
  };

  // delete task
  const deleteTask = (id:number)=>{
    setTasks(prev=>prev.filter(task=>task.id !== id));
  }

  // update task
  const updateTask = (id:number, newTitle:string)=>{
    setTasks(prev => prev.map(task =>task.id === id ? {...task,title:newTitle}:task));
  }
  const filterTask = (status: FilterStatus) => {
    setFilterStatus(status);
  }
  const filteredTasks = tasks.filter(task => task.completed && filterStatus === 'completed' || !task.completed && filterStatus === 'pending' || filterStatus === 'all');

  return (
    <div className="dg-page dg-stack w-full min-w-0">

      {/* Dashboard heading */}
      <div className="flex items-center justify-between gap-4">

        <div>
          <p className="dg-label text-primary mb-2">
            Your personal command center
          </p>

          <h2 className="dg-page-title">
            Dashboard
          </h2>

          <p className="dg-description mt-2">
            Build discipline. One commitment at a time.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="
            hidden sm:flex
            size-12 shrink-0
            items-center justify-center
            rounded-xl
            bg-surface
            border border-border
            text-primary
          "
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        </div>

      </div>

      {/* Motivational hero */}
      <section
        className="
          dg-card relative isolate overflow-hidden
          min-h-40
          flex items-center justify-between
          gap-4 border-primary/20
        "
      >

        {/* Decorative background */}

        <div
          aria-hidden="true"
          className="
            absolute inset-0 -z-10
            bg-linear-to-r
            from-primary/5
            via-transparent
            to-primary/10
          "
        />

        <div
          aria-hidden="true"
          className="
            absolute -right-16 -top-24
            size-80 rounded-full
            bg-primary/10 blur-3xl -z-10
          "
        />

        <div className="relative min-w-0">

          <p
            className="
              mb-3 text-[10px]
              sm:text-xs font-semibold
              uppercase tracking-widest
              text-primary
            "
          >
            The discipline mindset
          </p>

          <h2
            className="
              font-display
              text-2xl sm:text-3xl xl:text-4xl
              font-bold tracking-tight
              leading-tight
            "
          >
            Master your time.

            <span className="block text-primary">
              Master yourself.
            </span>
          </h2>

          <p className="dg-description mt-3 max-w-md">
            Every small action shapes the person you become.
          </p>

        </div>

        {/* Signature brand illustration */}

        <div
          aria-hidden="true"
          className="
            hidden sm:flex
            relative shrink-0
            size-28 lg:size-36
            items-center justify-center
            text-primary
          "
        >

          <div className="absolute inset-0 rounded-full border border-primary/15" />

          <div className="absolute inset-3 rounded-full border border-primary/25" />

          <div className="absolute inset-6 rounded-full border border-primary/40" />

          <svg
            viewBox="0 0 100 100"
            className="size-20"
            fill="none"
          >
            <path
              d="M50 12L79 24V50C79 70 50 88 50 88C50 88 21 70 21 50V24L50 12Z"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeWidth="2"
            />

            <path
              d="M55 28L35 53H49L45 73L66 44H52L55 28Z"
              fill="currentColor"
            />
          </svg>

        </div>

      </section>

      <CreateTask addNewTask={addTask}/>

      {/* Dashboard statistics */}
      <section className="dg-stack">

        <div>
          <h2 className="dg-section-title">
            Performance overview
          </h2>

          <p className="dg-description mt-1">
            A snapshot of your discipline journey.
          </p>
        </div>

        <div
          className="
            dg-grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
          "
        >
          {dashboardStats.map((task) => (
            <StatCard
                key={task.title}
                title={task.title}
                value={task.value}
            />
          ))}
        </div>

      </section>

      {/* Daily commitments */}
      <section className="min-w-0">
        <TaskList allTasks={filteredTasks}  onToggleTask={handleChecked} onDeleteTask={deleteTask} onUpdateTask={updateTask}  onFilterChange={filterTask}/>
      </section>

    </div>
  )
}

export default Dashboard



  