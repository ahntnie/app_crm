<template>
  <div
    class="pendant-ispay"
    :style="pageStyle"
    :class="{
      activeBorder: nowIndex == index,
    }"
  >
    <img :src="$fnc.getImgUrl(piclink)" :style="styleItemObj.pic" />

    <div class="info_right_box" v-show="nowIndex == index">
      <i
        class="el-icon-close"
        style="background-color: #ff1f2c"
        @click.stop="$emit('delInfo', index, infoObj.id)"
      ></i>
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
      if (this.styleObj.mt) {
        obj["top"] = (this.styleObj.mt.v || 0) + "px";
      }
      if (this.styleObj.mb && this.styleObj.mb.v) {
        obj["bottom"] = this.styleObj.mb.v + "px";
      }
      if (this.styleObj.mlr) {
        obj["right"] = (this.styleObj.mlr.v || 0) + "px";
      }
      if (this.styleObj.br && this.styleObj.br.v) {
        obj["border-radius"] = this.styleObj.br.v + "px";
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
    piclink() {
      if (this.valueObj.pic && this.valueObj.pic.v) {
        return this.valueObj.pic.v;
      }
      return "https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/page/index_pay_icon.png";
    },
  },
};
</script>

<style lang="less" scoped>
.pendant-ispay {
  position: absolute;
  z-index: 10;

  > img {
    width: 62px;
    animation: xing 5s ease-in-out infinite alternate;
  }

  @keyframes xing {
    0% {
      transform: scale(1);
    }

    25% {
      transform: scale(1.2);
    }

    50% {
      transform: scale(1);
    }

    75% {
      transform: scale(1.2);
    }
  }
}
</style>