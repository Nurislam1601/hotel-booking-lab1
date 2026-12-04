<template>
  <div>
    <h2 class="main__title">Мои брони</h2>

    <div v-if="bookings.length === 0" class="empty-state" style="text-align: center; padding: 40px;">
      <p>У вас пока нет броней.</p>
      <RouterLink to="/catalog" class="button button--primary" style="margin-top: 20px;">
        Перейти в каталог
      </RouterLink>
    </div>

    <div v-else>
      <div class="booking-list">
        <div v-for="booking in bookings" :key="booking.id" class="booking-card">
          <h3>{{ booking.hotel.hotelName }} — {{ booking.hotel.roomType }}</h3>
          <p>Даты: {{ booking.checkIn }} — {{ booking.checkOut }}</p>
          <p>Гостей: {{ booking.guests }}</p>
          <p>Ночей: {{ booking.nights }}</p>
          <p>Итого: <strong>{{ booking.totalPrice }} ₽</strong></p>
          <p>Статус: {{ booking.status }}</p>
          <button class="button button--secondary" @click="editBooking(booking)">Изменить</button>
          <button class="button button--secondary" @click="removeBooking(booking.id)">
            Удалить
          </button>
        </div>
      </div>

      <!-- Итоговые показатели -->
      <div class="total-summary" style="margin-top: 30px; padding: 20px; background: #e0e8f0; border-radius: 8px;">
        <h3>Итого по всем броням</h3>
        <p>Количество броней: {{ totalBookings }}</p>
        <p>Общая сумма: {{ totalPriceAll }} ₽</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useReservationStore } from '../stores/reservation';
import { RouterLink } from 'vue-router';

const reservationStore = useReservationStore();

// Получаем брони из хранилища
const bookings = computed(() => reservationStore.bookings);
const totalBookings = computed(() => reservationStore.totalBookings);

// Общая сумма всех броней (computed)
const totalPriceAll = computed(() => {
  return bookings.value.reduce((sum, booking) => sum + booking.totalPrice, 0);
});

// Удаление брони
const removeBooking = (id) => {
  reservationStore.removeBooking(id);
};

const editBooking = (booking) => {
  const newGuests = prompt('Введите новое количество гостей:', booking.guests);
  if (newGuests !== null) {
    const newTotal = booking.hotel.price * booking.nights; // Можно пересчитать
    reservationStore.updateBooking(booking.id, { 
      guests: Number(newGuests),
      totalPrice: newTotal // Пересчитываем
    });
  }
};
</script>