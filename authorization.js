// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Функция для входа пользователя
async function loginUser() {
    // Получение email и пароля из формы
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Простая валидация формы
    if (!email || !password) {
        Swal.fire({
            icon: "error",
            title: "Ошибка...",
            text: "Введите логин и пароль!",
          });
        return;
    }

    try {
        // Получение данных из коллекции "Authorization"
        const snapshot = await get(ref(database, 'Authorization'));
        const users = snapshot.val();

        // Фильтрация потенциальных пустых элементов
        const filteredUsers = Object.values(users).filter(u => u);

        // Поиск пользователя с соответствующим email и паролем (без учета регистра)
        const user = filteredUsers.find(u => u.Login.toLowerCase() === email.toLowerCase() && u.Password === password);

        if (user) {
            // Сохранение данных пользователя в localStorage
            //localStorage.setItem('userID', user.ID_PersonalAccount);
            //localStorage.setItem('userEmail', email);

            // Проверка, является ли пользователь администратором
            const isAdmin = user.ID_Post === "1";
            // Проверка, является ли пользователь юзером
            const isUser = user.ID_Post === "2";

            if (isAdmin) {

                window.location.href = 'adminpanel.html';
            } else if (isUser) {
                window.location.href = 'index.html';
            } else {
                window.location.href = 'personalaccount.html';
            }
        } else {
            // Пользователь не найден или неверный email/пароль
            console.error('Пользователь не найден или неверный логин/пароль.');
            Swal.fire({
                icon: "error",
                title: "Ошибка...",
                text: "Неправильный логин или пароль!",
              });
        }
    } catch (error) {
        // Обработка ошибок при получении данных пользователя
        console.error('Ошибка при получении данных пользователя:', error);
    }
}

// Добавление слушателя события click к кнопке входа
document.getElementById('loginbutton').addEventListener('click', loginUser);
