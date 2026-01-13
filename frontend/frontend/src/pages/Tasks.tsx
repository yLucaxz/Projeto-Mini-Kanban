import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import './Tasks.css'

/* ================= TYPES ================= */

type Task = {
  id: number
  title: string
  status: 'TODO' | 'DOING' | 'DONE'
}

/* ================= PAGE ================= */

export function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState('')
  const navigate = useNavigate()

  /* ===== LOAD TASKS ===== */

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    const response = await api.get('/tasks')
    setTasks(response.data)
  }

  /* ===== CREATE ===== */

  async function handleCreateTask() {
    if (!newTask.trim()) return

    await api.post('/tasks', {
      title: newTask,
      status: 'TODO',
    })

    setNewTask('')
    loadTasks()
  }

  /* ===== DELETE ===== */

  async function handleDeleteTask(taskId: number) {
    const confirmDelete = window.confirm('Deseja excluir essa task?')
    if (!confirmDelete) return

    await api.delete(`/tasks/${taskId}`)
    loadTasks()
  }

  /* ===== UPDATE STATUS ===== */

  async function handleChangeStatus(
    taskId: number,
    status: Task['status']
  ) {
    await api.patch(`/tasks/${taskId}`, { status })
    loadTasks()
  }

  /* ===== FILTERS ===== */

  const todoTasks = tasks.filter(t => t.status === 'TODO')
  const doingTasks = tasks.filter(t => t.status === 'DOING')
  const doneTasks = tasks.filter(t => t.status === 'DONE')

  /* ===== RENDER ===== */

  return (
    <div className="tasks-container">
      {/* HEADER */}
      <div className="tasks-header">
        <button onClick={() => navigate('/login')} className="back-button">
          ← Sair
        </button>

        <h1>Mini Kanban</h1>
      </div>


      {/* NEW TASK */}
      <div className="new-task">
        <input
          placeholder="Nova task"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
        />
        <button onClick={handleCreateTask}>Adicionar</button>
      </div>

      {/* COLUMNS */}
      <div className="columns">
        {/* TODO */}
        <div className="column">
          <h2>A Fazer</h2>
          {todoTasks.map(task => (
            <div key={task.id} className="card">
              <span>{task.title}</span>

              <div className="actions">
                <button
                  onClick={() =>
                    handleChangeStatus(task.id, 'DOING')
                  }
                >
                  ▶
                </button>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DOING */}
        <div className="column">
          <h2>Em Progresso</h2>
          {doingTasks.map(task => (
            <div key={task.id} className="card">
              <span>{task.title}</span>

              <div className="actions">
                <button
                  onClick={() =>
                    handleChangeStatus(task.id, 'TODO')
                  }
                >
                  ⬅
                </button>

                <button
                  onClick={() =>
                    handleChangeStatus(task.id, 'DONE')
                  }
                >
                  ✔
                </button>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DONE */}
        <div className="column">
          <h2>Concluído</h2>
          {doneTasks.map(task => (
            <div key={task.id} className="card">
              <span>{task.title}</span>

              <div className="actions">
                <button
                  onClick={() =>
                    handleChangeStatus(task.id, 'DOING')
                  }
                >
                  ⬅
                </button>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}