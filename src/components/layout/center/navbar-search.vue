<template>
  <div class="navbar-search" :style="pageStyle">
    <div class="navbar-search_one">
      <u-icon :name="leftIcon" :color="leftIconColor" size="20" />
      <span :style="{ color: centerTitleColor }">{{ centerTitle }}</span>
    </div>
    <div class="navbar-search_tow" :style="{ background: searchBackground }">
      <u-icon name="search" size="20" color="#BCBCBC" />
      <p>{{ searchTitle }}</p>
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
    leftIcon() {
      if (this.valueObj.left) {
        return this.valueObj.left.v || "arrow-left";
      }
      return "arrow-left";
    },
    leftIconColor() {
      if (this.valueObj.left) {
        return this.valueObj.left.color || "#333";
      }
      return "#333";
    },
    centerTitle() {
      if (this.valueObj.head) {
        return this.valueObj.head.v || "这里是标题";
      }
      return "这里是标题";
    },
    centerTitleColor() {
      if (this.valueObj.head) {
        return this.valueObj.head.color || "#333";
      }
      return "#333";
    },
    searchTitle() {
      if (this.valueObj.search) {
        return this.valueObj.search.v || "请输入关键词";
      }
      return "请输入关键词";
    },
    searchBackground() {
      if (this.valueObj.search) {
        return this.valueObj.search.background || "#f0f0f0";
      }
      return "#f0f0f0";
    },
  },
};
</script>

<style lang="less" scoped>
.navbar-search {
  width: auto;
  padding-bottom: 10px;

  .navbar-search_one {
    width: 100%;
    position: relative;
    padding: 0 8px;
    height: 44px;
    line-height: 1;
    display: flex;
    justify-content: flex-start;
    align-items: center;

    > span {
      display: inline-table;
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      bottom: 0;
      margin: auto;
      font-weight: 500;
      font-size: 16px;
      color: #333333;
    }
  }

  .navbar-search_tow {
    width: 94%;
    height: 35px;
    line-height: 1;
    padding: 0 10px;
    margin: 0 auto;
    background: #f0f0f0;
    border-radius: 100px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    > p {
      padding-left: 5px;
      font-weight: 500;
      font-size: 12px;
      color: #bcbcbc;
    }
  }
}
</style>