# Huawei Portal5 Stay

阻止华为校招旧版页面 https://career.huawei.com/reccampportal/portal5/campus-recruitment.html 因 `NEW_WEBSITE` 开关自动重定向到 https://career.huawei.com/cn/campus-recruitment 。

## 一键安装

先在浏览器中安装 **Tampermonkey（篡改猴）** 或 **Violentmonkey（暴力猴）** 扩展，然后：

[点击一键安装油猴脚本](https://raw.githubusercontent.com/oneles/huawei-portal5-stay/main/huawei-portal5-stay.user.js)

## 原理说明

脚本在 `document-start` 阶段拦截 `getRecommendLicense` 且包含 `NEW_WEBSITE` 参数的请求（兼容 `XMLHttpRequest` 与 `fetch`），将返回 JSON 中的 `functionStatus` 改为 `"disable"`，从而阻止页面自动跳转到新版入口。