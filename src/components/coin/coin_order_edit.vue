<template>
  <div  v-loading="loading">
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
            <ul>
              <li>
                <span>订单号：</span>
                {{base.oid}}
              </li>
              <li>
                <span>矿机名称：</span>
                {{base.m_title}}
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
                <span>矿机金额：</span>
                {{base.m_money}}
              </li>
              <li>
                <span>每日产矿：</span>
                {{base.m_day_production}}
              </li>
              <li>
                <span>总奖励金额：</span>
                {{base.m_life*base.y_money}}
              </li>
              <li>
                <span>已领取金额：</span>
                {{base.y_money}}
              </li>
              <li>
                <span>状态：</span>
                {{base.status_cn}}
              </li>
            </ul>
          </div>
        </div>
      </template>
    </tableComponents>

    <money class="mon_com" :oid="base.oid" v-if="base.oid"></money>
  </div>
</template>
<script>
import money from "@/components/user/money.vue";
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
      acIndex: "1",
      list: []
    };
  },
  components: {
    money
  },
  methods: {
    getInfo(index) {
      this.acIndex = index;
    },
    getDetails(id) {
      this.loading = true;
      var data = {};
      data["id"] = id;
      console.log(id);
      this.$api.getCoin.getCoinOrderEdit(data).then(res => {
        this.base = res.data.result;
        //console.log(res.data.result.other_ar);
        this.list = res.data.result;
        setTimeout(() => {
          this.loading = false;
        }, 1500);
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
