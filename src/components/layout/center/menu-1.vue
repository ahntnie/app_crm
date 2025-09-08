<template>
  <div class="menu-1" :style="pageStyle">
    <div class="menu-1-body">
      <div class="menu-1-item" v-for="(item, i) in menuList" :key="i">
        <img
          :style="picStyle"
          :src="$fnc.getImgUrl(item.p + '?' + new Date().getTime())"
          crossOrigin="anonymous"
        />
        <span :style="titleStyle">{{ item.t }}</span>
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
    //菜单
    menuList() {
      if (this.valueObj.menu) {
        return this.valueObj.menu.v || [];
      }
      return [];
    },
    titleStyle() {
      let str = "";
      if (this.valueObj.menu && this.valueObj.menu.color) {
        str += `color:${this.valueObj.menu.color};`;
      }
      if (this.valueObj.menu && this.valueObj.menu.fontSize) {
        str += `font-size:${this.valueObj.menu.fontSize}px;`;
      }
      return str;
    },
    picStyle() {
      let str = "";
      if (this.valueObj.menu && this.valueObj.menu.borderRadius) {
        str += `border-radius:${this.valueObj.menu.borderRadius}px;`;
      }
      if (this.valueObj.menu && this.valueObj.menu.width) {
        str += `width:${this.valueObj.menu.width}px;`;
      }
      if (this.valueObj.menu && this.valueObj.menu.height) {
        str += `height:${this.valueObj.menu.height}px;`;
      }
      return str;
    },
  },
};
</script>

<style lang="less" scoped>
.menu-1 {
  width: auto;
  height: auto;
  position: relative;
  z-index: 10;
  padding: 0 5px 12px 5px;

  .menu-1-body {
    height: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;

    .menu-1-item {
      width: 20%;
      display: flex;
      flex-flow: column;
      justify-content: center;
      align-items: center;
      padding-top: 12px;
      cursor: pointer;
      position: relative;

      > img {
        width: 55px;
        height: 55px;
      }
      > span {
        font-size: 12px;
        color: #333333;
        padding-top: 5px;
        line-height: 1.3;
        white-space: nowrap;
      }
    }
  }
}
</style>