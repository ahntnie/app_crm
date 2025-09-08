<template>
  <div class="banner-2" :style="pageStyle">
    <div v-if="lbgPic" :style="picStyle" class="banner-2-l">
      <img
        :src="$fnc.getImgUrl(lbgPic + '?' + new Date().getTime())"
        crossOrigin="anonymous"
      />
      <div v-if="leftList && leftList.length > 0">
        <img
          :style="leftStyle"
          :src="$fnc.getImgUrl(ban.p + '?' + new Date().getTime())"
          crossOrigin="anonymous"
          v-for="(ban, b) in leftList"
          :key="b"
        />
      </div>
    </div>
    <div v-else class="tc">请设置背景图</div>
    <div v-if="rbgPic" :style="picStyle" class="banner-2-r">
      <img
        :src="$fnc.getImgUrl(rbgPic + '?' + new Date().getTime())"
        crossOrigin="anonymous"
      />
      <div v-if="rightList && rightList.length > 0">
        <img
          :style="rightStyle"
          :src="$fnc.getImgUrl(ban.p + '?' + new Date().getTime())"
          crossOrigin="anonymous"
          v-for="(ban, b) in rightList"
          :key="b"
        />
      </div>
    </div>
    <div v-else class="tc">请设置背景图</div>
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
    lbgPic() {
      if (this.valueObj.lbg) {
        return this.valueObj.lbg.v || "";
      }
      return "";
    },
    leftList() {
      if (this.valueObj.left) {
        return this.valueObj.left.v || [];
      }
      return [];
    },
    rbgPic() {
      if (this.valueObj.rbg) {
        return this.valueObj.rbg.v || "";
      }
      return "";
    },
    rightList() {
      if (this.valueObj.right) {
        return this.valueObj.right.v || [];
      }
      return [];
    },
    picStyle() {
      let width = 375;
      if (this.styleObj.mlr && this.styleObj.mlr.v) {
        width = width - 2 * this.styleObj.mlr.v - 10;
      }
      return `max-width:${width / 2}px`;
    },
    leftStyle() {
      let obj = {};
      if (this.valueObj.left && this.valueObj.left.s) {
        for (let s of this.valueObj.left.s) {
          if (this.valueObj.left[s]) {
            if (s == "color" || s == "background" || s == "borderColor") {
              obj[s] = this.valueObj.left[s];
            } else {
              obj[s] = `${this.valueObj.left[s]}px`;
            }
          }
        }
      }
      if (!obj.width && this.leftList.length > 0) {
        let width = 375;
        if (this.styleObj.mlr && this.styleObj.mlr.v) {
          width = width - 2 * this.styleObj.mlr.v - 10;
        }
        width = width / 2 - 8 * (this.leftList.length + 1);
        width = width / this.leftList.length;
        obj.maxWidth = width + "px";
      }
      return obj;
    },
    rightStyle() {
      let obj = {};
      if (this.valueObj.right && this.valueObj.right.s) {
        for (let s of this.valueObj.right.s) {
          if (this.valueObj.right[s]) {
            if (s == "color" || s == "background" || s == "borderColor") {
              obj[s] = this.valueObj.right[s];
            } else {
              obj[s] = `${this.valueObj.right[s]}px`;
            }
          }
        }
      }
      if (!obj.width && this.rightList.length > 0) {
        let width = 375;
        if (this.styleObj.mlr && this.styleObj.mlr.v) {
          width = width - 2 * this.styleObj.mlr.v - 10;
        }
        width = width / 2 - 8 * (this.rightList.length + 1);
        width = width / this.rightList.length;
        obj.maxWidth = width + "px";
      }
      return obj;
    },
  },
};
</script>


<style lang="less" scoped>
.banner-2 {
  width: auto;
  height: auto;
  position: relative;
  z-index: 10;
  display: flex;
  justify-content: space-between;
  align-items: center;

  .banner-2-l,
  .banner-2-r {
    position: relative;

    > div {
      width: 100%;
      position: absolute;
      bottom: 10px;
      left: 0;
      right: 0;
      margin: auto;
      display: flex;
      justify-content: space-evenly;
      align-items: flex-end;
      overflow: hidden;
    }
  }
}
</style>