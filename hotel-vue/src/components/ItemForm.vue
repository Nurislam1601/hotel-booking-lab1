<template>
  <div class="form-container">
    <h3>Рассчитать стоимость проживания</h3>
    
    <form @submit.prevent="submitForm" class="form">
      <!-- Выбор отеля (v-model) -->
      <div class="form__group">
        <label>Выберите отель:</label>
        <select v-model="selectedRoomId" class="form__input">
          <option value="" disabled>-- Выберите номер --</option>
          <option v-for="room in rooms" :key="room.id" :value="room.id">
            {{ room.hotelName }} — {{ room.roomType }} ({{ room.price }} ₽)
          </option>
        </select>
      </div>

      <!-- Количество ночей (v-model.number) -->
      <div class="form__group">
        <label>Количество ночей:</label>
        <input type="number" v-model.number="nights" min="1" class="form__input" />
        <span v-if="errors.nights" class="error">{{ errors.nights }}</span>
      </div>

      <!-- Количество гостей (v-model.number) -->
      <div class="form__group">
        <label>Количество гостей:</label>
        <input type="number" v-model.number="guests" min="1" class="form__input" />
        <span v-if="errors.guests" class="error">{{ errors.guests }}</span>
      </div>

      <button type="submit" class="button button--primary" :disabled="!isValid">
        Забронировать
      </button>
    </form>

    <!-- Итоговая стоимость (computed) -->
    <div class="total-price" v-if="totalPrice > 0">
      <h4>Итоговая стоимость: {{ totalPrice }} ₽</h4>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';

// Принимаем массив отелей от родителя
const props = defineProps({
  rooms: { type: Array, required: true }
});

// Реактивные поля формы
const selectedRoomId = ref('');
const nights = ref(1);
const guests = ref(1);

// Объект для ошибок валидации
const errors = reactive({
  nights: '',
  guests: ''
});

// Валидация формы
const validateForm = () => {
  errors.nights = nights.value < 1 ? 'Минимум 1 ночь' : '';
  errors.guests = guests.value < 1 ? 'Минимум 1 гость' : '';
  return !errors.nights && !errors.guests;
};

// Вычисляемое свойство для расчета итоговой стоимости
const totalPrice = computed(() => {
  if (!selectedRoomId.value) return 0;
  
  const room = props.rooms.find(r => r.id === selectedRoomId.value);
  if (!room) return 0;
  
  // Логика расчета: цена за ночь * количество ночей * (гости не влияют на цену в этом примере)
  return room.price * nights.value;
});

// Доступность кнопки (валидна ли форма и выбран ли отель)
const isValid = computed(() => {
  return selectedRoomId.value && nights.value >= 1 && guests.value >= 1;
});

// Обработчик отправки формы
const submitForm = () => {
  if (!validateForm()) return;
  alert(`Бронирование оформлено!\nОтель: ${props.rooms.find(r => r.id === selectedRoomId.value).hotelName}\nНочей: ${nights.value}\nГостей: ${guests.value}\nИтого: ${totalPrice.value} ₽`);
};
</script>

<style scoped>
.form-container {
  margin-top: 40px;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  border: 1px solid #d4dde6;
}
.form__group {
  margin-bottom: 15px;
}
.form__input {
  display: block;
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.error {
  color: red;
  font-size: 12px;
}
.total-price {
  margin-top: 20px;
  padding: 10px;
  background: #e0e8f0;
  border-radius: 4px;
  text-align: center;
}
</style>