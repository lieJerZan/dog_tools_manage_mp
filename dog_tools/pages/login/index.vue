<template>
  <div class="common-page login-page">
    <image class="icon" src="@/static/dog.png" mode=""></image>
    <div class="handler-box">
      <div class="input">
        <uniEasyinput
          v-model="adminUserInfo.userName"
          placeholder="请输入管理员账号"
        ></uniEasyinput>
      </div>
      <div class="input">
        <uniEasyinput
          type="password"
          v-model="adminUserInfo.passWord"
          placeholder="请输入管理员密码"
        ></uniEasyinput>
      </div>
      <div class="button">
        <button type="primary" @click="request">登录</button>
      </div>
    </div>
  </div>
</template>
<script setup>
import uniEasyinput from '@/uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.vue';
import { login } from '@/libs/request.js';
import { ref, reactive } from 'vue';

// 隐藏loading
uni.hideLoading();

// 隐藏返回按钮
if (uni.hideHomeButton) {
  uni.hideHomeButton();
}

const adminUserInfo = reactive({
  userName: '',
  passWord: '',
});
// 登录操作
const request = () => {
  if (!adminUserInfo.userName) {
    uni.showToast({
      title: '请输入账号',
      duration: 2000,
      icon: 'none',
    });
    return;
  }
  if (!adminUserInfo.passWord) {
    uni.showToast({
      title: '请输入密码',
      duration: 2000,
      icon: 'none',
    });
    return;
  }
  // 调用接口
  login({
    userAccount: adminUserInfo.userName,
    password: adminUserInfo.passWord,
  }).then((res) => {
    // 登录成功跳转页面
    const { code, message } = res;
    if (code === 0) {
      uni.showToast({
        title: '登录成功',
        duration: 2000,
        icon: 'none',
      });
    } else {
      uni.showToast({
        title: message,
        duration: 2000,
        icon: 'none',
      });
    }
  });
};
</script>

<style lang="scss">
.login-page {
  width: 100%;
  box-sizing: border-box;
  margin-top: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;

  .icon {
    width: 100px;
    height: 100px;
    margin-bottom: 20px;
  }

  .handler-box {
    width: 100%;

    .input {
      margin-bottom: 20px;
    }
  }
}
</style>
