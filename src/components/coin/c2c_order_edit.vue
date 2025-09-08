<template>
  <div class v-loading="loading">
    <tableComponents
      :isShow="false"
      :isHaveAdd="false"
      :isHaveExport="false"
      :isHavePagination="false"
    >
      <template v-slot:table>
        <div class="user_info">
          <h3 style="margin-bottom:10px">基本信息</h3>

          <div class="info">
            <ul style="overflow: hidden;">
              <li>
                <span>买订单号：</span>
                {{base.oid_buy}}
              </li>
              <li>
                <span>买家账号：</span>
                {{base.uid_buy_cn}}
              </li>
              <li>
                <span>买家昵称：</span>
                {{base.buy_nickname}}
              </li>
              <li>
                <span>卖订单号：</span>
                {{base.oid_sell}}
              </li>
              <li>
                <span>卖家账号：</span>
                {{base.uid_sell_cn}}
              </li>
              <li>
                <span>卖家昵称：</span>
                {{base.sell_nickname}}
              </li>
              <li>
                <span>数量：</span>
                {{base.money}}
              </li>
              <li>
                <span>手续费：</span>
                {{base.fee}}
              </li>
              <li>
                <span>币价：</span>
                {{base.price}}
              </li>
              <li>
                <span>状态：</span>
                {{base.status_cn}}
              </li>
              <li>
                <span>交易方式：</span>
                <img
                  src="../../assets/img/zfb.png"
                  class="pay_ic"
                  alt
                  v-if="base.manner.indexOf('支付宝')>=0"
                />
                <img
                  src="../../assets/img/wx.png"
                  class="pay_ic"
                  alt
                  v-if="base.manner.indexOf('微信')>=0"
                />
                <img
                  src="../../assets/img/yhk.png"
                  class="pay_ic"
                  alt
                  v-if="base.manner.indexOf('银行卡')>=0"
                />
              </li>

              <li>
                <span>出售时间</span>
                {{base.created_time |getTimeFormat}}
              </li>
              <li>
                <span>确认付款时间</span>
                {{base.payment_time|getTimeFormat}}
              </li>
              <li>
                <span>确认收款时间：</span>
                {{base.confirm_time|getTimeFormat}}
              </li>
              <li>
                <span>更新时间：</span>
                {{base.update_time|getTimeFormat}}
              </li>
              <li>
                <span>申述：</span>
                {{base.state_cn}}
              </li>
              <li>
                <span>申述详情：</span>
                {{base.state_detail || '----'}}
              </li>
              <li>
                <span>申述时间：</span>
                {{base.state_time |getTimeFormat}}
              </li>
              <li>
                <span>支付宝姓名：</span>
                {{base.alipay_name}}
              </li>
              <li>
                <span>支付宝账号：</span>
                {{base.alipay}}
              </li>
              <li>
                <span>支付宝二维码：</span>
                <img
                  :src="$fnc.getImgUrl(base.alipay_pic)"
                  @click="getImg(base.alipay_pic)"
                  class="pay_img"
                  alt
                />
              </li>
              <li>
                <span>微信账号：</span>
                {{base.wechat}}
              </li>
              <li>
                <span>微信二维码：</span>
                <img
                  :src="$fnc.getImgUrl(base.wechat_pic)"
                  @click="getImg(base.wechat_pic)"
                  class="pay_img"
                  alt
                />
              </li>
              <li>
                <span>转账截图：</span>
                <img
                  :src="$fnc.getImgUrl(base.piclink)"
                  @click="getImg(base.piclink)"
                  class="pay_img"
                  alt
                />
              </li>
            </ul>
          </div>
        </div>
      </template>
    </tableComponents>
    <el-dialog title="图片信息" :visible.sync="dio">
      <img :src="$fnc.getImgUrl(piclink)" alt />
    </el-dialog>
  </div>
</template>
<script>
export default {
  props: {
    uid: {
      type: String,
      default: "0"
    }
  },
  data() {
    return {
      dio: false,
      show: false,
      loading: false,
      piclink: "",
      base: {
        oid: "",
        manner: ""
      },
      order_ar: [],
      money_ar: [],
      next_user_ar: [],
      acIndex: "1",
      list: []
    };
  },
  methods: {
    getImg(src) {
      this.piclink = src;
      this.dio = true;
    },
    getInfo(index) {
      this.acIndex = index;
    },
    getDetails(id) {
      this.loading = false;
      var data = {};
      data["id"] = id;
      this.$api.getCoin.getC2cOrderEdit(data).then(res => {
        this.base = res.data.result;
        this.list = res.data.result;
        this.loading = false;
      });
    },
    handleClick(tab, event) {
      console.log(tab, event);
    },
    imgError(item) {
      if (!item) {
        return require("../../assets/img/default_head.png");
      }
      return item;
    }
  },
  beforeCreate() {
    this.loading = true; //数据未加载之前调用loading
  },
  created() {
    this.loading = false;
  },
  computed: {},
  watch: {
    // uid(val){
    //     this.getDetails(val);
    // }
  },
  mounted() {
    this.getDetails(this.$route.query.id);
  }
};
</script>

<style lang="less" scoped>
.pay_img {
  vertical-align: middle;
  width: 20px;
  height: 20px;
}
.info {
  margin-left: 20px;
}

.info li {
  // display: inline-block;
  float: left;
  width: 30%;
  height: 28px;
  margin: 10px 5px 5px 0;
}
.box {
  margin-left: 20px;
  margin-right: 20px;
  margin-top: 50px;
  border-bottom: 0 !important;
}
</style>
