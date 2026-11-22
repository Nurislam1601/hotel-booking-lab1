import './scss/style.scss'; 
import { fetchRooms, createBooking, fetchBookings } from './api.js';
import { renderCatalog, showLoader, showError, updateButtonState } from './ui.js';

let allRooms = []; 
const SEARCH_STORAGE_KEY = "hotel_search_params";

async function initCatalog() {
    if (!document.querySelector("#catalog-container")) return;
    showLoader();
    
    try {
        // 1. Получаем номера
        allRooms = await fetchRooms();
        
        // 2. Получаем брони, чтобы знать, какие кнопки сделать серыми
        const bookings = await fetchBookings();
        const bookedRoomIds = bookings.map(b => b.roomId); // Собираем только ID
        
        // ... внутри initCatalog, после получения броней ...
        const savedSearch = JSON.parse(localStorage.getItem(SEARCH_STORAGE_KEY));
        if (savedSearch) {
            if (savedSearch.dateIn) document.querySelector("#date-in").value = savedSearch.dateIn;
            if (savedSearch.dateOut) document.querySelector("#date-out").value = savedSearch.dateOut;
        }

        // 3. Рендерим с учетом броней
        renderCatalog(allRooms, bookedRoomIds);
    } catch (error) {
        showError("Ошибка загрузки данных.");
    }
}

function initDelegation() {
    const container = document.querySelector("#catalog-container");
    if (!container) return;

    container.addEventListener("click", async (event) => {
        const btn = event.target.closest(".card__button");
        if (!btn || btn.disabled) return;

        const card = btn.closest(".card");
        const roomId = card.dataset.id;

        const dateIn = document.querySelector("#date-in")?.value || "Не указана";
        const dateOut = document.querySelector("#date-out")?.value || "Не указана";

        const bookingData = {
            roomId: roomId,
            checkIn: dateIn,
            checkOut: dateOut,
            guests: 2,
            status: "Ожидает подтверждения"
        };

        const originalText = btn.textContent;
        btn.textContent = "Отправка...";
        btn.disabled = true;

        try {
            await createBooking(bookingData);
            updateButtonState(btn);
        } catch (error) {
            btn.textContent = originalText;
            btn.disabled = false;
            alert("Ошибка бронирования.");
        }
    });
}

function initSearchForm() {
    const filterForm = document.querySelector(".filters__form");
    if (!filterForm) return;

    filterForm.addEventListener("submit", (event) => {
        event.preventDefault();
        
        const dateIn = document.querySelector("#date-in").value;
        const dateOut = document.querySelector("#date-out").value;

        // СОХРАНЯЕМ ДАТЫ В LOCALSTORAGE
        localStorage.setItem(SEARCH_STORAGE_KEY, JSON.stringify({ dateIn, dateOut }));

        if (!dateIn || !dateOut) {
            initCatalog(); 
            return;
        }

        const filteredRooms = allRooms.filter(room => {
            if (!room.busyDates || room.busyDates.length === 0) return true;
            
            let current = new Date(dateIn);
            const end = new Date(dateOut);
            while (current <= end) {
                const dateString = current.toISOString().split('T')[0];
                if (room.busyDates.includes(dateString)) return false;
                current.setDate(current.getDate() + 1);
            }
            return true;
        });

        fetchBookings().then(bookings => {
            const bookedRoomIds = bookings.map(b => b.roomId);
            renderCatalog(filteredRooms, bookedRoomIds);
        });
    });
}

initCatalog();
initDelegation();
initSearchForm();