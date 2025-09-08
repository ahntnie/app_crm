<template>
  <div class="goods-2" :style="pageStyle">
    <div class="new_phone_shop_content">
      <div class="new_phone_shop_left">
        <div
          class="new_phone_shop_item"
          v-for="(item, i) in judge(goodsList, 'odd')"
          :key="i"
        >
          <div class="shop_item_top">
            <img
              :src="$fnc.getImgUrl(goodsList[item].piclink)"
              crossOrigin="anonymous"
            />
            <div
              class="stock_no"
              v-if="goodsList[item].stock == 0 && showObj.stock == 1"
            >
              <div>即将到货</div>
            </div>
          </div>
          <div class="shop_item_title" :style="styleItemObj.title">
            <p>{{ goodsList[item].title }}</p>
          </div>
          <div
            class="shop_item_sub_title"
            :style="styleItemObj.sub_title"
            v-if="showObj.sub_title == 1 && goodsList[item].sub_title"
          >
            <p>{{ goodsList[item].sub_title }}</p>
          </div>
          <div
            class="shop_item_label"
            v-if="goodsList[item].label && showObj.label == 1"
          >
            <p v-html="goodsList[item].label"></p>
          </div>

          <div v-if="showObj.random == 1" class="pro_percent">
            <div class="percent_left">
              <div
                class=""
                :style="{ width: prodcutRandomStock() + '%' }"
              ></div>
              <span>仅剩 {{ prodcutRandomStock() }}%</span>
            </div>
          </div>

          <div class="pro_bottom">
            <div class="pro_bottom_price">
              <div class="price_box" :style="styleItemObj.price">
                <span>￥</span>
                <span>{{
                  get_int_dec(goodsList[item].price || 0, "int")
                }}</span>
                <span>{{
                  get_int_dec(goodsList[item].price || 0, "dec")
                }}</span>
                <span
                  v-if="goodsList[item].unit && showObj.unit == 1"
                  :style="styleItemObj.unit"
                >
                  /{{ goodsList[item].unit }}
                </span>
              </div>
              <div
                class="price_market"
                :style="styleItemObj.market_price"
                v-if="
                  goodsList[item].market_price > 0 && showObj.market_price == 1
                "
              >
                市场价:<span>
                  ￥{{ Number(goodsList[item].market_price) }}
                </span>
              </div>
            </div>
            <div
              style="
                display: flex;
                justify-content: center;
                align-items: center;
              "
            >
              <u-icon :name="icon" :color="iconColor" :size="iconSize" />
            </div>
          </div>
        </div>
      </div>
      <div class="new_phone_shop_right">
        <div
          class="new_phone_shop_item"
          v-for="(item, i) in judge(goodsList)"
          :key="i"
        >
          <div class="shop_item_top">
            <img
              :src="$fnc.getImgUrl(goodsList[item].piclink)"
              crossOrigin="anonymous"
            />
            <div
              class="stock_no"
              v-if="goodsList[item].stock == 0 && showObj.stock == 1"
            >
              <div>即将到货</div>
            </div>
          </div>
          <div class="shop_item_title" :style="styleItemObj.title">
            <p>{{ goodsList[item].title }}</p>
          </div>
          <div
            class="shop_item_sub_title"
            :style="styleItemObj.sub_title"
            v-if="showObj.sub_title == 1 && goodsList[item].sub_title"
          >
            <p>{{ goodsList[item].sub_title }}</p>
          </div>
          <div
            class="shop_item_label"
            v-if="goodsList[item].label && showObj.label == 1"
          >
            <p v-html="goodsList[item].label"></p>
          </div>

          <div v-if="showObj.random == 1" class="pro_percent">
            <div class="percent_left">
              <div
                class=""
                :style="{ width: prodcutRandomStock() + '%' }"
              ></div>
              <span>仅剩 {{ prodcutRandomStock() }}%</span>
            </div>
          </div>

          <div class="pro_bottom">
            <div class="pro_bottom_price">
              <div class="price_box" :style="styleItemObj.price">
                <span>￥</span>
                <span>{{
                  get_int_dec(goodsList[item].price || 0, "int")
                }}</span>
                <span>{{
                  get_int_dec(goodsList[item].price || 0, "dec")
                }}</span>
                <span
                  v-if="goodsList[item].unit && showObj.unit == 1"
                  :style="styleItemObj.unit"
                >
                  /{{ goodsList[item].unit }}
                </span>
              </div>
              <div
                class="price_market"
                :style="styleItemObj.market_price"
                v-if="
                  goodsList[item].market_price > 0 && showObj.market_price == 1
                "
              >
                市场价:<span>
                  ￥{{ Number(goodsList[item].market_price) }}
                </span>
              </div>
            </div>
            <div
              style="
                display: flex;
                justify-content: center;
                align-items: center;
              "
            >
              <u-icon :name="icon" :color="iconColor" :size="iconSize" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import axios from "@/assets/js/request/mobile";
