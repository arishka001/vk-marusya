<script setup lang="ts">
import { reactive, computed } from "vue";

const props = defineProps<{
  modelValue: string;
  id: string;
  placeholder?: string;
  type: string;
  dopClass?: string;
}>();

const state = reactive({
  focused: false,
  hovered: false,
});

const emit = defineEmits(["update:modelValue"]);

function updateValue(e: Event) {
  const target = e.target as HTMLInputElement;
  emit("update:modelValue", target.value);
}

const computedSlotColor = computed(() => {
  if (props.dopClass) {
    return "red";
  } else if (state.focused || state.hovered) {
    return "var(--hover-color)";
  } else return "var(--gray-color)";
});

const computedStyle = computed(() => {
  if (props.dopClass) {
    return {
      border: "1px red solid",
    };
  } else if (state.focused || state.hovered) {
    return {
      border: "1px var(--hover-color) solid",
      outline: "none",
    };
  } else {
    return {
      border: "1px var(--gray-color) solid",
    };
  }
});
</script>

<template>
  <div
    class="block-input-icon"
    @mouseenter="state.hovered = true"
    @mouseleave="state.hovered = false"
    @focusin="state.focused = true"
    @focusout="state.focused = false"
  >
    <input
      :id="id"
      :value="modelValue"
      :placeholder="placeholder"
      :type="type"
      class="input-form"
      :class="dopClass"
      @input="updateValue"
      :style="computedStyle"
    />
    <slot :color="computedSlotColor"></slot>
  </div>
</template>

<style>
.block-input-icon {
  position: relative;
  display: flex;
  outline: none;
}

.input-form {
  width: 100%;
  font-size: 18px;
  color: #000;
  background-color: white;
  border: 1px var(--gray-color) solid;
  border-radius: 8px;
  padding: 16px 52px;
}

.error-border {
  border: 1px solid red;
  outline: none;
}
</style>
