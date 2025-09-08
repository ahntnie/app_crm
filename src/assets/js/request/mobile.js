/**
 * axios封装
 * 请求拦截、响应拦截、错误统一处理
 */
import axios from "axios";
var md5 = require("md5");
import Cookies from "js-cookie";

// 创建axios实例
var instance = axios.create({ timeout: 1000 * 12 });
// 设置post请求头
instance.defaults.headers.post["Content-Type"] =
  "application/x-www-form-urlencoded";
/**
 * 请求拦截器
 * 每次请求前，如果存在token则在请求头中携带token
 */
instance.interceptors.request.use(
  (config) => {
    const uid = Cookies.get("adminuid") || "";
    config.headers.headuid = uid;
    const meid = "";
    config.headers.meid = meid;
    const extra = "";
    config.headers.extra = extra;
    const time = parseInt(new Date().getTime() / 1000) + "";
    config.headers.timestamp = time;
    const admin_key = localStorage.getItem("admin_key") || "";
    var str = config.data;
    var url = "";
    if (str == "") {
      url =
        "admin_key=" +
        admin_key +
        "&headuid=" +
        uid +
        "&timestamp=" +
        time +
        "&meid=" +
        "" +
        "&extra=" +
        "";
    } else {
      url =
        str +
        "&admin_key=" +
        admin_key +
        "&headuid=" +
        uid +
        "&timestamp=" +
        time +
        "&meid=" +
        "" +
        "&extra=" +
        "";
    }
    var arr = url.split("&");

    for (var i in arr) {
      if (arr[i].indexOf("%") >= 0) {
        arr[i] = decodeURIComponent(arr[i]);
      }
    }

    let obj = {};
    let arr2 = arr;
    arr2.forEach((item) => {
      item = item.split("=");
      var two = "";
      for (let index = 1; index < item.length; index++) {
        if (item.length > 2) {
          two = two + item[index] + "=";
        } else {
          two = two + item[index];
        }
      }
      if (item.length > 2) {
        two = two.substring(0, two.length - 1);
      }
      obj[item[0]] = two;
    });
    var obj_str = Object.keys(obj).sort();
    var str = "";

    obj_str.forEach((item) => {
      str = str + `${item}=${obj[item] || ""}&`;
    });
    str = str.substring(0, str.length - 1);
    config.data += "&sign=" + md5("@" + str + "@");
    return config;
  },
  (error) => Promise.error(error)
);

// 响应拦截器
instance.interceptors.response.use(
  // 请求成功
  (res) => {
    return Promise.resolve(res);
  },
  // 请求失败
  (error) => {
    return Promise.reject(error.response)
  }
);
export default instance;
