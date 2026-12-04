import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useReservationStore = defineStore('reservation', () => {
  // 1. STATE
  const searchParams = ref({
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  const savedBookings = localStorage.getItem('hotel_reservations');
  const bookings = ref(savedBookings ? JSON.parse(savedBookings) : []);

  // 2. GETTERS
  const nightsCount = computed(() => {
    if (!searchParams.value.checkIn || !searchParams.value.checkOut) return 0;
    const start = new Date(searchParams.value.checkIn);
    const end = new Date(searchParams.value.checkOut);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  });

  const totalPrice = (pricePerNight) => {
    return pricePerNight * nightsCount.value;
  };

  const totalBookings = computed(() => bookings.value.length);

  // 3. ACTIONS
  const setSearchParams = (params) => {
    searchParams.value = { ...searchParams.value, ...params };
  };

  const addReservation = (hotel, total) => {
    const newBooking = {
      id: Date.now(),
      hotel: hotel,
      checkIn: searchParams.value.checkIn,
      checkOut: searchParams.value.checkOut,
      guests: searchParams.value.guests,
      nights: nightsCount.value,
      totalPrice: total,
      status: 'Ожидает подтверждения'
    };
    bookings.value.push(newBooking);
  };

  const removeBooking = (id) => {
    bookings.value = bookings.value.filter(b => b.id !== id);
  };

  const clearBookings = () => {
    bookings.value = [];
  };

  const updateBooking = (id, updatedData) => {
    const index = bookings.value.findIndex(b => b.id === id);
    if (index !== -1) {
      bookings.value[index] = { ...bookings.value[index], ...updatedData };
    }
  };

  return {
    searchParams,
    bookings,
    nightsCount,
    totalPrice,
    totalBookings,
    setSearchParams,
    addReservation,
    removeBooking,
    clearBookings,
    updateBooking
  };
});