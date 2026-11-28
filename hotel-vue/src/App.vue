<template>
  <div class="page">
    <AppHeader />
    
    <main class="main">
      <!-- Секция приветствия -->
      <PageSection>
        <template #header>
          <h2 class="section__title">Добро пожаловать!</h2>
        </template>
        <p class="section__text">
          Отель «Горный воздух» предлагает номера на любой вкус — от уютных
          стандартов до просторных люксов с панорамным видом на горы.
          Мы находимся в 15 минутах от горнолыжных трасс и в 5 минутах
          от центра города.
        </p>
      </PageSection>

      <!-- Каталог номеров -->
      <h2 class="main__title">Доступные номера</h2>
      <ItemList :items="roomsData" />

      <!-- Блок акции (aside) -->
      <aside class="promo">
        <h2 class="promo__title">Акция</h2>
        <p class="promo__text">
          При бронировании от 3 ночей — скидка 15% по промокоду
          <strong class="promo__code">MOUNTAIN15</strong>.
        </p>
      </aside>
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import ItemList from './components/ItemList.vue';
import PageSection from './components/PageSection.vue';

const roomsData = [
  { id: 1, hotelName: "Горный воздух", roomType: "Стандарт", price: 3500, rating: 8.7, hasBreakfast: true },
  { id: 2, hotelName: "Горный воздух", roomType: "Комфорт", price: 5200, rating: 9.0, hasBreakfast: true },
  { id: 3, hotelName: "Горный воздух", roomType: "Люкс", price: 9800, rating: 9.5, hasBreakfast: true },
  { id: 4, hotelName: "Альпийская сказка", roomType: "Стандарт", price: 4000, rating: 8.5, hasBreakfast: false },
  { id: 5, hotelName: "Альпийская сказка", roomType: "Полулюкс", price: 7000, rating: 9.2, hasBreakfast: true },
  { id: 6, hotelName: "Снежная вершина", roomType: "Эконом", price: 2500, rating: 7.8, hasBreakfast: false },
  { id: 7, hotelName: "Снежная вершина", roomType: "Стандарт", price: 3800, rating: 8.2, hasBreakfast: true },
  { id: 8, hotelName: "Пик Отель", roomType: "Бизнес", price: 8500, rating: 9.1, hasBreakfast: true },
  { id: 9, hotelName: "Пик Отель", roomType: "Люкс", price: 12000, rating: 9.8, hasBreakfast: true },
  { id: 10, hotelName: "Лесная гавань", roomType: "Стандарт", price: 3000, rating: 8.0, hasBreakfast: false },
  { id: 11, hotelName: "Лесная гавань", roomType: "Семейный", price: 6000, rating: 8.9, hasBreakfast: true },
  { id: 12, hotelName: "Озерный край", roomType: "Стандарт", price: 3200, rating: 8.4, hasBreakfast: true },
  { id: 13, hotelName: "Озерный край", roomType: "Люкс", price: 10500, rating: 9.4, hasBreakfast: true },
  { id: 14, hotelName: "Тихий уголок", roomType: "Эконом", price: 2000, rating: 7.5, hasBreakfast: false },
  { id: 15, hotelName: "Тихий уголок", roomType: "Комфорт", price: 4500, rating: 9.3, hasBreakfast: true }
];
</script>