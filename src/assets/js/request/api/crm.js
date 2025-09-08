import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块

const getCrm = {
  // 查看可添加员工 原来
  get_user(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/get_user`,
      qs.stringify(params)
    );
  },
  // 最新
  get_users(params) {
    return axios.post(`${base.bd}/admin/user/lists`, qs.stringify(params));
  },
  // 查看员工
  getUserList(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/lists`,
      qs.stringify(params)
    );
  },
  // 添加员工
  add_ployee(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/add_staff`,
      qs.stringify(params)
    );
  },
  // 修改权重
  edit_ployee_weight(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/edit_staff`,
      qs.stringify(params)
    );
  },
  // 查看用工负责的用户
  getPloyeeClient(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/user_lists`,
      qs.stringify(params)
    );
  },
  // 删除员工负责的客户
  del_client(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/del_user`,
      qs.stringify(params)
    );
  },
  // 删除员工
  del_ployee(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/del`,
      qs.stringify(params)
    );
  },
  // 查看公海
  // `${base.bd}/admin/staff_opinion/public_user`,
  see_public_user(params) {
    return axios.post(`${base.bd}/admin/user/lists`, qs.stringify(params));
  },
  // 拉取客户
  addClient(params) {
    return axios.post(
      `${base.bd}/admin/staff_opinion/staff_add_user`,
      qs.stringify(params)
    );
  },
};

export default getCrm;
