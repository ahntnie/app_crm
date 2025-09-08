import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块

const getAdvert = {
  // 获取广告幻灯片
  getAdvertList(params) {
    return axios.post(`${base.bd}/admin/slideshow/lists`, qs.stringify(params));
  },
  // 添加广告幻灯片
  addAdvert(params) {
    return axios.post(`${base.bd}/admin/slideshow/saveadd`, qs.stringify(params));
  },
  // 编辑广告幻灯片
  editAdvert(params) {
    return axios.post(`${base.bd}/admin/slideshow/saveedit`, qs.stringify(params));
  },
  // 删除广告幻灯片
  delAdvert(params) {
    return axios.post(`${base.bd}/admin/slideshow/del`, qs.stringify(params));
  },
};
export default getAdvert;
