let tasks = JSON.parse(localStorage.getItem('tdv4') || '[]')
let filter = 'all'

const $ = id => document.getElementById(id)

const taskList = $('taskList')
const taskInput = $('taskInput')
const addBtn = $('addBtn')
const clearBtn = $('clearBtn')

function save(){
  localStorage.setItem('tdv4', JSON.stringify(tasks))
}

function render(){
  taskList.innerHTML = ''

  const filtered = tasks.filter(t => {
    if(filter === 'active') return !t.done
    if(filter === 'done') return t.done
    return true
  })

  filtered.forEach(task => {
    const div = document.createElement('div')
    div.className = 'task-item' + (task.done ? ' done' : '')

    div.innerHTML = `
      <span>${task.text}</span>
      <button>✔</button>
    `

    div.querySelector('button').onclick = () => {
      task.done = !task.done
      save()
      render()
    }

    taskList.appendChild(div)
  })
}

function addTask(){
  const text = taskInput.value.trim()
  if(!text) return

  tasks.push({text, done:false})
  taskInput.value = ''

  save()
  render()
}

addBtn.onclick = addTask

taskInput.addEventListener('keydown', e => {
  if(e.key === 'Enter') addTask()
})

clearBtn.onclick = () => {
  tasks = tasks.filter(t => !t.done)
  save()
  render()
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.onclick = () => {
    filter = btn.dataset.filter
    render()
  }
})

render()