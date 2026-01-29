<template>
	<div v-if="isRender" class="menu">
		<img class="menu-icon" src="@/static/menu_icon.png" @click="openDrawer" />
	</div>
	<uni-drawer ref="showDrawer" mode="left" :width="220">
		<div class="drawer-box">
			<div class="item" :class="{ 'item-active': item.active }" v-for="(item, index) in requestConf" :key="index"
				@click="selectHandler(item)">
				{{ item.title }}
			</div>
			<div class="login-out" @click="loginOutHandler">退出登录</div>
		</div>
	</uni-drawer>
	<div v-if="isRender" class="container">
		<updateVersion v-if="activeType === 'updateVersion'" />
		<modifyUser v-if="activeType === 'modifyUser'" />
		<modifyPassword v-if="activeType === 'modifyPassword'" />
		<deleteUser v-if="activeType === 'deleteUser'" />
		<deleteAdmin v-if="activeType === 'deleteAdmin'" />
		<consultUser v-if="activeType === 'consultUser'" />
		<adminRegister v-if="activeType === 'adminRegister'" />

		<div class="empty-box" v-if="activeType === ''">
			<image class="icon" src="@/static/dog.png" mode=""></image>
			<span class="desc">欢迎使用狗工具管理员操作面板，请通过左上角菜单抽屉选择你需要的操作吧~</span>
		</div>
		<button v-else class="go-back" @click="goBack">返回</button>
	</div>
</template>

<script setup>
	import uniDrawer from '@/uni_modules/uni-drawer/components/uni-drawer/uni-drawer.vue';
	import {
		getCookieField
	} from '@/libs/index.js';
	import adminRegister from '../components/adminRegister.vue';
	import consultUser from '../components/consultUser.vue';
	import deleteAdmin from '../components/deleteAdmin.vue';
	import modifyPassword from '../components/modifyPassword.vue';
	import deleteUser from '../components/deleteUser.vue';
	import modifyUser from '../components/modifyUser.vue';
	import updateVersion from '../components/updateVersion.vue';
	import {
		loginOut
	} from '@/libs/request.js';
	import {
		ref,
		reactive
	} from 'vue';

	// 隐藏返回按钮
	if (uni.hideHomeButton) {
		uni.hideHomeButton();
	}

	const isRender = ref(false);
	const token = getCookieField('token');
	const expire_time = getCookieField('expire_time');

	// 查看登录是否过期
	if (!token || new Date().getTime() > expire_time) {
		uni.showLoading({
			title: '',
		});
		setTimeout(() => {
			uni.redirectTo({
				url: '/pages/login/index',
			});
		}, 200);
	} else {
		isRender.value = true;
	}
	// 抽屉选项配置
	const requestConf = reactive([{
			title: '更新工具版本信息',
			id: 'updateVersion',
			active: false,
		},
		{
			title: '修改用户权限',
			id: 'modifyUser',
			active: false,
		},
		{
			title: '修改用户密码',
			id: 'modifyPassword',
			active: false,
		},
		{
			title: '删除用户账号',
			id: 'deleteUser',
			active: false,
		},
		{
			title: '查询设备用户信息',
			id: 'consultUser',
			active: false,
		},
		{
			title: '管理员注册',
			id: 'adminRegister',
			active: false,
		},
		{
			title: '删除管理员',
			id: 'deleteAdmin',
			active: false,
		},
	]);

	// 打开弹窗
	const showDrawer = ref(null);
	const openDrawer = () => {
		showDrawer.value.open();
	};

	// 选择内容
	const activeType = ref('');
	const selectHandler = (item) => {
		requestConf.forEach((item) => {
			item.active = false;
		});
		item.active = true;
		activeType.value = item.id;
		showDrawer.value.close();
	};
	const goBack = () => {
		requestConf.forEach((item) => {
			item.active = false;
		});
		activeType.value = '';
	};

	// 退出登录
	const loginOutHandler = () => {
		uni.showModal({
			title: '',
			content: '即将退出登录，请确认',
			success: function(res) {
				if (res.confirm) {
					uni.showLoading({
						title: '退出中',
					});
					setTimeout(() => {
						loginOut();
					}, 300);
				} else {
					console.log('点击了取消');
				}
			},
		});
	};
</script>

<style lang="scss">
	.menu {
		box-sizing: border-box;
		width: 100%;
		height: 48px;
		background: white;
		box-shadow: 10px 0px 10px #c1c1c191;
		// border-bottom: 1px solid #c1c1c191;
		padding: 0px 20px;
		display: flex;
		align-items: center;
		margin-bottom: 16px;

		.menu-icon {
			width: 30px;
			height: 24px;
		}
	}

	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
		background: white;
		box-shadow: -5px 0px 10px #c1c1c191;
	}

	.drawer-box {
		width: 100%;
		height: 100%;
		background: white;
		padding: 20px;
		position: relative;
		box-sizing: border-box;

		.item {
			padding: 8px 0;
		}

		.item-active {
			color: #147fff;
		}

		.login-out {
			padding: 12px;
			position: absolute;
			bottom: 20px;
			right: 20px;
			color: #ff3c3c;
		}
	}

	.empty-box {
		padding: 20px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		.icon {
			width: 100px;
			height: 100px;
			margin-bottom: 20px;
		}

		.desc {
			text-align: center;
		}
	}

	.go-back {
		margin-top: 24px;
	}
</style>