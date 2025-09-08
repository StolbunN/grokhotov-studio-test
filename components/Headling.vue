<script setup lang="ts">
import { computed } from "vue";

interface HeadlingProps {
  tag: "h1" | "h2" | "h3";
  className?: string 
}

const props = defineProps<HeadlingProps>();


const computedClass = computed(() => {
  const baseClass = `headling-${props.tag}`;
  return [baseClass, props.className].filter(Boolean).join(" ");
});
</script>

<template>
  <component 
    :is="tag"
    :class="computedClass"
  >
    <slot/>
  </component>
</template>

<style scoped>
  .headling-h1 {
    font-weight: 700;
    font-size: 44px;
    line-height: 121%;
  }

  .headling-h2 {
    font-weight: 600;
    font-size: 30px;
    line-height: 121%;
  }

  .headling-h3 {
    font-weight: 600;
    font-size: 16px;
    line-height: 145%;
  }
</style>