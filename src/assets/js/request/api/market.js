import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getMarket = {


    get_market_list(params) {
        return axios.post(`${base.bd}/admin/old_transactions/lists`, qs.stringify(params));
    },
    add_market_list(params) {
        return axios.post(`${base.bd}/admin/old_transactions/saveadd`, qs.stringify(params));
    },
    edit_market_list(params) {
        return axios.post(`${base.bd}/admin/old_transactions/saveedit`, qs.stringify(params));
    },
    single_market_list(params) {
        return axios.post(`${base.bd}/admin/old_transactions/edit`, qs.stringify(params));
    },
    del_market_list(params) {
        return axios.post(`${base.bd}/admin/old_transactions/del`, qs.stringify(params));
    },



};
export default getMarket;
