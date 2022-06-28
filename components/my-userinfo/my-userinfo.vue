<template>
  <view class="my-userinfo-container">
    <!-- 头像 -->
    <view class="top-box">
      <image :src="userinfo.avatarUrl" mode=""></image>
      <view class="nickname">
        {{userinfo.nickName}}
      </view>
    </view>
    <!-- 面板 -->
    <view class="panel-list">
      <!-- 收藏关注 -->
      <view class="panel">
        <view class="panel-item">
          <text>{{}}3</text>
          <text>收藏的店铺</text>
        </view>
        <view class="panel-item">
          <text>{{}}3</text>
          <text>收藏的商品</text>
        </view>
        <view class="panel-item">
          <text>{{}}1</text>
          <text>关注的商品</text>
        </view>
        <view class="panel-item">
          <text>{{}}2</text>
          <text>足迹</text>
        </view>
      </view>
      <!-- 订单 -->
      <view class="order">
        <view class="order-title">
          我的订单
        </view>
        <view class="panel">
          <view class="panel-item">
            <image src="/static/my-icons/icon1.png" mode=""></image>
            <text>待付款</text>
          </view>
          <view class="panel-item">
            <image src="/static/my-icons/icon2.png" mode=""></image>
            <text>待收货</text>
          </view>
          <view class="panel-item">
            <image src="/static/my-icons/icon3.png" mode=""></image>
            <text>退款/退货</text>
          </view>
          <view class="panel-item">
            <image src="/static/my-icons/icon4.png" mode=""></image>
            <text>全部订单</text>
          </view>
        </view>
      </view>
      <!-- 地址客服退出 -->
      <view class="box">
        <view class="box-list-item">
          <text>收货地址</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>
        <view class="box-list-item">
          <text>联系客服</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>
        <view class="box-list-item" @click="logout">
          <text>退出登录</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>
      </view>
    </view>
  </view>
  </view>
</template>

<script>
  import {
    mapState,
    mapMutations
  } from 'vuex'
  export default {
    name: "my-userinfo",
    data() {
      return {

      };
    },
    methods: {
      ...mapMutations('m_user', ['updateAddress', 'updateUserInfo', 'updateToken']),
      // 点击退出
      async logout() {
        const [err, succ] = await uni.showModal({
          title: '提示',
          content: '确定退出？'
        }).catch(err => err)
        // 退出
        if (succ && succ.confirm) {
          this.updateAddress({})
          this.updateUserInfo({})
          this.updateToken('')
        }
      }
    },
    computed: {
      ...mapState('m_user', ['userinfo'])
    }
  }
</script>

<style lang="scss">
  .order-title {
    line-height: 45px;
    padding-left: 10px;
    font-size: 15px;
    border-bottom: 1px solid #f4f4f4;
    background-color: white;
  }

  .my-userinfo-container {
    height: 100%;
    background-color: #f4f4f4;

    .top-box {
      height: 400rpx;
      background-color: #c00000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;

      image {
        width: 90px;
        height: 90px;
        border-radius: 45px;
        border: 2px solid #fff;
        box-shadow: 0 1px 5px black;
      }

      .nickname {
        font-size: 16px;
        color: #fff;
        font-weight: bold;
        margin-top: 10px;
      }
    }

    .panel-list {
      padding: 0 10px;
      position: relative;
      top: -10px;

      .panel {
        background-color: white;
        border-radius: 3px;
        margin-bottom: 8px;
        display: flex;
        justify-content: space-around;

        .panel-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-around;
          padding: 10px 0;
          font-size: 13px;

          image {
            width: 35px;
            height: 35px;
          }
        }
      }

      .box {
        background-color: white;

        .box-list-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 15px;
          padding: 0 10px;
          line-height: 45px;
        }
      }
    }
  }
</style>
