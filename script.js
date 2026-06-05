const list = document.getElementById('todo-list');

const itemCountSpan =
    document.getElementById('item-count');

const uncheckedCountSpan =
    document.getElementById('unchecked-count');


// TODOS

let todos =
    JSON.parse(localStorage.getItem('todos')) || [

        {
            id: 1,
            text: 'Вивчити HTML',
            checked: true
        },

        {
            id: 2,
            text: 'Вивчити CSS',
            checked: true
        },

        {
            id: 3,
            text: 'Вивчити JavaScript',
            checked: false
        }
    ];


// ДОДАТИ TODO

function newTodo() {

    const text =
        prompt('Введіть нову задачу');

    if (!text) return;

    const todo = {

        id: Date.now(),

        text: text,

        checked: false
    };

    todos.push(todo);

    saveTodos();

    render();

    updateCounter();
}


// ОДИН TODO

function renderTodo(todo) {

    return `
        <li class="list-group-item">

            <input
                type="checkbox"
                class="form-check-input me-2"
                ${todo.checked ? 'checked' : ''}
                onchange="checkTodo(${todo.id})"
            />

            <label>

                <span class="
                    ${todo.checked
                        ? 'text-success text-decoration-line-through'
                        : ''}
                ">
                    ${todo.text}
                </span>

            </label>

            <button
                class="btn btn-danger btn-sm float-end"
                onclick="deleteTodo(${todo.id})"
            >
                delete
            </button>

        </li>
    `;
}


// РЕНДЕР

function render() {

    const html =
        todos.map(todo => renderTodo(todo)).join('');

    list.innerHTML = html;
}


// ЛІЧИЛЬНИКИ

function updateCounter() {

    itemCountSpan.textContent =
        todos.length;

    const unchecked =
        todos.filter(todo => !todo.checked);

    uncheckedCountSpan.textContent =
        unchecked.length;
}


// ВИДАЛЕННЯ

function deleteTodo(id) {

    todos =
        todos.filter(todo => todo.id !== id);

    saveTodos();

    render();

    updateCounter();
}


// CHECK

function checkTodo(id) {

    todos =
        todos.map(todo => {

            if (todo.id === id) {

                todo.checked = !todo.checked;
            }

            return todo;
        });

    saveTodos();

    render();

    updateCounter();
}


// LOCAL STORAGE

function saveTodos() {

    localStorage.setItem(
        'todos',
        JSON.stringify(todos)
    );
}


// СТАРТ

render();

updateCounter();