<template>
  <div class="banner-1" :style="pageStyle">
    <div v-if="bgPic" class="banner-1-bg">
      <img
        :src="$fnc.getImgUrl(bgPic + '?' + new Date().getTime())"
        crossOrigin="anonymous"
      />
      <div v-if="bannerList && bannerList.length > 0">
        <img
          :style="bannerStyle"
          :src="$fnc.getImgUrl(ban.p + '?' + new Date().getTime())"
          crossOrigin="anonymous"
          v-for="(ban, b) in bannerList"
          :key="b"
        />
      </div>
    </div>
    <div v-else class="tc">请设置主图</div>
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
        } else if (this.styleObj.bg.c == 3) {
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
    bgPic() {
      if (this.valueObj.bg) {
        return this.valueObj.bg.v || "";
      }
      return "";
    },
    bannerList() {
      if (this.valueObj.banner) {
        return this.valueObj.banner.v || [];
      }
      return [];
    },
    bannerStyle() {
      let obj = {};
      let width = 375;
      if (this.valueObj.banner && this.valueObj.banner.s) {
        for (let s of this.valueObj.banner.s) {
          if (this.valueObj.banner[s]) {
            if (s == "color" || s == "background" || s == "borderColor") {
              obj[s] = this.valueObj.banner[s];
            } else {
              obj[s] = `${this.valueObj.banner[s]}px`;
            }
          }
        }
      }

      if (this.styleObj.mlr && this.styleObj.mlr.v) {
        width = width - 2 * this.styleObj.mlr.v - 20;
      }

      if (!obj.width && this.bannerList.length > 0) {
        obj.width =
          parseInt(
            (width - 8 * (this.bannerList.length - 1)) / this.bannerList.length
          ) + "px";
      }
      return obj;
    },
  },
};
</script>


<style lang="less" scoped>
.banner-1 {
  width: auto;
  height: auto;
  position: relative;
  z-index: 10;

  .banner-1-bg {
    position: relative;

    > img {
      width: 100%;
    }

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