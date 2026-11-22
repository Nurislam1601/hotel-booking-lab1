const API_URL = "http://localhost:3000";

export async function fetchRooms() {
    try {
        const response = await fetch(`${API_URL}/rooms`);
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Ошибка при получении номеров:", error);
        throw error;
    }
}

export async function createBooking(bookingData) {
    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData)
        });
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error("Ошибка при бронировании:", error);
        throw error;
    }
}

export async function fetchBookings() {
    try {
        const response = await fetch(`${API_URL}/bookings`);
        if (!response.ok) throw new Error("Ошибка загрузки броней");
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

