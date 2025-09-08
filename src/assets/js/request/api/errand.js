import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块

const getErrand = {
    get_buy_cate(params) {
        return axios.post(`${base.bd}/admin/run_cate/lists`, qs.stringify(params));
    },
    add_buy_cate(params) {
        return axios.post(`${base.bd}/admin/run_cate/saveadd`, qs.stringify(params));
    },
    edit_buy_cate(params) {
        return axios.post(`${base.bd}/admin/run_cate/saveedit`, qs.stringify(params));
    },
    del_buy_cate(params) {
        return axios.post(`${base.bd}/admin/run_cate/del`, qs.stringify(params));
    },
    single_buy_cate(params) {
        return axios.post(`${base.bd}/admin/run_cate/edit`, qs.stringify(params));
    },
};
export default getErrand;
