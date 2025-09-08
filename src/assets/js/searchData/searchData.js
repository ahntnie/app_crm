var username = {
  type: "text",
  key: "username",
  placeholder: "请输入会员账号",
};
var nickname = {
  type: "text",
  key: "nickname",
  placeholder: "请输入会员昵称",
};
var phone = {
  type: "text",
  key: "tel",
  placeholder: "请输入手机号",
};
var city = {
  type: "city",
  is_id: false,
  level: 3,
  key: ["province", "city", "area", "town"],
  placeholder: "请选择地区",
};

var date = {
  type: "date",
  arr: [],
  key: ["created_time_begin", "created_time_end"],
  placeholder: "时间",
};
var oid = {
  type: "text",
  key: "oid",
  placeholder: "请输入订单号",
};
var coinCurrency = {
  //币种
  type: "select",
  key: "cate",
  option: [
    {
      title: "ETH",
      id: "0",
    },
  ],
  placeholder: "请选择币种",
  onChange: () => { },
};
var title = {
  type: "text",
  key: "title",
  placeholder: "请输入标题",
};
var pid = {
  type: "text",
  key: "pid",
  placeholder: "请输入商品ID",
};
var name = {
  type: "text",
  key: "name",
  placeholder: "请输入姓名",
};
var content = {
  type: "text",
  key: "content",
  placeholder: "请输入内容",
};
var keyword = {
  type: "text",
  key: "keyword",
  placeholder: "请输入关键词",
};
var optionProps = {
  value: "id",
  label: "title",
  children: "z",
};
//用户列表搜索数据 /index/user
export function userSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "创建时间",
        },
        {
          type: "date",
          arr: [],
          key: ["last_oid_time_begin", "last_oid_time_end"],
          placeholder: "最后下单时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "id",
          placeholder: "请输入会员ID",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        phone,
        {
          type: "select",
          key: "rating",
          option: vm.$store.state.ratting,
          placeholder: "请选择会员等级",
          onChange: () => { },
        },
        nickname,
        city,
        {
          type: "select",
          key: "show",
          option: [
            { id: "0", title: "未激活" },
            { id: "1", title: "已激活" },
            { id: "2", title: "没有上级" },
          ],
          placeholder: "请选择会员状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "order_sn",
          option: [
            { id: "1", title: "按积分排序" },
            { id: "2", title: "按消费金额" },
            { id: "3", title: "按下级会员数" },
          ],
          placeholder: "请选择排序",
          onChange: () => { },
        },
        {
          type: "range",
          show: true,
          key: ["zxf_begin", "zxf_end"],
          placeholder: "交易额",
        },
        {
          type: "range",
          show: true,
          key: ["zcdd_begin", "zcdd_end"],
          placeholder: "交易量",
        },
        // {
        //   type: "select",
        //   key: "coin_rating",
        //   option: vm.$store.state.coinReatting,
        //   placeholder: "请选择星球等级",
        //   onChange: () => {},
        // },
        {
          type: "text",
          key: "last_ip",
          placeholder: "请输入登录IP",
        },
        {
          type: "text",
          key: "reg_ip",
          placeholder: "请输入注册IP",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "1", title: "普通会员" },
            { id: "2", title: "供应商" },
            { id: "3", title: "代理商" },
          ],
          placeholder: "请选择用户",
          onChange: () => { },
        },
        {
          type: "text",
          key: "t_username",
          placeholder: "查询下级",
        },
        {
          type: "text",
          key: "u_username",
          placeholder: "查询上级",
        },
        {
          type: "text",
          key: "level",
          placeholder: "请输入层级",
        },
        {
          type: "select",
          key: "clue_source",
          option: [
            { id: "客户转介绍", title: "客户转介绍" },
            { id: "股东拓客", title: "股东拓客" },
            { id: "员工拓客", title: "员工拓客" },
            { id: "代理拓客", title: "代理拓客" },
            { id: "自来客", title: "自来客" },
            { id: "其他来源", title: "其他来源" },
          ],
          placeholder: "请选择客户来源",
          show: vm.$store.state.plugin && vm.$store.state.plugin.qyyy && vm.$store.state.plugin.qyyy.is_open == 1 ? false : true,
          onChange: () => { },
        },
        {
          type: "select3",
          key: "quick_label",
          option: vm.$store.state.quickLabel,
          placeholder: "请选择标签",
          show: vm.$store.state.plugin && vm.$store.state.plugin.qyyy && vm.$store.state.plugin.qyyy.is_open == 1 ? false : true,
          onChange: () => { },
        },
      ],
    },
  ];
}

// 日志搜索 index/admin/log
export function logSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "操作时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入管理员账号",
        },
        {
          type: "text",
          key: "log_info",
          placeholder: "请输入操作记录",
        },
        {
          type: "text",
          key: "log_ip",
          placeholder: "请输入IP",
        },

        {
          type: "text",
          key: "log_url",
          placeholder: "请输入请求url",
        },
        {
          type: "text",
          key: "info_id",
          placeholder: "请输入操作id",
        },
      ],
    },
  ];
}
export function bargainPriceSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_end", "created_time_begin"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入发起人姓名",
        },


        {
          type: "select",
          key: "is_gl",
          option: [
            { id: "0", title: "未赠送" },
            { id: "1", title: "待领取" },
            { id: "2", title: "已赠送" },
          ],
          placeholder: "请选择砍价状态",
          onChange: () => { },
        },
      ],
    },
  ];
}
// C2C发布交易 index/coin/c2c_buy
export function c2cBuySearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "1",
              title: "发布中",
            },
            {
              id: "2",
              title: "交易中",
            },
            {
              id: "3",
              title: "完成",
            },
            {
              id: "4",
              title: "取消",
            },
          ],
          placeholder: "请选择会员状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "types",
          option: [
            {
              id: "1",
              title: "买",
            },
            {
              id: "2",
              title: "卖",
            },
          ],
          placeholder: "请选择类型",
          onChange: () => { },
        },
        {
          type: "select",
          key: "types",
          option: vm.$store.state.coinReatting,
          placeholder: "请选择等级",
          onChange: () => { },
        },
        {
          type: "select4",
          key: "iden",
          option: vm.$store.state.coinCurrency,
          placeholder: "请选择币种",
          onChange: () => { },
        },
      ],
    },
  ];
}

// C2C C2C交易订单 index/coin/c2c_order C2C申述 /index/coin/c2c_complain
export function c2cComplainSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "oid_buy",
          placeholder: "请输入买家订单号",
        },
        {
          type: "text",
          key: "username_1",
          placeholder: "请输入买家账号",
        },
        {
          type: "text",
          key: "nickname_1",
          placeholder: "请输入买家昵称",
        },
        {
          type: "text",
          key: "oid_sell",
          placeholder: "请输入卖家订单号",
        },
        {
          type: "text",
          key: "username_2",
          placeholder: "请输入卖家账号",
        },
        {
          type: "text",
          key: "username_2",
          placeholder: "请输入卖家昵称",
        },
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "1",
              title: "交易中",
            },
            {
              id: "2",
              title: "已付款",
            },
            {
              id: "3",
              title: "已完成",
            },
            {
              id: "4",
              title: "已取消",
            },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
        {
          type: "select4",
          key: "iden",
          option: vm.$store.state.coinCurrency,
          placeholder: "请选择币种",
          onChange: () => { },
        },
      ],
    },
  ];
}

// C2C 兑币划转 index/coin/coin_exchange
export function coinExchangeSearchData() {
  nickname.placeholder = "请输入转入昵称";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入转入账户",
        },
        nickname,
      ],
    },
  ];
}

// C2C 矿机管理 index/coin/coin_machine
export function coinMachineSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "m_title",
          placeholder: "请输入矿机名称",
        },
      ],
    },
  ];
}

// C2C 币定盈列表 index/coin/coin_must
export function coinMustSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        {
          type: "select",
          key: "stage_type",
          option: [
            {
              id: "7天周期",
              title: "stage_7",
            },
            {
              id: "30天周期",
              title: "stage_30 ",
            },
            {
              id: "50天周期",
              title: "stage_50",
            },
          ],
          placeholder: "请选择期类型",
          onChange: () => { },
        },
      ],
    },
  ];
}

// C2C 矿机订单 index/coin/coin_order
export function coinOrderSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "1",
              title: "已支付",
            },
            {
              id: "2",
              title: "已完成",
            },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// C2C 矿机订单 index/coin/coin_order /index/ykbxt/ptbPrice 平台币价管理
