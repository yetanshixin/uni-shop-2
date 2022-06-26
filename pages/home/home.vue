<template>
  <view>
    <!-- 搜索组件 -->
    <view class="search-box">
      <my-search @click="gotoSearch()"></my-search>
    </view>
    <!-- 轮播图 -->
    <swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
      <swiper-item v-for="item in swiperList" :key="item.goods_id">
        <navigator class="swiper-item" :url="`/subpkg/goods_detail/goods_detail?goods_id=${item.goods_id}`">
          <image :src="item.image_src" mode=""></image>
        </navigator>
      </swiper-item>
    </swiper>
    <!-- 导航 -->
    <view class="nav-list">
      <view class="nav-item" v-for="(item,i) in navList" :key="i" @click="navClickHandler(item)">
        <image :src="item.image_src" mode=""></image>
      </view>
    </view>
    <!-- 楼层 -->
    <view class="floor-list">
      <view class="floor-item" v-for="(item,i) in floorList" :key="i">
        <!-- 标题 -->
        <image :src="item.floor_title.image_src" mode="" class="floor-title"></image>
        <!-- 图片 -->
        <view class="floor-img-box">
          <navigator class="left-img-box" :url="item.product_list[0].url">
            <image :src="item.product_list[0].image_src" :style="{width:item.product_list[0].image_width+'rpx'}"
              mode="widthFix"></image>
          </navigator>
          <view class="right-img-box">
            <navigator class="right-img-item" v-for="(item2,i2) in item.product_list" :key="i2" v-if="i2!==0"
              :url="item2.url">
              <image :src="item2.image_src" mode="widthFix" :style="{width:item2.image_width+'rpx'}"></image>
            </navigator>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
  import badgeMix from '@/mixins/tabbar-badge.js'
  export default {
    mixins: [badgeMix], // 延续引入组件的定义域至当前页面
    data() {
      return {
        // 轮播图
        swiperList: [],
        // 分类导航
        navList: [],
        // 楼层
        floorList: []
      };
    },
    onLoad() {
      // 获取轮播图
      this.getSwiperList(),
        // 获取导航
        this.getNavList(),
        // 获取楼层
        this.getFloorList()
    },
    methods: {
      async getSwiperList() {
        const {
          data
        } = await uni.$http.get('/api/public/v1/home/swiperdata')
        // 请求失败
        if (data.meta.status !== 200) return uni.$showMsg()
        // 成功
        this.swiperList = data.message
      },
      async getNavList() {
        const {
          data
        } = await uni.$http.get('/api/public/v1/home/catitems')
        // 请求失败
        if (data.meta.status !== 200) return uni.$showMsg()
        // 成功
        this.navList = data.message
      },
      navClickHandler(item) {
        if (item.name === "分类") {
          uni.switchTab({
            url: '/pages/cate/cate'
          })
        }
      },
      async getFloorList() {
        const {
          data
        } = await uni.$http.get('/api/public/v1/home/floordata')
        // 请求失败
        if (data.meta.status !== 200) return uni.$showMsg()
        // 成功 
        //给每张图添加添加url属性
        data.message.forEach(floor => {
          floor.product_list.forEach(prod => {
            prod.url = '/subpkg/goods_list/goods_list?' + prod.navigator_url.split('?')[1]
          })
        })
        this.floorList = data.message
      },
      // 点击搜索
      gotoSearch() {
        uni.navigateTo({
          url: '/subpkg/search/search'
        })
      }
    }
  }
</script>

<style lang="scss">
  // 搜索
  .search-box {
    position: sticky;
    top: 0;
    z-index: 999;
  }

  // 轮播图
  swiper {
    height: 330rpx;

    .swiper-item,
    image {
      width: 100%;
      height: 100%;
    }
  }

  // 导航
  .nav-list {
    display: flex;
    justify-content: space-around;
    margin: 30rpx 0;

    image {
      width: 128rpx;
      height: 140rpx;
    }
  }

  // 楼层
  .floor-list {
    .floor-item {
      .floor-title {
        width: 100%;
        height: 60rpx;
      }

      .floor-img-box {
        display: flex;
        padding-left: 10rpx;

        .right-img-box {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-around
        }
      }
    }
  }
</style>
