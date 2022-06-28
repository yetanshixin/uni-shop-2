export default {
  namespaced: true,
  state: () => ({
    // 收货地址
    address: JSON.parse(uni.getStorageSync('address') || '{}'),
    token: uni.getStorageSync('token') || '',
    // 用户信息
    userinfo: JSON.parse(uni.getStorageSync('userinfo') || '{}'),
    // 重定向
    redirectInfo: null
  }),
  mutations: {
    // 改变收货地址
    updateAddress(state, address) {
      state.address = address
      this.commit('m_user/saveAddressToStorage')
    },
    // 地址持久化
    saveAddressToStorage(state) {
      uni.setStorageSync('address', JSON.stringify(state.address))
    },
    // 更新用户信息
    updateUserInfo(state, userinfo) {
      state.userinfo = userinfo
      this.commit('m_user/saveUserInfoToStorage')
    },
    // 用户信息持久化
    saveUserInfoToStorage(state) {
      uni.setStorageSync('userinfo', JSON.stringify(state.userinfo))
    },
    // 更新token
    updateToken(state, token) {
      state.token = token
      this.commit('m_user/saveTokenToStorge')
    },
    // token持久化
    saveTokenToStorge(state) {
      uni.setStorageSync('token', state.token)
    },
    // 设置重定向
    updateRedirectInfo(state, info) {
      state.redirectInfo = info
    }
  },
  getters: {
    // 详细地址
    addstr(state) {
      if (Object.keys(state.address).length === 0) return ''
      return state.address.provinceName + state.address.cityName + state.address.countyName + state.address.detailInfo
    }
  }
}
