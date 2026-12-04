import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useCatalogStore = defineStore('catalog', () => {
  // 1. STATE — данные
  const hotels = ref([
    { id: 1, hotelName: "Горный воздух", roomType: "Стандарт", price: 3500, rating: 8.7, hasBreakfast: true, description: "Уютный номер с видом на двор." },
    { id: 2, hotelName: "Горный воздух", roomType: "Комфорт", price: 5200, rating: 9.0, hasBreakfast: true, description: "Просторный номер с рабочим столом." },
    { id: 3, hotelName: "Горный воздух", roomType: "Люкс", price: 9800, rating: 9.5, hasBreakfast: true, description: "Панорамные окна и джакузи." },
    { id: 4, hotelName: "Альпийская сказка", roomType: "Стандарт", price: 4000, rating: 8.5, hasBreakfast: false, description: "Бюджетный вариант." },
    { id: 5, hotelName: "Альпийская сказка", roomType: "Полулюкс", price: 7000, rating: 9.2, hasBreakfast: true, description: "Отличный вид на горы." },
    { id: 6, hotelName: "Снежная вершина", roomType: "Эконом", price: 2500, rating: 7.8, hasBreakfast: false, description: "Самый доступный номер." },
    { id: 7, hotelName: "Снежная вершина", roomType: "Стандарт", price: 3800, rating: 8.2, hasBreakfast: true, description: "Комфортный номер." },
    { id: 8, hotelName: "Пик Отель", roomType: "Бизнес", price: 8500, rating: 9.1, hasBreakfast: true, description: "Для деловых поездок." },
    { id: 9, hotelName: "Пик Отель", roomType: "Люкс", price: 12000, rating: 9.8, hasBreakfast: true, description: "Президентский люкс." },
    { id: 10, hotelName: "Лесная гавань", roomType: "Стандарт", price: 3000, rating: 8.0, hasBreakfast: false, description: "Тихое место у леса." },
    { id: 11, hotelName: "Лесная гавань", roomType: "Семейный", price: 6000, rating: 8.9, hasBreakfast: true, description: "Идеально для семей с детьми." },
    { id: 12, hotelName: "Озерный край", roomType: "Стандарт", price: 3200, rating: 8.4, hasBreakfast: true, description: "Вид на озеро." },
    { id: 13, hotelName: "Озерный край", roomType: "Люкс", price: 10500, rating: 9.4, hasBreakfast: true, description: "Люкс с видом на озеро." },
    { id: 14, hotelName: "Тихий уголок", roomType: "Эконом", price: 2000, rating: 7.5, hasBreakfast: false, description: "Самый бюджетный вариант." },
    { id: 15, hotelName: "Тихий уголок", roomType: "Комфорт", price: 4500, rating: 9.3, hasBreakfast: true, description: "Уютный номер." }
  ]);

  // 2. GETTERS — вычисляемые свойства (поиск по ID)
  const getById = (id) => {
    // Превращаем в число, так как ID из URL приходит строкой
    return hotels.value.find(hotel => hotel.id === Number(id));
  };

  // 3. ACTIONS — действия
  const loadHotels = () => {
    console.log("Каталог загружен (статически)");
  };

  return { hotels, getById, loadHotels };
});