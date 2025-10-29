import { defineStore } from 'pinia'
import { login, logout, getInfo } from '@/api/login'
import { getToken, setToken, removeToken } from '@/utils/auth'
const useUserStore = defineStore('user', {
  persist: true,
  state: () => ({
    token: getToken(),
    id: '',
    name: '',
    avatar: '',
    info: {},
    roldId: '',
    roles: [],
    permissions: [],
    menuList: []
  }),
  actions: {
    // 登录
    login(userInfo) {
      const name = userInfo.name.trim()
      const password = userInfo.password
      const verification = userInfo.verification
      const phone = userInfo.phone
      return new Promise((resolve, reject) => {
        login(name, password, verification, phone)
          .then((res) => {
            let { accessToken, info, menus} = res.data
            setToken(accessToken)
            this.token = accessToken
            this.roldId = info.roleId
            this.info = info
            this.menuList = menus
            resolve()
          })
          .catch((error) => {
            reject(error)
          })
      })
    },
    // 退出系统
    logOut() {
      return new Promise((resolve, reject) => {
        this.token = ''
            this.roles = []
            this.permissions = []
            this.menuList = []
            removeToken()
            resolve()
      })
    },
  },
})

export default useUserStore
