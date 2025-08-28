document.addEventListener('DOMContentLoaded', function() {
    const searchBar = document.getElementById('search-bar');
    const searchButton = document.getElementById('search-button');
    const currentTimeElement = document.getElementById('current-time');
    const currentDateElement = document.getElementById('current-date');

    searchButton.addEventListener('click', function() {
        const query = searchBar.value;
        if (query) {
            window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
        }
    });

    searchBar.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            searchButton.click();
        }
    });

    function updateDateTime() {
        const now = new Date();
        const timeOptions = { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };

        currentTimeElement.textContent = now.toLocaleTimeString('en-US', timeOptions);
        currentDateElement.textContent = now.toLocaleDateString('en-US', dateOptions);
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);

    // Todo List Functionality
    const todoInput = document.getElementById('todo-input');
    const addTodoBtn = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');
    
    if (todoInput && addTodoBtn && todoList) {
        let todos = JSON.parse(localStorage.getItem('todos')) || [];
        let editingIndex = -1;

        function saveTodos() {
            localStorage.setItem('todos', JSON.stringify(todos));
        }

        function renderTodos() {
            todoList.innerHTML = '';
            
            if (todos.length === 0) {
                const emptyMessage = document.createElement('li');
                emptyMessage.className = 'empty-todo';
                emptyMessage.textContent = 'No tasks yet. Add one above!';
                todoList.appendChild(emptyMessage);
                return;
            }

            todos.forEach((todo, index) => {
                const todoItem = document.createElement('li');
                todoItem.className = 'todo-item';
                
                const todoText = document.createElement('span');
                todoText.className = 'todo-text';
                todoText.textContent = todo;
                
                const todoActions = document.createElement('div');
                todoActions.className = 'todo-actions';
                
                const editBtn = document.createElement('button');
                editBtn.className = 'todo-edit-btn';
                editBtn.textContent = 'Edit';
                editBtn.onclick = () => editTodo(index);
                
                const deleteBtn = document.createElement('button');
                deleteBtn.className = 'todo-delete-btn';
                deleteBtn.textContent = 'Delete';
                deleteBtn.onclick = () => deleteTodo(index);
                
                todoActions.appendChild(editBtn);
                todoActions.appendChild(deleteBtn);
                
                todoItem.appendChild(todoText);
                todoItem.appendChild(todoActions);
                
                todoList.appendChild(todoItem);
            });
        }

        function addTodo() {
            const todoText = todoInput.value.trim();
            if (todoText === '') return;

            if (editingIndex >= 0) {
                todos[editingIndex] = todoText;
                editingIndex = -1;
                addTodoBtn.textContent = 'Add Task';
            } else {
                todos.push(todoText);
            }

            todoInput.value = '';
            saveTodos();
            renderTodos();
        }

        function editTodo(index) {
            todoInput.value = todos[index];
            editingIndex = index;
            addTodoBtn.textContent = 'Update Task';
            todoInput.focus();
        }

        function deleteTodo(index) {
            if (confirm('Are you sure you want to delete this task?')) {
                todos.splice(index, 1);
                if (editingIndex === index) {
                    editingIndex = -1;
                    addTodoBtn.textContent = 'Add Task';
                    todoInput.value = '';
                }
                saveTodos();
                renderTodos();
            }
        }

        // Event listeners
        addTodoBtn.addEventListener('click', addTodo);
        todoInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addTodo();
            }
        });

        // Initial render
        renderTodos();
    }

    // Calendar Functionality
    const monthYearElement = document.getElementById('monthYear');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const calendarDaysElement = document.getElementById('calendarDays');

    if (monthYearElement && prevMonthBtn && nextMonthBtn && calendarDaysElement) {
        let currentDate = new Date();

        function renderCalendar() {
            calendarDaysElement.innerHTML = '';
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();

            monthYearElement.textContent = new Date(year, month).toLocaleString('en-US', { month: 'long', year: 'numeric' });

            const firstDayOfMonth = new Date(year, month, 1).getDay();
            const lastDayOfMonth = new Date(year, month + 1, 0).getDate();
            const lastDayOfPrevMonth = new Date(year, month, 0).getDate();

            // Fill in days from previous month
            for (let i = firstDayOfMonth; i > 0; i--) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('other-month');
                dayElement.textContent = lastDayOfPrevMonth - i + 1;
                calendarDaysElement.appendChild(dayElement);
            }

            // Fill in days of current month
            for (let i = 1; i <= lastDayOfMonth; i++) {
                const dayElement = document.createElement('div');
                dayElement.textContent = i;
                dayElement.classList.add('current-month');
                if (i === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()) {
                    dayElement.classList.add('today');
                }
                calendarDaysElement.appendChild(dayElement);
            }

            // Fill in days from next month (to complete the grid)
            const totalDaysDisplayed = firstDayOfMonth + lastDayOfMonth;
            const remainingDays = 42 - totalDaysDisplayed; // 6 rows * 7 days
            for (let i = 1; i <= remainingDays; i++) {
                const dayElement = document.createElement('div');
                dayElement.classList.add('other-month');
                dayElement.textContent = i;
                calendarDaysElement.appendChild(dayElement);
            }
        }

        prevMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        });

        nextMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        });

        renderCalendar();
    }
});

