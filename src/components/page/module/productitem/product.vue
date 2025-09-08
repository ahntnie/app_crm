<template>
  <div>
    <div class="new_phone_shop_content" v-if="info.style == '0'">
      <div class="new_phone_shop_left">
        <div
          class="new_phone_shop_item"
          v-for="(item, i) in judge(this.info.banner, 'odd')"
          :key="i"
        >
          <div class="shop_item_top">
            <img :src="$fnc.getImgUrl(info.banner[item].piclink)" alt />
            <div class="stock_no" v-if="info.banner[item].stock == 0">
              <div>即将到货</div>
            </div>
          </div>
          <div class="shop_item_title">
            <p>{{ info.banner[item].title }}</p>
          </div>
          <div class="shop_item_sub_title" v-if="info.banner[item].sub_title">
            <p>{{ info.banner[item].sub_title }}</p>
          </div>
          <div class="pro_bottom">
            <div class="pro_bottom_price">
              <div class="price_box">
                <span>￥</span>
                <span>{{
                  get_int_dec(info.banner[item].price || 0, "int")
                }}</span>
                <span>{{
                  get_int_dec(info.banner[item].price || 0, "dec")
                }}</span>
                <span v-if="info.banner[item].unit" style="font-size: 24rpx">
                  /{{ info.banner[item].unit }}
                </span>

                <span
                  class="price_market"
                  v-if="info.banner[item].market_price"
                >
                  ￥{{ Number(info.banner[item].market_price) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="new_phone_shop_right">
        <div
          class="new_phone_shop_item"
          v-for="item in judge(info.banner)"
          :key="item"
        >
          <div class="shop_item_top">
            <img :src="$fnc.getImgUrl(info.banner[item].piclink)" alt />
            <div class="stock_no" v-if="info.banner[item].stock == 0">
              <div>即将到货</div>
            </div>
          </div>
          <div class="shop_item_title">
            <p>{{ info.banner[item].title }}</p>
          </div>
          <div class="shop_item_sub_title" v-if="info.banner[item].sub_title">
            <p>{{ info.banner[item].sub_title }}</p>
          </div>
          <div class="pro_bottom">
            <div class="pro_bottom_price">
              <div class="price_box">
                <span>￥</span>
                <span>{{
                  get_int_dec(info.banner[item].price || 0, "int")
                }}</span>
                <span>{{
                  get_int_dec(info.banner[item].price || 0, "dec")
                }}</span>
                <span v-if="info.banner[item].unit" style="font-size: 24rpx">
                  /{{ info.banner[item].unit }}
                </span>

                <span
                  class="price_market"
                  v-if="info.banner[item].market_price"
                >
                  ￥{{ Number(info.banner[item].market_price) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="new_phone_shop_content" v-else-if="info.style == '1'">
      <oneShop :info="item" v-for="(item, i) in info.banner" :key="i" />
    </div>
    <div class="new_phone_shop_content" v-else-if="info.style == '2'">
      <div
        class="new_phone_shop_item1"
        v-for="(item, i) in info.banner"
        :key="i"
      >
        <div class="shop_item_top">
          <img :src="$fnc.getImgUrl(item.piclink)" alt />
          <div class="stock_no" v-if="item.stock == 0">
            <div>即将到货</div>
          </div>
        </div>
        <div style="padding: 0 10px">
          <div class="shop_item_title">
            <p>{{ item.title }}</p>
          </div>
          <div class="shop_item_sub_title" v-if="item.sub_title">
            <p>{{ item.sub_title }}</p>
          </div>
          <div class="pro_bottom">
            <div class="pro_bottom_price">
              <div class="price_box">
                <span>￥</span>
                <span>{{ get_int_dec(item.price || 0, "int") }}</span>
                <span>{{ get_int_dec(item.price || 0, "dec") }}</span>
                <span v-if="item.unit" style="font-size: 24rpx">
                  /{{ item.unit }}
                </span>
              </div>
              <div class="price_market" v-if="item.market_price > 0">
                市场价:<span> ￥{{ Number(item.market_price) }} </span>
              </div>
            </div>
            <p
              style="
                font-size: 12px;
                font-weight: 500;
                color: #ffffff;
                background-color: #ff3a63;
                border-radius: 10px;
                padding: 4px 15px;
                border-radius: 20px;
              "
            >
              立即购买
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import oneShop from "@/components/currency/page/one-shop.vue";
export default {
  data() {
    return {};
  },
  props: {
    info: {
      type: Object,
      default: () => ({}),
    },
  },
  components: {
    oneShop,
  },
  methods: {
    get_int_dec(num, type) {
      // @type  int-整数部分 ,dec - 小数部分
      num = num + "";
      num = num.toString();
      var decimal = 2;
      decimal = decimal >= 2 && decimal < 6 ? 2 : decimal;
      decimal = decimal == "0" ? 0 : decimal || 2;
      let index = num.indexOf(".");
      if (index !== -1) {
        num = num.substring(0, decimal + index + 1);
      } else {
        num = num.substring(0);
      }
      num = parseFloat(num).toFixed(decimal);
      if (type == "int") {
        return parseInt(num);
      } else if (type == "dec") {
        return "." + num.toString().split(".")[1] || ".00";
      }
    },
    prodcutRandomStock() {
      const currentHour = new Date().getHours(); // 获取当前小时数（0-23）
      let min = 0,
        max = 0;
      if (currentHour >= 0 && currentHour < 7) {
        // 0-7点，库存范围80-100
        min = 80;
        max = 100;
      } else if (currentHour >= 7 && currentHour < 9) {
        // 7-9点，库存范围60-80
        min = 60;
        max = 80;
      } else if (currentHour >= 9 && currentHour < 12) {
        // 9-12点，库存范围20-50
        min = 20;
        max = 50;
      } else {
        // 12点-24点（或0点），库存范围5-20
        // 注意：这里的范围也包括了0点，因为小时数是以24小时制循环的
        min = 5;
        max = 20;
      }
      // 返回指定范围内的随机整数
      return this.random(min, max);
    },
    random(min, max) {
      if (min >= 0 && max > 0 && max >= min) {
        const gab = max - min + 1;
        return Math.floor(Math.random() * gab + min);
      }
      return 0;
    },
    judge(args, flag) {
      //奇偶数判断
      var odd = [];
      var even = [];
      var length = args.length || 0;
      for (var i = 0; i <= length - 1; i++) {
        if (i % 2 == 0) {
          odd.push(i);
        } else {
          even.push(i);
        }
      }
      if (flag == "odd") {
        return odd;
      } else {
        return even;
      }
    },
  },
  filters: {
    toFix(val) {
      return parseFloat(val).toFixed(2);
    },
  },
  created() {},
};
</script>
<style lang="less" scoped>
.new_phone_shop_content {
  width: 94%;
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  padding-top: 10px;
  .new_phone_shop_left,
  .new_phone_shop_right {
    width: 48.5%;
    display: flex;
    flex-flow: column;
    justify-content: flex-start;
    align-items: center;
    .new_phone_shop_item {
      width: 100%;
      border-radius: 5px;
      background-color: white;
      // padding: 10px;
      margin-bottom: 10px;
      overflow: hidden;
      > div {
        padding: 0 5px;
      }
      .shop_item_top {
        width: 100%;
        position: relative;
        padding: 0;
        img {
          width: 100%;
        }
      }
    }
  }

  .stock_no {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: center;
    align-items: center;

    > div {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 30px;
      padding: 0 20px;
      border-radius: 20px;
      font-size: 13px;
      background: rgba(0, 0, 0, 0.5);
      color: rgba(255, 255, 255, 0.8);
    }
  }
  .shop_item_title p {
    font-weight: 800;
    font-size: 14px;
    color: #333333;
    line-height: 1.4;
    // text-align: justify;
    // text-justify: inter-character;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
  .shop_item_sub_title {
    font-size: 12px;
    color: #c5a462;
    margin-top: 5px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }
  .shop_item_label {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    margin-top: 5px;

    /deep/span {
      line-height: 15px;
      padding: 2px 3px;
      border-radius: 5px;
      font-size: 10px;
    }

    /deep/span:first-child {
      border: 1px solid #e80000;
      color: #e80000;
    }

    /deep/span:nth-child(2) {
      border: 1px solid #f9c440;
      color: #f9c440;
    }

    /deep/span:nth-child(3) {
      border: 1px solid #50b9e2;
      color: #50b9e2;
    }

    /deep/span:not(:last-child) {
      margin-right: 3px;
    }
  }
}

.pro_percent {
  margin-top: 5px;
  display: flex;
  justify-content: flex-start;
  align-items: center;

  .percent_left {
    width: 90px;
    height: 15px;
    background: #fff3f5;
    border-radius: 8px;
    border: 1px solid #e5aab1;
    font-size: 10px;
    color: #dd2c40;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    line-height: 15px;

    > div {
      position: absolute;
      height: 15px;
      left: 0;
      background-color: #ffd3d8;
      border-radius: 8px;
    }

    > span {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      text-align: center;
    }
  }

  > span {
    font-size: 11px;
    color: #dd2c40;
    margin-left: 5px;
  }
}

.pro_bottom {
  margin-top: 10px;
  padding-bottom: 5px !important;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  .pro_bottom_price {
    .price_box {
      color: #ea4349;
      font-weight: bold;

      > span:nth-of-type(1) {
        font-size: 12px;
      }

      > span:nth-of-type(2) {
        font-size: 19x;
      }

      > span:nth-of-type(3) {
        font-size: 14px;
      }

      > span:nth-of-type(4) {
        font-size: 12px;
      }
    }
  }

  .price_market {
    font-size: 12px;
    font-weight: 500;
    color: #999999;
    text-decoration: line-through;
  }
}

.new_phone_shop_item1 {
  width: 100%;
  border-radius: 5px;
  background-color: white;
  margin-bottom: 10px;
  overflow: hidden;
}
</style>
