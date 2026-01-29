<template>
  <toolsDetail
    v-model="baseFormData"
    :title="title"
    :result="result"
    @confirm="confirmHandler"
  />
</template>

<script setup>
import toolsDetail from './toolsDetail.vue';
import { ref, reactive } from 'vue';
import { register } from '@/libs/request.js';
const title = ref('管理员注册');
const baseFormData = ref([
  {
    label: '账号',
    props: 'userAccount',
    userAccount: '',
    placeholder: '请输入管理员账号',
    type: 'input',
    max: 15,
    required: true,
    errorMessage: false,
  },
  {
    label: '密码',
    props: 'password',
    password: '',
    placeholder: '请输入管理员密码',
    type: 'input',
    inputType: 'password',
    required: true,
    errorMessage: false,
  },
  {
    label: '二次确认',
    props: 'password',
    password: '',
    placeholder: '请再次确认密码',
    type: 'input',
    inputType: 'password',
    required: true,
    errorMessage: false,
  },
]);
// 返回结果
const result = reactive({
  code: 0,
  message: '',
  data: '',
  success: false,
});
// 请求接口
const confirmHandler = () => {
  let canContinue = true;
  const pwd1 = baseFormData.value.find((item) => item.label === '密码');
  const pwd2 = baseFormData.value.find((item) => item.label === '二次确认');
  if (pwd1.password !== pwd2.password) {
    uni.showToast({
      title: '请确认密码是否输入正确',
      duration: 1000,
      icon: 'none',
    });
    pwd2.errorMessage = true;
    return;
  }

  const params = {};
  baseFormData.value.forEach((item) => {
    params[item.props] =
      typeof item[item.props] === 'number'
        ? Boolean(item[item.props])
        : item[item.props];
  });
  register(params).then((res) => {
    if (res.code === 0) {
      result.code = res.code;
      result.data = `
账号：${res.data.userAccount}
密码：${res.data.password}
用户ID：${res.data.b_user_id}
      `.trim();
    } else {
      result.code = res.code;
      result.message = res.message;
      result.data = null;
    }
    result.success = true;
  });
};
</script>

<style></style>
