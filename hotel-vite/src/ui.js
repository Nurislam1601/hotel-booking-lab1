export class HotelRoom {
    constructor(data, bookedIds = []) {
        this.id = data.id;
        this.hotelName = data.hotelName;
        this.roomType = data.roomType;
        this.price = data.price;
        this.rating = data.rating;
        this.hasBreakfast = data.hasBreakfast;
        
        // Проверяем, есть ли этот ID в массиве забронированных
        this.isBooked = bookedIds.some(id => String(id) === String(this.id));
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
        
        // Логика для кнопки
        if (this.isBooked) {
            bookBtn.textContent = "Забронировано!";
            bookBtn.disabled = true;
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

export function renderCatalog(roomsArray, bookedIds = []) {
    const container = document.querySelector("#catalog-container");
    if (!container) return;
    container.replaceChildren();
    
    if (roomsArray.length === 0) {
        const msg = document.createElement("p");
        msg.textContent = "Нет доступных номеров.";
        container.append(msg);
        return;
    }

    roomsArray.forEach(data => {
        const room = new HotelRoom(data, bookedIds);
        container.append(room.render());
    });
}


export function showLoader() {
    const container = document.querySelector("#catalog-container");
    if (!container) return;
    container.replaceChildren();
    const loader = document.createElement("p");
    loader.textContent = "Загрузка номеров...";
    loader.style.gridColumn = "1 / -1";
    loader.style.textAlign = "center";
    container.append(loader);
}

export function showError(message) {
    const container = document.querySelector("#catalog-container");
    if (!container) return;
    container.replaceChildren();
    const errorMsg = document.createElement("p");
    errorMsg.textContent = `Ошибка: ${message}`;
    errorMsg.style.gridColumn = "1 / -1";
    errorMsg.style.color = "red";
    errorMsg.style.textAlign = "center";
    container.append(errorMsg);
}

export function updateButtonState(button) {
    button.textContent = "Забронировано!";
    button.disabled = true;
    button.style.backgroundColor = "#9e9e9e";
    button.style.borderColor = "#9e9e9e";
    button.style.cursor = "not-allowed";
}

export function renderBookings(bookingsArray) {
    const container = document.querySelector("#my-bookings-container");
    if (!container) return;
    container.replaceChildren();

    if (bookingsArray.length === 0) {
        container.textContent = "У вас пока нет броней.";
        return;
    }

    bookingsArray.forEach(booking => {
        const div = document.createElement("div");
        div.classList.add("card", "card--preview");
        div.innerHTML = `<h3 class="card__title">Бронь #${booking.id}</h3>
                         <p class="card__text">Номер ID: ${booking.roomId}</p>
                         <p class="card__text">Даты: ${booking.checkIn} - ${booking.checkOut}</p>
                         <p class="card__text">Статус: ${booking.status || 'Ожидает'}</p>`;
        container.append(div);
    });
}