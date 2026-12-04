<template>
  <div style="text-align: center; padding: 50px;">
    <h1>404 — Страница не найдена</h1>
    <p>Такой страницы не существует.</p>
    <RouterLink to="/" class="button button--primary" style="display: inline-block; margin-top: 20px; text-decoration: none;">
      Вернуться на главную
    </RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>