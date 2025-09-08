<template>
  <div class="twobox">
    <div class="index_part_title">
      <span> <i class="el-icon-s-custom"></i>资金记录</span>
      <i class="el-icon-refresh refresh" @click="refresh"></i>
    </div>
    <div class="index_two_body">
      <div class="index_two_item" @click="$router.push('/index/user/money')">
        <div>
          <div>
            <p>{{data['总奖励金额']}}</p>
            <p>总奖励金额</p>
          </div>
          <img src="././../../../assets/img/index/two1.png" alt="">
        </div>
        <p> <span>昨日奖励金额</span>{{data['昨日奖励金额']}}</p>
      </div>
      <div class="index_two_item" @click="$router.push('/index/user/money')">
        <div>
          <div>
            <p>{{data['总成本金额']}}</p>
            <p>总成本金额</p>
          </div>
          <img src="././../../../assets/img/index/two2.png" alt="">
        </div>
        <p> <span>昨日成本金额</span>{{data['昨日成本金额']}}</p>
      </div>
      <div class="index_two_item" @click="$router.push('/index/user/recharge')">
        <div>
          <div>
            <p>{{data['总充值金额']}}</p>
            <p>总充值金额</p>
          </div>
          <img src="././../../../assets/img/index/two3.png" alt="">
        </div>
        <p> <span>今日充值金额</span>{{data['今日充值金额']}}</p>
      </div>
      <div class="index_two_item" @click="$router.push('/index/user/withdraw_ye')">
        <div>
          <div>
            <p>{{data['总提现金额']}}</p>
            <p>总提现金额</p>
          </div>
          <img src="././../../../assets/img/index/two4.png" alt="">
        </div>
        <p> <span>今日提现金额</span>{{data['今日提现金额']}}</p>
      </div>

    </div>
  </div>
</template>
<script>
export default {
  data () {
    return {};
  },
  props: {
    data: {
      type: Object,
      default: () => ({})
    }
  },
  components: {},
  methods: {
    refresh () {
      this.$bus.$emit("refresh", "funds");
      this.$bus.$emit("refresh", "made");
    }
  }
};
</script>
<style lang="less" scoped>
.twobox {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0px 5px 20px #e4e4e4;
  border-radius: 5px;
  overflow: auto;
}

.index_two_body {
  width: 100%;
  padding: 15px;
  background-color: #ffffff;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  .index_two_item:not(:last-child) {
    margin-right: 15px;
  }
  .index_two_item {
    flex: 1;
    height: 140px;
    display: flex;
    flex-flow: column;
    justify-content: center;
    background-color: #fbfbfb;
    padding: 0 15px;
    > div {
      width: 100%;
      flex: 1;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e8eaec;
      > img {
        width: 45px;
      }
      > div {
        display: flex;
        flex-flow: column;
        justify-content: flex-start;
        align-items: flex-start;
        > p:nth-of-type(1) {
          font-size: 30px;
          font-weight: 400;
          color: #515a6e;
          line-height: 50px;
        }
        > p:nth-of-type(2) {
          font-size: 15px;
          color: #212121;
        }
      }
    }
    > p {
      width: 100%;
      height: 40px;

      font-size: 16px;
      color: #8c8c8c;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      > span {
        font-size: 15px;
        margin-right: auto;
      }
    }
  }
}
</style>
