<template>
  <div class="notice-1" :style="pageStyle">
    <u-icon :name="icon" :color="iconColor" :size="iconSize" />
    <div class="notice-1-title" :style="styleItemObj.title">
      {{ getTitleCn() }}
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
      dataList: [],
      emptyList: [
        {
          title: "这里是公告文字1...",
        },
        {
          title: "这里是公告文字2...",
        },
      ],
    };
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
    //图标
    icon() {
      if (this.valueObj.icon) {
        return this.valueObj.icon.v || "volume-fill";
      }
      return "volume-fill";
    },
    iconColor() {
      if (this.valueObj.icon) {
        return this.valueObj.icon.color || "#05C160";
      }
      return "#05C160";
    },
    iconSize() {
      if (this.valueObj.icon && this.valueObj.icon.fontSize > 0) {
        return this.valueObj.icon.fontSize;
      }
      return 20;
    },
  },
  mounted() {
    this.getAction();
  },
  methods: {
    getTitleCn() {
      let val = "这里是公告文字...";
      if (this.dataList[0]) {
        val = this.dataList[0]["title"];
        if (this.valueObj && this.valueObj.title && this.valueObj.title.v) {
          val = this.dataList[0][this.valueObj.title.v];
        }
      }
      return val;
    },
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
                this.dataList = arr;
              } else {
                this.dataList = this.emptyList;
              }
            } else {
              this.dataList = this.emptyList;
            }
          });
      } else {
        this.dataList = this.emptyList;
      }
    },
  },
};
</script>

<style lang="less" scoped>
.notice-1 {
  width: auto;
  position: relative;
  z-index: 10;
  padding: 5px 12px;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  .notice-1-title {
    font-size: 12px;
    padding-left: 5px;
  }
}
</style>