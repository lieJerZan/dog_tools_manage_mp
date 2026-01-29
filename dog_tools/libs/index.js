// 存储某个cookie字段
const setCookieField = (key, value) => {
  let cookies = uni.getStorageSync('cookies') || {};
  cookies[key] = value;
  uni.setStorageSync('cookies', cookies);
};

// 读取某个cookie字段
const getCookieField = (key) => {
  const cookies = uni.getStorageSync('cookies') || {};
  return cookies[key] || '';
};

export { setCookieField, getCookieField };
