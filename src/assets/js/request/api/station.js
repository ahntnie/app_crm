import base from "./base"; // 导入接口域名列表
import axios from "../http"; // 导入http中创建的axios实例
import qs from "qs"; // 根据需求是否导入qs模块
const getStation = {
  gas_station_lists(params) {
    return axios.post(`${base.bd}/admin/gas_station/lists`, qs.stringify(params));
  },
  gas_station_refresh(params) {
    return axios.post(`${base.bd}/admin/gas_station/refresh`, qs.stringify(params));
  },
  oil_card_lists(params) {
    return axios.post(`${base.bd}/admin/oil_card/lists`, qs.stringify(params));
  },
  oil_card_saveadd(params) {
    return axios.post(`${base.bd}/admin/oil_card/saveadd`, qs.stringify(params));
  },
  oil_card_saveedit(params) {
    return axios.post(`${base.bd}/admin/oil_card/saveedit`, qs.stringify(params));
  },
  oil_card_del(params) {
    return axios.post(`${base.bd}/admin/oil_card/del`, qs.stringify(params));
  },
  oil_card_order_lists(params) {
    return axios.post(`${base.bd}/admin/oil_card_order/lists`, qs.stringify(params));
  },
  jingdong_getBalanceDetail(params) {
    return axios.post(`${base.bd}/admin/jingdong/getBalanceDetail`, qs.stringify(params));
  },
  jingdong_getUnionBalance(params) {
    return axios.post(`${base.bd}/admin/jingdong/getUnionBalance`, qs.stringify(params));
  },
  jingdong_product_cate(params) {
    return axios.post(`${base.bd}/admin/jingdong/product_cate`, qs.stringify(params));
  },
  jingdong_get_product_sku(params) {
    return axios.post(`${base.bd}/admin/jingdong/get_product_sku`, qs.stringify(params));
  },
  jingdong_orderTrack(params) {
    return axios.post(`${base.bd}/admin/jingdong/orderTrack`, qs.stringify(params));
  },
  supply_chain_grouping(params) {
    return axios.post(`${base.bd}/admin/supply_chain/grouping`, qs.stringify(params));
  },
  supply_chain_product(params) {
    return axios.post(`${base.bd}/admin/supply_chain/product`, qs.stringify(params));
  },
  supply_chain_order(params) {
    return axios.post(`${base.bd}/admin/supply_chain/order`, qs.stringify(params));
  },
  //chain
  chain_page_index(params) {
    return axios.post(`${base.bd}/admin/chain_page/index`, qs.stringify(params));
  },
  chain_page_saveedit(params) {
    return axios.post(`${base.bd}/admin/chain_page/saveedit`, qs.stringify(params));
  },
  //operate_staff
  operate_staff_lists(params) {
    return axios.post(`${base.bd}/admin/operate_staff/lists`, qs.stringify(params));
  },
  operate_staff_saveadd(params) {
    return axios.post(`${base.bd}/admin/operate_staff/saveadd`, qs.stringify(params));
  },
  operate_staff_saveedit(params) {
    return axios.post(`${base.bd}/admin/operate_staff/saveedit`, qs.stringify(params));
  },
  operate_staff_del(params) {
    return axios.post(`${base.bd}/admin/operate_staff/del`, qs.stringify(params));
  },
  extract_stock_apply_lists(params) {
    return axios.post(`${base.bd}/admin/extract_stock/apply_lists`, qs.stringify(params));
  },
  extract_stock_savecheck(params) {
    return axios.post(`${base.bd}/admin/extract_stock/savecheck`, qs.stringify(params));
  },
  extract_stock_apply_del(params) {
    return axios.post(`${base.bd}/admin/extract_stock/apply_del`, qs.stringify(params));
  },
  extract_stock_stock_lists(params) {
    return axios.post(`${base.bd}/admin/extract_stock/stock_lists`, qs.stringify(params));
  },
  extract_stock_edit_stock(params) {
    return axios.post(`${base.bd}/admin/extract_stock/edit_stock`, qs.stringify(params));
  },
  //shareholder
  shareholder_lists(params) {
    return axios.post(`${base.bd}/admin/shareholder/lists`, qs.stringify(params));
  },
  shareholder_check(params) {
    return axios.post(`${base.bd}/admin/shareholder/check`, qs.stringify(params));
  },
  shareholder_del(params) {
    return axios.post(`${base.bd}/admin/shareholder/del`, qs.stringify(params));
  },
  shareholder_user_lists(params) {
    return axios.post(`${base.bd}/admin/shareholder/user_lists`, qs.stringify(params));
  },
  shareholder_saveedit(params) {
    return axios.post(`${base.bd}/admin/shareholder/saveedit`, qs.stringify(params));
  },
  shareholder_order_complete(params) {
    return axios.post(`${base.bd}/admin/shareholder/order_complete`, qs.stringify(params));
  },
  staff_record_lists(params) {
    return axios.post(`${base.bd}/admin/staff_record/lists`, qs.stringify(params));
  },
  staff_record_del(params) {
    return axios.post(`${base.bd}/admin/staff_record/del`, qs.stringify(params));
  },
  order_invoice_lists(params) {
    return axios.post(`${base.bd}/admin/order_invoice/lists`, qs.stringify(params));
  },
  order_invoice_saveedit(params) {
    return axios.post(`${base.bd}/admin/order_invoice/saveedit`, qs.stringify(params));
  },
  operate_staff_edit(params) {
    return axios.post(`${base.bd}/admin/operate_staff/edit`, qs.stringify(params));
  },
  staff_wages_lists(params) {
    return axios.post(`${base.bd}/admin/operate_staff/staff_wages_lists`, qs.stringify(params));
  },
  staff_money_lists(params) {
    return axios.post(`${base.bd}/admin/operate_staff/money_lists`, qs.stringify(params));
  },
  staff_operator_lists(params) {
    return axios.post(`${base.bd}/admin/operate_staff/operator_lists`, qs.stringify(params));
  },
  staff_record_lists(params) {
    return axios.post(`${base.bd}/admin/operate_staff/staff_record_lists`, qs.stringify(params));
  },
  work_time_lists(params) {
    return axios.post(`${base.bd}/admin/work_time/lists`, qs.stringify(params));
  },
  work_time_del(params) {
    return axios.post(`${base.bd}/admin/work_time/del`, qs.stringify(params));
  },
  work_time_saveedit(params) {
    return axios.post(`${base.bd}/admin/work_time/saveedit`, qs.stringify(params));
  },
  work_time_saveadd(params) {
    return axios.post(`${base.bd}/admin/work_time/saveadd`, qs.stringify(params));
  },
  extract_stock_savecheck_pl(params) {
    return axios.post(`${base.bd}/admin/extract_stock/savecheck_pl`, qs.stringify(params));
  },
  attendance_lists(params) {
    return axios.post(`${base.bd}/admin/attendance/lists`, qs.stringify(params));
  },
  attendance_del(params) {
    return axios.post(`${base.bd}/admin/attendance/del`, qs.stringify(params));
  },
  attendance_saveedit(params) {
    return axios.post(`${base.bd}/admin/attendance/saveedit`, qs.stringify(params));
  },
  approve_lists(params) {
    return axios.post(`${base.bd}/admin/approve/lists`, qs.stringify(params));
  },
  approve_del(params) {
    return axios.post(`${base.bd}/admin/approve/del`, qs.stringify(params));
  },
  approve_saveedit(params) {
    return axios.post(`${base.bd}/admin/approve/saveedit`, qs.stringify(params));
  },
  daily_lists(params) {
    return axios.post(`${base.bd}/admin/daily/lists`, qs.stringify(params));
  },
  daily_del(params) {
    return axios.post(`${base.bd}/admin/daily/del`, qs.stringify(params));
  },
  reimburse_lists(params) {
    return axios.post(`${base.bd}/admin/reimburse/lists`, qs.stringify(params));
  },
  reimburse_del(params) {
    return axios.post(`${base.bd}/admin/reimburse/del`, qs.stringify(params));
  },
  reimburse_saveedit(params) {
    return axios.post(`${base.bd}/admin/reimburse/saveedit`, qs.stringify(params));
  },
  clue_label_lists(params) {
    return axios.post(`${base.bd}/admin/clue_label/lists`, qs.stringify(params));
  },
  clue_label_lists_all(params) {
    return axios.post(`${base.bd}/admin/clue_label/lists_all`, qs.stringify(params));
  },
  clue_label_del(params) {
    return axios.post(`${base.bd}/admin/clue_label/del`, qs.stringify(params));
  },
  clue_label_saveadd(params) {
    return axios.post(`${base.bd}/admin/clue_label/saveadd`, qs.stringify(params));
  },
  clue_label_saveedit(params) {
    return axios.post(`${base.bd}/admin/clue_label/saveedit`, qs.stringify(params));
  },
  collection_lists(params) {
    return axios.post(`${base.bd}/admin/collection/lists`, qs.stringify(params));
  },
  collection_del(params) {
    return axios.post(`${base.bd}/admin/collection/del`, qs.stringify(params));
  },
  collection_saveadd(params) {
    return axios.post(`${base.bd}/admin/collection/saveadd`, qs.stringify(params));
  },
  collection_saveedit(params) {
    return axios.post(`${base.bd}/admin/collection/saveedit`, qs.stringify(params));
  },
  contract_template_lists(params) {
    return axios.post(`${base.bd}/admin/contract_template/lists`, qs.stringify(params));
  },
  contract_template_saveadd(params) {
    return axios.post(`${base.bd}/admin/contract_template/saveadd`, qs.stringify(params));
  },
  contract_template_saveedit(params) {
    return axios.post(`${base.bd}/admin/contract_template/saveedit`, qs.stringify(params));
  },
  contract_template_del(params) {
    return axios.post(`${base.bd}/admin/contract_template/del`, qs.stringify(params));
  },
  contract_template_lists_all(params) {
    return axios.post(`${base.bd}/admin/contract_template/lists_all`, qs.stringify(params));
  },
  contract_proper_lists_all(params) {
    return axios.post(`${base.bd}/admin/contract_proper/lists_all`, qs.stringify(params));
  },
  contract_proper_saveadd(params) {
    return axios.post(`${base.bd}/admin/contract_proper/saveadd`, qs.stringify(params));
  },
  contract_proper_saveedit(params) {
    return axios.post(`${base.bd}/admin/contract_proper/saveedit`, qs.stringify(params));
  },
  contract_proper_del(params) {
    return axios.post(`${base.bd}/admin/contract_proper/del`, qs.stringify(params));
  },
  collection_lists_all(params) {
    return axios.post(`${base.bd}/admin/collection/lists_all`, qs.stringify(params));
  },
  contract_custom_lists(params) {
    return axios.post(`${base.bd}/admin/contract_custom/lists`, qs.stringify(params));
  },
  contract_custom_saveadd(params) {
    return axios.post(`${base.bd}/admin/contract_custom/saveadd`, qs.stringify(params));
  },
  contract_custom_saveedit(params) {
    return axios.post(`${base.bd}/admin/contract_custom/saveedit`, qs.stringify(params));
  },
  contract_custom_del(params) {
    return axios.post(`${base.bd}/admin/contract_custom/del`, qs.stringify(params));
  },
  contract_lists(params) {
    return axios.post(`${base.bd}/admin/contract/lists`, qs.stringify(params));
  },
  contract_saveedit(params) {
    return axios.post(`${base.bd}/admin/contract/saveedit`, qs.stringify(params));
  },
  contract_del(params) {
    return axios.post(`${base.bd}/admin/contract/del`, qs.stringify(params));
  },
  reimburse_save_money(params) {
    return axios.post(`${base.bd}/admin/reimburse/save_money`, qs.stringify(params));
  },
  equity_coupon_lists(params) {
    return axios.post(`${base.bd}/admin/equity_coupon/lists`, qs.stringify(params));
  },
  equity_coupon_saveadd(params) {
    return axios.post(`${base.bd}/admin/equity_coupon/saveadd`, qs.stringify(params));
  },
  equity_coupon_saveedit(params) {
    return axios.post(`${base.bd}/admin/equity_coupon/saveedit`, qs.stringify(params));
  },
  equity_coupon_del(params) {
    return axios.post(`${base.bd}/admin/equity_coupon/del`, qs.stringify(params));
  },

  market_channel_lists(params) {
    return axios.post(`${base.bd}/admin/market_channel/lists`, qs.stringify(params));
  },
  market_channel_saveadd(params) {
    return axios.post(`${base.bd}/admin/market_channel/saveadd`, qs.stringify(params));
  },
  market_channel_saveedit(params) {
    return axios.post(`${base.bd}/admin/market_channel/saveedit`, qs.stringify(params));
  },
  market_channel_del(params) {
    return axios.post(`${base.bd}/admin/market_channel/del`, qs.stringify(params));
  },

  vip_system_cate_lists(params) {
    return axios.post(`${base.bd}/admin/vip_system_cate/lists`, qs.stringify(params));
  },
  vip_system_cate_saveadd(params) {
    return axios.post(`${base.bd}/admin/vip_system_cate/saveadd`, qs.stringify(params));
  },
  vip_system_cate_saveedit(params) {
    return axios.post(`${base.bd}/admin/vip_system_cate/saveedit`, qs.stringify(params));
  },
  vip_system_cate_del(params) {
    return axios.post(`${base.bd}/admin/vip_system_cate/del`, qs.stringify(params));
  },
  get_staff_wages_lists(params) {
    return axios.post(`${base.bd}/admin/staff_wages/lists`, qs.stringify(params));
  },
  staff_wages_saveadd(params) {
    return axios.post(`${base.bd}/admin/staff_wages/saveadd`, qs.stringify(params));
  },
  staff_wages_staff_wages_lists(params) {
    return axios.post(`${base.bd}/admin/staff_wages/staff_wages_lists`, qs.stringify(params));
  },
  operate_staff_lists_all(params) {
    return axios.post(`${base.bd}/admin/operate_staff/lists_all`, qs.stringify(params));
  },
  task_oa_record_lists(params) {
    return axios.post(`${base.bd}/admin/task_oa/record_lists`, qs.stringify(params));
  },
  task_oa_lists(params) {
    return axios.post(`${base.bd}/admin/task_oa/lists`, qs.stringify(params));
  },
  task_oa_saveedit(params) {
    return axios.post(`${base.bd}/admin/task_oa/saveedit`, qs.stringify(params));
  },
  material_lists(params) {
    return axios.post(`${base.bd}/admin/material/lists`, qs.stringify(params));
  },
  material_saveadd(params) {
    return axios.post(`${base.bd}/admin/material/saveadd`, qs.stringify(params));
  },
  material_saveedit(params) {
    return axios.post(`${base.bd}/admin/material/saveedit`, qs.stringify(params));
  },
  material_del(params) {
    return axios.post(`${base.bd}/admin/material/del`, qs.stringify(params));
  },
  material_check(params) {
    return axios.post(`${base.bd}/admin/material/check`, qs.stringify(params));
  },
  operate_staff_show(params) {
    return axios.post(`${base.bd}/admin/operate_staff/show`, qs.stringify(params));
  },

  jushuitan(params) {
    return axios.post(`${base.bd}/admin/jushuitan/product_cate`, qs.stringify(params));
  },
  jushuitan_del(params) {
    return axios.post(`${base.bd}/admin/emptys/jushuitan`, qs.stringify(params));
  },


};

export default getStation;