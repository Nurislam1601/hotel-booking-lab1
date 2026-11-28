<template>
  <article class="card" :data-id="id">
    <div class="card__image-wrapper">
      <img class="card__image" src="/images/lux.jpg" :alt="roomType" />
      <RatingBadge :rating="rating" />
    </div>
    <div class="card__body">
      <h3 class="card__title">{{ hotelName }} — {{ roomType }}</h3>
      <p class="card__text">{{ hasBreakfast ? 'Завтрак включён' : 'Без завтрака' }}</p>
      <p class="card__price">{{ pricePerNight }} ₽ / ночь</p>
      <BaseButton type="primary">Забронировать</BaseButton>
    </div>
  </article>
</template>

<script setup>
import RatingBadge from './RatingBadge.vue';
import BaseButton from './BaseButton.vue';

defineProps({
  id: { type: Number, required: true },
  hotelName: { type: String, required: true },
  roomType: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  rating: { type: Number, required: true },
  hasBreakfast: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true }
});
</script>