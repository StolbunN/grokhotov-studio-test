<script setup lang="ts">
  interface BreadcrumbsProps {
    className?: string;
  }

  defineProps<BreadcrumbsProps>();
</script>

<template>
  <ul class="breadcrumbs" :class="className">
    <li class="breadcrumbs__item">Главная</li>
    <li class="breadcrumbs__item">Корзина</li>
  </ul>
</template>

<style scoped>
  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 60px;
  }

  .breadcrumbs__item {
    line-height: 150%;
    color: var(--gray);
    cursor: pointer;
  }

  .breadcrumbs__item:first-child {
    color: #33374e;
  }

  .breadcrumbs__item:first-child::after {
    content: url(../public/breadcrumbs-arrow-icon.svg);
    margin-left: 10px;
    cursor: default;
  }

</style>