"use strict";

// ==========================================
// 1. Исходные данные (15 отелей) + Занятые даты
// ==========================================
const defaultRoomsData = [
    { id: 1, hotelName: "Горный воздух", roomType: "Стандарт", price: 3500, rating: 8.7, hasBreakfast: true, busyDates: ["2026-11-25", "2026-11-26", "2026-11-27"] },
    { id: 2, hotelName: "Горный воздух", roomType: "Комфорт", price: 5200, rating: 9.0, hasBreakfast: true, busyDates: ["2026-12-01", "2026-12-02"] },
    { id: 3, hotelName: "Горный воздух", roomType: "Люкс", price: 9800, rating: 9.5, hasBreakfast: true, busyDates: [] }, // Свободен всегда
    { id: 4, hotelName: "Альпийская сказка", roomType: "Стандарт", price: 4000, rating: 8.5, hasBreakfast: false, busyDates: ["2026-11-25", "2026-11-28"] },
    { id: 5, hotelName: "Альпийская сказка", roomType: "Полулюкс", price: 7000, rating: 9.2, hasBreakfast: true, busyDates: ["2026-12-05"] },
    { id: 6, hotelName: "Снежная вершина", roomType: "Эконом", price: 2500, rating: 7.8, hasBreakfast: false, busyDates: ["2026-11-25", "2026-11-26", "2026-11-27", "2026-11-28"] },
    { id: 7, hotelName: "Снежная вершина", roomType: "Стандарт", price: 3800, rating: 8.2, hasBreakfast: true, busyDates: [] },
    { id: 8, hotelName: "Пик Отель", roomType: "Бизнес", price: 8500, rating: 9.1, hasBreakfast: true, busyDates: ["2026-12-10", "2026-12-11"] },
    { id: 9, hotelName: "Пик Отель", roomType: "Люкс", price: 12000, rating: 9.8, hasBreakfast: true, busyDates: ["2026-11-25"] },
    { id: 10, hotelName: "Лесная гавань", roomType: "Стандарт", price: 3000, rating: 8.0, hasBreakfast: false, busyDates: [] },
    { id: 11, hotelName: "Лесная гавань", roomType: "Семейный", price: 6000, rating: 8.9, hasBreakfast: true, busyDates: ["2026-11-26", "2026-11-27"] },
    { id: 12, hotelName: "Озерный край", roomType: "Стандарт", price: 3200, rating: 8.4, hasBreakfast: true, busyDates: [] },
    { id: 13, hotelName: "Озерный край", roomType: "Люкс", price: 10500, rating: 9.4, hasBreakfast: true, busyDates: ["2026-12-20", "2026-12-21"] },
    { id: 14, hotelName: "Тихий уголок", roomType: "Эконом", price: 2000, rating: 7.5, hasBreakfast: false, busyDates: [] },
    { id: 15, hotelName: "Тихий уголок", roomType: "Комфорт", price: 4500, rating: 9.3, hasBreakfast: true, busyDates: ["2026-11-25", "2026-11-26"] }
];

// ==========================================
// 2. Работа с LocalStorage
// ==========================================
const STORAGE_KEYS = {
    BOOKINGS: "myBookings",
    SEARCH: "searchParams"
};

let myBookings = JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS)) || [];

function saveBookings() {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(myBookings));
}

// ==========================================
// 3. Класс для создания карточки
// ==========================================
class HotelRoom {
    constructor(data) {
        this.id = data.id;
        this.hotelName = data.hotelName;
        this.roomType = data.roomType;
        this.price = data.price;
        this.rating = data.rating;
        this.hasBreakfast = data.hasBreakfast;
    }

    render() {
        const card = document.createElement("article");
        card.classList.add("card");
        card.dataset.id = this.id;

        const imgWrapper = document.createElement("div");
        imgWrapper.classList.add("card__image-wrapper");
        const img = document.createElement("img");
        img.classList.add("card__image");
        img.src = "images/lux.jpg";
        img.alt = this.roomType;
        const ratingBadge = document.createElement("span");
        ratingBadge.classList.add("card__rating");
        ratingBadge.textContent = `${this.rating} Отлично`;
        imgWrapper.append(img, ratingBadge);

        const body = document.createElement("div");
        body.classList.add("card__body");
        const title = document.createElement("h3");
        title.classList.add("card__title");
        title.textContent = `${this.hotelName} — ${this.roomType}`;
        
        const breakfast = document.createElement("p");
        breakfast.classList.add("card__text");
        breakfast.textContent = this.hasBreakfast ? "Завтрак включён" : "Без завтрака";

        const price = document.createElement("p");
        price.classList.add("card__price");
        price.textContent = `${this.price} ₽ / ночь`;

        const link = document.createElement("a");
        link.classList.add("card__link");
        link.href = "detail.html";
        link.textContent = "Подробнее";

        const bookBtn = document.createElement("button");
        bookBtn.classList.add("button", "button--primary", "card__button");
        
        // Проверяем, забронирован ли номер
        const isAlreadyBooked = myBookings.some(b => b.id === this.id);
        if (isAlreadyBooked) {
            bookBtn.textContent = "Забронировано!";
            bookBtn.disabled = true;
            // Принудительный серый цвет через JS, так как CSS может перебиваться
            bookBtn.style.backgroundColor = "#9e9e9e"; 
            bookBtn.style.borderColor = "#9e9e9e";
            bookBtn.style.cursor = "not-allowed";
        } else {
            bookBtn.textContent = "Забронировать";
        }

        body.append(title, breakfast, price, link, bookBtn);
        card.append(imgWrapper, body);
        return card;
    }
}

