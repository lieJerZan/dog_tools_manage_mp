<template>
  <uni-section :title="props.title" type="line">
    <div class="tools-box">
      <uni-forms ref="baseForm" :modelValue="localConfig">
        <div v-for="(item, index) in localConfig" :key="index">
          <uni-forms-item
            v-if="item.type === 'input'"
            :label="item.label"
            required
          >
            <uni-easyinput
              v-model="item[item.props]"
              :type="item.inputType"
              :placeholder="item.placeholder"
              :disabled="item.disabled"
              :errorMessage="item.errorMessage"
              :maxlength="item.max"
              @focus="item.errorMessage = false"
            />
          </uni-forms-item>
          <uni-forms-item
            v-if="item.type === 'none'"
            :label="item.label"
            required
          >
            <div>{{ item[item.props] }}</div>
          </uni-forms-item>
          <uni-forms-item
            v-if="item.type === 'selection'"
            :label="item.label"
            required
          >
            <uni-data-checkbox
              v-model="item[item.props]"
              :localdata="item.selection"
            />
          </uni-forms-item>
          <uni-forms-item v-if="item.type === 'textarea'" :label="item.label">
            <uni-easyinput
              type="textarea"
              v-model="item[item.props]"
              :placeholder="item.placeholder"
              :errorMessage="item.errorMessage"
              @focus="item.errorMessage = false"
            />
          </uni-forms-item>
        </div>
      </uni-forms>
    </div>
    <button type="primary" @click="confirm">提交请求</button>
    <div v-if="result.success" class="result">
      <div class="result-type">
        {{ result.code === 0 ? '操作成功' : '操作失败' }}
        <div class="down-time"></div>
      </div>
      <div v-if="result.code !== 0" class="result-msg">
        失败原因：
        {{ result.message }}
      </div>
      <div v-if="result.data && result.code === 0" class="result-content">
        <div class="result-content-title">
          结果如下：
          <div class="copy" @click="copyResult">
            <img class="copy-icon" src="@/static/copy.svg" alt="" />
            复制
          </div>
        </div>
        <div class="result-content-item">
          {{ result.data }}
        </div>
      </div>
    </div>
  </uni-section>
</template>
<script setup>
import uniEasyinput from '@/uni_modules/uni-easyinput/components/uni-easyinput/uni-easyinput.vue';
import uniSection from '@/uni_modules/uni-section/components/uni-section/uni-section.vue';
import uniForms from '@/uni_modules/uni-forms/components/uni-forms/uni-forms.vue';
import uniFormsItem from '@/uni_modules/uni-forms/components/uni-forms-item/uni-forms-item.vue';
import uniDataCheckbox from '@/uni_modules/uni-data-checkbox/components/uni-data-checkbox/uni-data-checkbox.vue';
import { ref, watch } from 'vue';
// 获取父组件传值
const props = defineProps({
  modelValue: {
    type: Array,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  result: {
    type: Object,
    default: null,
  },
});
const emit = defineEmits(['update:modelValue', 'confirm']);
// 子组件数据
const localConfig = ref([]);

watch(
  () => props.modelValue,
  (val) => {
    if (JSON.stringify(val) !== JSON.stringify(localConfig.value)) {
      localConfig.value = val ? JSON.parse(JSON.stringify(val)) : [];
    }
  },
  {
    immediate: true,
    deep: true,
  }
);

watch(
  localConfig,
  (val) => {
    if (JSON.stringify(val) !== JSON.stringify(props.modelValue)) {
      emit('update:modelValue', JSON.parse(JSON.stringify(val)));
    }
  },
  {
    deep: true,
  }
);

// 确认操作
const confirm = () => {
  const item = localConfig.value.find(
    (item) => item.required && item[item.props] === ''
  );
  if (item) {
    uni.showToast({
      title: `请输入${item.label}`,
      duration: 1000,
      icon: 'none',
    });
    item.errorMessage = true;
    return;
  }
  // 确认提交
  emit('confirm');
};

// 复制结果
const copyResult = () => {
  uni.setClipboardData({
    data: props.result.data,
    success: () => {
      uni.showToast({
        title: '复制成功',
        duration: 1000,
        icon: 'none',
      });
    },
  });
};
</script>

<style lang="scss" scoped>
.result {
  margin-top: 16px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  background-color: #f7f6f6;
  border-radius: 6px;
  box-shadow: 0 0 10px rgba(232, 232, 237, 1) inset;
  color: #999;
  font-weight: bold;
  .result-type {
    font-size: 14px;
    border-bottom: 1px solid rgba(232, 232, 237, 1);
    padding-bottom: 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .result-msg {
    padding-top: 12px;
  }
  .result-content {
    .result-content-title {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 8px;
      .copy {
        display: flex;
        align-items: center;
        justify-content: center;
        .copy-icon {
          width: 16px;
          height: 16px;
          margin-right: 4px;
        }
      }
    }
    padding-top: 12px;
  }
  .result-content-item {
    white-space: pre-line;
  }
}
</style>
