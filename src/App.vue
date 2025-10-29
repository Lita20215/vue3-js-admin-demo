<template>
  <router-view />
</template>
<script setup>
import useSettingsStore from "@/store/modules/settings";
import { handleThemeStyle } from "@/utils/theme";
// import { loadAllEnums } from "@/utils/enumService";
onMounted(() => {
  nextTick(async () => {
    // 初始化主题样式
    handleThemeStyle(useSettingsStore().theme);
    // getSelect();
    //  await loadAllEnums();
  });
});
</script>
