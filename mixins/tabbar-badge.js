import {
  mapGetters
} from 'vuex'
export default {
  computed: {
    ...mapGetters('m_cart', ['total'])
  },
  watch: {
    total: {
      handler(newVal) {
        this.setBadge()
      },
      immediate: true
    }
  },
  methods: {
    // 生成购物车的小圆点
    setBadge() {
      uni.setTabBarBadge({
        index: 2,
        text: this.total + '' // 转换字符串
      })
    }
  }
}
