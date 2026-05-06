const todosEl = document.getElementById('todos');
const emptyEl = document.getElementById('empty');
const formEl = document.getElementById('add-form');
const titleEl = document.getElementById('title');

async function load() {
    const res = await fetch('/api/todos');
    const todos = await res.json();
    todosEl.innerHTML = '';
    emptyEl.hidden = todos.length > 0;
    for (const todo of todos) {
        const li = document.createElement('li');
        if (todo.done) li.classList.add('done');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;
        checkbox.addEventListener('change', () => toggle(todo.id));

        const span = document.createElement('span');
        span.textContent = todo.title;

        const btn = document.createElement('button');
        btn.className = 'delete';
        btn.textContent = 'Usuń';
        btn.addEventListener('click', () => del(todo.id));

        li.append(checkbox, span, btn);
        todosEl.appendChild(li);
    }
}

async function add(title) {
    await fetch('/api/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
    });
    await load();
}

async function toggle(id) {
    await fetch(`/api/todos/${id}`, { method: 'PATCH' });
    await load();
}

async function del(id) {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    await load();
}

formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = titleEl.value.trim();
    if (!title) return;
    titleEl.value = '';
    add(title);
});

load();
