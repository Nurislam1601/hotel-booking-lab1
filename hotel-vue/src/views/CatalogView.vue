<template>
  <div>
    <h2 class="main__title">Каталог номеров</h2>

    <FilterBar 
      v-model:search="searchQuery"
      v-model:roomType="selectedRoomType"
      v-model:hasBreakfast="onlyBreakfast"
      v-model:sortBy="sortBy"
    />

    <ItemList 
      v-if="filteredRooms.length > 0" 
      :items="filteredRooms" 
      :bookedIds="bookedIds"
      @book-room="handleBookRoom"
    />
    
    <div v-else class="empty-state" style="text-align: center; padding: 40px;">
      <p style="font-size: 20px; margin-bottom: 20px;">По вашему запросу ничего не найдено.</p>
      <button class="button button--primary" @click="resetFilters">Сбросить фильтры</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useCatalogStore } from '../stores/catalog';
import { useReservationStore } from '../stores/reservation';
import FilterBar from '../components/FilterBar.vue';
import ItemList from '../components/ItemList.vue';

// 1. Хранилища
const catalogStore = useCatalogStore();
const reservationStore = useReservationStore();

// 2. Фильтры
const searchQuery = ref('');
const selectedRoomType = ref('');
const onlyBreakfast = ref(false);
const sortBy = ref('default');

// 3. Фильтрация
const filteredRooms = computed(() => {
  let result = catalogStore.hotels;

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

// 4. Вычисляем ID забронированных отелей
const bookedIds = computed(() => {
  return reservationStore.bookings.map(b => b.hotel.id);
});

// 5. Обработчик брони
const handleBookRoom = (room) => {
  reservationStore.addReservation(room, room.price);
  alert(`Номер "${room.hotelName}" добавлен в брони!`);
};

// 6. Сброс фильтров
const resetFilters = () => {
  searchQuery.value = '';
  selectedRoomType.value = '';
  onlyBreakfast.value = false;
  sortBy.value = 'default';
};
</script>