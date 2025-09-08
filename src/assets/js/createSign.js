var md5 = require("md5");
import store from "../../store/index";
var getSign = function(params) {
  if (typeof params == "string") {
    return paramsStrSort(params);
  } else if (typeof params == "object") {

    var arr = [];
    delete params.sign;
    for (var i in params) {
      arr.push(i + "=" + params[i]);

    }
    return paramsStrSort(arr.join("&"));
  }
};
var paramsStrSort = function(str) {
  var time = "";
  store.commit("setTimestamp", "");
  time = parseInt(new Date().getTime() / 1000 / 60) + "";
  store.commit("setTimestamp", time);
  // const admin_key = store.state.admin_key || "";
  const admin_key = sessionStorage.getItem("admin_key") || "";
  const uid = sessionStorage.getItem("uid") || "";
  var url = "";
  if (str == "") {
    url =
      str +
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
  url = url.replace(/undefined/g, "");
  var urlStr = url
    .split("&")
    .sort()
    .join("&");
  return md5(urlStr);
};

export default getSign;
