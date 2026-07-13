import { useState, useEffect } from 'react'

const STORAGE_KEY = 'ai-task-manager-tasks'

function isValidTask(task) {
  return (
    typeof task === 'object' &&
    task !== null &&
    typeof task.id === 'string' &&
    task.id.length > 0 &&
    typeof task.text === 'string' &&
    task.text.length > 0 &&
    typeof task.completed === 'boolean'
  )
}

function loadTasks() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isValidTask)
  } catch {
    return []
  }
}

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function addTask(text) {
    const trimmed = text.trim()
    if (!trimmed) return false

    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: trimmed, completed: false },
    ])
    return true
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const activeCount = tasks.filter((task) => !task.completed).length

  return { tasks, addTask, toggleTask, deleteTask, activeCount }
}
