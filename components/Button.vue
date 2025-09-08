<script setup lang="ts">
interface ButtonProps {
  className?: string;
  appearance?: "primary" | "white";
}

const props = defineProps<ButtonProps>();

const appearanceClass = computed(() => {
  if(props.appearance === "white") {
    return ["white", props.className].filter(Boolean).join(" ");
  } else {
    return ["primary", props.className].filter(Boolean).join(" ");
  }
});
</script>

<template>
  <button class="button" :class="appearanceClass">
    <slot/>
  </button>
</template>

<style scoped>
  .button {
    border: none;
    font-weight: 600;
    border-radius: 4px;
    padding: 14px 40px;
    transition: all 0.3s;
  }

  .primary {
    background: var(--primary);
    color: var(--white);
  }

  .primary:hover {
    background: #007fd9;
  }

  .white {
    border: 1px solid var(--primary);
    background: var(--white);
    color: var(--primary);
  }
</style>