import qs from "qs"; // 根据需求是否导入qs模块
export default {
  data() {
    return {
      goodsList: [],
      emptyList: [
        {
          piclink: require("@/assets/img/homeModule/goods_col2.png"),
          title: "这里是标题",
          sub_title: "这里是副标题",
          price: 20,
          sale: "1.6w",
          market_price: 25,
          label: "<span>满减券</span>",
          stock: 0,
        },
        {
          piclink: require("@/assets/img/homeModule/goods_col2.png"),
          title: "这里是标题",
          sub_title: "",
          price: 20,
          market_price: 25,
          sale: "1.6w",
          stock: 2,
          unit: "个",
        },
      ],
    };
  },
  components: {},
  props: {
    index: {
      type: Number,
      default: -1,
    },
  },
  computed: {
    ...mapState({
      infoList: (state) => state.layout.infoList,
      actionInfo: (state) => state.layout.actionInfo,
      pageObj: (state) => state.layout.moduleData,
    }),
    infoObj() {
      if (this.index >= 0) {
        return this.infoList[this.index];
      } else {
        return {};
      }
    },
    valueObj() {
      if (this.infoObj.value) {
        return this.infoObj.value.reduce((acc, item) => {
          acc[item.d] = item; // 使用id作为键
          return acc;
        }, {});
      }
      return [];
    },
    styleObj() {
      if (this.infoObj.style) {
        return this.infoObj.style.reduce((acc, item) => {
          acc[item.d] = item; // 使用id作为键
          return acc;
        }, {});
      }
      return [];
    },
    pageStyle() {
      let obj = {};
      if (this.styleObj.bg) {
        if (this.styleObj.bg.c == 4 && this.styleObj.bg.v1 != '') {
          obj["background"] = `url(${this.$fnc.getImgUrl(
            this.styleObj.bg.v1 + "?" + new Date().getTime()
          )}) ${
            this.styleObj.bg.v || this.styleObj.bg.m || ""
          } no-repeat center top/100% 100%`;
        } else if (this.styleObj.bg.c == 3 && this.styleObj.bg.v != "") {
          obj["background"] = `url(${this.$fnc.getImgUrl(
            this.styleObj.bg.v + "?" + new Date().getTime()
          )}) no-repeat center top/100% 100%`;
        } else {
          obj["background"] =
            this.styleObj.bg.v || this.styleObj.bg.m || "transparent";
        }
      }
      if (this.styleObj.mt && this.styleObj.mt.v) {
        obj["margin-top"] = this.styleObj.mt.v + "px";
      }
      if (this.styleObj.mb && this.styleObj.mb.v) {
        obj["margin-bottom"] = this.styleObj.mb.v + "px";
      }
      if (this.styleObj.mlr && this.styleObj.mlr.v) {
        obj["margin-left"] = this.styleObj.mlr.v + "px";
        obj["margin-right"] = this.styleObj.mlr.v + "px";
      }
      if (this.styleObj.br && this.styleObj.br.v) {
        obj["border-radius"] = this.styleObj.br.v + "px";
      }
      return obj;
    },
    //是否显示
    showObj() {
      let obj = {};
      if (this.valueObj) {
        for (let i in this.valueObj) {
          obj[i] = this.valueObj[i].w || "1";
        }
      }
      return obj;
    },
    //自定义样式
    styleItemObj() {
      let obj = {};
      if (this.valueObj) {
        for (let i in this.valueObj) {
          if (!obj[i]) {
            obj[i] = {};
          }
          if (this.valueObj[i].s) {
            for (let s of this.valueObj[i].s) {
              if (this.valueObj[i][s]) {
                if (s == "color" || s == "background" || s == "borderColor") {
                  obj[i][s] = this.valueObj[i][s];
                } else {
                  obj[i][s] = this.valueObj[i][s] + "px";
                }
              }
            }
          }
        }
      }
      return obj;
    },
    icon() {
      if (this.valueObj.btn) {
        return this.valueObj.btn.v || "plus-circle-fill";
      }
      return "plus-circle-fill";
    },
    iconColor() {
      if (this.valueObj.btn) {
        return this.valueObj.btn.color || "#05C160";
      }
      return "#05C160";
    },
    iconSize() {
      if (this.valueObj.btn && this.valueObj.btn.fontSize > 0) {
        return this.valueObj.btn.fontSize;
      }
      return 20;
    },
  },
  mounted() {
    this.getAction();
  },
  methods: {
    getAction() {
      if (this.infoObj.action != "" && this.infoObj.action != "-1") {
        let params = {};
        if (this.infoObj.parameter) {
          let queryObj = {};
          if (this.pageObj.url != "") {
            let queryObj1 = this.pageObj.url.split("&");
            for (let i of queryObj1) {
              let queryObj2 = i.split("=");
              queryObj[queryObj2[0]] = queryObj2[1];
            }
          }
          let parArr = []; //&
          let parArr1 = []; //=
          this.infoObj.parameter.forEach((par) => {
            //t 0固定参数1Get参数2页面参数返回 v 值
            if (par.t == 0) {
              parArr = par.v.split("&");
              for (let i of parArr) {
                parArr1 = i.split("=");
                params[parArr1[0]] = parArr1[1];
              }
            } else if (par.t == 2) {
              if (this.actionInfo && this.actionInfo[par.v]) {
                params[par.v] = this.actionInfo[par.v] || "";
              }
            } else {
              params[par.v] = queryObj[par.v] || "";
            }
          });
        }
        axios
          .post(`/api${this.infoObj.action}`, qs.stringify(params))
          .then((res) => {
            if (res.data.code == 200) {
              let arr = [];
              if (res.data.result.data) {
                arr = res.data.result.data;
              } else {
                arr = res.data.result;
              }
              if (arr.length > 0) {
                this.goodsList = arr;
              } else {
                this.goodsList = this.emptyList;
              }
            } else {
              this.goodsList = this.emptyList;
            }
          });
      } else {
        this.goodsList = this.emptyList;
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
};
</script>
<style lang="less" scoped>
.new_phone_shop_content {
  width: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  text-align: left;
  .new_phone_shop_left,
  .new_phone_shop_right {
    width: 48.5%;
    display: flex;
    flex-flow: column;
    justify-content: flex-start;
    align-items: center;

    > div:last-of-type {
      margin-bottom: 0;
    }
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
        display: flex;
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
  .shop_item_title {
    padding-top: 8px !important;
    font-weight: 800;
    font-size: 14px;
    color: #333333;
    line-height: 1.4;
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
  margin-top: 10px;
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
    color: #999999;

    > span {
      text-decoration: line-through;
    }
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
