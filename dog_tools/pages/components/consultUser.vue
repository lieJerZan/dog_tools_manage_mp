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
import { consultUsrInfo } from '@/libs/request.js';
const title = ref('查询设备用户信息');
const baseFormData = ref([
  {
    label: 'bios_sn',
    props: 'bios_sn',
    bios_sn: '',
    placeholder: '请输入bios_sn号，如：xxx',
    type: 'input',
    required: false,
    errorMessage: false,
  },
  {
    label: 'sys_sn',
    props: 'system_sn',
    system_sn: '',
    placeholder: '请输入system_sn号，如：xxx',
    type: 'input',
    required: false,
    errorMessage: false,
  },
  {
    label: 'dev_uuid',
    props: 'device_uuid',
    device_uuid: '',
    placeholder: '请输入device_uuid号，如：xxx',
    type: 'input',
    required: false,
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
  let canContinue = false;
  for (let index = 0; index < baseFormData.value.length; index++) {
    const item = baseFormData.value[index];
    if (item[item.props]) {
      canContinue = true;
      break;
    }
  }
  if (!canContinue) {
    uni.showToast({
      title: '请输入至少一个设备号',
      duration: 1000,
      icon: 'none',
    });
    return;
  }
  const params = {};
  baseFormData.value.forEach((item) => {
    params[item.props] =
      typeof item[item.props] === 'number'
        ? Boolean(item[item.props])
        : item[item.props];
  });
  consultUsrInfo(params).then((res) => {
    if (res.code === 0) {
      result.code = res.code;
      res.data.forEach((item) => {
        result.data += `
账号：${item.userAccount}
用户ID：${item.user_id}
权限：${item.permission ? '有' : '无'}
bios_sn： ${item.bios_sn}
system_sn： ${item.system_sn}
device_uuid： ${item.device_uuid}
`;
      });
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