export function c2cPriceSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "price",
          placeholder: "请输入币价",
        },
      ],
    },
  ];
}

// C2C 提币划转 index/coin/coin_exchange 提币申请 /index/coin/coin_withdraw
export function coinRechangeSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

// C2C 互转记录 index/coin/coin_transfer
export function coinTransferSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "other_username",
          placeholder: "请输入转出账户",
        },
        {
          type: "text",
          key: "other_nickname",
          placeholder: "请输入转出昵称",
        },
      ],
    },
  ];
}

// C2C 充币记录 index/coin/virtual_recharge
export function coinVirtualRechargeSearchData() {
  date.placeholder = "充币时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: {
        type: "date",
        arr: [],
        key: ["created_time_begin", "created_time_end"],
        placeholder: "时间",
      },
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        coinCurrency,
        {
          type: "text",
          key: "publickey",
          placeholder: "请输入公匙地址",
        },
      ],
    },
  ];
}

// C2C 释放记录 index/coin/virtual_release
export function coinVirtualReleaseSearchData() {
  date.placeholder = "释放时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        coinCurrency,
        {
          type: "text",
          key: "publickey",
          placeholder: "请输入公匙地址",
        },
      ],
    },
  ];
}

// C2C 钱包管理 index/coin/virtual_wallet
export function coinVirtualWalletSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["distribution_time_begin", "distribution_time_end"],
          placeholder: "分配时间",
        },
        {
          type: "date",
          arr: [],
          key: ["effective_time_begin", "effective_time_end"],
          placeholder: "有效时间",
        },
        {
          type: "date",
          arr: [],
          key: ["freed_time_begin", "freed_time_end"],
          placeholder: "释放时间",
        },
        {
          type: "date",
          arr: [],
          key: ["carried_time_begin", "carried_time_end"],
          placeholder: "执行时间",
        },
        {
          type: "date",
          arr: [],
          key: ["assignable_time_begin", "assignable_time_end"],
          placeholder: "可分配时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "status",
          option: [
            {
              title: "空闲",
              id: "0",
            },
            {
              title: "已分配",
              id: "1",
            },
            {
              title: "手动提币中",
              id: "2",
            },
          ],
          placeholder: "请选择分配状态",
          onChange: () => { },
        },
        coinCurrency,
        {
          type: "text",
          key: "publickey",
          placeholder: "请输入公匙",
        },
      ],
    },
  ];
}

// C2C 提币记录 index/coin/virtual_withdraw
export function coinVirtualWithdrawSearchData() {
  date.placeholder = "提币时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        coinCurrency,
        {
          type: "select",
          key: "types",
          option: [
            {
              title: "归集",
              id: "0",
            },
            {
              title: "用户转出",
              id: "1",
            },
          ],
          placeholder: "请选择类型",
          onChange: () => { },
        },
        {
          type: "text",
          key: "publickey",
          placeholder: "请输入公钥地址",
        },
      ],
    },
  ];
}

// 短信记录 index/config/smsjl
export function smsjlSearchData() {
  phone.placeholder = "请输入搜索的手机号码";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [phone],
    },
  ];
}

// Dapp订单 index/dapp/dapp_order
export function dappOrderSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "0",
              title: "未支付",
            },
            {
              id: "1",
              title: "已支付",
            },
            {
              id: "2",
              title: "已完成",
            },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 多多客商品 index/ddk/ddk_goods
export function ddkGoodsSearchData() {
  title.placeholder = "请输入商品关键词";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [name],
    },
  ];
}

// 多多客推广位 index/ddk/ddk_promote
export function ddkPromoteSearchData() {
  name.placeholder = "请输入推广位名称";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [name],
    },
  ];
}

// 房产管理 index/estate/lists
export function estateSearchData() {
  title.placeholder = "请输入标题";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [title],
    },
  ];
}

// IM素材  /im/immaterial
export function immaterialSearchData() {
  title.placeholder = "请输入标题";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        title,
        {
          type: "select",
          key: "types",
          option: [
            {
              id: "1",
              title: "文本",
            },
            {
              id: "2",
              title: "链接",
            },
            {
              id: "3",
              title: "图片",
            },
          ],
          placeholder: "请选择类型",
          onChange: () => { },
        },
      ],
    },
  ];
}

// IM机器人 index/page/robot
export function robotSearchData() {
  content.placeholder = "请输入回复内容";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [content, keyword],
    },
  ];
}

// IM战队管理 index/imteam/team
export function imteamSearchData() {
  nickname.placeholder = "请输入创建人昵称";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入创建人账号",
        },
        nickname,
        {
          type: "select",
          key: "is_show",
          option: [
            { id: 0, title: "未激活" },
            { id: 1, title: "已激活" },
          ],
          placeholder: "请选择激活状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function imPaymentSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入付款方用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入付款方昵称",
        },
        {
          type: "text",
          key: "t_username",
          placeholder: "请输入收款方用户名",
        },
        {
          type: "text",
          key: "t_nickname",
          placeholder: "请输入收款方昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "select",
          key: "is_pay",
          option: [
            { id: 0, title: "未支付" },
            { id: 1, title: "已支付" },
          ],
          placeholder: "请选择支付状态",
          onChange: () => { },
        },
      ],
    },
  ];
}



// 主播申请 index/live/apply
export function liveApplySearchData() {
  date.placeholder = "浏览时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "is_pay",
          option: [
            { id: 0, title: "未支付" },
            { id: 1, title: "支付成功" },
          ],
          placeholder: "请选择支付状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 主播评论 index/live/comment
export function liveCommentSearchData() {
  date.placeholder = "浏览时间";
  content.placeholder = "请输入评论";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        content,
      ],
    },
  ];
}

// 直播文件 index/live/file
export function liveFileSearchData() {
  date.placeholder = "浏览时间";
  content.placeholder = "请输入评论";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}
// 主播管理 index/live/list
export function liveListSearchData() {
  date.placeholder = "浏览时间";

  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "im",
          placeholder: "请输入直播室IM账号",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "show",
          option: [
            { id: 0, title: "否" },
            { id: 1, title: "是" },
          ],
          placeholder: "请选择是否禁止",
          onChange: () => { },
        },
        {
          type: "select",
          key: "status",
          option: [
            { id: 0, title: "否" },
            { id: 1, title: "是" },
          ],
          placeholder: "请选择是否直播中",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 直播订单 index/live/order
export function liveOrderSearchData() {
  date.placeholder = "下单时间";
  title.placeholder = "请输入礼物标题";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "s_username",
          placeholder: "请输入主播用户名",
        },
        {
          type: "text",
          key: "s_nickname",
          placeholder: "请输入主播昵称",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}

// 直播礼物 index/live/present
export function livePresentSearchData() {
  title.placeholder = "请输入礼物名称";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "show",
          option: [
            { id: 0, title: "禁止" },
            { id: 1, title: "开启" },
          ],
          placeholder: "请选择是否显示",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 物流自提 /index/mail/extract
export function extractSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入店长的会员账号或手机号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入店长的会员昵称",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入店铺名称",
        },
        city,
        {
          type: "text",
          key: "name",
          placeholder: "请输入联系人的姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入联系人的电话",
        },
      ],
    },
  ];
}

