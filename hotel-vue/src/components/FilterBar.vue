<template>
  <div class="filters">
    <!-- 1. Поиск по названию отеля -->
    <input 
      type="text" 
      class="filters__input" 
      placeholder="Поиск по названию отеля..."
      v-model.trim="searchModel"
    >

    <!-- 2. Выпадающий список типов номеров -->
    <select class="filters__input" v-model="roomTypeModel">
      <option value="">Все типы номеров</option>
      <option value="Стандарт">Стандарт</option>
      <option value="Комфорт">Комфорт</option>
      <option value="Люкс">Люкс</option>
      <option value="Эконом">Эконом</option>
      <option value="Семейный">Семейный</option>
    </select>

    <!-- 3. Чекбокс "Завтрак включен" -->
    <label class="filters__checkbox-label">
      <input type="checkbox" v-model="breakfastModel">
      Завтрак включен
    </label>

    <!-- 4. Сортировка -->
    <select class="filters__input" v-model="sortModel">
      <option value="default">По умолчанию</option>
      <option value="price-asc">Сначала дешевле</option>
      <option value="price-desc">Сначала дороже</option>
      <option value="rating">По рейтингу</option>
    </select>
  </div>
</template>

<script setup>
import { computed } from 'vue';

// Получаем значения от родителя (App.vue) через props
const props = defineProps({
  search: String,
  roomType: String,
  hasBreakfast: Boolean,
  sortBy: String
});

// Определяем события, которые будем отправлять наверх
const emit = defineEmits(['update:search', 'update:roomType', 'update:hasBreakfast', 'update:sortBy']);

// Используем computed для двустороннего связывания (v-model) с родителем
const searchModel = computed({
  get: () => props.search,
  set: (val) => emit('update:search', val)
});

const roomTypeModel = computed({
  get: () => props.roomType,
  set: (val) => emit('update:roomType', val)
});

const breakfastModel = computed({
  get: () => props.hasBreakfast,
  set: (val) => emit('update:hasBreakfast', val)
});

const sortModel = computed({
  get: () => props.sortBy,
  set: (val) => emit('update:sortBy', val)
});
</script>