<template>
    <div class="topmenu-content">
        <!-- <el-radio-group :default-active="menuActiveButton" v-model="menuActiveButton" @change="clickMenuChange">
            <el-radio-button :label="route.name" v-for="(route, index) in addRoutes">{{ route.meta.title
                }}</el-radio-button>
        </el-radio-group> -->
        <el-scrollbar wrap-class="scrollbar-wrapper">
            <el-menu
            :default-active="menuActiveButton"
            :background-color="getMenuBackground"
            :text-color="getMenuTextColor"
            :unique-opened="true"
            :active-text-color="theme"
            :collapse-transition="false"
            mode="horizontal"
            >
            <el-menu-item :index="route.name" v-for="(route, index) in addRoutes"
            :key="route.path + index" @click="clickMenuChange(route.name)">{{ route.meta.title }}</el-menu-item>
            </el-menu>
        </el-scrollbar>
    </div>
</template>

<script setup>
import variables from '@/assets/styles/variables.module.scss'
import useSettingsStore from '@/store/modules/settings'
import usePermissionStore from '@/store/modules/permission'
const route = useRoute();
const permissionStore = usePermissionStore()
const settingsStore = useSettingsStore()
const sideTheme = computed(() => settingsStore.sideTheme);
const theme = computed(() => settingsStore.theme);
const topMenuActive = computed(() => permissionStore.topMenuActive);
const addRoutes = computed(() => permissionStore.addRoutes);
// console.log(addRoutes.value, 'routes--top');

let menuActiveButton = ref(topMenuActive.value);
const clickMenuChange = (val) => {
    console.log(val,'val');
    
    // 获取索引值
    const selectedIndex = addRoutes.value.findIndex(route => route.name === val);
    menuActiveButton.value = val;
    permissionStore.setTopMenuActive(val);
    // console.log(addRoutes.value[selectedIndex], 'addRoutes.valuie');
    permissionStore.setSidebarRouters([addRoutes.value[selectedIndex]]);
}
// 获取菜单背景色
const getMenuBackground = computed(() => {
  if (settingsStore.isDark) {
    return 'var(--sidebar-bg)';
  }
  return sideTheme.value === 'theme-dark' ? variables.menuBg : variables.menuLightBg;
});

// 获取菜单文字颜色
const getMenuTextColor = computed(() => {
  if (settingsStore.isDark) {
    return 'var(--sidebar-text)';
  }
  return sideTheme.value === 'theme-dark' ? variables.menuText : variables.menuLightText;
});
</script>

<style lang="scss" scoped>
.topmenu-content {
    background-color: v-bind(getMenuBackground);
    .scrollbar-wrapper {
        background-color: v-bind(getMenuBackground);
    }

    .el-radio-group {
        .el-radio-button {
            // margin-right: 20px;
        }
        :deep(.el-radio-button__inner) {
            border: var(--el-border) !important;
            border-radius: var(--el-border-radius-base) !important;
            // 添加这一行确保所有边框都显示
            border-left-width: 1px !important;
        }

        // 特别处理选中状态
        :deep(.el-radio-button.is-active .el-radio-button__inner) {
            border: 1px solid var(--el-color-primary) !important;
        }
    }

    .el-menu{
        :deep(.el-menu-item) {
            color: v-bind(getMenuTextColor);
            &:hover {
                color: v-bind(theme) !important;
                // background-color: #fff !important;
            }
            &.is-active {
                // line-height: 50px;
                // border-radius: 10px;
                color: v-bind(theme) !important;
                background-color: var(--menu-hover, rgba(0, 0, 0, 0.06)) !important;
            }
        }
    }
}
</style>
<style lang="scss">
/* 注意：这里不能使用 scoped，因为 popup-container 是挂载在 body 下的 */
.el-menu--popup-container {
  .el-menu {
    .el-menu-item {
        color: var(getMenuTextColor);
            &:hover {
                color: var(--el-color-primary) !important;
                background-color: #fff !important;
            }
            &.is-active {
                color: var(theme) !important;
                background-color: var(--menu-hover, rgba(0, 0, 0, 0.06)) !important;
            }
    }
}
}
</style>