// index/news index/news
export function newsSearchData(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        date,
        {
          type: "checkbox",
          key: [
            {
              trueLabel: "1",
              falseLabel: "0",
              label: "是否置顶",
              key: "is_top",
            },
            { trueLabel: "1", falseLabel: "0", label: "是否显示", key: "show" },
          ],
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "cascader",
          key: "cate_id",
          optionProps,
          option: vm.$store.state.newsFeiLei,
          placeholder: "请选择新闻分类",
          onChange: (val) => {
            vm.formInline.cate_id = val[val.length - 1];
          },
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select4",
          key: "language_iden",
          option: vm.$store.state.languageList,
          placeholder: "请选择所属语言",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/order 订单管理
export function orderSearchData(vm) {
  document.load = function () {
    vm.formInline.oid = vm.$route.query.oid || "";
  };
  city.level = 0;
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "下单时间",
        },
        {
          type: "date",
          arr: [],
          key: ["complete_time_begin", "complete_time_end"],
          placeholder: "完成时间",
        },
        {
          type: "date",
          arr: [],
          key: ["pay_time_begin", "pay_time_end"],
          placeholder: "支付时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入会员昵称",
        },
        {
          type: "text",
          key: "mail_name",
          placeholder: "请输入收货人姓名",
        },
        {
          type: "text",
          key: "mail_address",
          placeholder: "请输入收货人地址",
        },
        {
          type: "text",
          key: "mail_tel",
          placeholder: "请输入收货人手机",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入商品标题",
        },
        {
          type: "text",
          key: "sid_cn",
          placeholder: "请输入商家用户名",
          show: vm.$route.path.indexOf("supplierorder") >= 0 ? false : true,
        },
        {
          type: "text",
          key: "mail_oid",
          placeholder: "请输入快递单号",
        },
        {
          type: "city",
          is_id: false,
          level: 3,
          key: ["province", "city", "area", "town"],
          placeholder: "请选择地区",
        },
        {
          type: "select3",
          key: "pay",
          option: vm.$store.state.payList || [],
          placeholder: "请选择支付方式",
          onChange: () => { },
        },
        // {
        //   type: "selectTypes",
        //   key: "types",
        //   option: vm.$store.state.types_option || [],
        //   placeholder: "请选择订单类型",
        //   onChange: () => { },
        // },
        // {
        //   type: "text",
        //   key: "lifting_yhm",
        //   placeholder: "请输入自提点用户名",
        // },
        {
          type: "text",
          key: "lifting_title",
          placeholder: "请输入店铺名称",
        },
      ],
    },
  ];
}

// index/order/returned 退换货申请
export function orderReturnedSearchData(vm) {
  // title.placeholder = '请输入新闻标题'
  document.load = function () {
    vm.formInline.oid = vm.$route.query.oid ? vm.$route.query.oid : "";
  };
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        pid,
        oid,
        {
          type: "select",
          key: "status",
          option: [
            { id: 1, title: "申请退货" },
            { id: 2, title: "允许退货" },
            { id: 3, title: "已退货待退款" },
            { id: 4, title: "退货成功" },
            { id: 5, title: "驳回" },
            { id: 6, title: "仅退款" },
          ],
          placeholder: "请选择申请状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/page/pic 图片列表
export function picSearchData(vm) {
  date.placeholder = "上传时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        username,
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "cate_id",
          option: vm.$store.state.picTypeList,
          placeholder: "请选择图片分类状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/page/platoon_index 公排列表
export function lifecenterSearchData() {
  date.placeholder = "浏览时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

// /index/page/lifecenter 充值记录列表
export function platoonIndexSearchData() {
  date.placeholder = "浏览时间";
  date.key = ["begin_time", "end_time"];
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        {
          type: "select",
          key: "types",
          option: [
            { id: "话费", title: "话费" },
            { id: "流量", title: "流量" },
            { id: "油卡", title: "油卡" },
          ],
          placeholder: "请选择充值类型",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_pay",
          option: [
            { id: "0", title: "否" },
            { id: "1", title: "是" },
          ],
          placeholder: "是否支付",
          onChange: () => { },
        },
        {
          type: "select",
          key: "game_state",
          option: [
            { id: "0", title: "否" },
            { id: "1", title: "是" },
          ],
          placeholder: "是否充值成功",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/plugin/early_ls  早起签到流水   /index/plugin/guess_ls   猜猜乐流水
export function early_lsSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "stage",
          placeholder: "请输入期号",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

// /index/plugin/finger   猜拳
export function fingerSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

// index/rider/apply 骑手申请
export function riderApplySearchData() {
  date.placeholder = "浏览时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "is_check",
          option: [
            { id: 0, title: "审核中" },
            { id: 1, title: "审核通过" },
            { id: 2, title: "驳回" },
          ],
          placeholder: "请选择审核状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// index/rider   骑手管理
export function riderListSearchData(vm) {
  date.placeholder = "下单时间";

  city.level = 2;
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入会员昵称",
        },
        // {
        //   type: "select",
        //   key: "sid",
        //   option: vm.$store.state.extractList,
        //   placeholder: "请选择店铺",
        //   onChange: () => { },
        // },
        {
          type: "select",
          key: "is_rider_work",
          option: [
            { id: 0, title: "下班" },
            { id: 1, title: "上班" },
          ],
          placeholder: "请选择上下班状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/shop/card 卡密列表
export function shopCardSearchData() {
  date.placeholder = "浏览时间";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        title,
        {
          type: "select",
          key: "status",
          option: [
            { id: 0, title: "未发放" },
            { id: 1, title: "已发放" },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/shop/course_cate 课程分类
export function courseCateSearchData() {
  title.placeholder = "请输入课程分类名称";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [title],
    },
  ];
}

// /index/shop/course 课程列表
export function courseSearchData(vm) {
  //courseCate
  title.placeholder = "请输入课程名称";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "select",
          key: "cid",
          option: vm.$store.state.courseCate,
          placeholder: "请选择课程类别",
          onChange: () => { },
        },
        title,
      ],
    },
  ];
}

// /index/shop/shopcart 购物车管理
export function shopCartSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        title,
        {
          type: "text",
          key: "s_username",
          placeholder: "请输入供应商用户名",
        },
        {
          type: "text",
          key: "s_nickname",
          placeholder: "请输入供应商昵称",
        },
      ],
    },
  ];
}

// index/shop 商品管理
export function productSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "checkbox",
          key: [
            { trueLabel: "1", falseLabel: "0", label: "免邮", key: "is_mail" },
            { trueLabel: "1", falseLabel: "0", label: "置顶", key: "is_top" },
            {
              trueLabel: "1",
              falseLabel: "0",
              label: "红包券",
              key: "is_coupon",
            },
            {
              trueLabel: "1",
              falseLabel: "0",
              label: "浏览量",
              key: "is_views",
            },
            {
              trueLabel: "1",
              falseLabel: "0",
              label: "真实销量",
              key: "is_sale",
            },
            {
              trueLabel: "1",
              falseLabel: "0",
              label: "积分抵扣",
              key: "is_jfdk",
            },
          ],
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "cascader",
          key: "cate_id",
          optionProps,
          option: vm.$store.state.shopCateList,
          placeholder: "请选择商品分类",
          onChange: (val) => {
            console.log(vm.$route.path.indexOf("suppliershops") >= 0);
            vm.formInline.cate_id = val[val.length - 1];
          },
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入商品名称",
        },
        {
          type: "text",
          key: "sid_cn",
          placeholder: "请输入商家名称",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入供应商账号",
          show: vm.$route.path.indexOf("suppliershops") >= 0 ? false : true,
        },
        {
          type: "range",
          show: true,
          key: ["price_begin", "price_end"],
          placeholder: "产品价格",
        },
        {
          type: "range",
          show: true,
          key: ["cost_price_begin", "cost_price_end"],
          placeholder: "成本价格",
        },
        {
          type: "text",
          key: "admin_account",
          placeholder: "请输入上传管理员",
        },
        {
          type: "select4",
          key: "language_iden",
          option: vm.$store.state.languageList,
          placeholder: "请选择所属语言",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/shop/review    商品评价
export function shopReviewSearchData() {
  title.placeholder = "请输入标题";
  title.ke = "pid_cn";
  content.placeholder = "请输入评价内容";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        nickname,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        title,
        pid,
        content,
        {
          type: "select",
          key: "is_check",
          option: [
            { id: 0, title: "未审核" },
            { id: 1, title: "已审核" },
          ],
          placeholder: "请选择是否审核",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/supplier/supplierslide    供应商幻灯片
export function supplierSlideSearchData() {
  title.key = "pid_cn";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [title],
    },
  ];
}

// /index/supplier/suppliercomplaint    商户投诉
export function suppliercomplaintSearchData() {
  title.key = "pid_cn";
  nickname.placeholder = "请输入投诉人昵称";
  date.placeholder = "投诉时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入投诉人用户名",
        },
        nickname,
        {
          type: "text",
          key: "supplier",
          placeholder: "请输入被投诉人用户名",
        },
        {
          type: "text",
          key: "s_nickname ",
          placeholder: "请输入被投诉人昵称",
        },
        {
          type: "select",
          key: "is_check",
          option: [
            { id: "0", title: "未处理" },
            { id: "1", title: "已处理" },
          ],
          placeholder: "请选择处理状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/supplier/supplierpromotion    商户促销
export function supplierpromotionSearchData() {
  title.placeholder = "请输入商品名称";
  date.placeholder = "时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入商户用户名",
        },
        title,
        {
          type: "select",
          key: "is_check",
          option: [
            { id: "0", title: "未处理" },
            { id: "1", title: "已处理" },
          ],
          placeholder: "请选择处理状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /taobao/tbinfo   淘宝优惠卷
export function tbinfoSearchData() {
  title.placeholder = "请输入商品名称";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [title],
    },
  ];
}

// index/tour/shop 旅游电商商品
export function tourShopSearchData() {
  title.placeholder = "请输入商品名称";

  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        title,
        {
          type: "range",
          show: true,
          key: ["price_begin", "price_end"],
          placeholder: "产品价格",
        },
        {
          type: "range",
          show: true,
          key: ["cost_price_begin", "cost_price_end"],
          placeholder: "成本价格",
        },
      ],
    },
  ];
}

