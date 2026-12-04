<template>
  <div>
    <!-- Промо-блок -->
    <section class="section">
      <h2 class="main__title">Добро пожаловать в «Горный воздух»!</h2>
      <p class="section__text">
        Отель «Горный воздух» предлагает номера на любой вкус — от уютных
        стандартов до просторных люксов с панорамным видом на горы.
        Мы находимся в 15 минутах от горнолыжных трасс и в 5 минутах
        от центра города.
      </p>
      <RouterLink to="/catalog" class="button button--primary" style="margin-top: 20px;">
        Перейти в каталог
      </RouterLink>
    </section>

    <!-- Популярные номера (3 штуки) -->
    <section class="section">
      <h2 class="main__title">Популярные номера</h2>
      <div class="catalog">
        <HotelRoomCard 
          v-for="room in popularRooms" 
          :key="room.id"
          :id="room.id"
          :hotelName="room.hotelName"
          :roomType="room.roomType"
          :pricePerNight="room.price"
          :rating="room.rating"
          :hasBreakfast="room.hasBreakfast"
          :isBooked="isBooked(room.id)"
          @book-room="handleBookRoom(room)"
          @toggle-favorite="handleToggleFavorite(room)"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useCatalogStore } from '../stores/catalog';
import { useReservationStore } from '../stores/reservation';
import { RouterLink } from 'vue-router';
import HotelRoomCard from '../components/HotelRoomCard.vue';

const catalogStore = useCatalogStore();
const reservationStore = useReservationStore();

// Берем первые 3 отеля для "популярных"
const popularRooms = computed(() => catalogStore.hotels.slice(0, 3));

// Проверка, забронирован ли номер
const isBooked = (id) => {
  return reservationStore.bookings.some(b => b.hotel.id === id);
};

// Обработчики
const handleBookRoom = (room) => {
  if (isBooked(room.id)) return; // Если уже забронирован — ничего не делаем
  reservationStore.addReservation(room, room.price);
  alert(`Номер "${room.hotelName}" добавлен в брони!`);
};

const handleToggleFavorite = (room) => {
  console.log("В избранное:", room);
};
</script>