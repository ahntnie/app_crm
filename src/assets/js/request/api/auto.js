import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs";
import login from "./login"; // 根据需求是否导入qs模块
const getauto = {
    get_auto_list(params){                                 //自定义字段列表
        return axios.post(
            `${base.bd}/admin/excel_field/lists`,
            qs.stringify(params)
        );
    },
    edit_auto_list(params){
        return axios.post(
            `${base.bd}/admin/excel_field/saveadd`,
            qs.stringify(params)
        );
    },
    get_excel_list(params){
        return axios.post(
            `${base.bd}/admin/excel_auto/lists`,
            qs.stringify(params)
        );
    },
    get_excel_detail(params){
        return axios.post(
            `${base.bd}/admin/excel_auto/edit`,
            qs.stringify(params)
        );
    },
       get_sel_title(params){          //得到第二步左侧列表
        return axios.post(
            `${base.bd}/admin/excel_auto/show_title`,
            qs.stringify(params)
        );
    },
    upload_auto(params){
        return axios.post(
            `${base.bd}/admin/excel_auto/excel_in`,
            qs.stringify(params)
        );
    },
    get_search_title(params){
        return axios.post(
            `${base.bd}/admin/excel_auto/search_option`,
            qs.stringify(params)
        );
    },


};
export default getauto;