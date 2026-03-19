import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))

  const login = (loginForm) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockToken = 'mock-token-' + Date.now()
        const mockUserInfo = {
          id: 1,
          username: loginForm.username,
          nickname: loginForm.username,
          avatar: '',
          roles: ['admin']
        }

        token.value = mockToken
        userInfo.value = mockUserInfo

        localStorage.setItem('token', mockToken)
        localStorage.setItem('userInfo', JSON.stringify(mockUserInfo))

        resolve({ token: mockToken, userInfo: mockUserInfo })
      }, 500)
    })
  }

  const logout = () => {
    token.value = ''
    userInfo.value = {}
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }

  const isLoggedIn = () => {
    return !!token.value
  }

  return {
    token,
    userInfo,
    login,
    logout,
    isLoggedIn
  }
})
