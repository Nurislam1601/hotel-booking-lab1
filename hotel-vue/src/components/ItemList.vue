<template>
  <section class="catalog">
    <HotelRoomCard 
      v-for="room in items" 
      :key="room.id"
      :id="room.id"
      :hotelName="room.hotelName"
      :roomType="room.roomType"
      :pricePerNight="room.price"
      :rating="room.rating"
      :hasBreakfast="room.hasBreakfast"
      :isBooked="bookedIds.includes(room.id)"
      @book-room="$emit('book-room', room)"
      @toggle-favorite="$emit('toggle-favorite', room)"
    />
  </section>
</template>

<script setup>
import HotelRoomCard from './HotelRoomCard.vue';

defineProps({
  items: { type: Array, required: true },
  bookedIds: { type: Array, default: () => [] }
});

defineEmits(['book-room', 'toggle-favorite']);
</script>