// /index/tour/order 旅游电商订单
export function tourOrderSearchData(vm) {
  date.placeholder = "下单时间";
  console.log(vm);

  document.load = function () {
    if (vm.$route.path.indexOf("supplierorder") >= 0) {
      vm.formInline.sid_cn = vm.$route.query.nickname || "";
    }
  };

  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        date,
        {
          type: "date",
          arr: [],
          key: ["complete_time_begin", "complete_time_end"],
          placeholder: "完成时间",
        },
        {
          type: "date",
          arr: [],
          key: ["pay_time_begin", "pay_time_end"],
          placeholder: "支付时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "mail_tel",
          placeholder: "请输入用户手机号",
        },
        title,
        {
          type: "select",
          key: "pay",
          option: vm.$store.state.payList || [],
          placeholder: "请选择支付方式",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/user/agent   代理商
export function userAgentSearchData() {
  city.level = 3;
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "shop_title",
          placeholder: "请输入店铺名称",
        },
        city,
      ],
    },
  ];
}

// /index/user/checkagent   申请代理商  /index/user/checksupplier 申请供应商
export function checkUserAgentSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入会员昵称",
        },
      ],
    },
  ];
}

// /index/user/service   活动消息  /index/user/letter 站内信
export function userServiceSearchData() {
  content.placeholder = "请输入站内信息";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        content,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

// /index/user/user_complaint  用户反馈
export function userComplaintSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },

  ];
}

// /index/user/msg    会员留言
export function userMsgSearchData() {
  content.placeholder = "请输入留言内容";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        content,
      ],
    },
  ];
}

// /index/user/recharge    充值
export function userRechargeSearchData() {
  date.placeholder = "充值时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        {
          type: "select",
          key: "status",
          option: [
            { id: 0, title: "未支付" },
            { id: 1, title: "已支付" },
            { id: 2, title: "支付中" },
            { id: 3, title: "支付失败" },
            { id: 4, title: "退款成功" },
          ],
          placeholder: "请选择处理状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/user/supplier    供应商
export function userSupplierSearchData() {
  title.placeholder = "请输入店铺名称";
  title.key = "shop_title";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        title,
      ],
    },
  ];
}

// /index/user/withdraw_ye    充值
export function userwithdraw_yeSearchData(vm) {
  date.placeholder = "提现时间";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        date,
        {
          type: "date",
          arr: [],
          key: ["update_time_begin", "update_time_end"],
          placeholder: "处理时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        oid,
        {
          type: "select",
          key: "status",
          option: [
            { id: "0", title: "申请中" },
            { id: "1", title: "审核成功" },
            { id: "2", title: "审核不成功" },
          ],
          placeholder: "请选择处理状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "pay",
          option: [
            { id: "支付宝", title: "支付宝" },
            { id: "微信", title: "微信" },
            { id: "银行卡", title: "银行卡" },
          ],
          placeholder: "请选择提现方式",
          onChange: () => { },
        },
        {
          type: "select2",
          key: "cate",
          option: vm.$store.state.rewardOption,
          placeholder: "请选择提现方式",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/wechat/material  素材
export function materialSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [title],
    },
  ];
}

// /index/yc/order 云仓订单  index/yc/appeal-order 云仓申诉订单
export function ycOrderSearchData(vm) {
  date.placeholder = "下单时间";

  vm.$nextTick(() => {
    if (vm.$route.query.oid) {
      vm.$set(vm.formInline, "oid", vm.$route.query.oid);
    }
  });

  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        date,
        {
          type: "date",
          arr: [],
          key: ["pay_time_begin", "pay_time_end"],
          placeholder: "操作时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        title,
        {
          type: "text",
          key: "y_username",
          placeholder: "请输入发货人用户名",
        },
        {
          type: "text",
          key: "y_nickname",
          placeholder: "请输入发货人昵称",
        },
      ],
    },
  ];
}

// /index/yc/stock  云仓库存管理
export function ycStockSearchData() {
  title.placeholder = "请输入商品名称";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        title,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

// /index/ykbxt/record 交易记录
export function recordSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "buy_oid",
          placeholder: "请输入买入单号",
        },
        {
          type: "text",
          key: "buy_username",
          placeholder: "请输入买入用户名",
        },
        {
          type: "text",
          key: "buy_nickname",
          placeholder: "请输入买入昵称",
        },
        {
          type: "text",
          key: "sell_oid",
          placeholder: "请输入卖出单号",
        },
        {
          type: "text",
          key: "sell_username",
          placeholder: "请输入卖出用户名",
        },
        {
          type: "text",
          key: "sell_nickname",
          placeholder: "请输入卖出昵称",
        },
      ],
    },
  ];
}

// /index/ykbxt/transaction    大盘交易
export function transactionSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [date],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "0",
              title: "未完成",
            },
            {
              id: "1",
              title: "已完成",
            },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },

        {
          type: "select2",
          key: "types",
          option: [
            {
              value: "1",
              label: "买入",
            },
            {
              value: "2",
              label: "卖出",
            },
          ],
          placeholder: "请选择交易类型",
          onChange: () => { },
        },
        {
          type: "select",
          key: "iden",
          option: vm.$store.state.bzList,
          placeholder: "请选择币种",
          onChange: () => { },
        },
      ],
    },
  ];
}

// /index/order 订单管理
export function auctionorderSearchData(vm) {
  date.placeholder = "下单时间";

  document.load = function () {
    vm.formInline.oid = vm.$route.query.oid || "";
  };
  city.level = 0;
  return [
    {
      title: "下单时间",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "下单时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        oid,
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "0",
              title: "参拍中",
            },
            {
              id: "1",
              title: "已流拍",
            },
            {
              id: "2",
              title: "未获拍",
            },
            {
              id: "3",
              title: "已获拍",
            },
          ],
          placeholder: "请选择订单状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// index/movies   影视管理
export function moviesListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "select",
          key: "cate_id",
          option: vm.$store.state.moviesCate,
          placeholder: "请选择分类",
          onChange: () => { },
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入影视标题",
        },
        {
          type: "text",
          key: "type",
          placeholder: "请输入类型",
        },
        {
          type: "text",
          key: "region",
          placeholder: "请输入地区",
        },
        {
          type: "text",
          key: "year",
          placeholder: "请输入年份",
        },
      ],
    },
  ];
}

// /index/shop/event   活动商品
export function actionEvent() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入商品标题",
        },
      ],
    },
  ];
}

// /index/groupbuy/classify    拼购分类
export function groupbuyCateSearchData() {
  title.placeholder = "请输入分类名称";
  title.key = "title";
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [title],
    },
  ];
}

// /index/groupbuy/people    拼购用户
export function groupbuyPeople() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}

export function classifyinfoSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [date],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        title,
        {
          type: "text",
          key: "address",
          placeholder: "请输入地址",
        },
        {
          type: "cascader",
          key: "id",
          optionProps,
          option: vm.$store.state.cityinfoCate,
          placeholder: "请选择信息分类",
          onChange: (val) => {
            console.log(vm);
            console.log(val[val.length - 1]);
            vm.formInline.id = val[val.length - 1];
          },
        },
      ],
    },
  ];
}

export function classifycommentsSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [date],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "info_number",
          placeholder: "请输入编号",
        },
      ],
    },
  ];
}

export function addressSearchData(vm) {
  city.is_id = true;
  city.key = "pid";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [date],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        city,
        {
          type: "text",
          key: "title",
          placeholder: "请输入名称",
        },
      ],
    },
  ];
}

