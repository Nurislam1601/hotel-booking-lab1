<template>
  <div class="page">
    <AppHeader />
    <main class="main">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router';
import { useReservationStore } from './stores/reservation';
import { useCatalogStore } from './stores/catalog'; // Импортируем каталог
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';

// Подключаем хранилища
const reservationStore = useReservationStore();
const catalogStore = useCatalogStore();

// ВЫВОДИМ В КОНСОЛЬ ДЛЯ ПРОВЕРКИ
console.log('=== ПРОВЕРКА PINIA ===');
console.log('Отелей в каталоге:', catalogStore.hotels.length);
console.log('Броней:', reservationStore.bookings.length);
console.log('Параметры поиска:', reservationStore.searchParams);

// Подписка на изменение броней
reservationStore.$subscribe((mutation, state) => {
  localStorage.setItem('hotel_reservations', JSON.stringify(state.bookings));
});
</script>