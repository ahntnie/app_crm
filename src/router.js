import Vue from "vue";
import Router from "vue-router";

// const originalPush = Router.prototype.push
// Router.prototype.push = function push(location) {
//   return originalPush.call(this, location).catch(err => err)
// }

Vue.use(Router);
export default new Router({
  mode: "history",
  routes: [
    {
      path: "/",
      component: (resolve) => require(["@/views/index/Index"], resolve),
      meta: {
        requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
      },
      children: [
        {
          path: "/",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/components/index/Index"], resolve),
        },
      ],
    },
    {
      path: "/index",
      meta: {
        requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
      },
      component: (resolve) => require(["@/views/index/Index"], resolve),
      children: [
        {
          path: "/",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/components/index/Index"], resolve),
        },
        {
          path: "index",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/components/index/Index"], resolve),
        },
        // {
        //   path: "layout",   // 页面布局/组件
        //   meta: {
        //     requireAuth: true,
        //   },
        //   component: (resolve) => require(["@/views/Layout"], resolve),
        //   children: [
        //     {
        //       path: "unit_cate",
        //       component: (resolve) => require(["@/components/layout/unit/unit_cate"], resolve),
        //     },
        //     {
        //       path: "unit",
        //       component: (resolve) => require(["@/components/layout/unit/unit"], resolve),
        //     },
        //     {
        //       path: "layout_lists",
        //       component: (resolve) => require(["@/components/layout/layout_lists"], resolve),
        //     },
        //     {
        //       path: "layout_index",
        //       component: (resolve) => require(["@/components/layout/layout_index"], resolve),
        //     },
        //   ]
        // },
        {
          path: "dz",   //定制
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Dz"], resolve),
          children: [
            {
              path: "demo",
              component: (resolve) => require(["@/components/page/demo/check_demo"], resolve),
            },
            {
              path: "day_reward",
              component: (resolve) => require(["@/components/dz/day_reward"], resolve),
            },

          ]
        },
        {
          path: "config",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Config"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/config/config"], resolve)
            },
            {
              path: "config", //设置
              component: (resolve) => require(["@/components/config/config"], resolve)
            },
            {
              path: "home",  //首页设置
              component: (resolve) => require(["@/components/config/home"], resolve)
            },
            {
              path: "member", //会员中心
              component: (resolve) => require(["@/components/config/member"], resolve)
            },
            {
              path: "qr", //二维码海报
              component: (resolve) => require(["@/components/config/qr"], resolve)
            },
            {
              path: "pay",  //支付   弹出
              component: (resolve) => require(["@/components/config/pay"], resolve)
            },
            {
              path: "class",  //设置
              component: (resolve) => require(["@/components/config/class"], resolve)
            },
            {
              path: "smscz",
              component: (resolve) => require(["@/components/config/smsRecharge"], resolve)
            },
            {
              path: "smsjl",
              component: (resolve) => require(["@/components/config/smsRecord"], resolve)
            },
            {
              path: "mission",
              component: (resolve) => require(["@/components/config/mission"], resolve)
            },
            {
              path: "lgconfig",
              component: (resolve) => require(["@/components/config/loginconfig"], resolve)
            },
            {
              path: "advert",
              component: (resolve) => require(["@/components/config/advert"], resolve)
            },
            {
              path: "red_rule",  //消费红包规则
              component: (resolve) => require(["@/components/config/red_rule"], resolve)
            },
          ],
        },
        {
          path: "mail",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Mail"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/mail/mail"], resolve)
            },
            {
              path: "mail",
              component: (resolve) => require(["@/components/mail/mail"], resolve)
            },
            {
              path: "area",
              component: (resolve) => require(["@/components/mail/area"], resolve)
            },
            {
              path: "addarea",
              component: (resolve) => require(["@/components/mail/addarea"], resolve)
            },
            {
              path: "extract",
              component: (resolve) => require(["@/components/mail/extract"], resolve)
            },
            {
              path: "addextract",
              component: (resolve) => require(["@/components/mail/addextract"], resolve)
            },
            {
              path: "extract_control",
              component: (resolve) => require(["@/components/mail/extract_control"], resolve)
            },
          ],
        },
        {
          path: "admin",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Admin"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/admin/log"], resolve),
            },
            {
              path: "log",
              component: (resolve) => require(["@/components/admin/log"], resolve),
            },
            {
              path: "admin",
              component: (resolve) => require(["@/components/admin/admin"], resolve),
            },
            {
              path: "menu",
              component: (resolve) => require(["@/components/admin/Menu"], resolve),
            },
            {
              path: "role",
              component: (resolve) => require(["@/components/admin/role"], resolve),
            },
            {
              path: "roleAdd",
              component: (resolve) => require(["@/components/admin/roleAdd"], resolve),
            },
            {
              path: "roleEdit",
              component: (resolve) => require(["@/components/admin/roleEdit"], resolve),
            },
            {
              path: "reward",
              component: (resolve) => require(["@/components/admin/reward"], resolve),
            },
            {
              path: "plugin",
              component: (resolve) => require(["@/components/admin/plugin"], resolve),
            },
            {
              path: "pluginEdit",
              component: (resolve) => require(["@/components/admin/pluginEdit"], resolve),
            },
            {
              path: "cuxiao",
              component: (resolve) => require(["@/components/admin/cuxiao"], resolve),
            },
            {
              path: "mymodel",
              component: (resolve) => require(["@/components/admin/mymodel"], resolve),
            },
            {
              path: "clear",
              component: (resolve) => require(["@/components/admin/clear"], resolve),
            },
            {
              path: "jd_pay",
              component: (resolve) => require(["@/components/plug/jingdong/jd_pay.vue"], resolve),
            },
          ],
        },
        {
          path: "banner",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Banner"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/banner/banner"], resolve),
            },
            {
              path: "banner",
              component: (resolve) => require(["@/components/banner/banner"], resolve),
            },
          ],
        },
        {
          path: "print",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Print"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/print/lists"], resolve),
            },
            {
              path: "lists",
              component: (resolve) => require(["@/components/print/lists"], resolve),
            },
          ],
        },
        {
          path: "auto",
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Auto"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/auto/auto"], resolve)
            },
            {
              path: "excel",
              component: (resolve) => require(["@/components/auto/excel_list"], resolve)
            },
            {
              path: "detail",
              component: (resolve) => require(["@/components/auto/excel_detail"], resolve)
            },
          ],
        },

        {
          path: "user",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/User"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/user/user"], resolve)
            },
            {
              path: "user", //用户管理
              component: (resolve) => require(["@/components/user/user"], resolve)
            },
            {
              path: "adduser",
              component: (resolve) => require(["@/components/user/adduser"], resolve)
            },
            {
              path: "money",
              component: (resolve) => require(["@/components/user/money"], resolve)
            },
            {
              path: "supplier",
              component: (resolve) => require(["@/components/user/supplier"], resolve)
            },
            {
              path: "checksupplierdetails",
              component: (resolve) => require(["@/components/user/CheckSupplierDetails"], resolve)
            },
            {
              path: "checksupplier",
              component: (resolve) => require(["@/components/user/checksupplier"], resolve)
            },
            {
              path: "recharge",
              component: (resolve) => require(["@/components/user/recharge"], resolve)
            },
            {
              path: "addrecharge",
              component: (resolve) => require(["@/components/user/addrecharge"], resolve)
            },
            {
              path: "recharge_import",
              component: (resolve) => require(["@/components/user/recharge_import"], resolve)
            },
            {
              path: "editrecharge",
              component: (resolve) => require(["@/components/user/RechargeEdit"], resolve)
            },
            {
              path: "withdraw_ye",
              component: (resolve) => require(["@/components/user/withdraw_ye"], resolve)
            },
            {
              path: "addwithdraw_ye",
              component: (resolve) => require(["@/components/user/addwithdraw_ye"], resolve)
            },
            {
              path: "withdraw_jf",
              component: (resolve) => require(["@/components/user/withdraw_jf"], resolve)
            },
            {
              path: "addwithdraw_jf",
              component: (resolve) => require(["@/components/user/addwithdraw_jf"], resolve)
            },
            {
              path: "withdraw_yj",
              component: (resolve) => require(["@/components/user/withdraw_yj"], resolve)
            },
            {
              path: "addwithdraw_yj",
              component: (resolve) => require(["@/components/user/addwithdraw_yj"], resolve)
            },
            {
              path: "msg",
              component: (resolve) => require(["@/components/user/msg"], resolve)
            },
            {
              path: "msg_edit",
              component: (resolve) => require(["@/components/user/msg_edit"], resolve)
            },
            {
              path: "withdraw_ye_edit",
              component: (resolve) => require(["@/components/user/withdraw_ye_edit"], resolve)
            },
            {
              path: "letter",
              component: (resolve) => require(["@/components/user/letter"], resolve)
            },
            {
              path: "user_info",
              component: (resolve) => require(["@/components/user/user_info"], resolve)
            },
            {
              path: "user_rank",
              component: (resolve) => require(["@/components/user/user_rank"], resolve)
            },
            {
              path: "user_import",
              component: (resolve) => require(["@/components/user/user_import"], resolve)
            },
            {
              path: "user_in_record",
              component: (resolve) => require(["@/components/user/user_in_record"], resolve)
            },
            {
              path: "user_complaint",
              component: (resolve) => require(["@/components/user/complaint"], resolve)
            },

            {
              path: "account", //批量封号
              component: (resolve) => require(["@/components/user/deal_account"], resolve)
            },
            {
              path: "service",
              component: (resolve) => require(["@/components/user/service/service"], resolve)
            },
            {
              path: "payment",
              component: (resolve) => require(["@/components/user/payment"], resolve)
            },
            {
              path: "order_refund",
              component: (resolve) => require(["@/components/order/order_refund"], resolve)
            },
            // -----------人脸识别-----------
            {
              path: "face_list",
              component: (resolve) => require(["@/components/user/face/face_list"], resolve)
            },
            {
              path: "import_recharge", //导入充值
              component: (resolve) => require(["@/components/user/import_recharge"], resolve)
            },
            {
              path: "online_withdrawal", //在线提现记录
              component: (resolve) => require(["@/components/user/online_withdrawal"], resolve)
            },
            {
              path: "recharge_moeny", //充值
              component: (resolve) => require(["@/components/user/recharge_moeny"], resolve)
            },

            // ------------代理 ---------------------
            {
              path: "agent",
              component: (resolve) => require(["@/components/user/agent/agent"], resolve)
            },
            {
              path: "checkagent",
              component: (resolve) => require(["@/components/user/agent/checkagent"], resolve)
            },
            {
              path: "checkagentdetails",
              component: (resolve) => require(["@/components/user/agent/checkAgentDetails"], resolve)
            },
          ],
        },
        {
          path: "shop",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的  checkagentdetails
          },
          component: (resolve) => require(["@/views/Shop"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/shop/product"], resolve)
            },
            {
              path: "product",
              component: (resolve) => require(["@/components/shop/product"], resolve)
            },
            {
              path: "addproduct",
              component: (resolve) => require(["@/components/shop/addproduct"], resolve)
            },
            {
              path: "add_vipproduct",
              component: (resolve) => require(["@/components/shop/add_Vipproduct"], resolve)
            },
            {
              path: "productcate",
              component: (resolve) => require(["@/components/shop/productcate"], resolve)
            },
            {
              path: "addproductcate",
              component: (resolve) => require(["@/components/shop/addproductcate"], resolve)
            },
            {
              path: "sku",
              component: (resolve) => require(["@/components/shop/sku"], resolve)
            },
            {
              path: "addsku",
              component: (resolve) => require(["@/components/shop/addsku"], resolve)
            },
            {
              path: "review",
              component: (resolve) => require(["@/components/shop/review"], resolve)
            },
            {
              path: "addreview",
              component: (resolve) => require(["@/components/shop/addreview"], resolve)
            },
            {
              path: "import",
              component: (resolve) => require(["@/components/shop/product_import"], resolve)
            },
            {
              path: "event", //活动商品页
              component: (resolve) => require(["@/components/shop/event/event_shop"], resolve)
            },
            {
              path: "bargain_price", //活动商品页
              component: (resolve) => require(["@/components/shop/bargain/bargain_price"], resolve)
            },
            {
              path: "upgrade", //会员费消费升级管理
              component: (resolve) => require(["@/components/shop/upgrade/upgrade"], resolve)
            },
            {
              path: "upgrade_cate", //
              component: (resolve) => require(["@/components/shop/upgrade/upgrade_cate"], resolve)
            },
            {
              path: "shopcart", //
              component: (resolve) => require(["@/components/shop/shopcart/shopcart"], resolve)
            },
            {
              path: "product_import",
              component: (resolve) => require(["@/components/shop/product_import"], resolve)
            },
            //进销库存
            {
              path: "operation_stock",
              component: (resolve) => require(["@/components/shop/stock/operation_stock"], resolve)
            },
            {
              path: "product_stock",
              component: (resolve) => require(["@/components/shop/stock/product_stock"], resolve)
            },
            {
              path: "query_stock",
              component: (resolve) => require(["@/components/shop/stock/query_stock"], resolve)
            },
            {
              path: "allocation_stock",
              component: (resolve) => require(["@/components/shop/stock/allocation_stock"], resolve)
            },
            {
              path: "return_stock",
              component: (resolve) => require(["@/components/shop/stock/return_stock"], resolve)
            },
            {
              path: "refund_stock",
              component: (resolve) => require(["@/components/shop/stock/refund_stock"], resolve)
            },



            // ---------限时特惠设置---------
            {
              path: "limit/set",
              component: (resolve) => require(["@/components/shop/limit/limit_set"], resolve)
            },
            // ---------卡密插件---------
            {
              path: "card",
              component: (resolve) => require(["@/components/shop/card/card"], resolve)
            },
            {
              path: "card_in", //卡密插件
              component: (resolve) => require(["@/components/shop/card/card_import"], resolve)
            },
            // ---------内容付费---------
            {
              path: "course", //内容付费分类
              component: (resolve) => require(["@/components/shop/course/course"], resolve)
            },
            {
              path: "course_cate", //课程分类
              component: (resolve) => require(["@/components/shop/course/cate"], resolve)
            },
            {
              path: "course_stage", //课程集
              component: (resolve) => require(["@/components/shop/course/stage"], resolve)
            },
            {
              path: "add_course", //课程集
              component: (resolve) => require(["@/components/shop/course/add_course"], resolve)
            },
            {
              path: "course/set", //内容付费模板页
              component: (resolve) => require(["@/components/shop/course/lesson"], resolve)
            },

            // ---------竞拍---------
            {
              path: "auctionRank",
              component: (resolve) => require(["@/components/shop/auction/auctionrank"], resolve)
            },
            {
              path: "auctionorder",
              component: (resolve) => require(["@/components/shop/auction/auctionOrder"], resolve)
            },

            // ---------积分分类---------
            {
              path: "integral_cate",
              component: (resolve) => require(["@/components/shop/integral/integral_cate"], resolve)
            },
            // ---------礼品卡---------
            {
              path: "gift_card",
              component: (resolve) => require(["@/components/shop/gift/gift_card"], resolve)
            },
            {
              path: "gift_card_edit",
              component: (resolve) => require(["@/components/shop/gift/gift_card_edit"], resolve)
            },
            {
              path: "gift_record",
              component: (resolve) => require(["@/components/shop/gift/gift_record"], resolve)
            },



          ],
        },
        {
          path: "order",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Order"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/order/order"], resolve)
            },
            {
              path: "order",
              component: (resolve) => require(["@/components/order/order"], resolve)
            },
            {
              path: "addorder",
              component: (resolve) => require(["@/components/order/addorder"], resolve)
            },
            {
              path: "returned",
              name: "returned",
              component: (resolve) => require(["@/components/order/returned"], resolve)
            },
            {
              path: "addreturned",
              component: (resolve) => require(["@/components/order/addreturned"], resolve)
            },
            {
              path: "import",
              component: (resolve) => require(["@/components/order/delivery_import"], resolve)
            },
            {
              path: "order_invoice",
              component: (resolve) => require(["@/components/order/order_invoice"], resolve)
            },
            {
              path: "order_kd",
              component: (resolve) => require(["@/components/order/order_kd"], resolve)
            },
          ],
        },

        {
          path: "wechat",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Wechat"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/wechat/wxmenu"], resolve)
            },
            {
              path: "wxinfo",
              component: (resolve) => require(["@/components/wechat/wxinfo"], resolve)
            },
            {
              path: "wxfollow",
              component: (resolve) => require(["@/components/wechat/wxfollow"], resolve)
            },
            {
              path: "addwxfollow",
              component: (resolve) => require(["@/components/wechat/addwxfollow"], resolve)
            },
            {
              path: "wxtext",
              component: (resolve) => require(["@/components/wechat/wxtext"], resolve)
            },
            {
              path: "addwxtext",
              component: (resolve) => require(["@/components/wechat/addwxtext"], resolve)
            },
            {
              path: "wxmenu",
              component: (resolve) => require(["@/components/wechat/wxmenu"], resolve)
            },
            {
              path: "addwxmenu",
              component: (resolve) => require(["@/components/wechat/addwxmenu"], resolve)
            },
            {
              path: "material",
              component: (resolve) => require(["@/components/wechat/material"], resolve)
            },
            {
              path: "addmaterial",
              component: (resolve) => require(["@/components/wechat/addmaterial"], resolve)
            },
            {
              path: "templet",
              component: (resolve) => require(["@/components/wechat/templet"], resolve)
            },
            {
              path: "addtemplet",
              component: (resolve) => require(["@/components/wechat/addtemplet"], resolve)
            },
            {
              path: "information",
              component: (resolve) => require(["@/components/wechat/information"], resolve)
            },
            {
              path: "addinformation",
              component: (resolve) => require(["@/components/wechat/addinformation"], resolve)
            },
            {
              path: "wxsms",
              component: (resolve) => require(["@/components/wechat/wxsms"], resolve)
            },
            {
              path: "firstfollow",
              component: (resolve) => require(["@/components/wechat/firstFollow"], resolve)
            },
          ],
        },
        {
          path: "news",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/News"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/news/news"], resolve)
            },
            {
              path: "news",
              component: (resolve) => require(["@/components/news/news"], resolve)
            },
            {
              path: "addnews",
              component: (resolve) => require(["@/components/news/addnews"], resolve)
            },
            {
              path: "newscate",
              component: (resolve) => require(["@/components/news/newscate"], resolve)
            },
            {
              path: "addnewscate",
              component: (resolve) => require(["@/components/news/addnewscate"], resolve)
            },
            {
              path: "packet",
              component: (resolve) => require(["@/components/news/packet"], resolve)
            },
            {
              path: "packet_ls",
              component: (resolve) => require(["@/components/news/packet_ls"], resolve)
            },
            {
              path: "newss",
              component: (resolve) => require(["@/components/news/newss"], resolve)
            },
            {
              path: "agreement",
              component: (resolve) => require(["@/components/news/agreement"], resolve)
            },
            {
              path: "news_comment",
              component: (resolve) => require(["@/components/news/news_comment"], resolve)
            },
          ],
        },
        {
          path: "job",  //招聘
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Job"], resolve),
          children: [
            {
              path: "company_list",
              component: (resolve) => require(["@/components/job/company_list"], resolve),
            },
            {
              path: "company_check",
              component: (resolve) => require(["@/components/job/company_check"], resolve),
            },
            {
              path: "company_post",
              component: (resolve) => require(["@/components/job/company_post"], resolve),
            },
            {
              path: "staff_size",
              component: (resolve) => require(["@/components/job/staff_size"], resolve),
            },
            {
              path: "job_field",
              component: (resolve) => require(["@/components/job/job_field"], resolve),
            },
            {
              path: "subway_list",
              component: (resolve) => require(["@/components/job/subway_list"], resolve),
            },
            {
              path: "fairs_list",
              component: (resolve) => require(["@/components/job/fairs_list"], resolve),
            },
            {
              path: "fairs_cate",
              component: (resolve) => require(["@/components/job/fairs_cate"], resolve),
            },
            {
              path: "skill_list",
              component: (resolve) => require(["@/components/job/skill_list"], resolve),
            },

          ]
        },
        {
          path: "market", //闲置
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Market"], resolve),
          children: [
            {
              path: "market_list",
              component: (resolve) => require(["@/components/market/market_list"], resolve),
            },

          ]
        },
        {
          path: "lottery",  //九宫格
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Lottery"], resolve),
          children: [
            {
              path: "nine_lottery_list",
              component: (resolve) => require(["@/components/lottery/nine_lottery_list"], resolve),
            },
            {
              path: "nine_lottery_reward",
              component: (resolve) => require(["@/components/lottery/nine_lottery_reward"], resolve),
            },
            {
              path: "nine_lottery_order",
              component: (resolve) => require(["@/components/lottery/nine_lottery_order"], resolve),
            },
          ]
        },
        {
          path: "material", //素材库
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Material"], resolve),
          children: [
            {
              path: "material_list",
              component: (resolve) => require(["@/components/material/material_list"], resolve),
            },
            {
              path: "material_cate",
              component: (resolve) => require(["@/components/material/material_cate"], resolve),
            },
          ]
        },
        {
          path: "college", //商学院
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/College"], resolve),
          children: [
            {
              path: "college_list",
              component: (resolve) => require(["@/components/college/college_list"], resolve),
            },
            {
              path: "college_edit",
              component: (resolve) => require(["@/components/college/college_edit"], resolve),
            },
            {
              path: "college_result_edit",
              component: (resolve) => require(["@/components/college/college_result_edit"], resolve),
            },
            {
              path: "college_user_record",
              component: (resolve) => require(["@/components/college/college_user_record"], resolve),
            },

          ]
        },
        {
          path: "receiving",  //接单
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Receiving"], resolve),
          children: [
            {
              path: "receiving_pro",
              component: (resolve) => require(["@/components/receiving/receiving_pro"], resolve),
            },
            {
              path: "receiving_area",
              component: (resolve) => require(["@/components/receiving/receiving_area"], resolve),
            },
            {
              path: "receiving_master",
              component: (resolve) => require(["@/components/receiving/receiving_master"], resolve),
            },
            {
              path: "receiving_control",
              component: (resolve) => require(["@/components/receiving/receiving_control"], resolve),
            },
            {
              path: "receiving_master_check",
              component: (resolve) => require(["@/components/receiving/receiving_master_check"], resolve),
            },
          ],
        },
        {
          path: "dy",  //抖音
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Douyin"], resolve),
          children: [
            {
              path: "account_manage",
              component: (resolve) => require(["@/components/douyin/account_manage"], resolve),
            },
          ],
        },
        {
          path: "task",   //任务
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Task"], resolve),
          children: [
            {
              path: "taskcate",
              component: (resolve) => require(["@/components/task/taskcate/taskcate"], resolve),
            },
            {
              path: "tasklist",
              component: (resolve) => require(["@/components/task/tasklist/tasklist"], resolve),
            },
            {
              path: "dotask",
              component: (resolve) => require(["@/components/task/dotask/dotask"], resolve),
            },
            {
              path: "taskreward",
              component: (resolve) => require(["@/components/task/taskreward/taskreward"], resolve),
            },
          ],
        },


        {
          path: "page",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Page"], resolve),
          children: [
            {
              path: "vip",
              component: (resolve) => require(["@/components/page/vip"], resolve),
            },
            {
              path: "sign",
              component: (resolve) => require(["@/components/page/sign"], resolve),
            },
            {
              path: "coupon",
              component: (resolve) => require(["@/components/page/coupon"], resolve),
            },
            {
              path: "coupon_xfhb",
              component: (resolve) => require(["@/components/page/coupon_1"], resolve),
            },
            {
              path: "merchant",
              component: (resolve) => require(["@/components/page/merchant"], resolve),
            },
            {
              path: "member",
              component: (resolve) => require(["@/components/page/member"], resolve),
            },
            {
              path: "robot",
              component: (resolve) => require(["@/components/page/service/service_bot"], resolve),
            },
            {
              path: "immaterial",
              component: (resolve) => require(["@/components/page/service/service_material"], resolve),
            },
            {
              path: "imuserlist",
              component: (resolve) => require(["@/components/page/service/account_list"], resolve),
            },
            {
              path: "impayment",
              component: (resolve) => require(["@/components/page/service/payment"], resolve),
            },
            {
              path: "lifecenter",
              component: (resolve) => require(["@/components/page/lifecenter"], resolve),
            },

            {
              path: "advert_slide", //广告幻灯片
              component: (resolve) => require(["@/components/advert/advert.vue"], resolve)
            },

            {
              path: "local_gallery",
              component: (resolve) => require(["@/components/page/pic/local_gallery"], resolve)
            },
            {
              path: "pic",
              component: (resolve) => require(["@/components/page/pic/pic"], resolve)
            },
            {
              path: "uploadpic",
              component: (resolve) => require(["@/components/page/pic/pic"], resolve)
            },
            {
              path: "pic/cate",
              component: (resolve) => require(["@/components/page/pic/cate"], resolve)
            },


            {
              path: "video_traffic",
              component: (resolve) => require(["@/components/page/video_traffic"], resolve)
            },
            {
              path: "index-list", //首页列表 模板管理
              component: (resolve) => require(["@/components/page/index/index-list/index-list"], resolve)
            },

            {
              path: "module",//模板
              component: (resolve) => require(["@/components/page/module/module"], resolve)
            },
            {
              path: "address",
              component: (resolve) => require(["@/components/page/address/address"], resolve)
            },
            {
              path: "footprint",
              component: (resolve) => require(["@/components/page/footprint/footprint"], resolve)
            },

            //  -----------微CRM-----------
            {
              path: "has_ployee",
              component: (resolve) => require(["@/components/crm/has_ployee.vue"], resolve)
            },
            {
              path: "public_user",
              component: (resolve) => require(["@/components/crm/public_user.vue"], resolve)
            },
            {
              path: "crm_client",
              component: (resolve) => require(["@/components/crm/crm_client.vue"], resolve)
            },

            //  -----------多语言-----------
            {
              path: "language_list",
              component: (resolve) => require(["@/components/page/language/language_list.vue"], resolve)
            },
            {
              path: "language_type",
              component: (resolve) => require(["@/components/page/language/language_type.vue"], resolve)
            },
            {
              path: "language_import",
              component: (resolve) => require(["@/components/page/language/language_import.vue"], resolve)
            },

            // -----------公排-----------
            {
              path: "platoon_index",
              component: (resolve) => require(["@/components/page/platoon/index"], resolve)
            },
            {
              path: "platoon_detail",
              component: (resolve) => require(["@/components/page/platoon/detail"], resolve)
            },
            {
              path: "platoon_reward",
              component: (resolve) => require(["@/components/page/platoon/reward"], resolve)
            },

            // -----------狄凤云-----------
            {
              path: "dfy_address",
              component: (resolve) => require(["@/components/difengyun/address"], resolve)
            },

            // -----------圈子动态-----------
            {
              path: "trends_list2",
              component: (resolve) => require(["@/components/page/trends/trends_list2"], resolve)
            },
            {
              path: "trends_cate",
              component: (resolve) => require(["@/components/page/trends/trends_cate"], resolve)
            },
            {
              path: "trends_list",
              component: (resolve) => require(["@/components/page/trends/trends_list"], resolve)
            },
            {
              path: "trends_report",
              component: (resolve) => require(["@/components/page/trends/trends_report"], resolve)
            },
            {
              path: "trends_adver",
              component: (resolve) => require(["@/components/page/trends/trends_adver"], resolve)
            },

            //网易云盾调用记录
            {
              path: "ntes_cloud",
              component: (resolve) => require(["@/components/page/ntes/ntes_cloud"], resolve)
            },


            // -----------讲师-----------
            {
              path: "tutor_list",
              component: (resolve) => require(["@/components/tutor/tutor_list"], resolve)
            },
            {
              path: "tutor_case",
              component: (resolve) => require(["@/components/tutor/tutor_case"], resolve)
            },
            {
              path: "tutor_comment",
              component: (resolve) => require(["@/components/tutor/tutor_comment"], resolve)
            },
            {
              path: "personnel_list",
              component: (resolve) => require(["@/components/tutor/personnel_list"], resolve)
            },
            //-----------同城活动-----------
            {
              path: "activity_list",
              component: (resolve) => require(["@/components/page/activity_list"], resolve)
            },
            {
              path: "activity_edit",
              component: (resolve) => require(["@/components/page/activity_edit"], resolve)
            },
          ],
        },

        {
          path: "imteam",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/IMteam"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/imteam/team"], resolve)
            },
            {
              path: "team",
              component: (resolve) => require(["@/components/imteam/team"], resolve)
            },
            {
              path: "teamUser",
              component: (resolve) => require(["@/components/imteam/teamUser"], resolve)
            },
            {
              path: "groupUserList",
              component: (resolve) => require(["@/components/imteam/groupUserList"], resolve)
            },
            {
              path: "checkRecord",
              component: (resolve) => require(["@/components/imteam/checkRecord"], resolve)
            },
            {
              path: "packetList",
              component: (resolve) => require(["@/components/imteam/packetList"], resolve)
            },
            {
              path: "groupPacketDetail",
              component: (resolve) => require(["@/components/imteam/groupPacketDetail"], resolve)
            },
            {
              path: "prvitePacketList",
              component: (resolve) => require(["@/components/imteam/prvitePacketList"], resolve)
            },
          ],
        },


        // -------------助力-------------
        {
          path: "help",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Help"], resolve),
          children: [
            {
              path: "actionlist",
              component: (resolve) => require(["@/components/help/actionlist"], resolve)
            },
            {
              path: "help",
              component: (resolve) => require(["@/components/help/help"], resolve)
            },
            {
              path: "helpuser",
              component: (resolve) => require(["@/components/help/helpuser"], resolve)
            },
          ],
        },
        {
          path: "supplier",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Supplier"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/supplier/SupplierShops"], resolve)
            },
            {
              path: "suppliershops",
              component: (resolve) => require(["@/components/supplier/SupplierShops"], resolve)
            },
            {
              path: "supplierorder",
              component: (resolve) => require(["@/components/supplier/SupplierOrder"], resolve)
            },
            {
              path: "suppliercomplaint",
              component: (resolve) => require(["@/components/supplier/SupplierComplaint"], resolve)
            },
            {
              path: "supplierpromotion",
              component: (resolve) => require(["@/components/supplier/SupplierPromotion"], resolve)
            },
            {
              path: "supplierslide",
              component: (resolve) => require(["@/components/supplier/supplier-slide"], resolve)
            },
            {
              path: "suppliersubaccount", //推荐分账
              component: (resolve) => require(["@/components/supplier/supplierSubAccount"], resolve)
            },
            {
              path: "supplier_shop_cate", //推荐分账
              component: (resolve) => require(["@/components/supplier/supplier_shop_cate"], resolve)
            },
          ],
        },
        //----------骑手----------
        {
          path: "rider",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Rider/rider"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/rider/lists"], resolve),
            },
            {
              path: "lists",
              component: (resolve) => require(["@/components/rider/lists"], resolve),
            },
            {
              path: "apply",
              component: (resolve) => require(["@/components/rider/apply"], resolve),
            },
            {
              path: "rider_map",
              component: (resolve) => require(["@/components/rider/rider_map"], resolve),
            },
          ],
        },
        {
          path: "yc",
          component: (resolve) => require(["@/views/Yc"], resolve),
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/yc/order/yc-order"], resolve),
            },
            {
              path: "order",
              component: (resolve) => require(["@/components/yc/order/yc-order"], resolve),
            },
            {
              path: "appeal-order",
              component: (resolve) => require(["@/components/yc/appeal-order/yc-appeal-order"], resolve),
            },
            {
              path: "stock",
              component: (resolve) => require(["@/components/yc/stock/stock"], resolve),
            },
            {
              path: "team",
              component: (resolve) => require(["@/components/yc/team/team"], resolve),
            },
          ],
        },

        {
          path: "live",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Live"], resolve),
          children: [
            {
              path: "list",
              component: (resolve) => require(["@/components/live/list"], resolve),
            },
            {
              path: "apply",
              component: (resolve) => require(["@/components/live/apply"], resolve),
            },
            {
              path: "present",
              component: (resolve) => require(["@/components/live/present"], resolve),
            },
            {
              path: "order",
              component: (resolve) => require(["@/components/live/order"], resolve),
            },
            {
              path: "index",
              component: (resolve) => require(["@/components/live/index"], resolve),
            },
            {
              path: "file",
              component: (resolve) => require(["@/components/live/file"], resolve),
            },
            {
              path: "comment",
              component: (resolve) => require(["@/components/live/comment"], resolve),
            },
            {
              path: "live_control",
              component: (resolve) => require(["@/components/live/live_control"], resolve),
            },
          ],
        },

        {
          path: "groupbuy",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/GroupBuy"], resolve),
          children: [
            {
              path: "classify",
              component: (resolve) => require(["@/components/groupbuy/classify"], resolve),
            },
            {
              path: "phase",
              component: (resolve) => require(["@/components/groupbuy/phase"], resolve),
            },
            {
              path: "people",
              component: (resolve) => require(["@/components/groupbuy/people"], resolve),
            },
            {
              path: "groupbuyinfo",
              component: (resolve) => require(["@/components/groupbuy/groupBuy"], resolve),
            },
          ],
        },

        {
          path: "errand",
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/Errand"], resolve),
          children: [
            {
              path: "buy_cate",
              component: (resolve) => require(["@/components/plug/errand/buy_cate.vue"], resolve),
            },
          ]
        },
        {
          path: "operate_staff", //企业运营
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/plugin/OperateStaff"], resolve),
          children: [
            {
              path: "staff_lists",
              component: (resolve) => require(["@/components/plug/operate_staff/staff_lists.vue"], resolve),
            },
            {
              path: "staff_wages",
              component: (resolve) => require(["@/components/plug/operate_staff/staff_wages.vue"], resolve),
            },
            {
              path: "extract_stock_apply",
              component: (resolve) => require(["@/components/plug/operate_staff/extract_stock_apply.vue"], resolve),
            },
            {
              path: "extract_stock",
              component: (resolve) => require(["@/components/plug/operate_staff/extract_stock.vue"], resolve),
            },
            {
              path: "shareholder_lists",
              component: (resolve) => require(["@/components/plug/shareholder/shareholder_lists.vue"], resolve),
            },
            {
              path: "shareholder_user",
              component: (resolve) => require(["@/components/plug/shareholder/shareholder_user.vue"], resolve),
            },
            {
              path: "staff_record",
              component: (resolve) => require(["@/components/plug/operate_staff/staff_record.vue"], resolve),
            },
            {
              path: "work_time",
              component: (resolve) => require(["@/components/plug/operate_staff/work_time.vue"], resolve),
            },
            {
              path: "extract_stocks",
              component: (resolve) => require(["@/components/mail/extract_stocks.vue"], resolve),
            },
            {
              path: "attendance",
              component: (resolve) => require(["@/components/oa/attendance.vue"], resolve),
            },
            {
              path: "approve",
              component: (resolve) => require(["@/components/oa/approve.vue"], resolve),
            },
            {
              path: "daily",
              component: (resolve) => require(["@/components/oa/daily.vue"], resolve),
            },
            {
              path: "reimburse",
              component: (resolve) => require(["@/components/oa/reimburse.vue"], resolve),
            },
            {
              path: "clue_label",
              component: (resolve) => require(["@/components/oa/clue_label.vue"], resolve),
            },
            {
              path: "collection",
              component: (resolve) => require(["@/components/oa/collection.vue"], resolve),
            },
            {
              path: "contract_template",
              component: (resolve) => require(["@/components/oa/contract_template.vue"], resolve),
            },
            {
              path: "contract",
              component: (resolve) => require(["@/components/oa/contract.vue"], resolve),
            },
            {
              path: "equity_list",
              component: (resolve) => require(["@/components/plug/shareholder/equity_list.vue"], resolve),
            },
            {
              path: "market_channel",
              component: (resolve) => require(["@/components/oa/market_channel.vue"], resolve),
            },
            {
              path: "task_oa",
              component: (resolve) => require(["@/components/plug/operate_staff/task_oa.vue"], resolve),
            },
            {
              path: "material_oa",
              component: (resolve) => require(["@/components/oa/material.vue"], resolve),
            },
          ],
        },
        {
          path: "plugin",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Plugin"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/views/Plugin"], resolve),
            },
            {
              path: "plugin",
              component: (resolve) => require(["@/views/Plugin"], resolve),
            },

            // ---------猜猜乐----------
            // {
            //   path: "guess",
            //   component: (resolve) => require(["@/components/plugin/guess"], resolve)
            // },
            // {
            //   path: "guess_ls",
            //   component: (resolve) => require(["@/components/plugin/guess_ls"], resolve)
            // },
            // {
            //   path: "guess_war",
            //   component: (resolve) => require(["@/components/plugin/guess_war"], resolve)
            // },
            // ---------早起签到----------
            // {
            //   path: "early",
            //   component: (resolve) => require(["@/components/plugin/early"], resolve)
            // },
            // {
            //   path: "early_ls",
            //   component: (resolve) => require(["@/components/plugin/early_ls"], resolve)
            // },
            // {
            //   path: "early_war",
            //   component: (resolve) => require(["@/components/plugin/early_war"], resolve)
            // },
            // ---------早起签到----------
            // {
            //   path: "finger_war",
            //   component: (resolve) => require(["@/components/plugin/finger_war"], resolve)
            // },
            // {
            //   path: "finger",
            //   component: (resolve) => require(["@/components/plugin/finger"], resolve)
            // },
            //---------大转盘----------
            {
              path: "turntable",
              component: (resolve) => require(["@/components/plugin/turntable"], resolve)
            },
            {
              path: "turntable_set",
              component: (resolve) => require(["@/components/plugin/turntable_set"], resolve)
            },

            // ---------人物----------
            {
              path: "character",
              component: (resolve) => require(["@/components/plugin/character/character"], resolve)
            },
            {
              path: "characterField",
              component: (resolve) => require(["@/components/plugin/character/characterField"], resolve)
            },
            {
              path: "characterMsg",
              component: (resolve) => require(["@/components/plugin/character/characterMsg"], resolve)
            },
            {
              path: "characterInfo",
              component: (resolve) => require(["@/components/plugin/character/characterInfo"], resolve)
            },
          ],
        },







        // -------------------------------------------------------------
        // {
        //   path: "coin",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/Coin"], resolve),
        //   children: [
        //     {
        //       path: "/",
        //       component: (resolve) => require(["@/views/Coin"], resolve),
        //     },
        //     {
        //       path: "coin",
        //       component: (resolve) => require(["@/views/Coin"], resolve),
        //     },
        //     {
        //       path: "coin_machine",
        //       component: (resolve) => require(["@/components/coin/coin_machine"], resolve)
        //     },
        //     {
        //       path: "coin_machine_edit",
        //       component: (resolve) => require(["@/components/coin/coin_machine_edit"], resolve)
        //     },
        //     {
        //       path: "coin_price",
        //       component: (resolve) => require(["@/components/coin/coin_price"], resolve)
        //     },
        //     {
        //       path: "coin_grade",
        //       component: (resolve) => require(["@/components/coin/coin_grade"], resolve)
        //     },
        //     {
        //       path: "coin_recharge",
        //       component: (resolve) => require(["@/components/coin/coin_recharge"], resolve)
        //     },
        //     {
        //       path: "coin_withdraw",
        //       component: (resolve) => require(["@/components/coin/coin_withdraw"], resolve)
        //     },
        //     {
        //       path: "coin_team",
        //       component: (resolve) => require(["@/components/coin/coin_team"], resolve)
        //     },
        //     {
        //       path: "coin_order",
        //       component: (resolve) => require(["@/components/coin/coin_order"], resolve)
        //     },
        //     {
        //       path: "coin_order_edit",
        //       component: (resolve) => require(["@/components/coin/coin_order_edit"], resolve)
        //     },
        //     {
        //       path: "c2c_buy",
        //       component: (resolve) => require(["@/components/coin/c2c_buy"], resolve)
        //     },
        //     {
        //       path: "c2c_buy_edit",
        //       component: (resolve) => require(["@/components/coin/c2c_buy_edit"], resolve)
        //     },
        //     {
        //       path: "c2c_order",
        //       component: (resolve) => require(["@/components/coin/c2c_order"], resolve)
        //     },
        //     {
        //       path: "c2c_order_edit",
        //       component: (resolve) => require(["@/components/coin/c2c_order_edit"], resolve)
        //     },
        //     {
        //       path: "c2c_complain",
        //       component: (resolve) => require(["@/components/coin/c2c_complain"], resolve)
        //     },
        //     {
        //       path: "c2c_complain_edit",
        //       component: (resolve) => require(["@/components/coin/c2c_complain_edit"], resolve)
        //     },
        //     {
        //       path: "coin_transfer",
        //       component: (resolve) => require(["@/components/coin/coin_transfer"], resolve)
        //     },
        //     {
        //       path: "coin_exchange",
        //       component: (resolve) => require(["@/components/coin/coin_exchange"], resolve)
        //     },
        //     {
        //       path: "coin_must",
        //       component: (resolve) => require(["@/components/coin/coin_must"], resolve)
        //     },
        //     {
        //       path: "virtual_price",
        //       component: (resolve) => require(["@/components/coin/virtual_price"], resolve)
        //     },
        //     {
        //       path: "virtual_wallet",
        //       component: (resolve) => require(["@/components/coin/virtual_wallet"], resolve)
        //     },
        //     {
        //       path: "virtual_recharge",
        //       component: (resolve) => require(["@/components/coin/virtual_recharge"], resolve)
        //     },
        //     {
        //       path: "virtual_withdraw",
        //       component: (resolve) => require(["@/components/coin/virtual_withdraw"], resolve)
        //     },
        //     {
        //       path: "virtual_release",
        //       component: (resolve) => require(["@/components/coin/virtual_release"], resolve)
        //     },
        //     {
        //       path: "handle_record",
        //       component: (resolve) => require(["@/components/coin/handle_record"], resolve)
        //     },
        //     {
        //       path: "collection_record",
        //       component: (resolve) => require(["@/components/coin/collection_record"], resolve)
        //     },
        //   ],
        // },
        // {
        //   path: "dapp",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/Dapp"], resolve),
        //   children: [
        //     {
        //       path: "/",
        //       component: (resolve) => require(["@/views/Dapp"], resolve),
        //     },
        //     {
        //       path: "dapp",
        //       component: (resolve) => require(["@/views/Dapp"], resolve),
        //     },
        //     {
        //       path: "dapp_product",
        //       component: (resolve) => require(["@/components/dapp/dapp_product"], resolve)
        //     },
        //     {
        //       path: "dapp_order",
        //       component: (resolve) => require(["@/components/dapp/dapp_order"], resolve)
        //     },
        //     {
        //       path: "dapp_order_detail",
        //       component: (resolve) => require(["@/components/dapp/dapp_order_detail"], resolve)
        //     },
        //     {
        //       path: "dapp_grade",
        //       component: (resolve) => require(["@/components/dapp/dapp_grade"], resolve)
        //     },
        //     {
        //       path: "dapp_team",
        //       component: (resolve) => require(["@/components/dapp/dapp_team"], resolve)
        //     },
        //   ],
        // },


        //----------旅游-------------
        {
          path: "tour",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Tour"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/tour/index"], resolve)
            },
            {
              path: "shop",
              component: (resolve) => require(["@/components/tour/shop"], resolve)
            },
            {
              path: "addproduct",
              component: (resolve) => require(["@/components/tour/add_shop"], resolve)
            },
            {
              path: "trip",
              component: (resolve) => require(["@/components/tour/trip"], resolve)
            },
            {
              path: "order",
              component: (resolve) => require(["@/components/tour/tour_order"], resolve)
            },
            {
              path: "productcate",
              component: (resolve) => require(["@/components/tour/tour_productcate"], resolve)
            },
          ],
        },



        // //房产
        // {
        //   path: "estate",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/Estate"], resolve),
        //   children: [
        //     {
        //       path: "/",
        //       component: (resolve) => require(["@/components/estate/estate_cate/estate_cate"], resolve),
        //     },
        //     {
        //       path: "cate",
        //       component: (resolve) => require(["@/components/estate/estate_cate/estate_cate"], resolve),
        //     },
        //     {
        //       path: "index",
        //       component: (resolve) => require(["@/components/estate/estate_index/estate_index"], resolve),
        //     },
        //     {
        //       path: "lists",
        //       component: (resolve) => require(["@/components/estate/estate_lists/estate_lists"], resolve),
        //     },
        //     {
        //       path: "add",
        //       component: (resolve) => require(["@/components/estate/estate_lists/estate_add"], resolve),
        //     },
        //   ],
        // },
        {
          path: "reserve",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Reserve"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/reserve/store"], resolve),
            },
            {
              path: "/store",
              component: (resolve) => require(["@/components/reserve/store"], resolve),
            },
          ],
        },

        //--------表单--------
        {
          path: "form",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/plugin/Form"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/plug/form/bd-list/bd-list.vue"], resolve),
            },
            {
              path: "bd-list",
              component: (resolve) => require(["@/components/plug/form/bd-list/bd-list.vue"], resolve),
            },
            {
              path: "bd-field-list",
              component: (resolve) => require(["@/components/plug/form/bd-field-list/bd-field-list.vue"], resolve),
            },
            {
              path: "bd-msg",
              component: (resolve) => require(["@/components/plug/form/bd-msg/bd-msg.vue"], resolve),
            },
          ],
        },
        {
          path: "classify",
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/plugin/Classify"], resolve),
          children: [
            {
              path: "/",
              component: (resolve) => require(["@/components/plug/classify/category"], resolve),
            },
            {
              path: "classfield",
              component: (resolve) => require(["@/components/plug/classify/classField"], resolve),
            },
            {
              path: "info",
              component: (resolve) => require(["@/components/plug/classify/classifyinfo"], resolve),
            },
            {
              path: "comments",
              component: (resolve) => require(["@/components/plug/classify/comments"], resolve),
            },
            {
              path: "reserve",
              component: (resolve) => require(["@/components/plug/classify/reserve"], resolve),
            },
          ],
        },

        // //----------多多客--------------
        // {
        //   path: "ddk",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/DDK"], resolve),
        //   children: [
        //     {
        //       path: "/",
        //       component: (resolve) => require(["@/components/ddk/ddk_goods"], resolve),
        //     },
        //     {
        //       path: "ddk_goods",
        //       component: (resolve) => require(["@/components/ddk/ddk_goods"], resolve),
        //     },
        //     {
        //       path: "ddk_promote",
        //       component: (resolve) => require(["@/components/ddk/ddk_promote"], resolve),
        //     },
        //   ],
        // },

        // {
        //   path: "hotel",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/plugin/Hotel"], resolve),
        //   children: [
        //     {
        //       path: "hotel_list",
        //       component: (resolve) => require(["@/components/hotel/hotel_list"], resolve),
        //     },
        //     {
        //       path: "hotel_home_list",
        //       component: (resolve) => require(["@/components/hotel/hotel_home_list"], resolve),
        //     },
        //     {
        //       path: "logo_lable_list",
        //       component: (resolve) => require(["@/components/hotel/logo_lable_list"], resolve),
        //     },
        //     {
        //       path: "hotel_home_type_list",
        //       component: (resolve) => require(["@/components/hotel/hotel_home_type_list"], resolve),
        //     },
        //   ],
        // },
        // {
        //   path: "novel",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/Novel"], resolve),
        //   children: [
        //     {
        //       path: "novel_classify", //小说分类
        //       component: (resolve) => require(["@/components/payment/novel/novel_classify"], resolve),
        //     },
        //     {
        //       path: "novel_manage", // 小说管理
        //       component: (resolve) => require(["@/components/payment/novel/novel_manage"], resolve),
        //     },
        //     {
        //       path: "novel_edit", // 小说管理编辑
        //       component: (resolve) => require(["@/components/payment/novel/novel_edit"], resolve),
        //     },
        //     {
        //       path: "chapter", // 小说章节列表
        //       component: (resolve) => require(["@/components/payment/novel/chapter"], resolve),
        //     },
        //   ],
        // },
        {
          path: "audio", //音频模块
          meta: {
            requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
          },
          component: (resolve) => require(["@/views/Audio"], resolve),
          children: [
            {
              path: "audio_classify", //音频分类
              component: (resolve) => require(["@/components/payment/audio/audio_classify"], resolve),
            },
            {
              path: "audio_manage", // 音频管理
              component: (resolve) => require(["@/components/payment/audio/audio_manage"], resolve),
            },
            {
              path: "audio_edit", // 音频管理编辑
              component: (resolve) => require(["@/components/payment/audio/audio_edit"], resolve),
            },
            {
              path: "audio_list", // 音频列表
              component: (resolve) => require(["@/components/payment/audio/audio_list"], resolve),
            },
          ],
        },
        // {
        //   path: "driver",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/Driver"], resolve),
        //   children: [
        //     {
        //       path: "driver_agent",
        //       component: (resolve) => require(["@/components/driver/driver_agent"], resolve),
        //     },
        //     {
        //       path: "driver_agent_detail",
        //       component: (resolve) => require(["@/components/driver/driver_agent_detail"], resolve),
        //     },
        //     {
        //       path: "driver_employee",
        //       component: (resolve) => require(["@/components/driver/driver_employee"], resolve),
        //     },
        //     {
        //       path: "driver_employee_detail",
        //       component: (resolve) => require(["@/components/driver/driver_employee_detail"], resolve),
        //     },
        //     // 司机等级
        //     {
        //       path: "driver_rating",
        //       component: (resolve) => require(["@/components/driver/driver_rating"], resolve),
        //     },
        //     //接单奖励
        //     {
        //       path: "driver_reward",
        //       component: (resolve) => require(["@/components/driver/driver_reward"], resolve),
        //     },
        //     //发票设置
        //     {
        //       path: "driver_invoice_setup",
        //       component: (resolve) => require(["@/components/driver/driver_invoice_setup"], resolve),
        //     },
        //     //发票管理
        //     {
        //       path: "driver_invoice_manage",
        //       component: (resolve) => require(["@/components/driver/driver_invoice_manage"], resolve),
        //     },
        //     //评论管理
        //     {
        //       path: "driver_comment",
        //       component: (resolve) => require(["@/components/driver/driver_comment"], resolve),
        //     },
        //     //订单模式
        //     {
        //       path: "driver_ordermode",
        //       component: (resolve) => require(["@/components/driver/driver_ordermode"], resolve),
        //     },
        //     //计费模式
        //     {
        //       path: "driver_paymode",
        //       component: (resolve) => require(["@/components/driver/driver_paymode"], resolve),
        //     },
        //     //包时计费模式
        //     {
        //       path: "driver_package_time",
        //       component: (resolve) => require(["@/components/driver/driver_package_time"], resolve),
        //     },
        //     //订单管理
        //     {
        //       path: "driver_orderlist",
        //       component: (resolve) => require(["@/components/driver/driver_orderlist"], resolve),
        //     },
        //     //订单详情
        //     {
        //       path: "driver_orderdetail",
        //       component: (resolve) => require(["@/components/driver/driver_orderdetail"], resolve),
        //     },
        //     //短信报警
        //     {
        //       path: "driver_police",
        //       component: (resolve) => require(["@/components/driver/driver_police"], resolve),
        //     },
        //     //交通上报
        //     {
        //       path: "driver_report",
        //       component: (resolve) => require(["@/components/driver/driver_report"], resolve),
        //     },
        //     //调度中心
        //     {
        //       path: "driver_control",
        //       component: (resolve) => require(["@/components/driver/driver_control"], resolve),
        //     },
        //     //代驾任务
        //     {
        //       path: "driver_task",
        //       component: (resolve) => require(["@/components/driver/driver_task"], resolve),
        //     },
        //     //团队长
        //     {
        //       path: "driver_captain",
        //       component: (resolve) => require(["@/components/driver/driver_captain"], resolve),
        //     },
        //     //订单数据统计
        //     {
        //       path: "driver_data",
        //       component: (resolve) => require(["@/components/driver/driver_data"], resolve),
        //     },

        //     {
        //       path: "driver_text",
        //       component: (resolve) => require(["@/components/driver/driver_text"], resolve),
        //     },
        //   ],
        // },
        // {
        //   path: "station", //加油站
        //   meta: {
        //     requireAuth: true,
        //   },
        //   component: (resolve) => require(["@/views/plugin/Station"], resolve),
        //   children: [
        //     {
        //       path: "gas_station",
        //       component: (resolve) => require(["@/components/plug/station/gas_station.vue"], resolve),
        //     },
        //     {
        //       path: "oil_card",
        //       component: (resolve) => require(["@/components/plug/station/oil_card.vue"], resolve),
        //     },
        //     {
        //       path: "order",
        //       component: (resolve) => require(["@/components/plug/station/order.vue"], resolve),
        //     },
        //   ],
        // },
        {
          path: "chain", //连锁外卖
          meta: {
            requireAuth: true,
          },
          component: (resolve) => require(["@/views/plugin/Chain"], resolve),
          children: [
            {
              path: "chain_index",
              component: (resolve) => require(["@/components/plug/chain/chain_index.vue"], resolve),
            },
            {
              path: "chain_order",
              component: (resolve) => require(["@/components/plug/chain/chain_order.vue"], resolve),
            },
            {
              path: "chain_supplier",
              component: (resolve) => require(["@/components/plug/chain/chain_supplier.vue"], resolve),
            },
            {
              path: "chain_checksupplier",
              component: (resolve) => require(["@/components/plug/chain/chain_checksupplier.vue"], resolve),
            },
          ],
        },
        // {
        //   path: "taobao",
        //   meta: {
        //     requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
        //   },
        //   component: (resolve) => require(["@/views/TB"], resolve),
        //   children: [
        //     {
        //       path: "taobao",
        //       component: (resolve) => require(["@/components/taobao/tbinfo"], resolve),
        //     },
        //     {
        //       path: "tbinfo",
        //       component: (resolve) => require(["@/components/taobao/tbinfo"], resolve),
        //     },
        //     {
        //       path: "tbsort",
        //       component: (resolve) => require(["@/components/taobao/tbsort"], resolve),
        //     },
        //   ],
        // },

      ],
    },


    {
      path: "/dataV",
      component: (resolve) => require(["@/views/dataV"], resolve),
      children: [
        {
          path: "/",
          component: (resolve) => require(["@/components/datav/dataV"], resolve),
        },
      ],
    },
    {
      path: "/plugin-index",
      component: (resolve) => require(["@/views/plugin-index"], resolve),
    },
    {
      path: "/login",
      component: (resolve) => require(["@/views/Login"], resolve),
    },
    {
      path: "toLogon",
      redirect: "/login",
    },
    {
      path: "/redirect",
      component: (resolve) => require(["@/views/redirect"], resolve),
    },
    {
      path: "/printorder",
      meta: {
        requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
      },
      component: (resolve) => require(["@/components/order/printorder"], resolve),
    },
    {
      path: "/printreceipt",
      meta: {
        requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
      },
      component: (resolve) => require(["@/components/order/printreceipt"], resolve),
    },

    {
      path: "/printtemplate",
      meta: {
        requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
      },
      component: (resolve) => require(["@/components/order/printtemplate"], resolve),
    },
    {
      path: "/batchPrintTemplate",
      meta: {
        requireAuth: true, // 添加该字段，表示进入这个路由是需要登录的
      },
      component: (resolve) => require(["@/components/order/batchPrintTemplate"], resolve),
    },

    {
      path: "*",
      redirect: "/index",
    },
  ],
});
