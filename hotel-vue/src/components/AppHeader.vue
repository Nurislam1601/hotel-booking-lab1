<template>
  <header class="header">
    <h1 class="header__title">Отель «Горный воздух»</h1>
    <p class="header__subtitle">Уют и комфорт в сердце гор</p>
  </header>

  <nav class="nav">
    <ul class="nav__list">
      <li class="nav__item"><RouterLink class="nav__link" to="/">Главная</RouterLink></li>
      <li class="nav__item"><RouterLink class="nav__link" to="/catalog">Каталог</RouterLink></li>
      <li class="nav__item">
        <RouterLink class="nav__link" to="/collection">
          Мои брони <span class="badge">{{ bookingCount }}</span>
        </RouterLink>
      </li>
      <li class="nav__item"><RouterLink class="nav__link" to="/checkout">Оформление</RouterLink></li>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from 'vue';
import { useReservationStore } from '../stores/reservation';
import { RouterLink } from 'vue-router';

const reservationStore = useReservationStore();
const bookingCount = computed(() => reservationStore.totalBookings);
</script>