import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getdy = {
  get_douyin_lists(params) {
    return axios.post(`${base.bd}/admin/douyin/lists`, qs.stringify(params));
  },
  get_douyin_saveadd(params) {
    return axios.post(`${base.bd}/admin/douyin/saveadd`, qs.stringify(params));
  },
  get_douyin_del(params) {
    return axios.post(`${base.bd}/admin/douyin/del`, qs.stringify(params));
  },
};
export default getdy;
