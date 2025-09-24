// Импортируем только те функции, которые нужны для чтения данных
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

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

// Получаем ссылку на контейнер, где будут отображаться туры
const toursContainer = document.getElementById('toursContainer');

// Получаем данные о турах из Firebase и обновляем страницу
const toursRef = ref(db, 'Tours');

onValue(toursRef, (snapshot) => {
    const tours = snapshot.val();
    toursContainer.innerHTML = ""; // Очищаем контейнер перед загрузкой новых данных

    if (tours) {
        // Проходим по всем турам и создаем карточки
        Object.values(tours).forEach(tour => {
            const tourCard = document.createElement('div');
            tourCard.className = "bg-white shadow-lg rounded-lg overflow-hidden";
            tourCard.innerHTML = `
                <img src="${tour.ImageURL}" alt="${tour.Name}" class="w-full h-64 object-cover">
                <div class="p-4">
                    <h3 class="text-xl font-bold">${tour.Name}</h3>
                    <p class="text-gray-600">${tour.Description}</p>
                    <div class="mt-4 flex justify-between items-center">
                        <span class="text-blue-600 font-semibold text-lg">$${tour.Price}</span>
                        <a href="#" class="text-blue-600 hover:underline">Подробнее</a>
                    </div>
                </div>
            `;
            toursContainer.appendChild(tourCard);
        });
    } else {
        // Если туров нет, показываем сообщение
        toursContainer.innerHTML = "<p class='text-center text-gray-500'>Туры не найдены.</p>";
    }
});