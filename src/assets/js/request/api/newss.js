import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getNewss = {
  // 未读数量
  read_num(params) {
    return axios.post(`${base.bd}/admin/admin_notice/read_num`, qs.stringify(params));
  },
  // 未读列表
  read_lists(params) {
    return axios.post(`${base.bd}/admin/admin_notice/read_lists`, qs.stringify(params));
  },
  // 全部已读
  read_all(params) {
    return axios.post(`${base.bd}/admin/admin_notice/read_all`, qs.stringify(params));
  },
  // 通知列表
  lists(params) {
    return axios.post(`${base.bd}/admin/admin_notice/lists`, qs.stringify(params));
  },
  // 通知已读
  read(params) {
    return axios.post(`${base.bd}/admin/admin_notice/read`, qs.stringify(params));
  },
  // 删除通知
  del_all(params) {
    return axios.post(`${base.bd}/admin/admin_notice/del_all`, qs.stringify(params));
  }
};
export default getNewss ;