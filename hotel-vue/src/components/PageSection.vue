<template>
  <section class="section">
    <header class="section__header">
      <slot name="header"></slot>
    </header>
    <div class="section__content">
      <slot></slot>
    </div>
    <footer class="section__footer">
      <slot name="footer"></slot>
    </footer>
  </section>
</template>