export function footprintSearchDate(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        title,
        {
          type: "select1",
          key: "types",
          option: vm.$store.state.footPrintType,
          placeholder: "请选择足迹类型",
          onChange: () => { },
        },
      ],
    },
  ];
}
// 任务列表
export function TaskList(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "任务时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入发布人用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入发布人昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "select",
          key: "cate_id",
          option: vm.$store.state.taskCate,
          placeholder: "请选择任务分类",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入任务标题",
        },

        {
          type: "select",
          key: "status",
          option: [
            {
              id: "未支付",
              title: "未支付",
            },
            {
              id: "进行中",
              title: "进行中",
            },
            {
              id: "待审核",
              title: "待审核",
            },
            {
              id: "已抢光",
              title: "已抢光",
            },
            {
              id: "已关闭",
              title: "已关闭",
            },
          ],
          placeholder: "请选择任务状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_check",
          option: [
            {
              id: "0",
              title: "未审核",
            },
            {
              id: "1",
              title: "已审核",
            },
            {
              id: "2",
              title: "审核不通过",
            },
          ],
          placeholder: "请选择审核状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 做任务列表
export function doTaskList(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "任务时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入接收人用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入接收人昵称",
        },
        {
          type: "text",
          key: "s_username",
          placeholder: "请输入发布人用户名",
        },
        {
          type: "text",
          key: "s_nickname",
          placeholder: "请输入发布人昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入任务标题",
        },
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "未支付",
              title: "未支付",
            },
            {
              id: "进行中",
              title: "进行中",
            },
            {
              id: "待审核",
              title: "待审核",
            },
            {
              id: "已抢光",
              title: "已抢光",
            },
            {
              id: "已关闭",
              title: "已关闭",
            },
          ],
          placeholder: "请选择任务状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function hotelListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "创建时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入酒店标题",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入商户名称",
        },
      ],
    },
  ];
}

export function hotelHomeListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "创建时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入房间名称",
        },
      ],
    },
  ];
}

export function crm_ployee(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入员工账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入员工昵称",
        },
        {
          type: "select",
          key: "sort_type",
          option: [
            { id: 1, title: "总回复量" },
            { id: 2, title: "月回复量" },
            { id: 3, title: "今日回复量" },
            { id: 4, title: "昨日回复量" },
            { id: 5, title: "总回复速度" },
            { id: 6, title: "本月回复速度" },
            { id: 7, title: "今日回复速度" },
            { id: 8, title: "昨日回复量速度" },
            { id: 9, title: "总订单量" },
            { id: 10, title: "本月订单量" },
            { id: 11, title: "今日订单量" },
            { id: 12, title: "昨日订单量" },
          ],
          placeholder: "请选择排序方式",
        },
      ],
    },
  ];
}

export function packetlsSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "创建时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
      ],
    },
  ];
}
export function characterinfoSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        title,
        {
          type: "select",
          key: "cate_id",
          option: vm.$store.state.carInfoCate,
          placeholder: "请选择分类",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_top",
          option: [
            { id: "1", title: "是" },
            { id: "0", title: "否" },
          ],
          placeholder: "是否推荐",
          onChange: () => { },
        },
      ],
    },
    {
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
  ];
}

export function paymentSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "支付时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "text",
          key: "types",
          placeholder: "请输入支付方式",
        },
      ],
    },
  ];
}
export function languagelistSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入查找的系统文字",
        },
        {
          type: "text",
          key: "yy_VI",
          placeholder: "请输入查找的越南语",
        },
      ],
    },
  ];
}

export function leverSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "交易时间",
        },
        {
          type: "date",
          arr: [],
          key: ["complete_time_begin", "complete_time_end"],
          placeholder: "完成时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "select",
          key: "status",
          option: [
            { id: "0", title: "持仓" },
            { id: "1", title: "手动交割" },
            { id: "2", title: "平仓" },
            { id: "3", title: "爆仓" },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
        {
          type: "select4",
          key: "iden",
          option: vm.$store.state.coinCurrency,
          placeholder: "请选择币种",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 小说管理
export function novelSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "character",
          placeholder: "请输入播主名称",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "cid",
          option: vm.$store.state.novelClassify,
          placeholder: "请选择所属分类",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 音频管理
export function audioSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "character",
          placeholder: "请输入播主名称",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "cid",
          option: vm.$store.state.audioClassify,
          placeholder: "请选择所属分类",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 礼品卡管理
export function giftSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}
export function giftRecordSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
        {
          type: "date",
          arr: [],
          key: ["exchange_time_begin", "exchange_time_end"],
          placeholder: "使用时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "持有人用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "持有人用户昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "卡号",
        },
        {
          type: "text",
          key: "ly_oid",
          placeholder: "购买订单号",
        },
      ],
    },
  ];
}
export function wxrefundSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "退款时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        nickname,
        {
          type: "text",
          key: "oid",
          placeholder: "请输入平台订单号",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "1", title: "微信" },
            { id: "2", title: "支付宝" },
          ],
          placeholder: "请选择退款方式",
          onChange: () => { },
        },
        {
          type: "select",
          key: "status",
          option: [
            { id: "1", title: "成功" },
            { id: "2", title: "失败" },
          ],
          placeholder: "请选择退款状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function noticeSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "is_read",
          option: [
            { id: "0", title: "未读" },
            { id: "1", title: "已读" },
          ],
          placeholder: "请选择是否已读",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function handle_recordSearch(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入转出地址",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入转入地址",
        },
      ],
    },
  ];
}
// 助力
export function actionSearch(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "活动时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "select",
          key: "is_complete",
          option: [
            { id: "0", title: "未完成" },
            { id: "1", title: "已完成" },
            { id: "2", title: "超时" },
          ],
          placeholder: "请选择是否完成",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_settle",
          option: [
            { id: "0", title: "未结算" },
            { id: "1", title: "已结算" },
            { id: "2", title: "超时" },
          ],
          placeholder: "请选择是否结算",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function faceListSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "创建时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "ip",
          placeholder: "请输入ip地址",
        },
      ],
    },
  ];
}

export function gasStationSearchData() {
  city.level = 2;
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入名称",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "1", title: "中石油" },
            { id: "2", title: "中石化" },
            { id: "3", title: "壳牌" },
            { id: "4", title: "其他" },
          ],
          placeholder: "请选择油站类型",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_invoice",
          option: [
            { id: "0", title: "不能开" },
            { id: "1", title: "能开" },
          ],
          placeholder: "请选择是否能开发票",
          onChange: () => { },
        },
        city,
      ],
    },
  ];
}

export function oilCardSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}

export function agreement(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        date,
        {
          type: "checkbox",
          key: [
            {
              trueLabel: "1",
              falseLabel: "0",
              label: "是否置顶",
              key: "is_top",
            },
            { trueLabel: "1", falseLabel: "0", label: "是否显示", key: "show" },
          ],
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        // {
        //   type: "cascader",
        //   key: "cate_id",
        //   optionProps,
        //   option: vm.$store.state.newsFeiLei,
        //   placeholder: "请选择新闻分类",
        //   onChange: (val) => {
        //     vm.formInline.cate_id = val[val.length - 1];
        //   },
        // },
        title,
      ],
    },
  ];
}

export function oilCardOrderSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "oid ",
          placeholder: "请输入订单号",
        },
        {
          type: "city",
          is_id: false,
          level: 2,
          key: ["province", "city", "area"],
          placeholder: "请选择地区",
        },
        {
          type: "text",
          key: "oil_no",
          placeholder: "请输入油号编码",
        },
        {
          type: "text",
          key: "oil_oid",
          placeholder: "请输入加油站订单号",
        },
        {
          type: "text",
          key: "oil_gas_name",
          placeholder: "请输入加油站名称",
        },
      ],
    },
  ];
}

export function driverAgentSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "city",
          is_id: false,
          level: 2,
          key: ["province", "city"],
          placeholder: "请选择地区",
        },
      ],
    },
  ];
}

