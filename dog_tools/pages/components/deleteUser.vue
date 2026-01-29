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
import { deletUser } from '@/libs/request.js';
const title = ref('删除用户账号');
const baseFormData = ref([
  {
    label: '用户ID',
    props: 'user_id',
    user_id: '',
    placeholder: '请输入用户ID，如：u_xxx',
    type: 'input',
    required: false,
    errorMessage: false,
  },
  {
    label: '账号',
    props: 'userAccount',
    max: 15,
    userAccount: '',
    placeholder: '请输入用户账号，如：xxx',
    type: 'input',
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
  const params = {};
  baseFormData.value.forEach((item) => {
    params[item.props] =
      typeof item[item.props] === 'number'
        ? Boolean(item[item.props])
        : item[item.props];
  });
  deletUser(params).then((res) => {
    if (res.code === 0) {
      result.code = res.code;
      result.data = res.message;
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
