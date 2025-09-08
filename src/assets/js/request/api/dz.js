import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getDz = {
  
  //导入demo
  get_demo_excel(params) {
    return axios.post(`${base.bd}/admin/shangji_excel/show_title`, qs.stringify(params));
  },
  sumbmit_demo_excel:"/api/admin/shangji_excel/excel_in",

 
  //分类demo
  get_cate_demo(params) {
    return axios.post(`${base.bd}/admin/product_cate/lists_tree`, qs.stringify(params));
  },
  add_cate_demo(params) {
    return axios.post(`${base.bd}/admin/product_cate/saveadd`, qs.stringify(params));
  },
  edit_cate_demo(params) {
    return axios.post(`${base.bd}/admin/product_cate/saveedit`, qs.stringify(params));
  },
  del_cate_demo(params) {
    return axios.post(`${base.bd}/admin/product_cate/del`, qs.stringify(params));
  },

  //基本页demo
  get_page_demo(params) {
    return axios.post(`${base.bd}/admin/news/lists`, qs.stringify(params));
  },
  add_page_demo(params) {
    return axios.post(`${base.bd}/admin/news/saveadd`, qs.stringify(params));
  },
  edit_page_demo(params) {
    return axios.post(`${base.bd}/admin/news/saveedit`, qs.stringify(params));
  },
  del_page_demo(params) {
    return axios.post(`${base.bd}/admin/news/del`, qs.stringify(params));
  },


 get_day_reward(params) {
    return axios.post(`${base.bd}/admin/day_reward/lists`, qs.stringify(params));
  },
  add_day_reward(params) {
    return axios.post(`${base.bd}/admin/day_reward/saveadd`, qs.stringify(params));
  },
  edit_day_reward(params) {
    return axios.post(`${base.bd}/admin/day_reward/saveedit`, qs.stringify(params));
  },
  del_day_reward(params) {
    return axios.post(`${base.bd}/admin/day_reward/del`, qs.stringify(params));
  },


};
export default getDz;
