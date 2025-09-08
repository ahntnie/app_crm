import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getLottery = {


    get_nine_lottery_lists(params) {
        return axios.post(`${base.bd}/admin/flip_game/lists`, qs.stringify(params));
    },
    saveadd_nine_lottery_lists(params) {
        return axios.post(`${base.bd}/admin/flip_game/saveadd`, qs.stringify(params));
    },
    edit_nine_lottery_lists(params) {
        return axios.post(`${base.bd}/admin/flip_game/edit`, qs.stringify(params));
    },
    saveedit_nine_lottery_lists(params) {
        return axios.post(`${base.bd}/admin/flip_game/saveedit`, qs.stringify(params));
    },
    del_nine_lottery_lists(params) {
        return axios.post(`${base.bd}/admin/flip_game/del`, qs.stringify(params));
    },

    get_nine_lottery_reward(params) {
        return axios.post(`${base.bd}/admin/flip_game_pro/lists`, qs.stringify(params));
    },
    saveadd_nine_lottery_reward(params) {
        return axios.post(`${base.bd}/admin/flip_game_pro/saveadd`, qs.stringify(params));
    },
    edit_nine_lottery_reward(params) {
        return axios.post(`${base.bd}/admin/flip_game_pro/edit`, qs.stringify(params));
    },
    saveedit_nine_lottery_reward(params) {
        return axios.post(`${base.bd}/admin/flip_game_pro/saveedit`, qs.stringify(params));
    },
    del_nine_lottery_reward(params) {
        return axios.post(`${base.bd}/admin/flip_game_pro/del`, qs.stringify(params));
    },


    get_nine_lottery_order(params) {
        return axios.post(`${base.bd}/admin/flip_game_order/lists`, qs.stringify(params));
    },

};
export default getLottery;
