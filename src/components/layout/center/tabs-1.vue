<template>
  <div class="tabs-1" :style="pageStyle">
    <div
      v-for="(item, i) in list"
      :key="i"
      :style="i == 0 ? activeStyle : baseStyle"
      :class="i == 0 ? 'active' : 'base'"
    >
      {{ item.l }}

      <p class="line" :style="lineStyle"></p>
    </div>

    <div
      class="empty"
      style="width: 100%; text-align: center"
      v-if="list.length == 0"
    >
      请添加选项列表
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {};
  },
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
    list() {
      if (this.valueObj.list) {
        return this.valueObj.list.v || [];
      }
      return [];
    },
    activeStyle() {
      let obj = {};
      if (this.valueObj.base && this.valueObj.base.s) {
        for (let s of this.valueObj.base.s) {
          if (s == "color" || s == "background" || s == "borderColor") {
            if (this.valueObj.base[s]) {
              obj[s] = this.valueObj.base[s];
            }
          } else {
            if (this.valueObj.base[s]) {
              obj[s] = this.valueObj.base[s] + "px";
            }
          }
        }
      }
      if (this.valueObj.active && this.valueObj.active.s) {
        for (let s of this.valueObj.active.s) {
          if (s == "color" || s == "background" || s == "borderColor") {
            if (this.valueObj.active[s]) {
              obj[s] = this.valueObj.active[s];
            }
          } else {
            if (this.valueObj.active[s]) {
              obj[s] = this.valueObj.active[s] + "px";
            }
          }
        }
      }
      return obj;
    },
    baseStyle() {
      let obj = {};
      if (this.valueObj.base && this.valueObj.base.s) {
        for (let s of this.valueObj.base.s) {
          if (s == "color" || s == "background" || s == "borderColor") {
            if (this.valueObj.base[s]) {
              obj[s] = this.valueObj.base[s];
            }
          } else {
            if (this.valueObj.base[s]) {
              obj[s] = this.valueObj.base[s] + "px";
            }
          }
        }
      }
      return obj;
    },
    lineStyle() {
      let obj = {};
      if (this.valueObj.line && this.valueObj.line.s) {
        for (let s of this.valueObj.line.s) {
          if (s == "marginBottom") {
            obj["bottom"] = (this.valueObj.line[s] || 0) + "px";
          } else if (s == "color" || s == "background" || s == "borderColor") {
            if (this.valueObj.line[s]) {
              obj[s] = this.valueObj.line[s];
            }
          } else {
            if (this.valueObj.line[s]) {
              obj[s] = this.valueObj.line[s] + "px";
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
.tabs-1 {
  width: auto;
  overflow-y: hidden;
  display: -webkit-box;
  user-select: none;
  font-size: 14px;

  &::-webkit-scrollbar {
    display: none;
  }

  > div:not(.empty) {
    width: auto;
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row;
    padding: 0 20px;
    position: relative;
  }

  .base {
    font-size: 14px;
    color: #606266;

    .line {
      display: none;
    }
  }

  .active {
    color: #05c160;
    font-size: 16px;
    font-weight: bold;

    .line {
      display: block;
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      margin: auto;
      width: 20px;
      height: 3px;
      background: #05c160;
    }
  }
}
</style>