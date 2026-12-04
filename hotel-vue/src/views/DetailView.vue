<template>
  <div class="detail-page" v-if="hotel">
    <h2 class="main__title">{{ hotel.hotelName }} — {{ hotel.roomType }}</h2>

    <div class="detail-content">
      <!-- Фотогалерея (заглушка) -->
      <div class="detail-gallery">
        <img src="/images/lux.jpg" :alt="hotel.roomType" class="detail-image" />
        <img src="/images/lux-1.jpg" :alt="hotel.roomType" class="detail-image" />
        <img src="/images/lux-2.jpg" :alt="hotel.roomType" class="detail-image" />
      </div>

      <!-- Информация об отеле -->
      <div class="detail-info">
        <p class="detail-price">{{ hotel.price }} ₽ / ночь</p>
        <p class="detail-rating">Рейтинг: {{ hotel.rating }}</p>
        <p class="detail-breakfast">
          {{ hotel.hasBreakfast ? 'Завтрак включён' : 'Без завтрака' }}
        </p>
        <p class="detail-description">{{ hotel.description }}</p>

        <!-- Блок бронирования -->
        <div class="booking-block">
          <h3>Забронировать</h3>
          <div class="booking-dates">
            <label>
              Заезд:
              <input type="date" v-model="checkIn" />
            </label>
            <label>
              Выезд:
              <input type="date" v-model="checkOut" />
            </label>
          </div>
          <p>Количество ночей: {{ nightsCount }}</p>
          <p>Итого: {{ totalPrice }} ₽</p>
          
          <BaseButton type="primary" @click="bookRoom" style="width: 100%;">
            Забронировать
          </BaseButton>
        </div>
      </div>
    </div>
  </div>

  <!-- Если отель не найден -->
  <div v-else class="empty-state" style="text-align: center; padding: 50px;">
    <h2>Отель не найден</h2>
    <p>Возможно, он был удален или вы перешли по неверной ссылке.</p>
    <RouterLink to="/catalog" class="button button--primary" style="margin-top: 20px;">
      Вернуться в каталог
    </RouterLink>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import { useCatalogStore } from '../stores/catalog';
import { useReservationStore } from '../stores/reservation';
import BaseButton from '../components/BaseButton.vue';

const route = useRoute();
const router = useRouter();

const catalogStore = useCatalogStore();
const reservationStore = useReservationStore();

// 1. Извлекаем ID из URL и находим отель через Pinia
const hotel = computed(() => {
  const id = Number(route.params.id);
  return catalogStore.getById(id);
});

// 2. Поля для дат (для расчета стоимости)
const checkIn = ref('');
const checkOut = ref('');

// 3. Расчет количества ночей (computed)
const nightsCount = computed(() => {
  if (!checkIn.value || !checkOut.value) return 0;
  const start = new Date(checkIn.value);
  const end = new Date(checkOut.value);
  const diffTime = Math.abs(end - start);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// 4. Расчет итоговой стоимости
const totalPrice = computed(() => {
  if (!hotel.value) return 0;
  return hotel.value.price * nightsCount.value;
});

// 5. Обработчик бронирования
const bookRoom = () => {
  if (!checkIn.value || !checkOut.value) {
    alert("Пожалуйста, выберите даты заезда и выезда!");
    return;
  }
  
  // Сохраняем параметры поиска в Pinia
  reservationStore.setSearchParams({
    checkIn: checkIn.value,
    checkOut: checkOut.value,
    guests: 2
  });

  // Добавляем бронь
  reservationStore.addReservation(hotel.value, totalPrice.value);
  
  alert(`Номер "${hotel.value.hotelName}" забронирован на ${nightsCount.value} ночей! Итого: ${totalPrice.value} ₽`);
  
  // Перенаправляем в коллекцию броней
  router.push('/collection');
};
</script>

<style scoped>
.detail-gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 20px;
}
.detail-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
}
.booking-dates {
  display: flex;
  gap: 20px;
  margin-bottom: 15px;
}
</style>