<template>
  <span :class="['card__rating', ratingClass]">
    {{ rating }} Отлично
  </span>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  rating: {
    type: Number,
    required: true
  }
});

const ratingClass = computed(() => {
  if (props.rating >= 9) return 'card__rating--excellent';
  if (props.rating >= 7) return 'card__rating--good';
  return 'card__rating--bad';
});
</script>

<style scoped>
.card__rating {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 4px 8px;
  border-radius: 4px;
  color: white;
  font-weight: bold;
  font-size: 14px;
}
.card__rating--excellent { background-color: #2e7d32; }
.card__rating--good { background-color: #f0a500; }
.card__rating--bad { background-color: #d32f2f; }
</style>