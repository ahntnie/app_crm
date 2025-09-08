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
                <span>订单号：</span>
                {{base.oid}}
              </li>
              <li>
                <span>会员账号：</span>
                {{base.uid_cn}}
              </li>
              <li>
                <span>会员昵称：</span>
                {{base.nickname}}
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
                <span>类型：</span>
                {{base.types_cn}}
              </li>
              <li>
                <span>交易方式：</span>
                {{base.manner}}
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
        oid: ""
      },
      order_ar: [],
      money_ar: [],
      next_user_ar: [],
      acIndex: "1"
    };
  },
  components: {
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
      this.$api.getCoin.getc2cbuyEdit(data).then(res => {
        this.base = res.data.result;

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
.info {
  margin-left: 20px;
}

.info li {
  // display: inline-block;
  float: left;
  width: 30%;
  margin: 10px 5px 5px 0;
}
.box {
  margin-left: 20px;
  margin-right: 20px;
  margin-top: 50px;
  border-bottom: 0 !important;
}
</style>