export function driverEmployeeSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入电话",
        },
        {
          type: "text",
          key: "s_username",
          placeholder: "所属代理商用户名",
        },
        {
          type: "text",
          key: "s_nickname",
          placeholder: "所属代理商昵称",
        },
        {
          type: "city",
          is_id: false,
          level: 3,
          key: ["province", "city", "area"],
          placeholder: "请选择地区",
        },
        {
          type: "select",
          key: "work_status",
          option: [
            { id: "0", title: "下班离线" },
            { id: "1", title: "上班在线" },
          ],
          placeholder: "请选择上班状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "order_status",
          option: [
            { id: "0", title: "空闲离线" },
            { id: "1", title: "接单" },
          ],
          placeholder: "请选择接单状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_captain",
          option: [
            { id: 0, title: "否" },
            { id: 1, title: "是" },
          ],
          placeholder: "请选择是否团队长",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function driverRewardSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "select",
          key: "types",
          option: [
            { id: 0, title: "接单任务" },
            { id: 1, title: "推广任务" },
          ],
          placeholder: "请选择类型",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function driverInvoiceSetupSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入代理商用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入代理商昵称",
        },
      ],
    },
  ];
}
export function driverInvoiceManageSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "lookup",
          placeholder: "请输入发票抬头",
        },
        {
          type: "text",
          key: "unit_tax",
          placeholder: "请输入纳税人识别号 ",
        },
        // {
        //   type: "text",
        //   key: "name",
        //   placeholder: "请输入姓名",
        // },
        // {
        //   type: "text",
        //   key: "tel",
        //   placeholder: "请输入电话",
        // },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
      ],
    },
  ];
}
export function driverCommentSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "s_username",
          placeholder: "请输入司机用户名",
        },
        {
          type: "text",
          key: "s_nickname",
          placeholder: "请输入司机昵称",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
      ],
    },
  ];
}
export function driverOrderModeSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入代理商用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入代理商昵称",
        },
      ],
    },
  ];
}
export function driverPayModeSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "创建时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        // {
        //   type: "text",
        //   key: "username",
        //   placeholder: "请输入代理商用户名",
        // },
        // {
        //   type: "text",
        //   key: "nickname",
        //   placeholder: "请输入代理商昵称",
        // },
      ],
    },
  ];
}
export function driverPackageTimeSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        // {
        //   type: "text",
        //   key: "username",
        //   placeholder: "请输入代理商用户名",
        // },
        // {
        //   type: "text",
        //   key: "nickname",
        //   placeholder: "请输入代理商昵称",
        // },
      ],
    },
  ];
}
export function driverOrderListSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "入单时间",
        },
        {
          type: "date",
          arr: [],
          key: ["appointment_time_begin", "appointment_time_end"],
          placeholder: "预约时间",
        },
        {
          type: "date",
          arr: [],
          key: ["orders_time_begin", "orders_time_end"],
          placeholder: "接单时间",
        },
        {
          type: "date",
          arr: [],
          key: ["complete_time_begin", "complete_time_end"],
          placeholder: "完成时间",
        },
        {
          type: "date",
          arr: [],
          key: ["pay_time_begin", "pay_time_end"],
          placeholder: "支付时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入电话",
        },

        {
          type: "text",
          key: "driving_name",
          placeholder: "请输入司机姓名",
        },
        {
          type: "text",
          key: "driving_tel",
          placeholder: "请输入司机电话",
        },
        // {
        //   type: "text",
        //   key: "s_username",
        //   placeholder: "请输入代理商用户名",
        // },
        // {
        //   type: "text",
        //   key: "s_nickname",
        //   placeholder: "请输入代理商昵称",
        // },
        {
          type: "text",
          key: "d_username",
          placeholder: "请输入司机用户名",
        },
        {
          type: "text",
          key: "d_nickname",
          placeholder: "请输入司机昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },

        {
          type: "select",
          key: "types",
          option: [
            { id: "0", title: "自己叫车" },
            { id: "1", title: "帮人叫车" },
            { id: "2", title: "司机下单" },
            { id: "3", title: "一口价" },
            { id: "4", title: "系统下单" },
            { id: "5", title: "包时代驾" },
          ],
          placeholder: "请选择订单类型",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function driverPoliceSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入电话",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入电话",
        },
        {
          type: "text",
          key: "driving_name",
          placeholder: "请输入司机姓名",
        },
        {
          type: "text",
          key: "driving_tel",
          placeholder: "请输入司机电话",
        },

        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },

        {
          type: "select",
          key: "types",
          option: [
            { id: "0", title: "司机报警" },
            { id: "1", title: "乘客报警" },
          ],
          placeholder: "请选择上班状态",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function driverReportSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
      ],
    },
  ];
}
export function driverTaskSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入代理商用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入代理商昵称",
        },
      ],
    },
  ];
}
export function driverCaptainSetupSearchData(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "select",
          key: "is_check",
          option: [
            { id: 0, title: "审核中" },
            { id: 1, title: "审核通过" },
            { id: 2, title: "驳回" },
          ],
          placeholder: "请选择审核状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 群成员列表
export function checkRecordSearch(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "打卡时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户昵称",
        },
        {
          type: "text",
          key: "nc",
          placeholder: "请输入群昵称",
        },
        {
          type: "select",
          key: "reply_num",
          option: [
            { id: "1", title: "LV1" },
            { id: "2", title: "LV2" },
            { id: "3", title: "LV3" },
            { id: "4", title: "LV4" },
            { id: "5", title: "LV5" },
            { id: "6", title: "LV6" },
          ],
          placeholder: "请选择群成员等级",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 群聊红包详情
export function groupPacketDetailSearch(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "领取选择",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "nc",
          placeholder: "请输入群名称",
        },
        {
          type: "text",
          key: "money",
          placeholder: "请输入领取金额",
        },
      ],
    },
  ];
}

// 群聊红包搜索
export function groupPacketSearch(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "发送选择",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "pid",
          placeholder: "请输入群ID",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入群名称",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入发放人",
        },
        // {
        //   type: "select",
        //   key: "types",
        //   option: [
        //     { id: "1", title: "普通红包" },
        //     { id: "2", title: "拼手气红包" },
        //   ],
        //   placeholder: "请选择红包类型",
        //   onChange: () => {},
        // },
        {
          type: "select",
          key: "lqzt",
          option: [
            { id: "1", title: "领完" },
            { id: "0", title: "未领完" },
          ],
          placeholder: "请选择领取状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 群成员列表
export function groupUserList(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "入群时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "nc",
          placeholder: "请输入群昵称",
        },
        city,
        {
          type: "select",
          key: "sex",
          option: [
            { id: "1", title: "男" },
            { id: "2", title: "女" },
          ],
          placeholder: "请选择性别",
          onChange: () => { },
        },
        {
          type: "select",
          key: "team_num",
          option: [
            { id: "1", title: "LV1" },
            { id: "2", title: "LV2" },
            { id: "3", title: "LV3" },
            { id: "4", title: "LV4" },
            { id: "5", title: "LV5" },
            { id: "6", title: "LV6" },
          ],
          placeholder: "请选择群成员等级",
          onChange: () => { },
        },
      ],
    },
  ];
}

// 群聊红包详情
export function prvitePacketSearch(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "发送选择",
        },
        {
          type: "date",
          arr: [],
          key: ["created_time_begin1", "created_time_end1"],
          placeholder: "领取时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入发送会员账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入发送会员昵称",
        },
        {
          type: "text",
          key: "other_username",
          placeholder: "请输入接收会员账号",
        },
        {
          type: "text",
          key: "other_nickname",
          placeholder: "请输入接收会员昵称",
        },
        {
          type: "select",
          key: "status",
          option: [
            { id: "1", title: "领完" },
            { id: "0", title: "未领完" },
          ],
          placeholder: "请选择领取状态",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function workSearchData(vm) {
  title.placeholder = "请输入标题";
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["open_time", "end_time"],
          placeholder: "上班时间",
        },
      ],
    },
  ];
}

export function citySearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "city",
          placeholder: "城市",
        },
        {
          type: "text",
          key: "plane",
          placeholder: "机场",
        },
        {
          type: "select",
          key: "is_plane_hot",
          option: [
            {
              id: "1",
              title: "热门",
            },
            {
              id: "0",
              title: "非热门",
            },
          ],
          placeholder: "是否热门",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_show",
          option: [
            {
              id: "1",
              title: "显示",
            },
            {
              id: "0",
              title: "非显示",
            },
          ],
          placeholder: "是否显示",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function jdPaySearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号/流水号",
        },
      ],
    },
  ];
}
export function onlineWithdrawalSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入会员昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "text",
          key: "return_oid",
          placeholder: "请输入回调订单号",
        },
        {
          type: "text",
          key: "pay_way",
          placeholder: "请输入提现方式",
        },
        {
          type: "text",
          key: "balance_type",
          placeholder: "请输入金额类型 ",
        },
      ],
    },
  ];
}

