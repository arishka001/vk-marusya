<script setup lang="ts">
withDefaults(
  defineProps<{
    color?: string;
    width?: string;
    height?: string;
  }>(),
  { color: "white", width: "12", height: "18" }
);
</script>

<template>
  <svg
    :width="width"
    :height="height"
    viewBox="0 0 12 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4.43819 9.00093L11.0379 15.6005L9.15233 17.4861L0.666992 9.00093L9.15233 0.515625L11.0379 2.40124L4.43819 9.00093Z"
      :fill="color"
    />
  </svg>
</template>
