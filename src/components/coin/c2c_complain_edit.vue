<template>
  <div class="" v-loading="loading">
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
                <span>操作</span>
                {{base.types_cn}}
              </li>
              <li>
                <span>确认付款时间</span>
                {{base.payment_time | getTimeFormat}}
              </li>
              <li>
                <span>确认收款时间：</span>
                {{base.confirm_time | getTimeFormat}}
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
                <span>申述详情：</span>
                {{base.state_detail}} {{base.piclink}}
              </li>

              <li>
                <span>付款图片：</span>
                <img :src="imgError(base.piclink)" class="coin_pay_imgs" />
              </li>
            </ul>
          </div>
        </div>
      </template>
    </tableComponents>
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
      show: false,
      loading: false,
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
    getInfo(index) {
      this.acIndex = index;
    },
    getDetails(id) {
      this.loading = false;
      var data = {};
      data["id"] = id;
      console.log(id);
      this.$api.getCoin.getC2cComplainEdit(data).then(res => {
        this.base = res.data.result;
        //console.log(res.data.result.other_ar);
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
      return "/api/" + item;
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
.coin_pay_imgs {
  width: 30px;
  height: 30px;
  vertical-align: middle;
}
.info {
  margin-left: 20px;
}

.info li {
  // display: inline-block;
  float: left;
  width: 30%;
  margin: 5px 5px 5px 0;
  height: 30px;
}
.box {
  margin-left: 20px;
  margin-right: 20px;
  margin-top: 50px;
  border-bottom: 0 !important;
}
</style>
