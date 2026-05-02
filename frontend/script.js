const API_URL = 'http://localhost:5000/api';
let isLogin = true;

// 1. Toggle between Login and Register
function toggleForm() {
    isLogin = !isLogin;
    document.getElementById('form-title').innerText = isLogin ? 'Login to Primetrade' : 'Register Account';
    document.getElementById('name').style.display = isLogin ? 'none' : 'block';
    document.getElementById('auth-btn').innerText = isLogin ? 'Login' : 'Register';
    document.getElementById('toggle-text').innerHTML = isLogin ? 
        "Don't have an account? <span onclick='toggleForm()'>Register</span>" : 
        "Already have an account? <span onclick='toggleForm()'>Login</span>";
}

// 2. Handle Login/Register
async function handleAuth() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    const body = isLogin ? { email, password } : { name, email, password };

    try {
        const res = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await res.json();

        if (res.ok) {
            localStorage.setItem('token', data.token);
            localStorage.setItem('userName', data.name);
            showDashboard();
        } else {
            alert(data.message);
        }
    } catch (err) {
        alert("Server not responding. Is the backend running?");
    }
}

// 3. Show Dashboard & Fetch Tasks
function showDashboard() {
    document.getElementById('auth-section').style.display = 'none';
    document.getElementById('dashboard-section').style.display = 'block';
    document.getElementById('user-name').innerText = localStorage.getItem('userName');
    fetchTasks();
}

async function fetchTasks() {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/tasks`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    const tasks = await res.json();
    const container = document.getElementById('tasks-container');
    container.innerHTML = tasks.map(task => `
        <div class="task-card">
            <h4>${task.title}</h4>
            <p>${task.description || ''}</p>
            <button class="delete-btn" onclick="deleteTask('${task._id}')">Delete</button>
        </div>
    `).join('');
}

// 4. Create Task
async function createTask() {
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;
    const token = localStorage.getItem('token');

    await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title, description })
    });
    fetchTasks();
}

// 5. Delete Task
async function deleteTask(id) {
    const token = localStorage.getItem('token');
    await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    fetchTasks();
}

function logout() {
    localStorage.clear();
    location.reload();
}

// Check if already logged in
if (localStorage.getItem('token')) showDashboard();