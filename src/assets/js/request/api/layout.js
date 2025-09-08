import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块

const layout = {
  unit_cate_lists(params) {
    return axios.post(`${base.bd}/admin/unit_cate/lists`, qs.stringify(params));
  },
  unit_cate_saveadd(params) {
    return axios.post(`${base.bd}/admin/unit_cate/saveadd`, qs.stringify(params));
  },
  unit_cate_edit(params) {
    return axios.post(`${base.bd}/admin/unit_cate/edit`, qs.stringify(params));
  },
  unit_cate_saveedit(params) {
    return axios.post(`${base.bd}/admin/unit_cate/saveedit`, qs.stringify(params));
  },
  unit_cate_del(params) {
    return axios.post(`${base.bd}/admin/unit_cate/del`, qs.stringify(params));
  },
  unit_lists(params) {
    return axios.post(`${base.bd}/admin/unit/lists`, qs.stringify(params));
  },
  unit_saveadd(params) {
    return axios.post(`${base.bd}/admin/unit/saveadd`, qs.stringify(params));
  },
  unit_edit(params) {
    return axios.post(`${base.bd}/admin/unit/edit`, qs.stringify(params));
  },
  unit_saveedit(params) {
    return axios.post(`${base.bd}/admin/unit/saveedit`, qs.stringify(params));
  },
  unit_del(params) {
    return axios.post(`${base.bd}/admin/unit/del`, qs.stringify(params));
  },
  layout_lists(params) {
    return axios.post(`${base.bd}/admin/layout/lists`, qs.stringify(params));
  },
  layout_saveadd(params) {
    return axios.post(`${base.bd}/admin/layout/saveadd`, qs.stringify(params));
  },
  layout_edit(params) {
    return axios.post(`${base.bd}/admin/layout/edit`, qs.stringify(params));
  },
  layout_saveedit(params) {
    return axios.post(`${base.bd}/admin/layout/saveedit`, qs.stringify(params));
  },
  layout_del_info(params) {
    return axios.post(`${base.bd}/admin/layout/del_info`, qs.stringify(params));
  },
  layout_del(params) {
    return axios.post(`${base.bd}/admin/layout/del`, qs.stringify(params));
  },
  layout_copy(params) {
    return axios.post(`${base.bd}/admin/layout/copy`, qs.stringify(params));
  },
};
export default layout;
