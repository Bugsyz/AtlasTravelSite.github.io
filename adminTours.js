// Импортируем все необходимые функции
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getDatabase, ref, push, update, remove, onValue } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-database.js";

// Твой объект конфигурации Firebase (вставь свои данные)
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

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const toursRef = ref(database, 'Tours');

document.addEventListener('DOMContentLoaded', () => {
    // Логика добавления нового тура
    const tourForm = document.getElementById('tourForm');
    tourForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTour = {
            Name: tourForm.tourName.value,
            Description: tourForm.tourDescription.value,
            ImageURL: tourForm.tourImageURL.value,
            Price: parseInt(tourForm.tourPrice.value)
        };
        push(toursRef, newTour)
            .then(() => {
                Swal.fire('Готово!', 'Тур успешно добавлен!', 'success');
                tourForm.reset();
            })
            .catch((error) => {
                Swal.fire('Ошибка!', 'Не удалось добавить тур.', 'error');
                console.error('Error adding tour: ', error);
            });
    });

    // Логика отображения и управления турами (удаление и редактирование)
    const toursList = document.getElementById('toursList');
    onValue(toursRef, (snapshot) => {
        const data = snapshot.val();
        toursList.innerHTML = ''; // Очищаем список перед обновлением
        if (data) {
            Object.keys(data).forEach(key => {
                const tour = data[key];
                const li = document.createElement('li');
                li.className = 'py-4 flex justify-between items-center';
                li.innerHTML = `
                    <div>
                        <h3 class="text-lg font-semibold text-gray-900 dark:text-white">${tour.Name}</h3>
                        <p class="text-sm text-gray-600 dark:text-gray-400">${tour.Description}</p>
                        <p class="text-sm font-bold text-gray-800 dark:text-gray-200">${tour.Price} $</p>
                    </div>
                    <div class="flex space-x-2">
                        <button data-id="${key}" data-tour='${JSON.stringify(tour)}' class="edit-btn text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-lg text-sm px-4 py-2">Редактировать</button>
                        <button data-id="${key}" class="delete-btn text-white bg-red-600 hover:bg-red-700 font-medium rounded-lg text-sm px-4 py-2">Удалить</button>
                    </div>
                `;
                toursList.appendChild(li);
            });
        }

        // Логика для кнопок "Удалить"
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', () => {
                const tourId = button.dataset.id;
                Swal.fire({
                    title: 'Вы уверены?',
                    text: "Это действие нельзя будет отменить!",
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    cancelButtonColor: '#3085d6',
                    confirmButtonText: 'Да, удалить!',
                    cancelButtonText: 'Отмена'
                }).then((result) => {
                    if (result.isConfirmed) {
                        remove(ref(database, `Tours/${tourId}`));
                        Swal.fire('Удалено!', 'Тур был успешно удален.', 'success');
                    }
                });
            });
        });

        // Логика для кнопок "Редактировать"
        document.querySelectorAll('.edit-btn').forEach(button => {
            button.addEventListener('click', () => {
                const tourId = button.dataset.id;
                const tourData = JSON.parse(button.dataset.tour);

                // Заполняем форму в модальном окне данными выбранного тура
                document.getElementById('editTourId').value = tourId;
                document.getElementById('editTourName').value = tourData.Name;
                document.getElementById('editTourDescription').value = tourData.Description;
                document.getElementById('editTourImageURL').value = tourData.ImageURL;
                document.getElementById('editTourPrice').value = tourData.Price;

                // Показываем модальное окно
                document.getElementById('editModal').showModal();
            });
        });
    });

    // Логика сохранения изменений из модального окна
    const editForm = document.getElementById('editForm');
    editForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const tourId = document.getElementById('editTourId').value;
        const updatedTour = {
            Name: document.getElementById('editTourName').value,
            Description: document.getElementById('editTourDescription').value,
            ImageURL: document.getElementById('editTourImageURL').value,
            Price: parseInt(document.getElementById('editTourPrice').value)
        };

        // Обновляем данные в Firebase
        update(ref(database, `Tours/${tourId}`), updatedTour)
            .then(() => {
                Swal.fire('Готово!', 'Тур успешно обновлен!', 'success');
                document.getElementById('editModal').close(); // Закрываем модальное окно
            })
            .catch((error) => {
                Swal.fire('Ошибка!', 'Не удалось обновить тур.', 'error');
                console.error('Error updating tour: ', error);
            });
    });
});