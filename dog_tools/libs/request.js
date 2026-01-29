import { getCookieField, setCookieField } from './index.js';
const baseUrl = 'http://47.117.93.206:3399';

const fetch = ({ url, params = {}, method = 'post', header = {} }) => {
  return new Promise((resolve, reject) => {
    try {
      const token = getCookieField('token');
      const allParams = Object.assign(
        {
          token,
          timestamp: new Date().getTime(),
        },
        params
      );
      console.log('hhhhhhh', allParams);
      uni.request({
        url: baseUrl + url,
        data: allParams,
        header,
        method,
        success: (res) => {
          const { statusCode, data } = res;
          if (statusCode) {
            resolve(data);
            // 如果没权限操作提示登录
            if ([10041].includes(data.code)) {
              setCookieField('token', '');
              setCookieField('expire_time', '');
              // 2秒后跳转到登录页面
              setTimeout(() => {
                uni.showLoading({
                  title: '即将跳转登录页',
                });
              }, 200);
              setTimeout(() => {
                uni.redirectTo({
                  url: '/pages/login/index',
                });
              }, 2000);
              return;
            }
            // 如果是登录的话
            if (url === '/admin_api/login/1.0.0' && data.code === 0) {
              const { token, expire_time } = data.data;
              setCookieField('token', token);
              setCookieField('expire_time', expire_time);
              setTimeout(() => {
                uni.redirectTo({
                  url: '/pages/index/index',
                });
              }, 200);
              return;
            }
            // 如果是退出登录的话
            if (url === '/admin_api/logout/1.0.0' && data.code === 0) {
              setCookieField('token', '');
              setCookieField('expire_time', '');
              setTimeout(function () {
                uni.redirectTo({
                  url: '/pages/login/index',
                });
              }, 200);
              return;
            }
          } else {
            reject(data);
          }
        },
        fail: (res) => {
          reject(res);
        },
      });
    } catch (error) {
      reject({
        code: -1,
        msg: `${url}接口报错，${JSON.stringify(error)}`,
      });
    }
  });
};

// 管理员注册
const register = (params) => {
  return fetch({
    url: '/admin_api/register/1.0.0',
    params,
  });
};
// 管理员登录
const login = (params) => {
  return fetch({
    url: '/admin_api/login/1.0.0',
    params,
  });
};
// 管理员退出登录
const loginOut = (params) => {
  return fetch({
    url: '/admin_api/logout/1.0.0',
    params,
  });
};
// 删除管理员
const deletAdmin = (params) => {
  return fetch({
    url: '/admin_api/delete_account/1.0.0',
    params,
  });
};
// 更新版本信息
const updateVersion = (params) => {
  return fetch({
    url: '/admin_api/update_version/1.0.0',
    params,
  });
};
// 修改用户权限
const modifyUserPermission = (params) => {
  return fetch({
    url: '/admin_api/modify_permission/1.0.0',
    params,
  });
};
// 修改用户密码
const modifyUserPassword = (params) => {
  return fetch({
    url: '/admin_api/modify_password/1.0.0',
    params,
  });
};
// 删除用户信息
const deletUser = (params) => {
  return fetch({
    url: '/admin_api/logout_of_account/1.0.0',
    params,
  });
};
// 查询用户信息
const consultUsrInfo = (params) => {
  return fetch({
    url: '/admin_api/get_user_info_by_device/1.0.0',
    params,
  });
};

export {
  register,
  login,
  loginOut,
  deletAdmin,
  updateVersion,
  modifyUserPermission,
  modifyUserPassword,
  deletUser,
  consultUsrInfo,
};
