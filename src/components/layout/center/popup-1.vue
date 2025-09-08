<template>
  <div class="popup-1" v-if="index == nowIndex">
    <div class="index_pay_con" :style="pageStyle">
      <img
        :src="$fnc.getImgUrl(piclink)"
        :style="styleItemObj.pic"
        v-if="showObj.pic == 1"
      />
      <div class="index_pay_tit" :style="styleItemObj.title">{{ title }}</div>
      <div
        class="index_pay_desc"
        :style="styleItemObj.sub_title"
        v-if="showObj.sub_title == 1"
      >
        {{ sub_title }}
      </div>
      <div class="index_pay_btn">
        <div
          class="closebtn"
          v-if="showObj.closebtn == 1"
          :style="styleItemObj.closebtn"
        >
          {{ closebtn }}
        </div>
        <div class="rightbtn" :style="styleItemObj.rightbtn">
          {{ rightbtn }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  props: {
    index: {
      type: Number,
      default: -1,
    },
  },
  computed: {
    ...mapState({
      infoList: (state) => state.layout.infoList,
      active: (state) => state.layout.active,
      nowIndex: (state) => state.layout.nowIndex,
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
        if (this.styleObj.bg.c == 4 && this.styleObj.bg.v1 != "") {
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
    showObj() {
      let obj = {};
      if (this.valueObj) {
        for (let i in this.valueObj) {
          obj[i] = this.valueObj[i].w || "1";
        }
      }
      return obj;
    },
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
    title() {
      if (this.valueObj.title) {
        return this.valueObj.title.v || "这里是标题";
      }
      return "这里是标题";
    },
    sub_title() {
      if (this.valueObj.sub_title) {
        return this.valueObj.sub_title.v || "这里是副标题";
      }
      return "这里是副标题";
    },
    closebtn() {
      if (this.valueObj.closebtn) {
        return this.valueObj.closebtn.v || "我再看看";
      }
      return "我再看看";
    },
    rightbtn() {
      if (this.valueObj.rightbtn) {
        return this.valueObj.rightbtn.v || "立即确认";
      }
      return "立即确认";
    },
    piclink() {
      if (this.valueObj.pic && this.valueObj.pic.v) {
        return this.valueObj.pic.v;
      }
      return "https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/page/index_pay_top.png";
    },
  },
};
</script>

<style lang="less" scoped>
.popup-1 {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 99;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 200px;

  .index_pay_con {
    width: 245px;
    padding: 20px 0;
    background: #ffffff;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    > img {
      width: 100px;
      margin-bottom: 20px;
    }

    .index_pay_tit {
      margin-bottom: 10px;
      font-size: 17px;
      font-weight: bold;
      color: #333333;
    }

    .index_pay_desc {
      margin-bottom: 20px;
      font-size: 13px;
      font-weight: 500;
      color: #999999;
    }

    .index_pay_btn {
      width: 100%;
      display: flex;
      justify-content: space-evenly;
      align-items: center;

      .closebtn {
        width: 80px;
        height: 30px;
        background: #ffffff;
        border-radius: 20px;
        border: 1px solid #ff5b51;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        color: #ff5b51;
      }

      .rightbtn {
        width: 80px;
        height: 30px;
        background: linear-gradient(90deg, #ff5b51 0%, #fd786c 100%);
        border-radius: 20px;
        border: 1px solid transparent;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 14px;
        font-weight: 500;
        color: #ffffff;
      }
    }
  }
}
</style>