import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getJob = {


  get_company_check(params) {
    return axios.post(`${base.bd}/admin/apply_company/lists`, qs.stringify(params));
  },
  add_company_check(params) {
    return axios.post(`${base.bd}/admin/apply_company/saveadd`, qs.stringify(params));
  },
  check_company_check(params) {
    return axios.post(`${base.bd}/admin/apply_company/check`, qs.stringify(params));
  },
  del_company_check(params) {
    return axios.post(`${base.bd}/admin/apply_company/del`, qs.stringify(params));
  },
  get_company_list(params) {
    return axios.post(`${base.bd}/admin/apply_company/company_lists`, qs.stringify(params));
  },
  edit_company_list(params) {
    return axios.post(`${base.bd}/admin/apply_company/edit_company`, qs.stringify(params));
  },
  get_company_job(params) {
    return axios.post(`${base.bd}/admin/apply_company/recruit_lists`, qs.stringify(params));
  },
  get_company_post(params) {
    return axios.post(`${base.bd}/admin/company_industry/lists`, qs.stringify(params));
  },
  add_company_post(params) {
    return axios.post(`${base.bd}/admin/company_industry/saveadd`, qs.stringify(params));
  },
  edit_company_post(params) {
    return axios.post(`${base.bd}/admin/company_industry/saveedit`, qs.stringify(params));
  },
  del_company_post(params) {
    return axios.post(`${base.bd}/admin/company_industry/del`, qs.stringify(params));
  },


  get_staff_size(params) {
    return axios.post(`${base.bd}/admin/company_size/lists`, qs.stringify(params));
  },
  add_staff_size(params) {
    return axios.post(`${base.bd}/admin/company_size/saveadd`, qs.stringify(params));
  },
  edit_staff_size(params) {
    return axios.post(`${base.bd}/admin/company_size/saveedit`, qs.stringify(params));
  },
  del_staff_size(params) {
    return axios.post(`${base.bd}/admin/company_size/del`, qs.stringify(params));
  },


  get_job_field(params) {
    return axios.post(`${base.bd}/admin/recruit_set/lists`, qs.stringify(params));
  },
  add_job_field(params) {
    return axios.post(`${base.bd}/admin/recruit_set/saveadd`, qs.stringify(params));
  },
  edit_job_field(params) {
    return axios.post(`${base.bd}/admin/recruit_set/saveedit`, qs.stringify(params));
  },
  del_job_field(params) {
    return axios.post(`${base.bd}/admin/recruit_set/del`, qs.stringify(params));
  },

  get_subway_list(params) {
    return axios.post(`${base.bd}/admin/metro/lists`, qs.stringify(params));
  },
  add_subway_list(params) {
    return axios.post(`${base.bd}/admin/metro/saveadd`, qs.stringify(params));
  },
  edit_subway_list(params) {
    return axios.post(`${base.bd}/admin/metro/saveedit`, qs.stringify(params));
  },
  del_subway_list(params) {
    return axios.post(`${base.bd}/admin/metro/del`, qs.stringify(params));
  },

  get_fairs_list(params) {
    return axios.post(`${base.bd}/admin/job_fairs/lists`, qs.stringify(params));
  },
  add_fairs_list(params) {
    return axios.post(`${base.bd}/admin/job_fairs/saveadd`, qs.stringify(params));
  },
  edit_fairs_list(params) {
    return axios.post(`${base.bd}/admin/job_fairs/saveedit`, qs.stringify(params));
  },
  del_fairs_list(params) {
    return axios.post(`${base.bd}/admin/job_fairs/del`, qs.stringify(params));
  },
  
  get_fairs_cate(params) {
    return axios.post(`${base.bd}/admin/job_fairs_cate/lists`, qs.stringify(params));
  },
  add_fairs_cate(params) {
    return axios.post(`${base.bd}/admin/job_fairs_cate/saveadd`, qs.stringify(params));
  },
  edit_fairs_cate(params) {
    return axios.post(`${base.bd}/admin/job_fairs_cate/saveedit`, qs.stringify(params));
  },
  del_fairs_cate(params) {
    return axios.post(`${base.bd}/admin/job_fairs_cate/del`, qs.stringify(params));
  },

  get_fairs_entry(params) {
    return axios.post(`${base.bd}/admin/job_fairs_sign_up/lists`, qs.stringify(params));
  },
  add_fairs_entry(params) {
    return axios.post(`${base.bd}/admin/job_fairs_sign_up/saveadd`, qs.stringify(params));
  },
  edit_fairs_entry(params) {
    return axios.post(`${base.bd}/admin/job_fairs_sign_up/saveedit`, qs.stringify(params));
  },
  del_fairs_entry(params) {
    return axios.post(`${base.bd}/admin/job_fairs_sign_up/del`, qs.stringify(params));
  },
  get_skill_list(params) {
    return axios.post(`${base.bd}/admin/skill_train/lists`, qs.stringify(params));
  },
  add_skill_list(params) {
    return axios.post(`${base.bd}/admin/skill_train/saveadd`, qs.stringify(params));
  },
  edit_skill_list(params) {
    return axios.post(`${base.bd}/admin/skill_train/saveedit`, qs.stringify(params));
  },
  del_skill_list(params) {
    return axios.post(`${base.bd}/admin/skill_train/del`, qs.stringify(params));
  },
  get_skill_report(params) {
    return axios.post(`${base.bd}/admin/skill_train_sign_up/lists`, qs.stringify(params));
  },
  add_skill_report(params) {
    return axios.post(`${base.bd}/admin/skill_train_sign_up/saveadd`, qs.stringify(params));
  },
  edit_skill_report(params) {
    return axios.post(`${base.bd}/admin/skill_train_sign_up/saveedit`, qs.stringify(params));
  },
  del_skill_report(params) {
    return axios.post(`${base.bd}/admin/skill_train_sign_up/del`, qs.stringify(params));
  },

};
export default getJob;
