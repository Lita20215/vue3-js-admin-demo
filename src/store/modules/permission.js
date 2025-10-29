import router, { constantRoutes } from '@/router'
import Layout from '@/layout/index'
import useUserStore from './user.js'
import { rolegetall } from "@/api/system/power";
// 匹配views里面所有的.vue文件
const modules = import.meta.glob("../../views/**/*.vue");
const usePermissionStore = defineStore('permission', {
  state: () => ({
    hasRefresh: true,
    routes: [],
    addRoutes: [],
    defaultRoutes: [],
    topbarRouters: [],
    sidebarRouters: [],
    topMenuActiveNumber: 0,
    topMenuActive: sessionStorage.getItem('topMenuActive') ? sessionStorage.getItem('topMenuActive') : 'insure',
  }),
  actions: {
    setRoutes(routes) {
      this.addRoutes = routes
      this.routes = constantRoutes.concat(routes)
    },
    setDefaultRoutes(routes) {
      this.defaultRoutes = constantRoutes.concat(routes)
    },
    setTopbarRoutes(routes) {
      this.topbarRouters = routes
    },
    setSidebarRouters(routes) {
      this.sidebarRouters = routes
    },
    setTopMenuActive(name) {
      this.topMenuActive = name
      sessionStorage.setItem('topMenuActive', name)
    },
    async generateRoutes() {
      // let data = useUserStore().menuList
      this.hasRefresh = false
      const roleId = JSON.parse(localStorage.getItem('user')).roldId
      // console.log(roleId,'roleId');
      return new Promise((resolve, reject) => {
        if (roleId) {
          rolegetall({}).then((res) => {
            let routes = [];
            let arr = res.data.filter(res => res.role.id === roleId)
            routes = generaMenu(routes, arr[0].menu);
            this.setRoutes(routes)
            if (routes && routes.length) {
              this.setTopMenuActive(sessionStorage.getItem('topMenuActive') || routes[0].name)
              const index = routes.findIndex(route => route.name === this.topMenuActive);
              this.setSidebarRouters([routes[index]])
            }
            resolve(routes);
          });
        } else {
          this.$router.push(`/login`)
        }
      })
    },
  },
})
const generaMenu =  (routes, data, parentPath = '') =>{
  data.forEach((item) => {
    if (item.hasMenuAccess) {
      if (
        item.categoryLevel == '1' ||
        item.categoryLevel == '2' ||
        item.categoryLevel == '3'
      ) {
    const fullPath = parentPath ? `${parentPath}/${item.url}` : item.url
        const menu = {
          path:item.categoryLevel == "1"
              ? "/" + item.url
              : item.url,
          name: item.url,
          component:
            item.categoryLevel == '1' 
              ? Layout
              : loadView(`${fullPath}/index`),
          hidden: item.hidden,
          children: [],
          meta: {
            keepAlive: true,  // 明确标记需要缓存
            icon: item.icon,
            title: item.menuName,
            level: item.categoryLevel,
            alwaysShow: item.categoryLevel == '1' ? true : false,
          },
        }
        if (item.children && item.children.length > 0) {
          generaMenu(menu.children, item.children, fullPath)
        }
        routes.push(menu)
      }
    }
  })
  return routes
}

export const loadView = (view) => {
  let res;
  for (const path in modules) {
    const dir = path.split("views/")[1].split(".vue")[0];
    // 将路径转换为数组以便逐级匹配
    const pathArray = dir.split('/');
    const viewArray = view.split('/');
    const viewArray2 = viewArray.filter(item => item.trim() !== ''); 
    if (pathArray.length === viewArray2.length && pathArray.every((part, index) => part === viewArray2[index])) {
      res = () => modules[path]();
      break; // 找到匹配项后退出循环
    }
  }
  return res;
};
export default usePermissionStore
