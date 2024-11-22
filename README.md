# 音乐管理系统

## 项目简介
本项目是基于 [vue-admin-template](https://gitee.com/panjiachen/vue-admin-template) 开发的音乐管理后台系统，提供音乐资源、用户、歌单的综合管理功能。

## 功能特性

### 仪表盘
- 数据可视化展示
- 实时监控系统运行状态
- 关键指标统计展示

### 用户管理
- 用户信息的增删改查
- 用户头像上传与更新
- 用户权限管理
- 用户数据导出功能

### 歌曲管理
- 音乐文件上传与管理
- 歌曲信息编辑
- 歌曲热度管理
- 音乐文件下载

### 歌单管理
- 歌单创建与编辑
- 歌单详情页面
- 批量添加/删除歌曲
- 歌单排序管理
- 歌单封面管理

## 技术栈
- 前端框架：Vue.js
- UI 组件库：Element UI
- 状态管理：Vuex
- 路由管理：Vue Router
- 网络请求：Axios
- 权限控制：JWT

## 开发环境
- Node.js >= 12.0.0
- npm >= 6.0.0

## 项目启动

### 安装依赖
npm install

### 启动开发服务器
npm run dev

### 项目打包
npm run build

### 项目结构
```
├── src/
│ ├── api/ # API 接口
│ ├── assets/ # 静态资源
│ ├── components/ # 公共组件
│ ├── layout/ # 布局组件
│ ├── router/ # 路由配置
│ ├── store/ # Vuex 状态管理
│ ├── styles/ # 全局样式
│ ├── utils/ # 工具函数
│ └── views/ # 页面组件
├── public/ # 公共文件
└── package.json # 项目配置文件
```
