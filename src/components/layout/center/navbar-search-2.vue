<template>
  <div style="position: relative;">
    <div class="navbar-logo-search" :style="pageStyle">
      <div
        class="navbar-logo-search-logo"
        v-if="
          (logoPiclink && showObj.logo == 1) ||
          (logoTitle && showObj.logo_title == 1) ||
          (icon1 && showObj.icon1 == 1) ||
          (icon2 && showObj.icon2 == 1)
        "
      >
        <div>
          <img
            :src="$fnc.getImgUrl(logoPiclink + '?' + new Date().getTime())"
            :style="styleItemObj.logo"
            crossOrigin="anonymous"
            v-if="logoPiclink && showObj.logo == 1"
          />
          <img
            src="@/assets/img/homeModule/goods_col2.png"
            :style="styleItemObj.logo"
            crossOrigin="anonymous"
            v-else-if="showObj.logo == 1"
          />
          <span
            :style="styleItemObj.logo_title"
            v-if="logoTitle && showObj.logo_title == 1"
            >{{ logoTitle }}</span
          >
        </div>

        <div>
          <u-icon
            :name="icon1"
            :color="icon1Color"
            :size="icon1Size"
            v-if="icon1 && showObj.icon1 == 1"
          />
          <u-icon
            :name="icon2"
            :color="icon2Color"
            :size="icon2Size"
            v-if="icon2 && showObj.icon2 == 1"
            style="margin-left: 5px"
          />
        </div>
      </div>
      <div v-else style="height: 10px"></div>

      <div class="navbar-logo-search-1" :style="styleItemObj.search">
        <img
          src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/1240made/index_search_icon.png"
        />
        <div class="line"></div>
        <p>{{ searchTitle }}</p>
        <div
          class="btns"
          :style="styleItemObj.search_btn"
          v-if="showObj.search_btn == 1"
        >
          {{ searchbtn }}
        </div>
      </div>
    </div>

    <el-carousel
      :height="carouselHeight"
      indicator-position="none"
      v-if="carouselList && showObj.carousel == 1"
    >
      <el-carousel-item v-for="(item, index) in carouselList" :key="index">
        <div class="lay-navbar-search-swiper_item">
          <img
            :src="$fnc.getImgUrl(item.p + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </el-carousel-item>
    </el-carousel>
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
    //logo图片
    logoPiclink() {
      if (this.valueObj.logo) {
        return this.valueObj.logo.v || "";
      }
      return "";
    },
    //logo文字
    logoTitle() {
      if (this.valueObj.logo_title) {
        return this.valueObj.logo_title.v || "";
      }
      return "";
    },
    //搜索
    searchTitle() {
      if (this.valueObj.search) {
        return this.valueObj.search.v || "输入您想搜索的关键词";
      }
      return "输入您想搜索的关键词";
    },
    searchbtn() {
      if (this.valueObj.search_btn) {
        return this.valueObj.search_btn.v || "搜索";
      }
      return "搜索";
    },
    //轮播
    carouselList() {
      if (this.valueObj.carousel) {
        return this.valueObj.carousel.v || [];
      }
      return [];
    },
    carouselHeight() {
      if (this.valueObj.carousel && this.valueObj.carousel.height > 0) {
        return this.valueObj.carousel.height + "px";
      }
      return "220px";
    },
    //图标1
    icon1() {
      if (this.valueObj.icon1) {
        return this.valueObj.icon1.v || "";
      }
      return "";
    },
    icon1Color() {
      if (this.valueObj.icon1) {
        return this.valueObj.icon1.color || "#222";
      }
      return "#222";
    },
    icon1Size() {
      if (this.valueObj.icon1 && this.valueObj.icon1.fontSize > 0) {
        return this.valueObj.icon1.fontSize;
      }
      return 22;
    },
    //图标2
    icon2() {
      if (this.valueObj.icon2) {
        return this.valueObj.icon2.v || "";
      }
      return "";
    },
    icon2Color() {
      if (this.valueObj.icon2) {
        return this.valueObj.icon2.color || "#222";
      }
      return "#222";
    },
    icon2Size() {
      if (this.valueObj.icon2 && this.valueObj.icon2.fontSize > 0) {
        return this.valueObj.icon2.fontSize;
      }
      return 22;
    },
  },
};
</script>

<style lang="less" scoped>
.navbar-logo-search {
  width: auto;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  margin: auto;
  z-index: 10;

  .navbar-logo-search-logo {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px;

    > div:nth-of-type(1) {
      padding: 10px 0;
      display: flex;
      justify-content: flex-start;
      align-items: center;

      > span {
        font-weight: 800;
        font-size: 15px;
        line-height: 1;
      }

      > img {
        height: 30px;
        margin-right: 4px;
        vertical-align: middle;
        border-radius: 50%;
      }
    }

    > div:nth-of-type(2) {
      padding: 10px 0;
      display: flex;
      justify-content: flex-start;
      align-items: center;
    }
  }

  .navbar-logo-search-1 {
    width: 94%;
    height: 34px;
    line-height: 1;
    padding: 5px 3px 5px 15px;
    margin: 0 auto;
    background: #fff;
    border-radius: 25px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    border: 1px solid #f3f3f3;
    > p {
      font-weight: 500;
      font-size: 12px;
      color: #bcbcbc;
    }

    > img {
      width: 15px;
      height: 15px;
    }

    .line {
      width: 0.5px;
      height: 15px;
      background-color: #d8d8d8;
      margin: 0 10px;
    }

    .btns {
      width: 50px;
      height: 28px;
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      border-radius: 25px;
      color: #fff;
      font-size: 13px;
      margin-left: auto;
      background: linear-gradient(90deg, #5cd47f, #2db452);
    }
  }
}

.lay-navbar-search-swiper_item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-flow: column;
  justify-content: flex-end;
  align-items: flex-end;
  position: relative;

  > img {
    width: 100%;
    height: auto;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    max-height: none !important;
  }
}
</style>