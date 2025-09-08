import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getHelps = {
 getActionList(params) {
    return axios.post(`${base.bd}/admin/assist_gold/lists`, qs.stringify(params));
  },
  getHelpList(params) {
    return axios.post(`${base.bd}/admin/assist_gold/help_lists`, qs.stringify(params));
  },
  getHelpUserList(params) {
    return axios.post(`${base.bd}/admin/phase_assist/lists`, qs.stringify(params));
  },
  addHelpUser(params) {
    return axios.post(`${base.bd}/admin/phase_assist/saveadd`, qs.stringify(params));
  },
  editHelpUser(params) {
    return axios.post(`${base.bd}/admin/phase_assist/saveedit`, qs.stringify(params));
  },
  delHelpUser(params) {
    return axios.post(`${base.bd}/admin/phase_assist/del`, qs.stringify(params));
  },
  defHelpUser(params) {
    return axios.post(`${base.bd}/admin/phase_assist/edit`, qs.stringify(params));
  },
};
export default getHelps;
