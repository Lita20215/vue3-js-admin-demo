<template>
    <el-switch v-model="isChecked" @change="handleChange" :active-text="activeText" :inactive-text="inactiveText" />
  </template>
   
  <script setup>
  import { ref } from 'vue';
  const props = defineProps({
    modelValue: {
      type: Boolean,
      default: false,
    },
    activeText: {
      type: String,
      default: '',
    },
    inactiveText: {
      type: String,
      default: '',
    },
  });
   
  const isChecked = ref(props.modelValue);
  const emit = defineEmits(['update:modelValue', 'change']);
   
  const handleChange = (value) => {
    isChecked.value = value; // Update internal state
    emit('update:modelValue', value); // Emit event with new value to parent component
    emit('change', value); // Emit change event for other listeners in parent component if needed
  };
  </script>