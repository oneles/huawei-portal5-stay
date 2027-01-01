// ==UserScript==
// @name         Huawei Portal5 Stay (阻止华为校招旧版自动跳转新版)
// @namespace    https://career.huawei.com/
// @version      1.0.0
// @description  阻止 career.huawei.com/reccampportal/portal5 页面因 NEW_WEBSITE 开关自动重定向到 /cn/campus-recruitment
// @match        https://career.huawei.com/reccampportal/*
// @run-at       document-start
// @grant        none
// @license      MIT
// @homepageURL  https://github.com/oneles/huawei-portal5-stay
// @downloadURL  https://raw.githubusercontent.com/oneles/huawei-portal5-stay/main/huawei-portal5-stay.user.js
// @updateURL    https://raw.githubusercontent.com/oneles/huawei-portal5-stay/main/huawei-portal5-stay.user.js
// ==/UserScript==

(function () {
  "use strict";

  var MOCK_BODY = JSON.stringify({
    status: 1,
    msgCode: 1,
    msg: "success",
    data: {
      functionStatus: "disable",
      licenseCode: null,
      scenarioId: null
    }
  });

  function isTargetUrl(url) {
    var urlStr = typeof url === "string" ? url : String(url || "");
    return (
      urlStr.indexOf("getRecommendLicense") !== -1 &&
      urlStr.indexOf("NEW_WEBSITE") !== -1
    );
  }

  // Intercept XMLHttpRequest (used by legacy jQuery 1.9 $.ajax on portal5)
  var origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    if (isTargetUrl(url)) {
      Object.defineProperty(this, "responseText", {
        configurable: true,
        get: function () {
          return this.readyState === 4 ? MOCK_BODY : "";
        }
      });
      Object.defineProperty(this, "response", {
        configurable: true,
        get: function () {
          if (this.readyState !== 4) {
            return this.responseType === "json" ? null : "";
          }
          return this.responseType === "json" ? JSON.parse(MOCK_BODY) : MOCK_BODY;
        }
      });
    }
    return origOpen.apply(this, arguments);
  };

  // Intercept fetch as a fallback
  if (typeof window.fetch === "function") {
    var origFetch = window.fetch;
    window.fetch = function (input, init) {
      var url = typeof input === "string" ? input : input && input.url;
      if (isTargetUrl(url)) {
        return Promise.resolve(
          new Response(MOCK_BODY, {
            status: 200,
            statusText: "OK",
            headers: {
              "Content-Type": "application/json;charset=UTF-8"
            }
          })
        );
      }
      return origFetch.apply(this, arguments);
    };
  }
})();
