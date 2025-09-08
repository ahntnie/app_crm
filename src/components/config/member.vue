<template>
  <div class="" v-loading="load" style="overflow:auto">
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      :isHaveExport="false"
      :isHavePagination="false"
      :isHaveAdd="false"
      :isShow="false"
      :isShowBottom="false"
    >
    <template v-slot:headRight>
        <div class="fx head-right-icon" @click="memAdd" @keydown.13="memAdd">
          <p><i class="el-icon-edit"></i>&nbsp;&nbsp;保存</p>
        </div>
        <div class="fx head-right-icon" @click="clearall">
          <p><i class="el-icon-delete"></i>&nbsp;&nbsp;清空</p>
        </div>
      </template>
      <template v-slot:table>
        <el-row class=" on">
          <div class="content-right on">
            <div class="diy clearfix on">
              <div id="diy-phone" class="no-border">
                <div class="diy-phone-header">
                  <div class="diy-phone-title j-pagetitle meb_set">会员主页</div>
                </div>
                <div class="diy-phone-contain">
                  <div class="userinfo_body" :style="{
                    background: `url(${bgImgUrl}) no-repeat center top/100% auto`,
                  }">
                    <div class="userinfo_top_setting userinfo_padding">
                      <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/top_1.png" alt="" v-if="topCheck.sz" style="width: 19px;height: 19px;object-fit: cover;margin-left: auto;">
                    
                        <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/top_2.png" alt="" style="width: 19px;height: 19px;object-fit: cover;margin-left: 12.5px;">
                     
                        <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/top_3.png" alt="" v-if="topCheck.sms"  style="width: 19px;height: 19px;object-fit: cover;margin-left: 12.5px;">
                     
                       
                    </div>

                    <div class="userinfo_top_name userinfo_padding">
                      <div class="userinfo_top_name_avatar">
                        <img src="./../../assets/img/avauser.jpg" />
                        <span>游客</span>
                      </div>
                      <div class="userinfo_top_name_info">
                        <span class="top_name_nickname">用户昵称</span>
                        <div class="userinfo_top_name_bottom">
                          <div class="top_name_invite">
                            <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/star.png" />
                            <span>邀请码：888888</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="userinfo_padding">
                      <div class="userinfo_top_order">
                        <div class="userinfo_top_share" v-if="topCheck.hym">
                          <div class="">
                            <span>邀请好友</span>
                            <span>{{ title1 }}</span>
                          </div>
                          <div class="">
                            立即邀请
                          </div>
                        </div>
                        <div class="order_box"
                          v-if="my_orderListCheckList.dfk || my_orderListCheckList.dfh || my_orderListCheckList.dsh || my_orderListCheckList.dpj || my_orderListCheckList.sh">
                          <div class="order_scrool" scroll-x="true" style="white-space: nowrap">
                            <div class="order_scrool_box">
                              <div class="order_item" v-if="my_orderListCheckList.dfk">
                                <div class="order_item_icon">
                                  <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_1.png" />
                                </div>
                                <span>{{ my_orderListCheckList.dfk }}</span>
                              </div>
                              <div class="order_item" v-if="my_orderListCheckList.dfh">
                                <div class="order_item_icon">
                                  <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_2.png" />
                                </div>
                                <span>{{ my_orderListCheckList.dfh }}</span>
                              </div>
                              <div class="order_item" v-if="my_orderListCheckList.dsh">
                                <div class="order_item_icon">
                                  <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_3.png" />
                                </div>

                                <span>{{ my_orderListCheckList.dsh }}</span>
                              </div>
                              <div class="order_item" v-if="my_orderListCheckList.dpj">
                                <div class="order_item_icon">
                                  <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_4.png" />
                                </div>
                                <span>{{ my_orderListCheckList.dpj }}</span>
                              </div>
                              <div class="order_item" v-if="my_orderListCheckList.sh">
                                <div class="order_item_icon">
                                  <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_5.png" />
                                </div>
                                <span>{{ my_orderListCheckList.sh }}</span>
                              </div>
                              <div class="order_item" v-if="my_orderListCheckList.run">
                                <div class="order_item_icon">
                                  <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_6.png" />
                                </div>
                                <span>{{ my_orderListCheckList.run || '跑腿订单' }}</span>
                              </div>
                            </div>
                          </div>
                          <div class="order_item order_item_all">
                            <div class="order_item_icon">
                              <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/order_7.png" />
                            </div>
                            <span>全部订单</span>
                          </div>
                        </div>

                      </div>
                    </div>

                    <div class="userinfo_padding userinfo_margintop"
                      v-if="toolListCheckList.scsp || toolListCheckList.foot">
                      <div class="userinfo_foot">
                        <div class="userinfo_foot_item" v-if="toolListCheckList.scsp">
                          <div class="">
                            <span>我的收藏</span>
                            <div class="">
                              <span>点击立即查看</span>
                            </div>
                          </div>
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/attention.png" />
                        </div>
                        <div class="userinfo_foot_item" v-if="toolListCheckList.foot">
                          <div class="">
                            <span>我的足迹</span>
                            <div class="">
                              <span>历史浏览记录</span>
                            </div>
                          </div>
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/foot.png" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="diy-conitem">

                    <div class="mymember_card" v-if="check_auction">
                      <div class="fx mymember_card_2">
                        <p>竞拍订单</p>
                      </div>
                      <div class="fx mymember_card_4 w20">
                        <div v-if="auctioncheckList.cpz">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/auction_1.png" />
                          <p>{{ auctioncheckList.cpz || "参拍中" }}</p>
                        </div>
                        <div v-if="auctioncheckList.whp"> <img
                            src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/auction_2.png" />
                          <p>{{ auctioncheckList.whp || "未获拍" }}</p>
                        </div>
                        <div v-if="auctioncheckList.dzf"> <img
                            src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/auction_3.png" />
                          <p>{{ auctioncheckList.dzf || "待支付" }}</p>
                        </div>
                        <div v-if="auctioncheckList.yhp"> <img
                            src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/auction_4.png" />
                          <p>{{ auctioncheckList.yhp || "已获拍" }}</p>
                        </div>
                        <div v-if="auctioncheckList.ylp"> <img
                            src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/auction_5.png" />
                          <p>{{ auctioncheckList.ylp || "已流拍" }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_hotel && $store.state.plugin.hotel && $store.state.plugin.hotel.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>酒店订单</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="hotelCheckList.jddd">
                          <img src="./../../assets/img/meb/hotel/icon01.png" />
                          <p>{{ hotelCheckList.jddd }}</p>
                        </div>
                        <div v-if="hotelCheckList.dzf">
                          <img src="./../../assets/img/meb/hotel/icon02.png" />
                          <p>{{ hotelCheckList.dzf }}</p>
                        </div>
                        <div v-if="hotelCheckList.drz">
                          <img src="./../../assets/img/meb/hotel/icon03.png" />
                          <p>{{ hotelCheckList.drz }}</p>
                        </div>
                        <div v-if="hotelCheckList.dpj">
                          <img src="./../../assets/img/meb/hotel/icon04.png" />
                          <p>{{ hotelCheckList.dpj }}</p>
                        </div>
                      </div>
                    </div>

                    <div v-if="check_tool" class="mymember_card">
                      <div class="fx mymember_card_2">
                        <p>会员工具</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="toolListCheckList.wdhb">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_1.png" alt />
                          <p>{{ toolListCheckList.wdhb || "我的红包" }}</p>
                        </div>
                        <div v-if="toolListCheckList.scdp">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_3.png" alt />
                          <p>{{ toolListCheckList.scdp || "资金互转" }}</p>
                        </div>
                        <div v-if="toolListCheckList.zjdh">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_2.png" alt />
                          <p>{{ toolListCheckList.zjdh || "资金兑换" }}</p>
                        </div>
                        <div v-if="toolListCheckList.shsz">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_6.png" alt />
                          <p>{{ toolListCheckList.shsz || "申请商户" }}</p>
                        </div>
                        <div v-if="toolListCheckList.hbrw">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_6.png" alt />
                          <p>{{ toolListCheckList.hbrw || "红包任务" }}</p>
                        </div>
                        <div class="vip_tool_item" v-if="toolListCheckList.shdd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_7.png" alt />
                          <p>
                            {{ toolListCheckList.shdd || '代理中心' }}
                          </p>
                        </div>
                        <div v-if="toolListCheckList.wzy">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/drag/drag_user.png" alt />
                          <p>{{ toolListCheckList.wzy || "微展业" }}</p>
                        </div>
                        <div v-if="toolListCheckList.wdkh">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/drag/drag_wdkh.png" alt />
                          <p>{{ toolListCheckList.wdkh || "我的客户" }}</p>
                        </div>
                        <div v-if="toolListCheckList.gjjl">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/drag/drag_gjjl.png" alt />
                          <p>{{ toolListCheckList.gjjl || "跟进记录" }}</p>
                        </div>
                        <div v-if="toolListCheckList.jfsc">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_6.png" alt />
                          <p>{{ toolListCheckList.jfsc || "积分商城" }}</p>
                        </div>
                        <div v-if="toolListCheckList.gpcj">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_10.png" alt />
                          <p>{{ toolListCheckList.gpcj || "公排点位" }}</p>
                        </div>
                        <div v-if="toolListCheckList.dzpzdcj">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_11.png" alt />
                          <p>{{ toolListCheckList.dzpzdcj || "抽奖中心" }}</p>
                        </div>
                        <!-- <div v-if="toolListCheckList.write">
                          <img src="./../../assets/img/meb/vip_wzy.png" alt />
                          <p>{{ toolListCheckList.write || "线下核销" }}</p>
                        </div> -->
                        <div v-if="toolListCheckList.xcxkf">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_15.png" alt />
                          <p>{{ toolListCheckList.xcxkf || "客服" }}</p>
                        </div>
                        <div v-if="toolListCheckList.pgjl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_2.png" alt />
                          <p>{{ toolListCheckList.pgjl || "拼购记录" }}</p>
                        </div>
                        <div v-if="toolListCheckList.lpk">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_6.png" alt />
                          <p>{{ toolListCheckList.lp || "礼品卡" }}</p>
                        </div>
                        <div v-if="toolListCheckList.zlxj">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_15.png" alt />
                          <p>{{ toolListCheckList.zlxj || "助力" }}</p>
                        </div>
                        <div v-if="toolListCheckList.yggl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_5.png" alt />
                          <p>{{ toolListCheckList.yggl || "员工管理" }}</p>
                        </div>
                        <div v-if="toolListCheckList.gxgd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_8.png" alt />
                          <p>{{ toolListCheckList.gxgd || "申请股东" }}</p>
                        </div>
                        <div v-if="toolListCheckList.wdht">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_12.png" alt />
                          <p>{{ toolListCheckList.wdht || "我的合同" }}</p>
                        </div>
                        <div v-if="toolListCheckList.qszx">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_13.png" alt />
                          <p>{{ toolListCheckList.qszx || "骑手中心" }}</p>
                        </div>
                        <div v-if="toolListCheckList.sfzx">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_17.png" alt />
                          <p>{{ toolListCheckList.sfzx || "师傅中心" }}</p>
                        </div>
                        <div v-if="toolListCheckList.zdyjz">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/vip_16.png" alt />
                          <p>{{ toolListCheckList.zdyjz || "自定义加钟" }}</p>
                        </div>

                        <div v-for="(item, i) in customToolList" :key="i">
                          <img :src="item.menu_pic" />
                          <p>{{ item.menu_title }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card" v-if="check_sqwd">
                      <div class="fx mymember_card_2">
                        <p>社群微店</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="sqwdcheckList.wdwd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/sqwd_1.png" alt />
                          <p>{{ sqwdcheckList.wdwd || "我的微店" }}</p>
                        </div>
                        <div v-if="sqwdcheckList.glsp">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/sqwd_2.png" alt />
                          <p>{{ sqwdcheckList.glsp || "管理商品" }}</p>
                        </div>
                        <div v-if="sqwdcheckList.wdzl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/sqwd_3.png" alt />
                          <p>{{ sqwdcheckList.wdzl || "微店设置" }}</p>
                        </div>
                        <div v-if="sqwdcheckList.gldd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/sqwd_4.png" alt />
                          <p>{{ sqwdcheckList.gldd || "微店订单" }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card" v-if="check_qsps">
                      <div class="fx mymember_card_2">
                        <p>骑手工作台</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="qspscheckList.wyld">
                          <img src="./../../assets/img/meb/qs/20.png" alt />
                          <p>{{ qspscheckList.wyld }}</p>
                        </div>
                        <div v-if="qspscheckList.psz">
                          <img src="./../../assets/img/meb/qs/22.png" alt />
                          <p>{{ qspscheckList.psz }}</p>
                        </div>
                        <div v-if="qspscheckList.yps">
                          <img src="./../../assets/img/meb/qs/21.png" alt />
                          <p>{{ qspscheckList.yps }}</p>
                        </div>
                        <div v-if="qspscheckList.yjmx">
                          <img src="./../../assets/img/meb/qs/23.png" alt />
                          <p>{{ qspscheckList.yjmx }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_yuncang && $store.state.plugin.ycxt && $store.state.plugin.ycxt.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>我的云仓</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="yuncangcheckList.yc_wyjh">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_1.png" alt />
                          <p>{{ yuncangcheckList.yc_wyjh }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_ddgl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_2.png" alt />
                          <p>{{ yuncangcheckList.yc_ddgl }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_yclv">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_3.png" alt />
                          <p>{{ yuncangcheckList.yc_yclv }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_wdyc">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_4.png" alt />
                          <p>{{ yuncangcheckList.yc_wdyc }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_lscc">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_5.png" alt />
                          <p>{{ yuncangcheckList.yc_lscc }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_hhgl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_6.png" alt />
                          <p>{{ yuncangcheckList.yc_hhgl }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_zzzs">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_7.png" alt />
                          <p>{{ yuncangcheckList.yc_zzzs }}</p>
                        </div>
                        <div v-if="yuncangcheckList.yc_scsj">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/yuncang_8.png" alt />
                          <p>{{ yuncangcheckList.yc_scsj }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_rwds && $store.state.plugin.rwds && $store.state.plugin.rwds.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>任务大厅</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="rwdscheckList.rwdt">
                          <img src="./../../assets/img/meb/task_rwdt.png" alt />
                          <p>{{ rwdscheckList.rwdt }}</p>
                        </div>
                        <div v-if="rwdscheckList.fbrw">
                          <img src="./../../assets/img/meb/task_fbrw.png" alt />
                          <p>{{ rwdscheckList.fbrw }}</p>
                        </div>
                        <div v-if="rwdscheckList.bmdrw">
                          <img src="./../../assets/img/meb/task_bmdrw.png" />
                          <p>{{ rwdscheckList.bmdrw }}</p>
                        </div>
                        <div v-if="rwdscheckList.dqrrw">
                          <img src="./../../assets/img/meb/task_dqrrw.png" />
                          <p>{{ rwdscheckList.dqrrw }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_flxx && $store.state.plugin.flxx && $store.state.plugin.flxx.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>分类信息</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="flxxcheckList.fl_tcfb">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/flxx_1.png" alt />
                          <p>{{ flxxcheckList.fl_tcfb }}</p>
                        </div>
                        <div v-if="flxxcheckList.fl_yyfw">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/flxx_2.png" alt />
                          <p>{{ flxxcheckList.fl_yyfw }}</p>
                        </div>
                        <div v-if="flxxcheckList.fl_wdxx">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/flxx_3.png" alt />
                          <p>{{ flxxcheckList.fl_wdxx }}</p>
                        </div>
                        <div v-if="flxxcheckList.fl_wdpl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/flxx_4.png" alt />
                          <p>{{ flxxcheckList.fl_wdpl }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_live && $store.state.plugin.zbcj && $store.state.plugin.zbcj.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>直播电商</p>
                        <p>添加短视频</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="livecheckList.live_zb">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/zb_1.png" alt />
                          <p>{{ livecheckList.live_zb || "发起直播" }}</p>
                        </div>
                        <div v-if="livecheckList.live_gz">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/zb_3.png" alt />
                          <p>{{ livecheckList.live_gz || "我的关注" }}</p>
                        </div>
                        <div v-if="livecheckList.live_hf">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/zb_4.png" alt />
                          <p>{{ livecheckList.live_hf || "我的主页" }}</p>
                        </div>
                        <div v-if="livecheckList.live_dd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/zb_5.png" alt />
                          <p>{{ livecheckList.live_dd || "我的评论" }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_djpt && $store.state.plugin.djpt && $store.state.plugin.djpt.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>代驾平台</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="djptcheckList.wydj">
                          <img src="./../../assets/img/meb/wydj.png" alt />
                          <p>{{ djptcheckList.wydj }}</p>
                        </div>
                        <div v-if="djptcheckList.djxc">
                          <img src="./../../assets/img/meb/djxc.png" alt />
                          <p>{{ djptcheckList.djxc }}</p>
                        </div>
                        <div v-if="djptcheckList.djsj">
                          <img src="./../../assets/img/meb/djsj.png" alt />
                          <p>司机中心</p>
                        </div>
                        <div v-if="djptcheckList.djdl">
                          <img src="./../../assets/img/meb/djdl.png" alt />
                          <p>{{ djptcheckList.djdl || "申请代理" }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_yuyue && $store.state.plugin.yymk && $store.state.plugin.yymk.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>预约门店</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="yuyuecheckList.yy_wdmd">
                          <img src="./../../assets/img/meb/md/32.png" alt />
                          <p>{{ yuyuecheckList.yy_wdmd }}</p>
                        </div>
                        <div v-if="yuyuecheckList.yy_ddgl">
                          <img src="./../../assets/img/meb/md/30.png" alt />
                          <p>{{ yuyuecheckList.yy_ddgl }}</p>
                        </div>
                        <div v-if="yuyuecheckList.yy_smqr">
                          <img src="./../../assets/img/meb/md/33.png" alt />
                          <p>{{ yuyuecheckList.yy_smqr }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_wcrm && $store.state.plugin.wcrm && $store.state.plugin.wcrm.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>CRM</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="wcrmCheckList.ghkh">
                          <img src="@/assets/img/meb/public.png" alt />
                          <p>{{ wcrmCheckList.ghkh }}</p>
                        </div>
                        <div v-if="wcrmCheckList.wdkh">
                          <img src="@/assets/img/meb/mineclinet.png" alt />
                          <p>{{ wcrmCheckList.wdkh }}</p>
                        </div>
                        <div v-if="wcrmCheckList.wdcj">
                          <img src="@/assets/img/meb/end.png" alt />
                          <p>{{ wcrmCheckList.wdcj }}</p>
                        </div>
                        <div v-if="wcrmCheckList.wdsy">
                          <img src="@/assets/img/meb/minegrow.png" alt />
                          <p>{{ wcrmCheckList.wdsy }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_tzzt && $store.state.plugin.xxmk && $store.state.plugin.xxmk.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>团长自提</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="tzztListCheckList.smqr">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/tzzt_1.png" alt />
                          <p>{{ tzztListCheckList.smqr || "扫码确认" }}</p>
                        </div>
                        <div v-if="tzztListCheckList.dthdd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/tzzt_3.png" alt />
                          <p>{{ tzztListCheckList.dthdd || "待提货订单" }}</p>
                        </div>
                        <div v-if="tzztListCheckList.ythdd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/tzzt_4.png" alt />
                          <p>{{ tzztListCheckList.ythdd || "已提货订单" }}</p>
                        </div>
                        <div v-if="tzztListCheckList.xgtzxx">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/tzzt_5.png" alt />
                          <p>{{ tzztListCheckList.xgtzxx || "信息修改" }}</p>
                        </div>
                      </div>
                    </div>
                    <div class="mymember_card"
                      v-if="check_esjysc && $store.state.plugin.esjysc && $store.state.plugin.esjysc.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>闲置市场</p>
                        <span v-if="esjyscCheckList.fbxz" style="font-size:12px;color:#999999">发布闲置</span>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="esjyscCheckList.wfbd">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/trends_1.png" alt />
                          <p>{{ esjyscCheckList.wfbd }}</p>
                        </div>
                        <div v-if="esjyscCheckList.wmcd">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/trends_2.png" alt />
                          <p>{{ esjyscCheckList.wmcd }}</p>
                        </div>
                        <div v-if="esjyscCheckList.wmdd">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/trends_3.png" alt />
                          <p>{{ esjyscCheckList.wmdd }}</p>
                        </div>
                        <div v-if="esjyscCheckList.scxz">
                          <img src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/user/trends_4.png" alt />
                          <p>{{ esjyscCheckList.scxz }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_qiuzhi && $store.state.plugin.zpxt && $store.state.plugin.zpxt.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>求职招聘</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="qiuzhiCheckList.zpxt_wyzp">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_1.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_wyzp || '我要招聘' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_wdjl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_2.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_wdjl || '我的简历' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_ppzw">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_3.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_ppzw || '匹配职位' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_ybmpx">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_4.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_ybmpx || '已报名培训' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_ytjl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_5.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_ytjl || '已投简历' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_sdmsyq">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_6.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_sdmsyq || '面试邀请' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_dwgxq">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_7.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_dwgxq || '对我感兴趣' }}</p>
                        </div>
                        <div v-if="qiuzhiCheckList.zpxt_wdsc">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/job_8.png" alt />
                          <p>{{ qiuzhiCheckList.zpxt_wdsc || '我的收藏' }}</p>
                        </div>
                      </div>
                    </div>
                    <div class="mymember_card"
                      v-if="check_zhaopin && $store.state.plugin.zpxt && $store.state.plugin.zpxt.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>求职招聘</p>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="zhaopinCheckList.zpxt_wyqz">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_1.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_wyqz || '我要求职' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_qyzl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_2.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_qyzl || '企业资料' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_gwbj">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_3.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_gwbj || '岗位编辑' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_pprc">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_4.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_pprc || '匹配人才' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_msyq">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_5.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_msyq || '面试邀请' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_ysjl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_6.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_ysjl || '已收简历' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_wscd">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_7.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_wscd || '我收藏的' }}</p>
                        </div>
                        <div v-if="zhaopinCheckList.zpxt_zph">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_8.png" alt />
                          <p>{{ zhaopinCheckList.zpxt_zph || '招聘会' }}</p>
                        </div>
                      </div>
                    </div>

                    <div class="mymember_card"
                      v-if="check_qzdt && $store.state.plugin.qzdt && $store.state.plugin.qzdt.is_open == 1">
                      <div class="fx mymember_card_2">
                        <p>圈子动态</p>
                        <span v-if="qzdtCheckList.fbdt" style="font-size:12px;color:#999999">{{ qzdtCheckList.fbdt
                          ||'发布动态'}}</span>
                      </div>
                      <div class="fx mymember_card_4">
                        <div v-if="qzdtCheckList.wdfb">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_1.png" alt />
                          <p>{{ qzdtCheckList.wdfb || '我发布的' }}</p>
                        </div>
                        <div v-if="qzdtCheckList.wdfs">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_2.png" alt />
                          <p>{{ qzdtCheckList.wdfs || '我的粉丝' }}</p>
                        </div>
                        <div v-if="qzdtCheckList.wdgz">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_3.png" alt />
                          <p>{{ qzdtCheckList.wdgz || '我的关注' }}</p>
                        </div>
                        <div v-if="qzdtCheckList.wdpl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/boss_4.png" alt />
                          <p>{{ qzdtCheckList.wdpl || '我的评论' }}</p>
                        </div>

                      </div>
                    </div>

                    <!-- <div class="mymember_card" v-if="check_new_power">
                      <div class="fx mymember_card_2">
                        <p>会员活动特权</p>
                      </div>
                      <div class="fx mymember_card_5">
                        <div v-if="new_powerrListCheckList.zqqd">
                          <img src="./../../assets/img/meb/novice_zqqd.png" />
                        </div>
                        <div v-if="new_powerrListCheckList.jfcq">
                          <img src="./../../assets/img/meb/novice_jfcq.png" />
                        </div>
                        <div v-if="new_powerrListCheckList.agccn">
                          <img src="./../../assets/img/meb/novice_agccl.png" />
                        </div>
                        <div v-if="new_powerrListCheckList.hbrw">
                          <img src="./../../assets/img/meb/novice_hbrw.png" />
                        </div>
                      </div>
                    </div> -->

                    <div class="userinfo_padding userinfo_margintop" v-if="check_m_data">
                      <div class="userinfo_team">
                        <div class="userinfo_team_title">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/invite_title.png"
                            mode="heightFix" />
                          <div class="" @click="$Router.push('/pages/user/team/team')">
                            <span>查看详情</span>
                          </div>
                        </div>
                        <div class="userinfo_team_box">
                          <div class="userinfo_team_item userinfo_team_item1">
                            <span>我的好友</span>
                            <span>99</span>
                            <div class="" v-if="m_dataListCheckList.m_1">
                              立即邀请
                            </div>
                          </div>
                          <div class="userinfo_team_item userinfo_team_item2">
                            <span>我的团队</span>
                            <span>99</span>
                            <div class="" v-if="m_dataListCheckList.m_1">
                              立即邀请
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div class="mymember_card" v-if="check_foot">
                      <div class="fx mymember_card_4">
                        <div v-if="footListCheckList.kfzx">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/other_1.png" alt />
                          <p>{{ footListCheckList.kfzx || "客服中心" }}</p>
                        </div>
                        <div v-if="footListCheckList.fpfw">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/other_2.png" alt />
                          <p>{{ footListCheckList.fpfw || "发票服务" }}</p>
                        </div>
                        <div v-if="footListCheckList.dzgl">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/other_3.png" alt />
                          <p>{{ footListCheckList.dzgl || "地址管理" }}</p>
                        </div>
                        <div v-if="footListCheckList.yjfk">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/other_4.png" alt />
                          <p>{{ footListCheckList.yjfk || "意见反馈" }}</p>
                        </div>
                        <div v-if="footListCheckList.hzsq">
                          <img src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/other_5.png" alt />
                          <p>{{ footListCheckList.hzsq || "合作申请" }}</p>
                        </div>
                      </div>
                    </div>

                    <template v-if="check_recommend">
                      <div class="fx mymember_cnxh">
                        <img src="@/assets/img/meb/06.png" />
                        <span>猜你喜欢</span>
                        <img src="@/assets/img/meb/05.png" />
                      </div>

                      <ul class="clearfix">
                        <li class="bo_huiyuan_li4">
                          <img class="bo_huiyuan_img7" src="../../assets/img/meb/shops.jpg" />
                          <div class="bo_huiyuan_div12">女包包女2021韩版春夏...</div>
                          <div class="bo_huiyuan_div14">
                            <span class="bo_huiyuan_span3">￥260.00</span>
                          </div>
                        </li>
                        <li class="bo_huiyuan_li4">
                          <img class="bo_huiyuan_img7" src="../../assets/img/meb/shops.jpg" />
                          <div class="bo_huiyuan_div12">女包包女2021韩版春夏...</div>
                          <div class="bo_huiyuan_div14">
                            <span class="bo_huiyuan_span3">￥260.00</span>
                          </div>
                        </li>
                      </ul>
                    </template>
                  </div>
                </div>
              </div>
              <div id="diy-ctrl">
                <div class="diy-ctrl-item diy-ctrl-items on" style="position: relative">
                  <div>
                    <el-radio-group v-model="ratingId">
                      <el-radio-button v-for="item in ratinglist" :label="item.id" :key="item.title">{{ item.title
                        }}</el-radio-button>
                    </el-radio-group>
                  </div>
                  <div class="tl">
                    <div class="formitems">
                      <div class="form-controls leb_check_width" style="padding-top: 15px !important">
                        <el-checkbox v-model="checkedAll">是否应用所有等级</el-checkbox>
                      </div>
                    </div>
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <label for>顶部背景图</label>
                      </div>
                    </div>
                    <div class="showPosition checkAll_menber" style="position: relative; z-index: 5">
                      <uploadpic :piclink="bgImgUrl" :width="150" :height="84" :real_width="640" :real_height="360"
                        :is_more="false" @send_pic="uploadSuccess"></uploadpic>
                      <span class="def_img j-def-img-2">
                        <i class="el-icon-error" @click="defaultImg"></i>
                      </span>
                    </div>
                  </div>
                  <div v-if="memberList.top" class>
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <label for>{{ memberList.top.title }}</label>
                      </div>
                    </div>

                    <div class="showPosition" v-if="memberList.top.data">
                      <el-checkbox-group v-model="topList" class="checkAll_menber" @change="hadnTop">
                        <el-checkbox v-for="(item, i) in memberList.top.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>

                      <el-form :inline="true" :model="formInline" class="demo-form-inline" label-width="60px"
                        style="margin: 10px 0">
                        <el-form-item label="标题">
                          <el-input v-model="title1" placeholder="推广码标题"></el-input>
                        </el-form-item>
                      </el-form>
                    </div>

                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.money" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <label for>{{ memberList.money.title }}</label>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.money && memberList.money.data">
                      <el-checkbox-group v-model="moneyList" class="checkAll_menber" @change="hadnMoney">
                        <el-checkbox v-for="(item, i) in memberList.money.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>

                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.my_order" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_order" :label="memberList.my_order.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.my_order && memberList.my_order.data">
                      <el-checkbox-group v-model="my_orderList" class="checkAll_menber" @change="hadnmy_order">
                        <el-checkbox v-for="(item, i) in memberList.my_order.data" :label="i + ':' + item" :key="item">{{
                          item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <!-- <div v-if="memberList.new_power">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox
                          v-model="check_new_power"
                          :label="memberList.new_power.title"
                        ></el-checkbox>
                      </div>
                    </div>
                    <div
                      class="showPosition"
                      v-if="memberList.new_power && memberList.new_power.data"
                    >
                      <el-checkbox-group
                        v-model="new_powerrList"
                        class="checkAll_menber"
                        @change="hadnnew_power"
                      >
                        <el-checkbox
                          v-for="(item, i) in memberList.new_power.data"
                          :label="i + ':' + item.title"
                          :key="item.title"
                          >{{ item.title }}
                        </el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 20px">无设置项</div>
                  </div> -->

                  <div v-if="memberList.sqwd">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_sqwd" :label="memberList.sqwd.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.sqwd && memberList.sqwd.data">
                      <el-checkbox-group v-model="sqwdList" class="checkAll_menber" @change="hadnsqwd">
                        <el-checkbox v-for="(item, i) in memberList.sqwd.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.qsps">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_qsps" :label="memberList.qsps.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.qsps && memberList.qsps.data">
                      <el-checkbox-group v-model="qspsList" class="checkAll_menber" @change="hadnqsps">
                        <el-checkbox v-for="(item, i) in memberList.qsps.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.yuncang">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_yuncang" :label="memberList.yuncang.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.yuncang && memberList.yuncang.data">
                      <el-checkbox-group v-model="yuncangList" class="checkAll_menber" @change="hadnyuncang">
                        <el-checkbox v-for="(item, i) in memberList.yuncang.data" :label="i + ':' + item" :key="item">{{
                          item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.live">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_live" :label="memberList.live.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.live && memberList.live.data">
                      <el-checkbox-group v-model="liveList" class="checkAll_menber" @change="hadnlive">
                        <el-checkbox v-for="(item, i) in memberList.live.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.yuyue">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_yuyue" :label="memberList.yuyue.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.yuyue && memberList.yuyue.data">
                      <el-checkbox-group v-model="yuyueList" class="checkAll_menber" @change="hadnyuyue">
                        <el-checkbox v-for="(item, i) in memberList.yuyue.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <!-- 团长自提 -->
                  <div v-if="memberList.tzzt">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_tzzt" :label="memberList.tzzt.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.tzzt && memberList.tzzt.data">
                      <el-checkbox-group v-model="tzztList" class="checkAll_menber" @change="hadnmy_tzzt">
                        <el-checkbox v-for="(item, i) in memberList.tzzt.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.jpsc_order">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_auction" :label="memberList.jpsc_order.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.jpsc_order && memberList.jpsc_order.data">
                      <el-checkbox-group v-model="auctionList" class="checkAll_menber" @change="hadnauction">
                        <el-checkbox v-for="(item, i) in memberList.jpsc_order.data" :label="i + ':' + item" :key="item">{{
                          item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <div v-if="memberList.m_tx" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_tx" :label="memberList.m_tx.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.m_tx && memberList.m_tx.data">
                      <el-checkbox-group v-model="tx_dataList" class="checkAll_menber" @change="hadntx">
                        <el-checkbox v-for="(item, i) in memberList.m_tx.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.star" class>
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_star" :label="memberList.star.title" :true-label="memberList.star.title"
                          false-label></el-checkbox>
                      </div>
                    </div>
                  </div>

                  <div v-if="memberList.business" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_business" :label="memberList.business.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.business && memberList.business.data">
                      <el-checkbox-group v-model="businessList" class="checkAll_menber" @change="hadnbusiness">
                        <el-checkbox v-for="(item, i) in memberList.business.data" :style="{
                          width: i == '0' ? 120 + 'px !important' : 110 + 'px !important',
                        }" :label="i + ':' + item" :key="item">{{ item }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <div v-if="memberList.tool" class>
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_tool" :label="memberList.tool.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.tool && memberList.tool.data">
                      <el-checkbox-group v-model="toolList" class="checkAll_menber" @change="hadntool">
                        <el-checkbox v-for="(item, i) in memberList.tool.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.djpt">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_djpt" :label="memberList.djpt.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.djpt && memberList.djpt.data">
                      <el-checkbox-group v-model="djptList" class="checkAll_menber" @change="hadndjpt">
                        <el-checkbox v-for="(item, i) in memberList.djpt.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.flxx" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_flxx" :label="memberList.flxx.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.flxx && memberList.flxx.data">
                      <el-checkbox-group v-model="flxxList" class="checkAll_menber" @change="hadnflxx">
                        <el-checkbox v-for="(item, i) in memberList.flxx.data" :style="{
                          width: i == '0' ? 120 + 'px !important' : 110 + 'px !important',
                        }" :label="i + ':' + item" :key="item">{{ item }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <div v-if="memberList.rwds" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_rwds" :label="memberList.rwds.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.rwds && memberList.rwds.data">
                      <el-checkbox-group v-model="rwdsList" class="checkAll_menber" @change="hadnrwds">
                        <el-checkbox v-for="(item, i) in memberList.rwds.data" :style="{
                          width: i == '0' ? 120 + 'px !important' : 110 + 'px !important',
                        }" :label="i + ':' + item" :key="item">{{ item }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <!-- 酒店 -->
                  <div v-if="memberList.my_hotel" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_hotel" :label="memberList.my_hotel.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.my_hotel && memberList.my_hotel.data">
                      <el-checkbox-group v-model="hotelList" class="checkAll_menber" @change="hadnhotel">
                        <el-checkbox v-for="(item, i) in memberList.my_hotel.data" :label="i + ':' + item" :key="item">{{
                          item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <!-- crm -->
                  <div v-if="memberList.wcrm" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_wcrm" :label="memberList.wcrm.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.wcrm && memberList.wcrm.data">
                      <el-checkbox-group v-model="wcrmList" class="checkAll_menber" @change="hadwcrm">
                        <el-checkbox v-for="(item, i) in memberList.wcrm.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <!-- market -->

                  <div v-if="memberList.esjysc" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_esjysc" :label="memberList.esjysc.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.esjysc && memberList.esjysc.data">
                      <el-checkbox-group v-model="esjyscList" class="checkAll_menber" @change="hadesjysc">
                        <el-checkbox v-for="(item, i) in memberList.esjysc.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <!-- 求职 -->
                  <div v-if="memberList.qiuzhi" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_qiuzhi" :label="memberList.qiuzhi.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.qiuzhi && memberList.qiuzhi.data">
                      <el-checkbox-group v-model="qiuzhiList" class="checkAll_menber" @change="hadqiuzhi">
                        <el-checkbox v-for="(item, i) in memberList.qiuzhi.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <!-- 招聘 -->
                  <div v-if="memberList.zhaopin" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_zhaopin" :label="memberList.zhaopin.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.zhaopin && memberList.zhaopin.data">
                      <el-checkbox-group v-model="zhaopinList" class="checkAll_menber" @change="hadzhaopin">
                        <el-checkbox v-for="(item, i) in memberList.zhaopin.data" :label="i + ':' + item" :key="item">{{
                          item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.qzdt" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_qzdt" :label="memberList.qzdt.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.qzdt && memberList.qzdt.data">
                      <el-checkbox-group v-model="qzdtList" class="checkAll_menber" @change="hadeqzdt">
                        <el-checkbox v-for="(item, i) in memberList.qzdt.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <el-row class>
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">自定义活动图片</div>
                    </div>

                    <div class="showPosition" style="padding: 10px 0 10px 10px">
                      <el-row class type="flex" style="flex-wrap: wrap">
                        <div class="vip_tool_item add-menber-tool-item" v-for="(item, i) in customToolList" :key="i">
                          <div class="vip_tool_item_box"
                            style="height: 100%; justify-content: center; position: relative; z-index: 1">
                            <img :src="item.menu_pic" alt />
                            <p>{{ item.menu_title }}</p>
                          </div>
                          <div class="close-member-toll">
                            <i class="el-icon-edit" @click="editMemberTool(item)"></i>
                            <i class="el-icon-close" title="删除" @click="delTool(item)"></i>
                          </div>
                        </div>

                        <div class="add-menber-tool" @click="(showCustomTool = true), (row = {})">
                          <i class="el-icon-plus"></i>
                        </div>
                      </el-row>
                    </div>
                  </el-row>
                  <div v-if="memberList.m_data">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_m_data" :label="memberList.m_data.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.m_data && memberList.m_data.data">
                      <el-checkbox-group v-model="m_dataList" class="checkAll_menber" @change="hadnm_data">
                        <el-checkbox v-for="(item, i) in memberList.m_data.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>
                  <div v-if="memberList.foot">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_foot" :label="memberList.foot.title"></el-checkbox>
                      </div>
                    </div>
                    <div class="showPosition" v-if="memberList.foot && memberList.foot.data">
                      <el-checkbox-group v-model="footList" class="checkAll_menber" @change="hadnmy_foot">
                        <el-checkbox v-for="(item, i) in memberList.foot.data" :label="i + ':' + item" :key="item">{{ item
                          }}</el-checkbox>
                      </el-checkbox-group>
                    </div>
                    <div v-else style="margin-top: 40px">无设置项</div>
                  </div>

                  <div v-if="memberList.recommend" class="meb_height_130">
                    <div class="formitems">
                      <div class="form-controls controls_tit leb_check_width">
                        <el-checkbox v-model="check_recommend" :label="memberList.recommend.title"></el-checkbox>
                      </div>
                    </div>
                    <!-- <div
                      class="showPosition"
                      v-if="memberList.recommend && memberList.recommend.data"
                    >
                      <el-checkbox-group
                        v-model="recommendList"
                        class="checkAll_menber"
                        @change="hadnrecommend"
                      >
                        <el-checkbox
                          v-for="(item, i) in memberList.recommend.data"
                          :label="i + ':' + item"
                          :key="item"
                          >{{ item }}</el-checkbox
                        >
                      </el-checkbox-group>
                    </div> -->
                    <!-- <div v-else style="margin-top: 40px">无设置项</div> -->
                  </div>

                  <div style="width:100%;height:100px"></div>
                </div>
              </div>
              <!-- <el-col :span="22" class="men_add">
                <el-card shadow="always">
                  <el-button :loading="$store.state.isLoading" @click="memAdd" @keydown.13="memAdd"
                    type="success">保存</el-button>
                  <el-button :loading="$store.state.isLoading" @click="clearall" type="danger">清空</el-button>
                </el-card>
              </el-col> -->
            </div>
          </div>
        </el-row>
      </template>
    </tableComponents>
   

    <el-dialog title="自定义活动图片" :visible.sync="showCustomTool" :close-on-click-modal="false" width="800">
      <custom-member-tool :row="row" :rating="ratingId" v-if="showCustomTool" @updateList="getUpdateList"
        @hideDio="getHideDio"></custom-member-tool>
    </el-dialog>
  </div>
</template>

<script>
import customMemberTool from "./custom-member-tool/custom-member-tool"; //自定义工具组件
import uploadpic from "@/components/page/pic/up_pic";
// import  "../../assets/css/style.css";
import LinkMenu from "@/components/currency/Link_menu.vue";
export default {
  components: {
    customMemberTool,
    uploadpic,
    LinkMenu,
  },
  data() {
    return {
      currentPage: 1,
      pageSize: 10,
      list: [],
      row: {},
      showCustomTool: false, //自定义工具显示
      customToolList: [],
      ratingId: "",
      bgImgUrl: "",
      ratinglist: [],
      memberList: {
        qsps: { title: "" },
      },

      check_tx: false,
      checkedAll: false,
      check_order: false, //订单是否显示
      check_new_power: false, //新人是否显示
      check_m_data: false, //会员数据
      check_business: false, //商户专区
      check_tool: false, //会员工具
      check_recommend: false, //商品推荐
      check_sqwd: false,
      check_qsps: false,
      check_yuncang: false,
      check_live: false,
      check_djpt: false,
      check_yuyue: false,
      check_auction: false,
      check_flxx: false,
      check_rwds: false,
      check_hotel: false,
      check_wcrm: false, //CMR
      check_tzzt: false, //团长自提
      check_foot: false, //团长自提
      check_esjysc: false, //闲置
      check_qiuzhi: false, //求职
      check_zhaopin: false, //招聘
      check_qzdt: false, //圈子动态

      topCheck: [],
      topList: [],

      moneyList: [],
      moneyCheck: [],

      my_txList: [],
      my_orderListCheckList: [],
      my_orderList: [],

      tzztList: [],
      tzztListCheckList: [],

      footList: [],
      footListCheckList: [],
      new_powerrList: [],
      new_powerrListCheckList: [],

      m_dataList: [],
      m_dataListCheckList: [],

      businessList: [],
      businessListCheckList: [],

      toolList: [],
      toolListCheckList: [],

      recommendList: [],
      recommendListCheckList: [],

      tx_dataList: [],
      tx_datacheckList: [],

      sqwdList: [],
      sqwdcheckList: [],

      qspsList: [],
      qspscheckList: [],

      yuncangList: [],
      yuncangcheckList: [],

      liveList: [],
      livecheckList: [],

      djptList: [],
      djptcheckList: [],

      auctionList: [],
      auctioncheckList: [],

      flxxList: [],
      flxxcheckList: [],

      rwdsList: [],
      rwdscheckList: [],

      yuyueList: [],
      yuyuecheckList: [],

      hotelList: [],
      hotelCheckList: [],

      // cmr
      wcrmList: [],
      wcrmCheckList: [],

      esjyscList: [],
      esjyscCheckList: [],

      qiuzhiList: [],
      qiuzhiCheckList: [],
      zhaopinList: [],
      zhaopinCheckList: [],

      qzdtList: [],
      qzdtCheckList: [],

      load: false,
      formInline: {},
      check_star: "",
      title1: "推荐好友加入享好礼",
      //   title2: "去购物",
      //   links: "/page/member_shop",
      rattingId: "1",
      rattingTitle: "",
    };
  },
  methods: {
    delTool(item) {
      this.$swal({
        title: "您确定要删除 " + item.menu_title + " 工具吗",
        span: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonspan: "是的，我要删除",
        cancelButtonspan: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.$api.getMember
            .delCustomMemberTool({ id: item.id })
            .then((res) => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这些信息。", "success");
                this.getCustomToolList(this.ratingId);
              } else {
                this.$swal("删除失败！", "出错啦！", "success");
              }
            });
        }
      });
    },
    editMemberTool(row) {
      this.row = row;
      this.showCustomTool = true;
    },
    getUpdateList() {
      this.getCustomToolList(this.ratingId);
      this.showCustomTool = false;
    },
    getCustomToolList(id) {
      console.log(id, "ppooklkl");

      var params = {};
      params.rating = id || "";
      this.$api.getMember.getCustomMemberToolList(params).then((res) => {
        if (res.data.code == 200) {
          this.customToolList = res.data.result;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    getHideDio() {
      this.showCustomTool = false;
    },
    clearall() {
      this.$swal({
        title: "您确定要清空这些信息吗",
        span: "清空后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonspan: "是的，我要删除",
        cancelButtonspan: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = {};
          this.$api.getUser.clear_member_set(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("清空成功！", "您已经清空了这些信息。", "success");
            } else {
              this.$swal("清空失败！", "出错啦！", "success");
            }
          });
        }
      });
    },
    uploadSuccess(file) {
      this.bgImgUrl = this.$fnc.getImgUrl(file);
    },
    defaultImg() {
      this.bgImgUrl = require("../../assets/img/meb/bg1.jpg");
    },
    getRatingList() {
      var params = {};
      params.parent_id = "0";
      this.$api.getUser.getRatingList(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.ratinglist = res.data.result;
          this.ratingId = res.data.result[0].id;
        }
      });
    },
    getMemberList() {
      var params = {};
      this.$api.getMember.memberList(params).then((res) => {
        this.memberList = res.data.result;
      });
    },
    findMenConfig(id) {
      var params = {};
      params.id = id;
      this.$api.getMember.findMemberConfig(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1) {
          var result = res.data.result;
          this.rattingId = res.data.result.id;
          console.log(result);
          var flag = null;
          if (result.flag == "") {
            flag = null;
          } else {
            flag = JSON.parse(result.flag);
          }

          if (result.piclink && result.piclink.indexOf("assets") < 0) {
            this.bgImgUrl = this.$fnc.getImgUrl(result.piclink);
          } else {
            this.bgImgUrl = result.piclink || "";
          }
          if (flag == null) {
            this.topList = [];
            this.my_orderList = [];
            this.m_dataList = [];

            this.moneyList = [];

            this.new_powerrList = [];
            this.new_powerrListCheckList = [];

            this.businessList = [];
            this.toolList = [];
            this.recommendList = [];
            this.topCheck = [];
            this.my_orderListCheckList = [];
            this.m_dataListCheckList = [];
            this.businessListCheckList = [];
            this.toolListCheckList = [];
            this.recommendListCheckList = [];
            this.tx_datacheckList = [];
            this.sqwdcheckList = [];
            this.livecheckList = [];
            this.djptcheckList = [];
            this.hotelCheckList = [];
            this.tzztListCheckList = [];
            this.footListCheckList = [];
            return false;
          }

          this.check_star =
            flag.star.title && this.memberList.star ? flag.star.title : "";
          if (flag.top.title1) {
            this.title1 = flag.top.title1;
          } else {
            this.title1 = "推荐好友加入享好礼";
          }
          //   if (flag.top.title2) {
          //     this.title2 = flag.top.title2;
          //   } else {
          //     this.title2 = "去购物";
          //   }
          //   if (flag.top.links) {
          //     this.links = flag.top.links;
          //   } else {
          //     this.links = "/page/member_shop";
          //   }

          this.topList = this.$fnc.objOrArr(flag.top.data);
          this.topCheck = this.$fnc.arrOrObj(this.topList);

          this.moneyList = this.$fnc.objOrArr(flag.money.data);
          this.moneyCheck = this.$fnc.arrOrObj(this.moneyList);

          if (JSON.stringify(flag.my_order.data) == "{}") {
            this.check_order = false;
          } else {
            this.check_order = true;
          }
          this.my_orderList = this.$fnc.objOrArr(flag.my_order.data);
          this.my_orderListCheckList = this.$fnc.arrOrObj(this.my_orderList);

          if (JSON.stringify(flag.m_data.data) == "{}") {
            this.check_m_data = false;
          } else {
            this.check_m_data = true;
          }
          this.m_dataList = this.$fnc.objOrArr(flag.m_data.data);
          this.m_dataListCheckList = this.$fnc.arrOrObj(this.m_dataList);

          if (JSON.stringify(flag.new_power.data) == "{}") {
            this.check_new_power = false;
          } else {
            this.check_new_power = true;
          }
          this.new_powerrList = this.$fnc.objOrArr(flag.new_power.data);
          this.new_powerrListCheckList = this.$fnc.arrOrObj(
            this.new_powerrList
          );

          if (JSON.stringify(flag.business.data) == "{}") {
            this.check_business = false;
          } else {
            this.check_business = true;
          }

          this.businessList = this.$fnc.objOrArr(flag.business.data);
          this.businessListCheckList = this.$fnc.arrOrObj(this.businessList);

          try {
            if (flag.sqwd && JSON.stringify(flag.sqwd.data) == "{}") {
              this.check_sqwd = false;
            } else {
              this.check_sqwd = true;
            }
            this.sqwdList = this.$fnc.objOrArr(flag.sqwd.data);
            this.sqwdcheckList = this.$fnc.arrOrObj(this.sqwdList);
          } catch (error) {
            new Error("member 1123");
          }

          try {
            if (flag.qsps && JSON.stringify(flag.qsps.data) == "{}") {
              this.check_qsps = false;
            } else {
              this.check_qsps = true;
            }
            this.qspsList = this.$fnc.objOrArr(flag.qsps.data);
            this.qspscheckList = this.$fnc.arrOrObj(this.qspsList);
          } catch (error) {
            new Error("member 1123");
          }

          try {
            if (flag.yuncang && JSON.stringify(flag.yuncang.data) == "{}") {
              this.check_yuncang = false;
            } else {
              this.check_yuncang = true;
            }
            this.yuncangList = this.$fnc.objOrArr(flag.yuncang.data);
            this.yuncangcheckList = this.$fnc.arrOrObj(this.yuncangList);
          } catch (error) {
            new Error("member 1123");
          }

          try {
            if (flag.yuyue && JSON.stringify(flag.yuyue.data) == "{}") {
              this.check_yuyue = false;
            } else {
              this.check_yuyue = true;
            }
            this.yuyueList = this.$fnc.objOrArr(flag.yuyue.data);
            this.yuyuecheckList = this.$fnc.arrOrObj(this.yuyueList);
          } catch (error) {
            new Error("member 1123");
          }

          if (JSON.stringify(flag.m_tx.data) == "{}") {
            this.check_m_tx = false;
            this.check_tx = false;
          } else {
            this.check_tx = true;
            this.check_m_tx = true;
          }
          this.tx_dataList = this.$fnc.objOrArr(flag.m_tx.data);
          this.tx_datacheckList = this.$fnc.arrOrObj(this.tx_dataList);

          if (JSON.stringify(flag.tool.data) == "{}") {
            this.check_tool = false;
          } else {
            this.check_tool = true;
          }
          this.toolList = this.$fnc.objOrArr(flag.tool.data);
          this.toolListCheckList = this.$fnc.arrOrObj(this.toolList);

          // 团长自提
          if (JSON.stringify(flag.tzzt.data) == "{}") {
            this.check_tzzt = false;
          } else {
            this.check_tzzt = true;
          }
          this.tzztList = this.$fnc.objOrArr(flag.tzzt.data);
          this.tzztListCheckList = this.$fnc.arrOrObj(this.tzztList);

          this.recommendList = this.$fnc.objOrArr(flag.recommend.data);
          this.recommendListCheckList = this.$fnc.arrOrObj(this.recommendList);

          if (JSON.stringify(flag.recommend.data) == "{}") {
            this.check_recommend = false;
          } else if (flag.recommend.data == "true") {
            this.check_recommend = true;
          } else {
            this.check_recommend = false;
          }

          try {
            if (flag.live && JSON.stringify(flag.live.data) == "{}") {
              this.check_live = false;
            } else {
              this.check_live = true;
            }
            this.liveList = this.$fnc.objOrArr(flag.live.data);
            this.livecheckList = this.$fnc.arrOrObj(this.liveList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (flag.djpt && JSON.stringify(flag.djpt.data) == "{}") {
              this.check_djpt = false;
            } else {
              this.check_djpt = true;
            }
            this.djptList = this.$fnc.objOrArr(flag.djpt.data);
            this.djptcheckList = this.$fnc.arrOrObj(this.djptList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (
              flag.jpsc_order &&
              JSON.stringify(flag.jpsc_order.data) == "{}"
            ) {
              this.check_auction = false;
            } else {
              this.check_auction = true;
            }
            this.auctionList = this.$fnc.objOrArr(flag.jpsc_order.data);
            this.auctioncheckList = this.$fnc.arrOrObj(this.auctionList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (flag.flxx && JSON.stringify(flag.flxx.data) == "{}") {
              this.check_flxx = false;
            } else {
              this.check_flxx = true;
            }
            this.flxxList = this.$fnc.objOrArr(flag.flxx.data);
            this.flxxcheckList = this.$fnc.arrOrObj(this.flxxList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (flag.rwds && JSON.stringify(flag.rwds.data) == "{}") {
              this.check_rwds = false;
            } else {
              this.check_rwds = true;
            }
            this.rwdsList = this.$fnc.objOrArr(flag.rwds.data);
            this.rwdscheckList = this.$fnc.arrOrObj(this.rwdsList);
          } catch (error) {
            new Error("member 1123");
          }

          try {
            if (flag.my_hotel && JSON.stringify(flag.my_hotel.data) == "{}") {
              this.check_hotel = false;
            } else {
              this.check_hotel = true;
            }
            this.hotelList = this.$fnc.objOrArr(flag.my_hotel.data);
            this.hotelCheckList = this.$fnc.arrOrObj(this.hotelList);
          } catch (error) {
            new Error("member 1123");
          }

          // cmr
          try {
            if (flag.wcrm && JSON.stringify(flag.wcrm.data) == "{}") {
              this.check_wcrm = false;
            } else {
              this.check_wcrm = true;
            }
            this.wcrmList = this.$fnc.objOrArr(flag.wcrm.data);
            this.wcrmCheckList = this.$fnc.arrOrObj(this.wcrmList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (flag.esjysc && JSON.stringify(flag.esjysc.data) == "{}") {
              this.check_esjysc = false;
            } else {
              this.check_esjysc = true;
            }
            this.esjyscList = this.$fnc.objOrArr(flag.esjysc.data);
            this.esjyscCheckList = this.$fnc.arrOrObj(this.esjyscList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (flag.qiuzhi && JSON.stringify(flag.qiuzhi.data) == "{}") {
              this.check_qiuzhi = false;
            } else {
              this.check_qiuzhi = true;
            }
            this.qiuzhiList = this.$fnc.objOrArr(flag.qiuzhi.data);
            this.qiuzhiCheckList = this.$fnc.arrOrObj(this.qiuzhiList);
          } catch (error) {
            new Error("member 1123");
          }
          try {
            if (flag.zhaopin && JSON.stringify(flag.zhaopin.data) == "{}") {
              this.check_zhaopin = false;
            } else {
              this.check_zhaopin = true;
            }
            this.zhaopinList = this.$fnc.objOrArr(flag.zhaopin.data);
            this.zhaopinCheckList = this.$fnc.arrOrObj(this.zhaopinList);
          } catch (error) {
            new Error("member 1123");
          }

          try {
            if (flag.qzdt && JSON.stringify(flag.qzdt.data) == "{}") {
              this.check_qzdt = false;
            } else {
              this.check_qzdt = true;
            }
            this.qzdtList = this.$fnc.objOrArr(flag.qzdt.data);
            this.qzdtCheckList = this.$fnc.arrOrObj(this.qzdtList);
          } catch (error) {
            new Error("member 1123");
          }

          // 团长自提
          if (JSON.stringify(flag.foot.data) == "{}") {
            this.check_foot = false;
          } else {
            this.check_foot = true;
          }
          this.footList = this.$fnc.objOrArr(flag.foot.data);
          this.footListCheckList = this.$fnc.arrOrObj(this.footList);
        } else {
          this.$message.error("错误", "请重新尝试！");
        }
      });
    },
    memAdd() {
      var params = {};
      var flag = {
        top: {
          title1: "",
          // title2: "",
          // links: ""
        },
        money: {},
        tool: {},
        recommend: {},
        new_power: {},
        my_order: {},
        m_data: {},
        business: {},
        star: {},
        m_tx: {},
        sqwd: {},
        qsps: {},
        yuncang: {},
        live: {},
        djpt: {},
        yuyue: {},
        jpsc_order: {},
        flxx: {},
        rwds: {},
        my_hotel: {},
        wcrm: {}, //wcrm
        tzzt: {},
        foot: {},
        esjysc: {},
        qiuzhi: {},
        zhaopin: {},
        qzdt: {},
      };
      params.id = this.ratingId;
      params.all = this.checkedAll ? 1 : 0;
      var url = "";
      if (this.bgImgUrl.indexOf("/api/") >= 0) {
        url = this.bgImgUrl.slice(this.bgImgUrl.indexOf("/api/") + 5);
      } else {
        url = this.bgImgUrl;
      }
      params.piclink = url;
      flag.top.title = this.memberList.top.title;

      flag.top.title1 = this.title1 || "推荐好友加入享好礼";
      //   flag.top.title2 = this.title2 || "去购物";
      //   flag.top.links = this.links || "/page/member_shop";

      flag.star.title =
        this.check_star && this.memberList.star.title ? "区块链星球" : "";

      flag.money.title = this.memberList.money.title;

      flag.tool.title = this.memberList.tool.title;

      flag.recommend.title = this.memberList.recommend.title;

      flag.new_power.title = this.memberList.new_power.title;
      try {
        flag.my_order.title = this.memberList.my_order.title;
      } catch (error) { }

      flag.m_data.title = this.memberList.m_data.title;
      flag.m_tx.title = this.memberList.m_tx.title;

      if (this.memberList.sqwd && this.memberList.sqwd.title) {
        flag.sqwd.title = this.memberList.sqwd.title;
      }
      try {
        flag.sqwd.title = this.memberList.sqwd.title;
        // flag.business.title = this.memberList.business.title;
      } catch (error) {
        console.log("未开通商户");
        Error("未开通商户");
      }

      if (this.memberList.qsps && this.memberList.qsps.title) {
        flag.qsps.title = this.memberList.qsps.title;
      }
      try {
        flag.qsps.title = this.memberList.qsps.title;
        // flag.business.title = this.memberList.business.title;
      } catch (error) {
        Error("qsps");
      }

      try {
        if (this.memberList.yuncang && this.memberList.yuncang.title) {
          flag.yuncang.title = this.memberList.yuncang.title;
        }
        flag.yuncang.title = this.memberList.yuncang.title;
        // flag.business.title = this.memberList.business.title;
      } catch (error) {
        Error("yuncang");
      }

      try {
        if (this.memberList.yuyue && this.memberList.yuyue.title) {
          flag.yuyue.title = this.memberList.yuyue.title;
        }
        flag.yuyue.title = this.memberList.yuyue.title;
      } catch (error) {
        Error("yuyue");
      }

      flag.m_tx.data = this.$fnc.arrOrObj(this.tx_dataList);
      flag.top.data = this.$fnc.arrOrObj(this.topList);

      flag.money.data = this.$fnc.arrOrObj(this.moneyList);

      flag.tool.data = this.check_tool ? this.$fnc.arrOrObj(this.toolList) : {};

      flag.recommend.data = this.check_recommend ? "true" : "false";

      flag.new_power.data = this.check_new_power
        ? this.$fnc.arrOrObj(this.new_powerrList)
        : {};

      flag.my_order.data = this.check_order
        ? this.$fnc.arrOrObj(this.my_orderList)
        : {};

      flag.m_data.data = this.check_m_data
        ? this.$fnc.arrOrObj(this.m_dataList)
        : {};

      flag.business.data = this.check_business
        ? this.$fnc.arrOrObj(this.businessList)
        : {};

      flag.m_tx.data = this.check_tx
        ? this.$fnc.arrOrObj(this.tx_dataList)
        : {};
      flag.sqwd.data = this.check_sqwd ? this.$fnc.arrOrObj(this.sqwdList) : {};

      flag.qsps.data = this.check_qsps ? this.$fnc.arrOrObj(this.qspsList) : {};

      flag.yuncang.data = this.check_yuncang
        ? this.$fnc.arrOrObj(this.yuncangList)
        : {};

      flag.live.data = this.check_live ? this.$fnc.arrOrObj(this.liveList) : {};
      flag.djpt.data = this.check_djpt ? this.$fnc.arrOrObj(this.djptList) : {};

      flag.jpsc_order.data = this.check_auction
        ? this.$fnc.arrOrObj(this.auctionList)
        : {};
      flag.flxx.data = this.check_flxx ? this.$fnc.arrOrObj(this.flxxList) : {};

      flag.rwds.data = this.check_rwds ? this.$fnc.arrOrObj(this.rwdsList) : {};

      flag.yuyue.data = this.check_yuyue
        ? this.$fnc.arrOrObj(this.yuyueList)
        : {};

      flag.my_hotel.data = this.check_hotel
        ? this.$fnc.arrOrObj(this.hotelList)
        : {};
      flag.wcrm.data = this.check_wcrm ? this.$fnc.arrOrObj(this.wcrmList) : {};
      flag.esjysc.data = this.check_esjysc
        ? this.$fnc.arrOrObj(this.esjyscList)
        : {};
      flag.qiuzhi.data = this.check_qiuzhi
        ? this.$fnc.arrOrObj(this.qiuzhiList)
        : {};
      flag.zhaopin.data = this.check_zhaopin
        ? this.$fnc.arrOrObj(this.zhaopinList)
        : {};

      flag.qzdt.data = this.check_qzdt ? this.$fnc.arrOrObj(this.qzdtList) : {};
      // 团长自提
      flag.tzzt.data = this.check_tzzt ? this.$fnc.arrOrObj(this.tzztList) : {};

      flag.foot.data = this.check_foot ? this.$fnc.arrOrObj(this.footList) : {};
      flag.foot.data = this.check_foot ? this.$fnc.arrOrObj(this.footList) : {};

      params.flag = JSON.stringify(flag);
      this.$api.getMember.setMemBerConfig(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          this.$fnc.alertSuccess({ span: "修改成功" }); //成功弹出框
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    hadnTop(value) {
      this.topCheck = this.$fnc.arrOrObj(value);
    },
    hadnMoney(value) {
      this.moneyCheck = this.$fnc.arrOrObj(value);
    },
    hadnauction(value) {
      if (value.length <= 0) {
        this.check_auction = false;
        return;
      } else {
        this.check_auction = true;
        this.auctioncheckList = this.$fnc.arrOrObj(value);
      }
    },
    // wcrm
    hadwcrm(value) {
      if (value.length <= 0) {
        this.check_wcrm = false;
        return;
      } else {
        this.check_wcrm = true;
        this.wcrmCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadesjysc(value) {
      if (value.length <= 0) {
        this.check_esjysc = false;
        return;
      } else {
        this.check_esjysc = true;
        this.esjyscCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadeqzdt(value) {
      if (value.length <= 0) {
        this.check_qzdt = false;
        return;
      } else {
        this.check_qzdt = true;
        this.qzdtCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadqiuzhi(value) {
      if (value.length <= 0) {
        this.check_qiuzhi = false;
        return;
      } else {
        this.check_qiuzhi = true;
        this.qiuzhiCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadzhaopin(value) {
      if (value.length <= 0) {
        this.check_zhaopin = false;
        return;
      } else {
        this.check_zhaopin = true;
        this.zhaopinCheckList = this.$fnc.arrOrObj(value);
      }
    },

    hadnhotel(value) {
      if (value.length <= 0) {
        this.check_hotel = false;
        return;
      } else {
        this.check_hotel = true;
        this.hotelCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnrwds(value) {
      if (value.length <= 0) {
        this.check_rwds = false;
        return;
      } else {
        this.check_rwds = true;
        this.rwdscheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnflxx(value) {
      if (value.length <= 0) {
        this.check_flxx = false;
        return;
      } else {
        this.check_flxx = true;
        this.flxxcheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnlive(value) {
      if (value.length <= 0) {
        this.check_live = false;
        return;
      } else {
        this.check_live = true;
        this.livecheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadndjpt(value) {
      if (value.length <= 0) {
        this.check_djpt = false;
        return;
      } else {
        this.check_djpt = true;
        this.djptcheckList = this.$fnc.arrOrObj(value);
      }
    },

    hadnsqwd(value) {
      if (value.length <= 0) {
        this.check_sqwd = false;
        return;
      } else {
        this.check_sqwd = true;
        this.sqwdcheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnqsps(value) {
      if (value.length <= 0) {
        this.check_qsps = false;
        return;
      } else {
        this.check_qsps = true;
        this.qspscheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnyuncang(value) {
      if (value.length <= 0) {
        this.check_yuncang = false;
        return;
      } else {
        this.check_yuncang = true;
        this.yuncangcheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnyuyue(value) {
      if (value.length <= 0) {
        this.check_yuyue = false;
        return;
      } else {
        this.check_yuyue = true;
        this.yuyuecheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadntx(value) {
      if (value.length <= 0) {
        this.check_tx = false;
        return;
      } else {
        this.check_tx = true;
        this.tx_datacheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnmy_order(value) {
      if (value.length <= 0) {
        this.check_order = false;
        return;
      } else {
        this.check_order = true;
        this.my_orderListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnmy_tzzt(value) {
      // 团长自提
      if (value.length <= 0) {
        this.check_tzzt = false;
        return;
      } else {
        this.check_tzzt = true;
        this.tzztListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnmy_foot(value) {
      // 团长自提
      if (value.length <= 0) {
        this.check_foot = false;
        return;
      } else {
        this.check_foot = true;
        this.footListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnm_data(value) {
      if (value.length <= 0) {
        this.check_m_data = false;
        return;
      } else {
        this.check_m_data = true;
        this.m_dataListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnnew_power(value) {
      if (value.length <= 0) {
        this.check_new_power = false;
        return;
      } else {
        this.check_new_power = true;
        this.new_powerrListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnbusiness(value) {
      if (value.length <= 0) {
        this.check_business = false;
        return;
      } else {
        this.check_business = true;
        this.businessListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadntool(value) {
      if (value.length <= 0) {
        this.check_tool = false;
        return;
      } else {
        this.check_tool = true;
        this.toolListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    hadnrecommend(value) {
      if (value.length <= 0) {
        this.check_recommend = false;
        return;
      } else {
        this.check_recommend = true;
        this.recommendListCheckList = this.$fnc.arrOrObj(value);
      }
    },
    getSendRow(row) {
      console.log(row);

      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      if (row == null) return false;

      let index = row.index;

      if (!row.disable && row.title == "自定义链接") {
        this.links = "";

        return false;
      }

      if (row.url) {
        this.links = row.url;
      }

      if (row.url_title == "产品分类" && row.click_title == "供应商分类") {
        this.links = "/pages/shop/supplier/supplier?cate=" + row.id;
        return;
      }
      if (row.url_title == "产品分类" && row.click_title != "供应商分类") {
        this.links = "/shop/shopsearch?cate_id=" + row.id;
      }
      if (row.url_title == "旅游产品分类") {
        this.links = "/tourshop/cate?cate_id=" + row.id;
      }
      if (row.url_title == "插件管理") {
        this.links = row.url || "";
      }

      if (row.url_title == "商品选择") {
        this.links = "/pages/shop/shopdetail/shopdetail?id=" + row.id;
      }
      if (row.url_title == "文章添加") {
        this.links = "/pages/news/newsdetail/newsdetail?news_id=" + row.id;
      }
      if (row.url_title == "资讯分类") {
        this.form.links = "/pages/news/newslist/newslist?cate_id=" + row.id;
      }
    },
  },
  watch: {
    ratingId(id) {
      this.findMenConfig(id);
      this.getCustomToolList(id);
    },
  },
  beforeCreate() {
    this.load = true;
  },
  mounted() {
    this.getRatingList();
    this.getMemberList();
    this.getCustomToolList();
    this.load = false;
  },
};
</script>

<style lang="less" scoped>
@import "../../assets/css/style.css";

.add-menber-tool-item {
  cursor: pointer;
  border: 1px solid transparent;
  margin-right: 5px;
  width: 100px !important;
  height: 100px;
  position: relative;
  z-index: 0;
  margin-bottom: 5px;

  .vip_tool_item_box {
    width: 100%;
    height: 100%;
    display: flex;
    flex-flow: column;
    justify-content: center;
    align-items: center;

    >img {
      width: 50px;
      height: 50px;
    }

    >p {
      font-size: 14px;
      margin-top: 10px;
    }
  }

  .close-member-toll {
    position: absolute;
    z-index: 3;
    top: 0px;
    right: 0px;
    font-size: 30px;
    color: #fff;
    display: none;
    width: 100%;
    text-align: right;
    background: rgba(0, 0, 0, 0.8);

    i {
      margin-right: 10px;
    }
  }
}

.add-menber-tool-item:hover {
  border-color: rgb(64, 158, 255);
}

.add-menber-tool-item:hover div.close-member-toll {
  display: block !important;
}

.add-menber-tool {
  height: 100px;
  width: 100px;
  line-height: 120px;
  text-align: center;
  border: 1px dashed rgb(217, 217, 217);
  cursor: pointer;

  >i {
    font-size: 40px;
    color: #ddd;
  }
}

.add-menber-tool:hover {
  border-color: rgb(64, 158, 255);
}

.diy-phone-contain,
.diy-phone-title,
.diy-conitem-action,
#diy-phone {
  width: 375px;
  background-color: #f4f4f4;
}

//新样式

.mymember_top {
  width: 100%;
  padding: 14px 0 25px;

  .mymember_user {
    width: 100%;
    padding: 0 14px 8px;
    justify-content: flex-start;
    position: relative;

    .mymember_avatar {
      width: 52px;
      flex-direction: column;
      justify-content: center;
      margin-right: 12px;

      >img {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        border: 1px solid transparent;
        border-color: rgba(255, 255, 255, 0.5);
      }

      .mymember_rating {
        position: relative;
        max-width: 60px;
        min-width: 52px;
        height: 18px;
        line-height: 18px;
        text-align: center;
        font-weight: bold;
        font-size: 12px;
        padding: 0 5px;
        color: #fff;
        background: #f99e8d;
        margin-top: -10px;
        border-radius: 20px;
        white-space: nowrap;
        overflow: hidden;
      }
    }

    .mymember_name {
      width: 200px;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;

      >p:nth-of-type(1) {
        width: 100%;
        font-size: 15px;
        font-weight: bold;
      }

      >p:nth-of-type(2) {
        font-size: 10px;
        background: #ffffff;
        padding: 0 8px;
        border-radius: 6px;
        height: 18px;
        line-height: 19px;
        margin-top: 3px;
        color: rgba(0, 0, 0, 0.7);
      }
    }

    .mymember_icon {
      margin-left: auto;

      i {
        margin-left: 8px;
      }

      /deep/.van-badge__wrapper {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
  }

  /deep/.van-tabs {
    margin: 0 auto;

    .van-tab {
      width: 25%;
      text-align: center;
      position: relative;
      padding: 0;
    }

    .van-tab__span {
      width: 100%;
    }

    .van-tabs--line,
    .van-tabs__wrap {
      height: 60px;
    }

    .van-tabs__nav--line {
      padding-bottom: 0;
    }
  }

  .mymember_money {
    width: 100%;
    display: flex;
    overflow: auto;
  }

  .mymember_money::-webkit-scrollbar {
    display: none;
  }

  .mymember_tabs {
    flex: 1;
    min-width: 25%;
    height: 60px;
    padding-bottom: 5px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    position: relative;

    span {
      position: absolute;
      top: 3px;
      left: 50%;
      font-size: 9px;
      padding: 0 8px;
      white-space: nowrap;
      font-weight: normal;
      background: linear-gradient(to right, #fd6c51, #f34455);
      color: #ffffff;
      height: 14px;
      line-height: 15px;
      border-radius: 8px;

      &:before {
        content: "";
        width: 0px;
        height: 0px;
        border-top: 3px solid #fd6c51;
        border-right: 7px solid transparent;
        position: absolute;
        top: 14px;
        left: 7px;
      }
    }

    >p:nth-of-type(1) {
      font-size: 15px;
      font-weight: bold;
      color: #222222;
      font-family: "gilroy";
    }

    >p:nth-of-type(2) {
      font-size: 12px;
      color: #999999;
      line-height: 1;
    }
  }
}

.mymember_qr {
  width: 94%;
  margin: -18px auto 10px;
  border-radius: 12px;
  background: #25222b;
  height: 40px;
  position: relative;
  padding: 0 14px;

  img {
    width: 17px;
    margin-right: 8px;
    margin-bottom: 1px;
    vertical-align: middle;
  }

  >span {
    font-size: 12px;
    color: #ffc781;
    margin-right: auto;
    line-height: 1;
  }


}

//自提
.mymember_self {
  width: 94%;
  margin: 10px auto;
  border-radius: 10px;
  background: #ffffff;

  .mymember_self_top {
    width: 94%;
    height: 46px;
    margin: 0 auto;
    justify-content: flex-start;
    border-bottom: 1px solid #f6f6f6;

    >p:nth-of-type(1) {
      font-size: 15px;
      font-weight: 500;
    }

    >p:nth-of-type(2) {
      font-size: 12px;
      color: #999999;
      margin-left: auto;
      line-height: 1;

    }

    span {
      display: inline-block;
      background: #fff6f4;
      color: #ff8362;
      font-size: 11px;
      border-radius: 3px;
      line-height: 20px;
      padding: 0 5px;
      margin-left: 8px;
    }
  }

  .mymember_self_con {
    width: 100%;
    margin: 10px auto;
    padding: 0 10px;

    >div:nth-of-type(1) {
      width: 75%;
      color: #999999;
      line-height: 1.5;
      font-size: 12px;
      padding-right: 5px;
      flex-direction: column;
      align-items: flex-start;

      >p {
        align-items: flex-start;
        justify-content: flex-start;
        padding: 2.5px 0;
      }

      i {
        line-height: 1.5;
        margin-right: 3px;
      }
    }

    >div:nth-of-type(2) {
      width: 25%;
      padding-left: 5px;
      line-height: 1.2;
      text-align: center;
      border-left: 1px solid #eeeeee;

      .ddq {
        font-size: 13px;
        font-weight: bold;
        padding-bottom: 4px;
      }

      .distance {
        font-size: 10px;
        color: #999999;
        padding-bottom: 5px;
      }

      img {
        width: 25px;
        height: 25px;
        margin: 0 6px;
      }
    }
  }

  .mymember_self_foot {
    width: 100%;
    height: 30px;
    margin: 10px auto 0;
    border-radius: 0 0 10px 10px;
    background: #fff6f4;
    justify-content: center;
    font-size: 11px;
    color: #ff8d6d;
    line-height: 1;

    i {
      line-height: 1;
      margin-right: 2px;
    }
  }
}

.mymember_card {
  width: 94%;
  margin: 10px auto;
  border-radius: 10px;
  background: #ffffff;

  .mymember_card_1 {
    width: 100%;
    height: 40px;
    font-size: 13px;
    border-bottom: 1px solid #f6f6f6;
    padding: 10px 0 8px;

    >p {
      width: 33%;
      text-align: center;
      position: relative;
      color: #999999;

      &:nth-of-type(2)::after {
        content: "";
        width: 0.5px;
        height: 70%;
        position: absolute;
        top: 15%;
        right: 0;
        background: #e0e0e0;
      }

      &:nth-of-type(2)::before {
        content: "";
        width: 0.5px;
        height: 70%;
        position: absolute;
        top: 15%;
        left: 0;
        background: #e0e0e0;
      }
    }
  }

  .mymember_card_2 {
    width: 100%;
    padding: 0 10px;
    height: 40px;
    line-height: 40px;
    border-bottom: 1px solid#f6f6f6;

    >p:nth-of-type(1) {
      font-size: 15px;
      font-weight: 500;
      color: #111111;
    }

    >p:nth-of-type(2) {
      font-size: 12px;
      color: #999999;

    }
  }

  .no_border {
    border-bottom: none;
    margin-bottom: 5px;
  }

  .mymember_card_3 {
    width: 100%;
    justify-content: flex-start;
    flex-wrap: wrap;

    >div {
      width: 20%;
      text-align: center;
      margin-bottom: 12px;

      img {
        width: 26px;
        height: 26px;
      }

      p {
        margin-top: 6px;
        line-height: 1;
        font-size: 12px;
        color: #676767;
      }
    }
  }

  .mymember_card_4 {
    width: 100%;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding-bottom: 10px;

    >div {
      width: 25%;

      img {
        width: 23px;
        height: 23px;
        margin: 10px 0 5px 0;
      }

      p {
        font-size: 12px;
        line-height: 16px;
        color: #333333;
      }
    }
  }

  .mymember_card_5 {
    width: 95%;
    margin: 0 auto;
    flex-wrap: wrap;

    >div {
      width: 48%;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-bottom: 10px;

      img {
        width: 100%;
      }
    }
  }

  .w20>div {
    width: 20%;
  }

  .w33>div {
    width: 33%;
  }

  .mymember_card_6 {
    width: 95%;
    margin: 0 auto;
    flex-wrap: wrap;
    padding-bottom: 10px;

    .mymember_card_6t {
      width: 100%;
      margin: 0 auto;
      background: #fbf7eb;
      padding: 14px 12px;
      border-radius: 6px;
      color: #b48956;
      text-align: left;

      >p:nth-of-type(1) {
        font-size: 16px;
        font-weight: 500;
      }

      >p:nth-of-type(2) {
        font-size: 12px;
        align-items: flex-start;
      }

      span {
        display: block;
        border-radius: 20px;
        padding: 2px 16px;
        color: #ffffff;
        font-size: 12px;
        background: linear-gradient(to bottom, #f8cf63, #fca838);
      }
    }

    .mymember_card_6l,
    .mymember_card_6r {
      width: 49%;
      height: 80px;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      background: #fbf7eb;
      padding: 10px 12px;
      border-radius: 6px;
      color: #c08c5c;
      margin-top: 10px;

      >p:nth-of-type(1) {
        font-size: 17px;
        font-weight: bold;
        font-family: "gilroy";
      }

      >p:nth-of-type(2) {
        font-size: 13px;
        line-height: 1.5;
      }
    }

    .mymember_card_6l {
      background: url(../../assets/img/meb/wdsc2.png) #fbf7eb no-repeat;
      background-position: bottom right;
      background-size: 32%;
    }

    .mymember_card_6r {
      background: url(../../assets/img/meb/wdsc1.png) #fbf7eb no-repeat;
      background-position: bottom right;
      background-size: 32%;
    }
  }

  .mymember_card_7 {
    width: 95%;
    margin: 0 auto;
    flex-wrap: wrap;
    padding-bottom: 10px;

    >div {
      width: 49%;
      height: 90px;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      background: #fbf7eb;
      padding: 10px 12px;
      border-radius: 6px;
      color: #c08c5c;

      >p:nth-of-type(1) {
        font-size: 17px;
        font-weight: bold;
        font-family: "gilroy";
      }

      >p:nth-of-type(2) {
        font-size: 13px;
        line-height: 1.5;
      }
    }

    >div:nth-of-type(3) {
      background: url(../../assets/img/meb/wdsc2.png) #fbf7eb no-repeat;
      margin-top: 10px;
      background-position: bottom right;
      background-size: 35%;
    }

    >div:nth-of-type(4) {
      background: url(../../assets/img/meb/wdsc1.png) #fbf7eb no-repeat;
      background-position: bottom right;
      background-size: 35%;
      margin-top: 10px;
    }
  }

  .mymember_card_8 {
    width: 100%;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding: 10px 0 0;

    >div {
      width: 20%;
      text-align: center;
      margin-bottom: 12px;

      img {
        width: 26px;
        height: 26px;
      }

      p {
        margin-top: 8px;
        line-height: 1;
        font-size: 12px;
        color: #333333;
      }
    }
  }
}

.mymember_cnxh {
  width: 100%;
  margin: 10px auto 0;
  justify-content: center;
  font-size: 16px;
  height: 28px;
  line-height: 28px;
  font-weight: bold;
}

.userinfo_body {
  width: 100%;
  padding-top: 15px;
}

.userinfo_padding {
  padding: 0 12.5px;
}

.userinfo_margintop {
  margin-top: 10px;
}

.userinfo_top_setting {
  width: 100%;
  margin-bottom: 25px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-end;
  align-items: center;
}

.userinfo_top_name {
  width: 100%;
  margin-bottom: 20px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-end;
  align-items: center;

  .userinfo_top_name_avatar {
    position: relative;
    width: 55px;
    height: 55px;
    margin-right: 10px;

    >img {
      width: 55px;
      height: 55px;
      border-radius: 50%;
      border: 1px solid transparent;
      border-color: rgba(255, 255, 255, 0.5);
    }

    >span {
      max-width: 55px;
      min-width: 42px;
      height: 18px;

      display: flex;
      flex-wrap: nowrap;
      justify-content: center;
      align-items: center;
      text-align: center;
      font-weight: bold;
      font-size: 10px;
      padding: 0 5px;
      color: #fff;
      background: #f99e8d;
      border-radius: 20px;
      position: absolute;
      bottom: -7.5px;
      left: 0;
      right: 0;
      white-space: nowrap;
    }
  }

  .userinfo_top_name_info {
    flex: 1;
    display: flex;
    flex-flow: column;
    justify-content: flex-start;
    align-items: flex-start;

    .top_name_nickname {
      font-size: 15px;
      font-weight: 800;
      color: #333333;
      line-height: 2;
    }

    .userinfo_top_name_bottom {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;

      .top_name_invite {
        background: linear-gradient(90deg, #f5f1da 0%, #f9f8ed 100%);
        border-radius: 10px;
        padding: 1px 5px;
        border: 1px solid #ffffff;
        display: flex;
        justify-content: flex-start;
        align-items: center;
        margin-right: 5px;

        >img {
          width: 14px;
          height: 14px;
          margin-right: 2.5px;
        }

        >span {
          font-size: 11px;
          font-weight: 400;
          color: #e29641;
        }
      }
    }
  }
}

.userinfo_top_order {
  width: 100%;
  background: #ffffff;
  border-radius: 10px;

  .userinfo_top_share {
    width: 100%;
    height: 67.5px;
    background: url("https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/share_bj.png") no-repeat;
    background-size: 100% 100%;
    padding: 0 12.5px;

    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: center;

    >div:nth-of-type(1) {
      flex: 1;

      display: flex;
      flex-flow: column;
      justify-content: flex-start;
      align-items: flex-start;

      >span:nth-of-type(1) {
        font-size: 15px;
        font-weight: 500;
        color: #f6d399;
      }

      >span:nth-of-type(2) {
        font-size: 12px;
        color: #f6d399;
      }
    }

    >div:nth-of-type(2) {
      width: 61px;
      height: 27px;
      font-size: 12px;
      font-weight: 500;
      color: #583e12;
      background: linear-gradient(90deg, #fae3ab 0%, #faebce 100%);
      border-radius: 13px;
      text-align: center;
      line-height: 27px;
    }
  }

  .order_box {
    width: 100%;
    padding-top: 15px;
    display: flex;
    justify-content: flex-start;
    align-items: center;

    .order_scrool {
      flex: 1;
      overflow: hidden;

      .order_scrool_box {
        width: 100%;
        display: -webkit-inline-box;
      }
    }

    .order_item {
      width: 70px;
      padding: 8px 0;

      display: flex;
      flex-flow: column;
      justify-content: center;
      align-items: center;

      .order_item_icon {
        width: 23px;
        height: 23px;
        margin-bottom: 5px;
        position: relative;

        >img {
          width: 100%;
          height: 100%;
        }
      }

      >span {
        font-size: 12px;
        font-weight: 500;
        color: #333333;
        line-height: 2;
      }
    }

    .order_item_all {
      width: 75px;
      position: relative;
    }

    .order_item_all::before {
      width: 4px;
      height: 40px;
      background: linear-gradient(90deg,
          rgba(241, 241, 241, 0) 0%,
          #f1f1f1 100%);
      position: absolute;
      left: 0;
      content: "";
    }
  }
}

.userinfo_foot {
  width: 100%;
  padding: 15px 0;
  background: #ffffff;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  border-radius: 10px;

  .userinfo_foot_item:nth-of-type(1) {
    position: relative;
  }

  .userinfo_foot_item:nth-of-type(1)::after {
    position: absolute;
    width: 0.5px;
    height: 30px;
    background: #e8e8ea;
    right: 0;
    content: "";
  }

  .userinfo_foot_item {
    flex: 1;
    padding: 0 15px;
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;

    >div:nth-of-type(1) {
      margin-right: auto;
      display: flex;
      flex-flow: column;
      justify-content: center;
      align-items: flex-start;

      >span {
        line-height: 20px;
        font-size: 14px;
        font-weight: 500;
        color: #111111;
      }

      >div {
        margin-top: 4px;
        display: flex;
        flex-wrap: nowrap;
        justify-content: flex-start;
        align-items: center;

        >span {
          line-height: 16.5px;
          font-size: 12px;
          color: #aaaeba;
        }
      }
    }

    >img {
      width: 41px;
      height: 41px;
    }
  }
}

.userinfo_team {
  background: url("https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/invite_bj.png") no-repeat;
  background-size: 400px auto;
  background-color: #fff;
  padding: 10px;
  border-radius: 10px;

  .userinfo_team_title {
    display: flex;
    justify-content: flex-start;
    align-items: center;

    >img {
      height: 22px;
      margin-right: auto;
    }

    >div {
      display: flex;
      justify-content: center;
      align-items: center;

      >span {
        font-size: 12px;
        color: #aaaeba;
      }
    }
  }

  .userinfo_team_box {
    width: 100%;
    margin-top: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;

    .userinfo_team_item1 {
      background: url("https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/invite_1.png") no-repeat;
      background-size: 100% 100%;

      >span:nth-of-type(1) {
        color: #ef4d44;
      }

      >div:nth-of-type(1) {
        border: 1px solid #ef4d44;
        color: #ef4d44;
      }
    }

    .userinfo_team_item2 {
      background: url("https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/user/invite_2.png") no-repeat;
      background-size: 100% 100%;

      >span:nth-of-type(1) {
        color: #f3a242;
      }

      >div:nth-of-type(1) {
        border: 1px solid #f3a242;
        color: #f3a242;
      }
    }

    .userinfo_team_item {
      width: 160px;
      height: 115px;
      border-radius: 10px;
      padding: 15px 15px 0 15px;
      display: flex;
      flex-flow: column;
      justify-content: flex-start;
      align-items: flex-start;

      >span:nth-of-type(1) {
        font-size: 15px;
        font-weight: 600;
        line-height: 21px;
      }

      >span:nth-of-type(2) {
        line-height: 28px;
        font-size: 20px;
        font-weight: 600;
        color: #333333;
        margin: 10px 0;
      }

      >div:nth-of-type(1) {
        width: 66px;
        height: 24px;
        border-radius: 12.5px;
        font-size: 12px;
        font-weight: 600;
        text-align: center;
        line-height: 24px;
      }
    }
  }
}

/deep/.table-content {
  padding: 0 0 !important;
}
/deep/.content-right{
  padding: 0px 32px 32px 32px !important;
}
</style>
