import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块

const getTour = {
  getProductCateTreeList(params) {
    return axios.post(
      `${base.bd}/admin/tour_cate/lists_tree`,
      qs.stringify(params)
    );
  },
  addProductCat(params) {
    return axios.post(
      `${base.bd}/admin/tour_cate/saveadd`,
      qs.stringify(params)
    );
  },
  delProductCat(params) {
    return axios.post(`${base.bd}/admin/tour_cate/del`, qs.stringify(params));
  },
  updateProductCat(params) {
    return axios.post(
      `${base.bd}/admin/tour_cate/saveedit`,
      qs.stringify(params)
    );
  },
  findProduct(params) {
    return axios.post(`${base.bd}/admin/tour_cate/edit`, qs.stringify(params));
  },
  sortProductCat(params) {
    return axios.post(
      `${base.bd}/admin/tour_cate/menu_sort`,
      qs.stringify(params)
    );
  },

  sortInputCat(params) {
    return axios.post(
      `${base.bd}/admin/tour_cate/sort_by_number`,
      qs.stringify(params)
    );
  },
  get_lists_son(params) {
    return axios.post(
      `${base.bd}/admin/tour_cate/lists_son`,
      qs.stringify(params)
    );
  }
};
export default getTour;
