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
import { updateVersion } from '@/libs/request.js';
const title = ref('更新工具版本信息');
const baseFormData = ref([
  {
    label: '版本号',
    props: 'version',
    version: '',
    placeholder: '请输入版本号，如：1.0.0',
    type: 'input',
    required: true,
    errorMessage: false,
  },
  {
    label: '终端',
    props: 'platform',
    platform: 'tools',
    placeholder: '请输入终端标识，如：tools、app、pc',
    type: 'input',
    disabled: true,
    required: true,
    errorMessage: false,
  },
  {
    label: '强更新',
    props: 'force_update',
    force_update: 0,
    selection: [
      {
        text: '是',
        value: 1,
      },
      {
        text: '否',
        value: 0,
      },
    ],
    type: 'selection',
    required: true,
  },
  {
    label: '更新内容',
    props: 'update_description',
    update_description: '',
    placeholder: '请输入更新内容，如：1、xxx，2、xxx',
    type: 'textarea',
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
  for (let index = 0; index < baseFormData.value.length; index++) {
    const item = baseFormData.value[index];
    if (item.props === 'version' && !item[item.props].includes('.')) {
      uni.showToast({
        title: '请输入正确版本号格式，如：1.0.0',
        duration: 1000,
        icon: 'none',
      });
      canContinue = false;
      break;
    }
    if (
      item.props === 'update_description' &&
      !item[item.props].includes('1、')
    ) {
      uni.showToast({
        title: '请输入正确更新内容格式，如：1、xxx，2、xxx',
        duration: 1000,
        icon: 'none',
      });
      canContinue = false;
      break;
    }
  }
  const params = {};
  baseFormData.value.forEach((item) => {
    params[item.props] =
      typeof item[item.props] === 'number'
        ? Boolean(item[item.props])
        : item[item.props];
  });
  updateVersion(params).then((res) => {
    if (res.code === 0) {
      result.code = res.code;
      result.data = `
版本号：${res.data.version}
终端标识：${res.data.platform}
强更新：${res.data.force_update ? '是' : '否'}
更新内容:
  ${res.data.update_description}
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
