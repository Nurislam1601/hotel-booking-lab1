<template>
  <article class="card">
    <div class="card__image-wrapper">
      <img class="card__image" src="/images/lux.jpg" :alt="roomType" />
      <RatingBadge :rating="rating" />
    </div>
    <div class="card__body">
      <h3 class="card__title">{{ hotelName }} — {{ roomType }}</h3>
      <p class="card__text">{{ hasBreakfast ? 'Завтрак включён' : 'Без завтрака' }}</p>
      <p class="card__price">{{ pricePerNight }} ₽ / ночь</p>
      
      <div class="card__actions">
        <!-- Кнопка "Забронировать" с проверкой isBooked -->
        <BaseButton 
          type="primary" 
          :disabled="isBooked" 
          @click="$emit('book-room')"
          :style="isBooked ? 'background-color: #9e9e9e; border-color: #9e9e9e; cursor: not-allowed;' : ''"
        >
          {{ isBooked ? 'Забронировано' : 'Забронировать' }}
        </BaseButton>
        
        <RouterLink :to="`/hotel/${id}`" class="card__link" style="display: block; margin-top: 10px;">Подробнее</RouterLink>
        
        <button class="card__fav-btn" @click="$emit('toggle-favorite')" style="margin-top: 10px; background: none; border: none; color: #2a6f97; cursor: pointer; text-decoration: underline;">
          ☆ В избранное
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import RatingBadge from './RatingBadge.vue';
import BaseButton from './BaseButton.vue';
import { RouterLink } from 'vue-router';

defineProps({
  id: { type: Number, required: true },
  hotelName: { type: String, required: true },
  roomType: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, required: true },
  hasBreakfast: { type: Boolean, default: false },
  isBooked: { type: Boolean, default: false } // <--- Новый пропс
});

defineEmits(['book-room', 'toggle-favorite']);
</script>