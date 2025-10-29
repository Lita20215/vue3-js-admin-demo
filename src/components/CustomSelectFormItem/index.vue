<template>
  <el-form-item :label="label" :prop="prop" v-if="showFormItem">
    <el-select
      v-model="selectedValue"
      :placeholder="placeholder"
      :clearable="clearable"
      :multiple="multiple"
      :reserve-keyword="reserveKeyword"
      :filterable="filterable"
      :disabled="disabled"
      :collapse-tags="collapseTags"
      :style="{ width: width }"
      @change="handleChange"
    >
      <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
  </el-form-item>
  <div v-if="!showFormItem">
    <el-select
      v-model="selectedValue"
      :placeholder="placeholder"
      :clearable="clearable"
      :multiple="multiple"
      :disabled="disabled"
      :reserve-keyword="reserveKeyword"
      :filterable="filterable"
      :collapse-tags="collapseTags"
      :style="{ width: width }"
      @change="handleChange"
    >
      <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
  </div>
</template>

<script setup>
import { defineProps, ref, watch } from "vue";

const props = defineProps({
  label: String,
  prop: String,
  placeholder: String,
  options: {
    type: Array,
    required: true,
  },

  showFormItem: {
    type: Boolean,
    default: true,
  },
  modelValue: [String, Number, Array],
  clearable: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  multiple: {
    type: Boolean,
    default: false,
  },
  reserveKeyword: {
    type: Boolean,
    default: true,
  },
  filterable: {
    type: Boolean,
    default: true,
  },
  collapseTags: {
    type: Boolean,
    default: true,
  },
  width: {
    type: String,
    default: "240px",
  },
});

const emit = defineEmits(["update:modelValue", "change"]);

const selectedValue = ref(props.modelValue);
// ✅ 监听外部 modelValue 变化，更新组件内部值
watch(
  () => props.modelValue,
  (newVal) => {
    selectedValue.value = newVal;
  }
);

watch(selectedValue, (newVal) => {
  emit("update:modelValue", newVal);
});
const handleChange = (value) => {
  emit("change", value); // 透传 change 事件
};
</script>
