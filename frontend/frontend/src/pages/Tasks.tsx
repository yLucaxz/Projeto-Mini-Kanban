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

  const [editingTaskId, setEditingTaskId] = useState<number | null>(null)
  const [editingTitle, setEditingTitle] = useState('')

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
    if (!window.confirm('Deseja excluir essa task?')) return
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

  /* ===== EDIT TITLE ===== */

  function startEditing(task: Task) {
    setEditingTaskId(task.id)
    setEditingTitle(task.title)
  }

  async function saveTitle(taskId: number) {
    if (!editingTitle.trim()) {
      setEditingTaskId(null)
      return
    }

    await api.patch(`/tasks/${taskId}`, {
      title: editingTitle,
    })

    setEditingTaskId(null)
    setEditingTitle('')
    loadTasks()
  }

  /* ===== FILTERS ===== */

  const todoTasks = tasks.filter(t => t.status === 'TODO')
  const doingTasks = tasks.filter(t => t.status === 'DOING')
  const doneTasks = tasks.filter(t => t.status === 'DONE')

  const columns: {
    status: Task['status']
    tasks: Task[]
    title: string
  }[] = [
    { status: 'TODO', tasks: todoTasks, title: 'A Fazer' },
    { status: 'DOING', tasks: doingTasks, title: 'Em Progresso' },
    { status: 'DONE', tasks: doneTasks, title: 'Concluído' },
  ]

  /* ===== RENDER ===== */

  return (
  <div className="tasks-container">
    <div className="kanban-wrapper">

      {/* HEADER */}
      <div className="tasks-header">
        <button
          className="back-button"
          onClick={() => {
            localStorage.removeItem('token')
            navigate('/login')
          }}
        >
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
        {columns.map(column => (
          <div key={column.status} className="column">
            <h2>{column.title}</h2>

            {column.tasks.map(task => (
              <div key={task.id} className="card">
                {editingTaskId === task.id ? (
                  <input
                    value={editingTitle}
                    autoFocus
                    onChange={e => setEditingTitle(e.target.value)}
                    onBlur={() => saveTitle(task.id)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') saveTitle(task.id)
                      if (e.key === 'Escape') setEditingTaskId(null)
                    }}
                  />
                ) : (
                  <span onDoubleClick={() => startEditing(task)}>
                    {task.title}
                  </span>
                )}

                <div className="actions">
                  {column.status !== 'TODO' && (
                    <button
                      onClick={() =>
                        handleChangeStatus(task.id, 'TODO')
                      }
                    >
                      ⬅
                    </button>
                  )}

                  {column.status === 'TODO' && (
                    <button
                      onClick={() =>
                        handleChangeStatus(task.id, 'DOING')
                      }
                    >
                      ▶
                    </button>
                  )}

                  {column.status === 'DOING' && (
                    <button
                      onClick={() =>
                        handleChangeStatus(task.id, 'DONE')
                      }
                    >
                      ✔
                    </button>
                  )}

                  <button onClick={() => handleDeleteTask(task.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

    </div>
  </div>
)
}