const API_URL = 'http://localhost';
let token = localStorage.getItem('token');
let currentUser = null;

document.addEventListener('DOMContentLoaded', () => {
    if (token) {
        checkAuth();
    }

    document.getElementById('login-form').addEventListener('submit', login);
    document.getElementById('reserva-form').addEventListener('submit', createReserva);
});

async function login(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/api/v1/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (data.auth) {
            token = data.token;
            currentUser = data.user;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(currentUser));
            showMainSection();
            loadHabitaciones();
        } else {
            showMessage('login-message', 'Credenciales incorrectas', 'error');
        }
    } catch (error) {
        showMessage('login-message', 'Error al conectar con el servidor', 'error');
    }
}

function checkAuth() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
        currentUser = JSON.parse(userStr);
        showMainSection();
        loadHabitaciones();
    }
}

function showMainSection() {
    document.getElementById('login-section').classList.add('hidden');
    document.getElementById('main-section').classList.remove('hidden');
    document.getElementById('user-info').classList.remove('hidden');
    document.getElementById('user-name').textContent = currentUser.nombre;
}

function logout() {
    token = null;
    currentUser = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    document.getElementById('login-section').classList.remove('hidden');
    document.getElementById('main-section').classList.add('hidden');
    document.getElementById('user-info').classList.add('hidden');
}

function showTab(tabName) {
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    event.target.classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');

    if (tabName === 'habitaciones') {
        loadHabitaciones();
    } else if (tabName === 'reservas') {
        loadReservas();
    }
}

async function loadHabitaciones() {
    try {
        const response = await fetch(`${API_URL}/api/v1/habitaciones`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const habitaciones = await response.json();
        displayHabitaciones(habitaciones);
    } catch (error) {
        console.error('Error al cargar habitaciones:', error);
    }
}

function displayHabitaciones(habitaciones) {
    const container = document.getElementById('habitaciones-list');
    
    if (habitaciones.length === 0) {
        container.innerHTML = '<p>No hay habitaciones disponibles</p>';
        return;
    }

    container.innerHTML = habitaciones.map(hab => `
        <div class="habitacion-card">
            <h3>Habitacion ${hab.numero_habitacion}</h3>
            <p><strong>Tipo:</strong> ${hab.tipo_nombre}</p>
            <p><strong>Precio por noche:</strong> Bs ${hab.precio_por_noche}</p>
            <p><strong>Estado:</strong> <span class="badge ${hab.estado}">${hab.estado}</span></p>
            <p><strong>Descripcion:</strong> ${hab.descripcion || 'Sin descripcion'}</p>
        </div>
    `).join('');
}

async function loadReservas() {
    try {
        const response = await fetch(`${API_URL}/api/v1/reservas`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const reservas = await response.json();
        displayReservas(reservas);
    } catch (error) {
        console.error('Error al cargar reservas:', error);
    }
}

function displayReservas(reservas) {
    const container = document.getElementById('reservas-list');
    
    if (reservas.length === 0) {
        container.innerHTML = '<p>No tienes reservas</p>';
        return;
    }

    container.innerHTML = reservas.map(res => `
        <div class="reserva-card">
            <h3>Reserva #${res._id}</h3>
            <p><strong>Habitacion:</strong> ${res.habitacion_id}</p>
            <p><strong>Fecha Entrada:</strong> ${new Date(res.fecha_entrada).toLocaleDateString()}</p>
            <p><strong>Fecha Salida:</strong> ${new Date(res.fecha_salida).toLocaleDateString()}</p>
            <p><strong>Total:</strong> Bs ${res.total_a_pagar}</p>
            <p><strong>Estado:</strong> <span class="badge ${res.estado_reserva}">${res.estado_reserva}</span></p>
        </div>
    `).join('');
}

async function showReservaForm() {
    try {
        const response = await fetch(`${API_URL}/api/v1/habitaciones`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const habitaciones = await response.json();
        const disponibles = habitaciones.filter(h => h.estado === 'disponible');

        const select = document.getElementById('reserva-habitacion');
        select.innerHTML = disponibles.map(h => 
            `<option value="${h.id}">Habitacion ${h.numero_habitacion} - ${h.tipo_nombre} - Bs ${h.precio_por_noche}</option>`
        ).join('');

        document.getElementById('reserva-modal').classList.remove('hidden');
    } catch (error) {
        console.error('Error al cargar habitaciones:', error);
    }
}

function closeReservaForm() {
    document.getElementById('reserva-modal').classList.add('hidden');
    document.getElementById('reserva-form').reset();
}

async function createReserva(e) {
    e.preventDefault();

    const reserva = {
        habitacion_id: parseInt(document.getElementById('reserva-habitacion').value),
        fecha_entrada: document.getElementById('reserva-entrada').value,
        fecha_salida: document.getElementById('reserva-salida').value,
        total_a_pagar: parseFloat(document.getElementById('reserva-total').value)
    };

    try {
        const response = await fetch(`${API_URL}/api/v1/reservas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(reserva)
        });

        const data = await response.json();

        if (response.ok) {
            alert('Reserva creada exitosamente');
            closeReservaForm();
            showTab('reservas');
            loadReservas();
        } else {
            alert('Error al crear reserva');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error al crear reserva');
    }
}

function showMessage(elementId, message, type) {
    const element = document.getElementById(elementId);
    element.textContent = message;
    element.className = type;
}