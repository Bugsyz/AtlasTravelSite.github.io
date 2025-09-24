// Импорт библиотек Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getDatabase, ref, get, child, push, set } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

// Твой объект конфигурации Firebase (вставь сюда свои данные)
const firebaseConfig = {
  apiKey: "AIzaSyDz0qIinkpSQj0eV1zQe1LaQJUOQvR9Vts",
  authDomain: "atlas-travels.firebaseapp.com",
  databaseURL: "https://atlas-travels-default-rtdb.firebaseio.com",
  projectId: "atlas-travels",
  storageBucket: "atlas-travels.firebasestorage.app",
  messagingSenderId: "792617228942",
  appId: "1:792617228942:web:94d273655a0225a989c7df",
  measurementId: "G-4QZW2Y8P54"
};

// Инициализируем Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Получаем ссылки на элементы
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const registrationButton = document.getElementById('registrationButton');
const loginButton = document.getElementById('loginButton');

// Логика регистрации
if (registrationButton) {
    registrationButton.addEventListener('click', async (e) => {
        e.preventDefault();
        const login = loginInput.value;
        const password = passwordInput.value;
        const repeatPasswordInput = document.getElementById('repeat-password');
        const repeatPassword = repeatPasswordInput ? repeatPasswordInput.value : '';

        if (password !== repeatPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка',
                text: 'Пароли не совпадают'
            });
            return;
        }

        const dbRef = ref(db);
        const snapshot = await get(child(dbRef, 'Authorization'));

        if (snapshot.exists()) {
            const users = snapshot.val();
            const userExists = Object.values(users).some(user => user.Login === login);
            if (userExists) {
                Swal.fire({
                    icon: 'error',
                    title: 'Ошибка',
                    text: 'Пользователь с таким логином уже существует'
                });
                return;
            }
        }
        
        const newUserId = push(ref(db, 'Authorization')).key;
        set(ref(db, 'Authorization/' + newUserId), {
            Login: login,
            Password: password, // ВАЖНО: Пароль хранится в открытом виде.
            ID_Post: '2' // По умолчанию user
        });

        Swal.fire({
            icon: 'success',
            title: 'Успех',
            text: 'Регистрация прошла успешно!',
            didClose: () => {
                window.location.href = "login.html";
            }
        });
    });
}

// Логика авторизации
if (loginButton) {
    loginButton.addEventListener('click', async (e) => {
        e.preventDefault();
        const login = loginInput.value;
        const password = passwordInput.value;

        const dbRef = ref(db);
        const snapshot = await get(child(dbRef, 'Authorization'));

        if (snapshot.exists()) {
            const users = snapshot.val();
            let foundUser = null;
            let userId = null;

            // Ищем пользователя по логину
            for (const key in users) {
                if (users[key].Login === login) {
                    foundUser = users[key];
                    userId = key;
                    break;
                }
            }

            if (foundUser && foundUser.Password === password) {
                // Если пароль верный, проверяем права пользователя
                if (foundUser.ID_Post === '1') {
                    // Если пользователь — админ, перенаправляем на админ-панель
                    Swal.fire({
                        icon: 'success',
                        title: 'Успех',
                        text: 'Вход выполнен! Выполняется перенаправление в админ-панель.'
                    }).then(() => {
                        window.location.href = "adminpanel.html";
                    });
                } else {
                    // Если пользователь не админ, перенаправляем на главную
                    Swal.fire({
                        icon: 'success',
                        title: 'Успех',
                        text: 'Вход выполнен!'
                    }).then(() => {
                        window.location.href = "index.html";
                    });
                }
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Ошибка',
                    text: 'Неверный логин или пароль'
                });
            }
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка',
                text: 'Пользователь не найден'
            });
        }
    });
}