<template>
  <div>
    <h2 class="main__title">Оформление заказа</h2>

    <form @submit.prevent="submitForm" class="form">
      <div class="form__group">
        <label>Ваше имя:</label>
        <input type="text" v-model.trim="name" required class="form__input" />
      </div>
      <div class="form__group">
        <label>Email:</label>
        <input type="email" v-model.trim="email" required class="form__input" />
      </div>
      <div class="form__group">
        <label>Телефон:</label>
        <input type="tel" v-model.trim="phone" required class="form__input" />
      </div>

      <button type="submit" class="button button--primary" style="margin-top: 20px;">
        Подтвердить бронирование
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const name = ref('');
const email = ref('');
const phone = ref('');

const submitForm = () => {
  alert('Бронирование успешно оформлено!');
  // Программное перенаправление на главную
  router.push('/');
};
</script>