<template>
  <div class="page">
    <AppHeader />
    
    <main class="main">
      <!-- Панель фильтров -->
      <FilterBar 
        v-model:search="searchQuery"
        v-model:roomType="selectedRoomType"
        v-model:hasBreakfast="onlyBreakfast"
        v-model:sortBy="sortBy"
      />

      <h2 class="main__title">Доступные номера</h2>
      
      <!-- Сетка карточек или заглушка (v-if / v-else) -->
      <ItemList 
        v-if="filteredRooms.length > 0" 
        :items="filteredRooms" 
        @book-room="handleBookRoom"
        @toggle-favorite="handleToggleFavorite"
      />
      
      <div v-else class="empty-state" style="text-align: center; padding: 40px;">
        <p style="font-size: 20px; margin-bottom: 20px;">По вашему запросу ничего не найдено.</p>
        <button class="button button--primary" @click="resetFilters">Сбросить фильтры</button>
      </div>

      <!-- Блок избранного (для наглядности, что события работают) -->
      <div class="favorites-panel" v-if="favorites.length > 0" style="margin-top: 40px; padding: 20px; background: #fff; border-radius: 8px;">
        <h3>Избранное ({{ favorites.length }})</h3>
        <ul style="margin-top: 10px;">
          <li v-for="fav in favorites" :key="fav.id">{{ fav.hotelName }} — {{ fav.roomType }}</li>
        </ul>
      </div>

      <ItemForm :rooms="allRooms" />
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
import ItemList from './components/ItemList.vue';
import FilterBar from './components/FilterBar.vue';
import ItemForm from './components/ItemForm.vue';
import { watch, onMounted } from 'vue';

// 1. Исходные данные (массив из 15 отелей)
const allRooms = ref([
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
]);

// 2. Реактивные состояния для фильтров (по методичке)
const searchQuery = ref('');
const selectedRoomType = ref('');
const onlyBreakfast = ref(false);
const sortBy = ref('default');

// 3. Массив избранного
const favorites = ref([]);

// 4. Вычисляемое свойство (computed) для фильтрации и сортировки
const filteredRooms = computed(() => {
  let result = allRooms.value;

  if (searchQuery.value.trim()) {
    const query = searchQuery.value.trim().toLowerCase();
    result = result.filter(room => room.hotelName.toLowerCase().includes(query));
  }

  if (selectedRoomType.value) {
    result = result.filter(room => room.roomType === selectedRoomType.value);
  }

  if (onlyBreakfast.value) {
    result = result.filter(room => room.hasBreakfast === true);
  }

  if (sortBy.value === 'price-asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sortBy.value === 'price-desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  } else if (sortBy.value === 'rating') {
    result = [...result].sort((a, b) => b.rating - a.rating);
  }

  return result;
});

// 5. Обработчики событий от дочерних компонентов (defineEmits)
const handleBookRoom = (room) => {
  console.log("Выбран для бронирования:", room);
  alert(`Номер "${room.hotelName} — ${room.roomType}" выбран для бронирования.`);
};

const handleToggleFavorite = (room) => {
  const index = favorites.value.findIndex(fav => fav.id === room.id);
  if (index === -1) {
    favorites.value.push(room);
  } else {
    favorites.value.splice(index, 1);
  }
};

// 6. Сброс фильтров
const resetFilters = () => {
  searchQuery.value = '';
  selectedRoomType.value = '';
  onlyBreakfast.value = false;
  sortBy.value = 'default';
};

// Загрузка избранного при старте
onMounted(() => {
  const saved = localStorage.getItem('hotel_favorites');
  if (saved) {
    favorites.value = JSON.parse(saved);
  }
});

// Сохранение при изменении массива
watch(favorites, (newFavorites) => {
  localStorage.setItem('hotel_favorites', JSON.stringify(newFavorites));
}, { deep: true });
</script>