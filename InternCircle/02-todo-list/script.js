// Load saved tasks when the page opens.
let tasks = JSON.parse(localStorage.getItem('interncircleTasks') || '[]');
const form = document.querySelector('#taskForm');
const input = document.querySelector('#taskInput');
const list = document.querySelector('#taskList');

function renderTasks() {
  list.replaceChildren();
  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => {
      tasks[index].completed = checkbox.checked;
      saveTasks();
    });
    label.append(checkbox, document.createTextNode(' ' + task.text));
    if (task.completed) label.classList.add('completed');
    const remove = document.createElement('button');
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
    });
    item.append(label, remove);
    list.append(item);
  });
  document.querySelector('#summary').textContent = `${tasks.filter(task => task.completed).length} of ${tasks.length} completed`;
}
function saveTasks() {
  localStorage.setItem('interncircleTasks', JSON.stringify(tasks));
  renderTasks();
}
// Form submission handles both Enter and clicking Add.
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ text, completed: false });
  input.value = '';
  saveTasks();
});
renderTasks();