// ==========================================
// 4. Логика фильтрации (Настоящий поиск)
// ==========================================
function checkDatesOverlap(startDateStr, endDateStr, busyDates) {
    if (!startDateStr || !endDateStr) return false;
    
    let current = new Date(startDateStr);
    const end = new Date(endDateStr);
    
    // Проходим по каждому дню выбранного периода
    while (current <= end) {
        const dateString = current.toISOString().split('T')[0]; // Формат YYYY-MM-DD
        if (busyDates.includes(dateString)) {
            return true; // Нашли пересечение (номер занят)
        }
        current.setDate(current.getDate() + 1); // Идем на следующий день
    }
    return false; // Пересечений нет (номер свободен)
}

function renderFilteredCatalog(startDate, endDate) {
    const container = document.querySelector("#catalog-container");
    if (!container) return;

    let filteredData = defaultRoomsData;

    // Если даты выбраны, фильтруем массив
    if (startDate && endDate) {
        filteredData = defaultRoomsData.filter(room => {
            const isBusy = checkDatesOverlap(startDate, endDate, room.busyDates);
            return !isBusy; // Оставляем только те, где НЕТ пересечений (свободен)
        });
    }

    // Очищаем и рендерим
    container.replaceChildren();

    if (filteredData.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "По выбранным датам нет свободных номеров.";
        emptyMsg.style.gridColumn = "1 / -1"; // Растянуть на всю ширину сетки
        emptyMsg.style.textAlign = "center";
        container.append(emptyMsg);
        return;
    }

    filteredData.forEach(data => {
        const room = new HotelRoom(data);
        container.append(room.render());
    });
}

// ==========================================
// 5. Делегирование событий
// ==========================================
function initDelegation() {
    const container = document.querySelector("#catalog-container");
    if (!container) return;

    container.addEventListener("click", (event) => {
        const btn = event.target.closest(".card__button");
        if (!btn) return;

        const card = btn.closest(".card");
        const id = Number(card.dataset.id);

        const roomData = defaultRoomsData.find(r => r.id === id);
        
        if (!myBookings.some(b => b.id === id)) {
            roomData.status = "Ожидает подтверждения";
            myBookings.push(roomData);
            saveBookings();

            btn.textContent = "Забронировано!";
            btn.disabled = true;
            btn.style.backgroundColor = "#9e9e9e"; 
            btn.style.borderColor = "#9e9e9e";
            btn.style.cursor = "not-allowed";
            renderMyBookings(); // Обновляем блок "Мои брони" визуально
        }
    });
}

// ==========================================
// 6. Форма поиска
// ==========================================
function initSearchForm() {
    const filterForm = document.querySelector(".filters__form");
    const dateInInput = document.querySelector("#date-in");
    const dateOutInput = document.querySelector("#date-out");

    if (!filterForm || !dateInInput || !dateOutInput) return;

    // Подстановка при загрузке
    const savedSearch = JSON.parse(localStorage.getItem(STORAGE_KEYS.SEARCH));
    if (savedSearch && savedSearch.dateIn && savedSearch.dateOut) {
        dateInInput.value = savedSearch.dateIn;
        dateOutInput.value = savedSearch.dateOut;
        // Применяем фильтр сразу при загрузке страницы, если даты были сохранены
        renderFilteredCatalog(savedSearch.dateIn, savedSearch.dateOut);
    } else {
        // Если ничего не сохранено, рендерим всё
        renderFilteredCatalog(null, null);
    }

    // Обработчик отправки формы
    filterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const searchData = {
            dateIn: dateInInput.value,
            dateOut: dateOutInput.value
        };

        localStorage.setItem(STORAGE_KEYS.SEARCH, JSON.stringify(searchData));
        renderFilteredCatalog(searchData.dateIn, searchData.dateOut);
    });
}

// ==========================================
// 8. Отрисовка блока "Мои брони"
// ==========================================
function renderMyBookings() {
    const bookingsContainer = document.querySelector("#my-bookings-container");
    if (!bookingsContainer) return; // Если блока нет на странице (например, на главной) — выходим

    bookingsContainer.replaceChildren(); // Очищаем

    if (myBookings.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.textContent = "У вас пока нет забронированных номеров.";
        emptyMsg.style.gridColumn = "1 / -1";
        bookingsContainer.append(emptyMsg);
        return;
    }

    // Рендерим карточки из массива myBookings
    myBookings.forEach(data => {
        const room = new HotelRoom(data);
        // Можно добавить визуальное отличие (например, другой класс), 
        // но для простоты используем тот же метод render()
        const card = room.render();
        
        // На забронированных карточках кнопка будет уже серой (логика внутри render)
        bookingsContainer.append(card);
    });
}

// Вызываем её при загрузке страницы
renderMyBookings();

// ==========================================
// 7. Запуск
// ==========================================
initDelegation(); // Слушаем клики (делегирование)
initSearchForm(); // Настраиваем форму и первый рендер