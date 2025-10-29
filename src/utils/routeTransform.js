import Layout from '@/layout/index.vue'
import ParentView from '@/components/ParentView.vue'

// 匹配views目录下所有.vue文件
const modules = import.meta.glob('../../views/**/*.vue')

/**
 * 转换后端路由数据为Vue Router格式
 */
export function transformRoutes(routes) {
  if (!routes || !Array.isArray(routes)) return []
  
  return routes.map(route => {
    const { component, children, ...rest } = route
    
    // 创建路由对象
    const routeObj = {
      ...rest,
      // 处理组件
      component: resolveComponent(component),
      // 递归处理子路由
      children: children ? transformRoutes(children) : []
    }
    
    return routeObj
  })
}

/**
 * 解析组件路径
 */
function resolveComponent(component) {
  // 处理特殊组件
  if (component === 'Layout') return Layout
  if (component === 'ParentView') return ParentView
  
  // 动态导入组件
  try {
    return modules[`../../views/${component}.vue`] || (() => import('@/views/error/404.vue'))
  } catch (error) {
    console.error('加载组件失败:', component, error)
    return () => import('@/views/error/404.vue')
  }
}  