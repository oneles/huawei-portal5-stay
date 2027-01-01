# Huawei Portal5 Stay

阻止华为校招旧版页面 https://career.huawei.com/reccampportal/portal5/campus-recruitment.html 因 `NEW_WEBSITE` 开关自动重定向到 https://career.huawei.com/cn/campus-recruitment 。

---

## 方式一：油猴脚本版（推荐，支持一键安装与自动更新）

先在浏览器中安装 **Tampermonkey（篡改猴）** 或 **Violentmonkey（暴力猴）** 扩展，然后：

[点击一键安装油猴脚本](https://raw.githubusercontent.com/oneles/huawei-portal5-stay/main/huawei-portal5-stay.user.js)

---

## 方式二：原生浏览器扩展版（Edge / Chrome，无需安装油猴）

零权限 Manifest V3 扩展，可直接使用：

- [下载扩展安装包 (.zip)](https://github.com/oneles/huawei-portal5-stay/raw/main/huawei-portal5-stay-extension.zip)
- [查看扩展源码目录 (extension/)](https://github.com/oneles/huawei-portal5-stay/tree/main/extension)

### 安装步骤

1. 下载并解压 `huawei-portal5-stay-extension.zip` 到一个固定文件夹（压缩包内直接包含 `manifest.json` 与 `content.js`）。
2. 在浏览器地址栏打开 `edge://extensions`（Edge）或 `chrome://extensions`（Chrome），打开**开发人员模式**。
3. 点击**加载解压缩的扩展** / **加载已解压的扩展程序**，选中刚才解压出来的文件夹即可。

---

## 原理说明

两个版本均在 `document-start` 阶段运行（不申请任何额外权限），拦截 `getRecommendLicense` 且包含 `NEW_WEBSITE` 参数的请求（兼容 `XMLHttpRequest` 与 `fetch`），将返回 JSON 中的 `functionStatus` 改为 `"disable"`，从而阻止页面自动跳转到新版入口。

---

## 免责声明

本项目为非官方个人项目，与华为无关，仅用于前端调试与学习交流。请合理使用并遵守目标网站的相关使用条款。