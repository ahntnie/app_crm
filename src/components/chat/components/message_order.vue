    
<template>
  <div class="message_order">
    <!-- {{ info }} -->
    <p class="message_order_header">
      <span>我要咨询这笔订单</span>
      <span @click="goOrderDetail">查看订单</span>
    </p>
    <div class="message_order_pro">
      <div class="message_order_pro_item" v-for="(pro, i) in info.pro" :key="i">
        <img :src="$fnc.getImgUrl(pro.piclink)" mode="aspectFill"></img>
        <div class="">
          <p>{{ pro.title }}</p>
          <p>共{{ pro.number }}件商品 合计￥{{ $fnc.toFixedZ(pro.price) }}</p>
        </div>
      </div>
    </div>
    <div class="message_order_info">
      <div>
        <p>订单：</p>
        <p>{{ info.oid }}</p>
      </div>
      <div>
        <p>实付款：</p>
        <p>￥{{ $fnc.toFixedZ(info.money) }}</p>
      </div>
      <div>
        <p>创建时间：</p>
        <p>{{ $fnc.timeFormat(info.created_time, "yyyy-mm-dd hh:MM") }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      info: {},
    }
  },
  props: {
    message: {
      type: Object,
      default: () => { }
    }
  },
  components: {

  },
  mounted() {

  },
  methods: {
    goOrderDetail() {
      console.log(this.message.payload)
      let routeData = this.$router.resolve({
        path: "/index/order/addorder",
        query: { id: this.message.payload.description },
      });
      window.open(routeData.href, "_blank");
    },
  },
  watch: {
    message: {
      handler(newVal) {
        if (newVal.payload.extension && newVal.payload.extension.length > 0) {
          this.info = JSON.parse(newVal.payload.extension)
        } else {
          this.info = {}
        }
      },
      immediate: true
    }
  }
}

</script>
<style scoped lang='less'>
.message_order {
  width: 400px;
  padding: 10px;
  border-radius: 5px;
  background: #f0f2f6;
  color: #141933;

  .message_order_header {
    font-size: 15px;
    font-weight: 400;
    display: flex;
    flex-wrap: nowrap;
    justify-content: space-between;
    align-items: center;

    >span:nth-child(2) {
      margin-left: auto;
      font-size: 12px;
      color: #ffffff;
      background-color: #409EFF;
      padding: 5px 10px;
      border-radius: 5px;
      cursor: pointer;
    }
  }

  .message_order_pro {
    width: 100%;

    .message_order_pro_item {
      width: 100%;
      display: flex;
      flex-wrap: nowrap;
      justify-content: flex-start;
      align-items: center;
      padding: 10px;
      border-radius: 5px;
      background-color: #f8f8f8;
      margin: 5px 0;

      >img {
        width: 80px;
        height: 80px;
        margin-right: 10px;
      }

      >div {
        flex: 1;
        font-size: 15px;
        height: 80px;
        overflow: hidden;
        display: flex;
        flex-flow: column;
        justify-content: space-between;
        align-items: flex-start;

        >p {
        }
      }
    }
  }

  .message_order_info {
    width: 100%;

    >div {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 14px;
      line-height: 25px;
    }
  }

}
</style>