export function staffListsSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
        {
          type: "date",
          arr: [],
          key: ["entry_time_begin", "entry_time_end"],
          placeholder: "入职时间",
        },
        {
          type: "date",
          arr: [],
          key: ["birthday_begin", "birthday_end"],
          placeholder: "生日",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入关联账号/手机",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入关联账号昵称",
        },
        {
          type: "text",
          key: "name",
          placeholder: "请输入员工真实姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入员工联系方式",
        },
      ],
    },
  ];
}

export function extractStockApplySearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入操作员账号/手机号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入操作员账号昵称",
        },
        // {
        //   type: "text",
        //   key: "extract_title",
        //   placeholder: "请输入店铺名称",
        // },
        // {
        //   type: "text",
        //   key: "product_title",
        //   placeholder: "请输入商品名称",
        // },
      ],
    },
  ];
}

export function extractStockSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "extract_title",
          placeholder: "请输入店铺名称",
        },
        {
          type: "text",
          key: "product_title",
          placeholder: "请输入商品名称",
        },
      ],
    },
  ];
}

export function shareholderUserSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "成为股东时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号或手机号码",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户昵称",
        },
        {
          type: "select",
          key: "is_shareholder",
          option: [
            {
              id: "1",
              title: "单店股东",
            },
            {
              id: "2",
              title: "全量股东",
            },
          ],
          placeholder: "请选择股东权益",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function shareholderListsSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号/手机",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户账号昵称",
        },
        {
          type: "text",
          key: "name",
          placeholder: "请输入真实姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入联系方式",
        },
        {
          type: "select",
          key: "types",
          option: [
            {
              id: "1",
              title: "单店股东",
            },
            {
              id: "2",
              title: "全量股东",
            },
          ],
          placeholder: "请选择股东权益",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function staffRecordSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号/手机",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户账号昵称",
        },
        {
          type: "text",
          key: "staff_username",
          placeholder: "请输入员工账号/手机",
        },
        {
          type: "text",
          key: "staff_nickname",
          placeholder: "请输入员工账号昵称",
        },
      ],
    },
  ];
}

export function videoUseRecordSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        // {
        //   type: "text",
        //   key: "username",
        //   placeholder: "请输入会员账号",
        // },
        // {
        //   type: "text",
        //   key: "nickname",
        //   placeholder: "请输入会员昵称",
        // },
        // {
        //   type: "text",
        //   key: "video",
        //   placeholder: "请输入视频地址",
        // },
      ],
    },
  ];
}

export function order_invoiceSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号/手机",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户账号昵称",
        },
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "1",
              title: "已开票",
            },
            {
              id: "0",
              title: "未开票",
            },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function workTimeSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date_month",
          arr: [],
          key: "month",
          placeholder: "请选择月份",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入班次名称",
        },
      ],
    },
  ];
}

export function attendanceSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "早上上班", title: "早上上班" },
            { id: "中午下班", title: "中午下班" },
            { id: "中午上班", title: "中午上班" },
            { id: "下午下班", title: "下午下班" },
          ],
          placeholder: "请选择打卡类型",
          onChange: () => { },
        },
        {
          type: "select",
          key: "status",
          option: [
            { id: "正常", title: "正常" },
            { id: "迟到", title: "迟到" },
            { id: "早退", title: "早退" },
          ],
          placeholder: "请选择打卡状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function approveSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "请假", title: "请假" },
            { id: "加班", title: "加班" },
            { id: "外出", title: "外出" },
            { id: "补卡", title: "补卡" },
          ],
          placeholder: "请选择打卡类型",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_check",
          option: [
            { id: "0", title: "未审核" },
            { id: "1", title: "审核通过" },
            { id: "2", title: "审核驳回" },
          ],
          placeholder: "请选择审核状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function dailySearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "正常", title: "正常" },
            { id: "补发", title: "补发" },
          ],
          placeholder: "请选择日报类型",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function reimburseSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "name",
          placeholder: "请输入姓名",
        },
        {
          type: "text",
          key: "types",
          placeholder: "请输入报销类型",
        },
        {
          type: "select",
          key: "is_check",
          option: [
            { id: "0", title: "未审核" },
            { id: "1", title: "审核通过" },
            { id: "2", title: "审核驳回" },
          ],
          placeholder: "请选择审核状态",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function clueLabelSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入名称",
        },
        {
          type: "text",
          key: "desc",
          placeholder: "请输入备注",
        },
      ],
    },
  ];
}
export function collectionSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入名称",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "0", title: "银行账户" },
            { id: "1", title: "微信账户" },
            { id: "2", title: "支付宝账户" },
          ],
          placeholder: "请选择类型",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function contractTtemplateSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入名称",
        },
      ],
    },
  ];
}

export function contractSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号或者手机号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户昵称",
        },
      ],
    },
  ];
}

export function dz_tutor_list(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入电话",
        },
      ],
    },
  ];
}

export function dz_tutor_comment(vm) {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入讲师标题",
        },
        {
          type: "text",
          key: "tid",
          placeholder: "请输入讲师电话",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入评论用户名",
        },
        {
          type: "text",
          key: "nickname ",
          placeholder: "请输入评论昵称",
        },
        {
          type: "text",
          key: "content ",
          placeholder: "请输入内容",
        },
      ],
    },
  ];
}

export function marketChannelSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "select",
          key: "types",
          option: [
            { id: "线下活码", title: "线下活码" },
            { id: "百度", title: "百度" },
            { id: "抖音", title: "抖音" },
            { id: "淘宝", title: "淘宝" },
            { id: "京东", title: "京东" },
            { id: "天猫", title: "天猫" },
          ],
          placeholder: "请选择类型",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function staffWagesSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date_month",
          arr: [],
          key: "time",
          placeholder: "请选择月份",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "name",
          placeholder: "请输入员工姓名",
        },
      ],
    },
  ];
}

export function oamaterialSearchData() {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号或手机号",
        },
        {
          type: "select",
          key: "is_check",
          option: [
            { id: "0", title: "待审核" },
            { id: "1", title: "审核通过" },
          ],
          placeholder: "请选择审核状态",
          onChange: () => { },
        },
      ],
    },
  ];
}
export function accountManageSearchData() {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
      ],
    },
  ];
}
export function receivingMasterSearchData() {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },

        {
          type: "text",
          key: "name",
          placeholder: "请输入真实姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入联系人",
        },
        {
          type: "text",
          key: "station",
          placeholder: "请输入岗位",
        },
        {
          type: "select",
          key: "show",
          option: [
            { id: "0", title: "未上岗" },
            { id: "1", title: "上岗" },
          ],
          placeholder: "请选择是否上岗",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_work",
          option: [
            { id: "0", title: "下班" },
            { id: "1", title: "上班" },
          ],
          placeholder: "请选择上下班状态",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function receiving_master_check() {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "申请时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },

        {
          type: "text",
          key: "name",
          placeholder: "请输入真实姓名",
        },
        {
          type: "text",
          key: "tel",
          placeholder: "请输入联系电话",
        },
      ],
    },
  ];
}

export function productListsSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "cascader",
          key: "cate_id",
          optionProps,
          option: vm.$store.state.shopCateList,
          placeholder: "请选择商品分类",
          onChange: (val) => {
            console.log(vm.$route.path.indexOf("suppliershops") >= 0);
            vm.formInline.cate_id = val[val.length - 1];
          },
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入商品名称",
        },
        {
          type: "text",
          key: "admin_account",
          placeholder: "请输入上传管理员",
        },
        {
          type: "range",
          show: true,
          key: ["price_begin", "price_end"],
          placeholder: "售价区间",
        },
        {
          type: "range",
          show: true,
          key: ["cost_price_begin", "cost_price_end"],
          placeholder: "成本区间",
        },
      ],
    },
  ];
}

export function allocationStockSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "pid_cn",
          placeholder: "请输入商品名称",
        },
        {
          type: "text",
          key: "hid",
          placeholder: "请输入商品编号",
        },
        {
          type: "range",
          show: true,
          key: ["price_begin", "price_end"],
          placeholder: "销售价区间",
        },
        {
          type: "range",
          show: true,
          key: ["cost_price_begin", "cost_price_end"],
          placeholder: "进货价区间",
        },
        {
          type: "range",
          show: true,
          key: ["stock_begin", "stock_end"],
          placeholder: "库存区间",
        },
      ],
    },
  ];
}

