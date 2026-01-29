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
import { deletAdmin } from '@/libs/request.js';
const title = ref('删除管理员');
const baseFormData = ref([
  {
    label: '账号',
    props: 'userAccount',
    userAccount: '',
    max: 15,
    placeholder: '请输入管理员账号，如：xxx',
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
  deletAdmin(params).then((res) => {
    if (res.code === 0) {
      result.code = res.code;
      result.data = `
管理员账号：${res.data.userAccount}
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
