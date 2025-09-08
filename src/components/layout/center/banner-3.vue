<template>
  <div class="banner-3" :style="pageStyle">
    <div v-for="(item, i) in picList" :key="i">
      <img
        :style="bannerStyle"
        :src="$fnc.getImgUrl(item.p + '?' + new Date().getTime())"
        crossOrigin="anonymous"
      />
    </div>
    <div v-if="picList.length == 0">请设置广告图</div>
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
    picList() {
      if (this.valueObj.pic) {
        return this.valueObj.pic.v || [];
      }
      return [];
    },
    bannerStyle() {
      let obj = {};
      if (this.valueObj.pic && this.valueObj.pic.s) {
        for (let s of this.valueObj.pic.s) {
          if (this.valueObj.pic[s]) {
            if (s == "color" || s == "background" || s == "borderColor") {
              obj[s] = this.valueObj.pic[s];
            } else {
              obj[s] = `${this.valueObj.pic[s]}px`;
            }
          }
        }
      }
      return obj;
    },
  },
};
</script>


<style lang="less" scoped>
.banner-3 {
  width: auto;
  height: auto;
  position: relative;
  z-index: 10;

  > div {
    display: flex;
    align-items: center;
    justify-content: center;

    &:last-child {
      > img {
        margin-bottom: 0 !important;
      }
    }

    > img {
      width: 100%;
    }
  }
}
</style>