export function returnStockSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "text",
          key: "pid_cn",
          placeholder: "请输入商品名称",
        },
        {
          type: "text",
          key: "operator",
          placeholder: "请输入操作员",
        },
        {
          type: "range",
          show: true,
          key: ["stock_begin", "stock_end"],
          placeholder: "库存区间",
        },
      ],
    },
  ];
}

export function productStockSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
        {
          type: "text",
          key: "pid_cn",
          placeholder: "请输入商品名称",
        },
        {
          type: "text",
          key: "operator",
          placeholder: "请输入操作员",
        },
        {
          type: "range",
          show: true,
          key: ["stock_begin", "stock_end"],
          placeholder: "库存区间",
        },
        {
          type: "select",
          key: "types",
          option: [
            { id: "1", title: "加" },
            { id: "2", title: "减" },
          ],
          placeholder: "请选择加减状态",
          onChange: () => { },
        },
        {
          type: "select",
          key: "is_extract",
          option: [
            { id: "0", title: "总部" },
            { id: "1", title: "门店" },
          ],
          placeholder: "请选择库存类型",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function collegeListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}

export function collegeUserRecordSearchData(vm) {
  let arr = [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "oid",
          placeholder: "请输入订单号",
        },
      ],
    },
  ];
  if (!vm.$route.query || (vm.$route.query && !vm.$route.query.did)) {
    arr[1].data.push({
      type: "text",
      key: "did_cn",
      placeholder: "请输入商学院标题",
    })
  }
  return arr;
}


export function activityListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}


export function materialCateSearchData(vm) {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [
    //     {
    //       type: "date",
    //       arr: [],
    //       key: ["created_time_begin", "created_time_end"],
    //       placeholder: "添加时间",
    //     },
    //   ],
    // },
    // {
    //   title: "",
    //   type: "2",
    //   data: [
    //     {
    //       type: "text",
    //       key: "title",
    //       placeholder: "请输入标题",
    //     },
    //   ],
    // },
  ];
}

export function materialListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "select",
          key: "cate_id",
          option: vm.$store.state.materialCate,
          placeholder: "请选择分类",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function trendsListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "content",
          placeholder: "请输入内容",
        },
        {
          type: "city",
          is_id: false,
          level: 1,
          key: ["province", "city"],
          placeholder: "请选择地区",
        }
      ],
    },
  ];
}
export function trendsateSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}
export function trendsReportSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户昵称",
        },
        {
          type: "text",
          key: "did_cn",
          placeholder: "请输入话题标题",
        },
        // {
        //   type: "select",
        //   key: "is_check",
        //   option: [
        //     { id: 0, title: '未处理' },
        //     { id: 1, title: '已处理' },
        //   ],
        //   placeholder: "请选择处理状况",
        //   onChange: () => { },
        // },
      ],
    },
  ];
}

export function trendsAdverSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },

      ],
    },
  ];
}

export function NineLotteryListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}



export function nineLotteryRewardSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
      ],
    },
  ];
}


export function nineLotteryOrderSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "操作时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        username,
        nickname,
        oid,
        {
          type: "text",
          key: "fid_cn",
          placeholder: "请输入翻牌抽奖标题",
        },
        {
          type: "text",
          key: "order_id",
          placeholder: "请输入中奖订单号",
        },
        {
          type: "select",
          key: "status",
          option: [
            {
              id: "0",
              title: "未中奖",
            },
            {
              id: "1",
              title: "已中奖",
            },
          ],
          placeholder: "请选择是否中奖",
          onChange: () => { },
        },
      ],
    },
  ];
}



export function marketListSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入描述",
        },
        {
          type: "text",
          key: "cate",
          placeholder: "请输入分类",
        },
        {
          type: "text",
          key: "how_new",
          placeholder: "请输入几层新",
        },
        {
          type: "select",
          key: "is_buy",
          option: [
            { id: 0, title: '未卖出' },
            { id: 1, title: '已下单未支付' },
            { id: 2, title: '已下单已支付' },
          ],
          placeholder: "请选择状态",
          onChange: () => { },
        },
      ],
    },
  ];
}




export function companyCheckSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "company_title",
          placeholder: "请输入公司名称",
        },

        {
          type: "text",
          key: "username",
          placeholder: "请输入会员账号",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入会员昵称",
        },
      ],
    },
  ];
}
export function staffSizeSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },

      ],
    },
  ];
}

export function jobFieldSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },

      ],
    },
  ];
}


export function fairsListSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "text",
          key: "organizer",
          placeholder: "请输入主办方",
        },
        {
          type: "select",
          key: "is_top",
          option: [
            { id: "1", title: "是" },
            { id: "0", title: "否" },
          ],
          placeholder: "是否推荐",
          onChange: () => { },
        },
      ],
    },
  ];
}


export function fairsCateSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },

      ],
    },
  ];
}


export function fairsEntrySearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "company_title",
          placeholder: "请输入公司名称",
        },

      ],
    },
  ];
}


export function skillListSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "c_title",
          placeholder: "请输入公司名称",
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入课程名称",
        },
        {
          type: "city",
          is_id: false,
          level: 3,
          key: ["province", "city", "area", "town"],
          placeholder: "请选择地区",
        }
      ],
    },
  ];
}


export function dialogSkillEntrySearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },

      ],
    },
  ];
}

export function companyListSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "company_title",
          placeholder: "请输入公司名称",
        },

      ],
    },
  ];
}



export function subwayListSearchData() {
  return [
    // {
    //   title: "条件筛选",
    //   type: "1",
    //   data: [date],
    // },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "city",
          placeholder: "请输入城市",
        },
        {
          type: "text",
          key: "line",
          placeholder: "请输入线路",
        },
        {
          type: "text",
          key: "site",
          placeholder: "请输入站点",
        },
      ],
    },
  ];
}



export function ntesCloudSearchData() {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户名",
        },
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入昵称",
        },

      ],
    },
  ];
}

export function unitSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [

        {
          type: "select",
          key: "name",
          option: [
            { id: '波', title: '波波' },
            { id: '小卓', title: '小卓' },
            { id: '小刘', title: '小刘' },
            { id: '小林', title: '小林' },
            { id: '小马', title: '小马' },
            { id: '思鹏', title: '思鹏' },
            { id: '泽锋', title: '泽锋' },
          ],
          placeholder: "请选择前端技术",
          onChange: () => { },
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入组件标题",
        },
        {
          type: "text",
          key: "iden",
          placeholder: "请输入组件的英文标识",
        },
        {
          type: "select",
          key: "cid",
          option: vm.$store.state.unitCate,
          placeholder: "请选择组件分类",
          onChange: () => { },
        },
      ],
    },
  ];
}

export function layoutSearchData(vm) {
  return [
    {
      title: "条件筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "",
      type: "2",
      data: [

        {
          type: "select",
          key: "name",
          option: [
            { id: '波', title: '波波' },
            { id: '小卓', title: '小卓' },
            { id: '小刘', title: '小刘' },
            { id: '小林', title: '小林' },
            { id: '小马', title: '小马' },
            { id: '思鹏', title: '思鹏' },
            { id: '泽锋', title: '泽锋' },
          ],
          placeholder: "请选择前端技术",
          onChange: () => { },
        },
        {
          type: "text",
          key: "title",
          placeholder: "请输入标题",
        },
        {
          type: "text",
          key: "iden",
          placeholder: "请输入英文标识",
        },
      ],
    },
  ];
}



export function day_rewardSearchData() {
  return [
    {
      title: "时间筛选",
      type: "1",
      data: [
        {
          type: "date",
          arr: [],
          key: ["created_time_begin", "created_time_end"],
          placeholder: "添加时间",
        },
      ],
    },
    {
      title: "条件筛选",
      type: "2",
      data: [
        {
          type: "text",
          key: "nickname",
          placeholder: "请输入用户昵称",
        },
        {
          type: "text",
          key: "username",
          placeholder: "请输入用户账号",
        },
        {
          type: "select",
          key: "is_end",
          option: [
            { id: "0", title: "否" },
            { id: "1", title: "是" }
          ],
          placeholder: "请选择是否发放",
        },
      ],
    },
  ];
}
