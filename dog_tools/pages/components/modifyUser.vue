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
import { modifyUserPermission } from '@/libs/request.js';
const title = ref('修改用户权限');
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
    userAccount: '',
    max: 15,
    placeholder: '请输入用户账号，如：xxx',
    type: 'input',
    required: true,
    errorMessage: false,
  },
  {
    label: '权限',
    props: 'permission',
    permission: 0,
    selection: [
      {
        text: '有',
        value: 1,
      },
      {
        text: '无',
        value: 0,
      },
    ],
    type: 'selection',
    required: true,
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
  modifyUserPermission(params).then((res) => {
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
