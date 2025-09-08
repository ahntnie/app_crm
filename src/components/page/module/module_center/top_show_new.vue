<template>
  <div>
    <div class="new-phone-top-new">
      <el-carousel
        height="260px"
        indicator-position="none"
        v-if="slidesList && slidesList.show == '1' && $route.query.id != 55"
      >
        <el-carousel-item v-for="(item, index) in bannerList" :key="index">
          <img
            style="width: 100%"
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
          />
        </el-carousel-item>
      </el-carousel>

      <div class="new-phone-top-con" v-if="$route.query.id != 50" :style="{'position': $route.query.id != 55 ? 'absolute':'relative'}">
        <div
          style="
            height: 40px;
            display: flex;
            justify-content: flex-start;
            align-items: center;
          "
        >
          <img
            style="height: 25px"
            :src="$fnc.getImgUrl(pageObj.index_logo)"
            v-if="pageObj.tuanzhang == 0"
          />
          <div class="fx" v-else>
            <i
              class="el-icon-location-outline"
              style="font-size: 22px; color: #ffffff"
            ></i>
            <p style="color: #ffffff; margin-left: 5px">暂无定位</p>
          </div>

          <div
            v-if="headericon && headericon.show == 1"
            style="margin-left: auto"
          >
            <img
              style="width: 20px; height: 20px; margin-left: 10px"
              :src="leftIcon.piclink"
              v-if="leftIcon.piclink"
            />
            <img
              style="width: 20px; height: 20px; margin-left: 10px"
              :src="rightIcon.piclink"
              v-if="rightIcon.piclink"
            />
          </div>
        </div>

        <div class="new-phone-top-search-middle" style="width: 100%" v-if="$route.query.id != 55">
          <img
            src="https://inexkh.oss-cn-shenzhen.aliyuncs.com/uni/1240made/index_search_icon.png"
          />
          <span></span>
          <p class="modle_top_search_text">{{pageObj.introduction || '输入您想搜索的关键词'}}</p>
          <!-- <input v-model="title" readonly disabled placeholder-class="input_placeholder" type="text" placeholder="输入您想搜索的关键词" confirm-type="search" /> -->
          <div class="module_top_searchbtn">搜索</div>
        </div>
        <div class="new-phone-top-search-middle" style="width: 100%;border: 2px solid #B67233;border-radius: 16px;" v-else>
          <img
            :src="require('/src/assets/img/Manage_search.png')"
          />
          <span></span>
          <p class="modle_top_search_text">{{pageObj.introduction || '输入您想搜索的关键词'}}</p>
          <!-- <input v-model="title" readonly disabled placeholder-class="input_placeholder" type="text" placeholder="输入您想搜索的关键词" confirm-type="search" /> -->
          <div class="module_top_searchbtn" style="background: linear-gradient( 225deg, #DA8C44 0%, #B67233 100%);">搜索</div>
        </div>

        <el-carousel
          indicator-position="none"
          :autoplay="true"
          height="150px"
          style="margin-top: 8px"
          v-if="slidesList && slidesList.show == '1' && $route.query.id != 55"
        >
          <el-carousel-item
            v-for="(item, index) in innerBannerList"
            :key="index"
          >
            <img
              style="width: 100%"
              :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            />
          </el-carousel-item>
        </el-carousel>
        <el-carousel
          indicator-position="none"
          :autoplay="true"
          height="150px"
          style="margin-top: 8px"
          v-if="slidesList && slidesList.show == '1' && $route.query.id == 55"
        >
        <!-- innerBannerList -->
          <el-carousel-item
            v-for="(item, index) in bannerList"
            :key="index"
          >
            <img
              style="width: 100%"
              :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            />
          </el-carousel-item>
        </el-carousel>
      </div>
    </div>
    <div class="new-phone-top-imags">
      <img
        :src="
          pageObj.background || require('../../../../assets/img/index_kf.png')
        "
        v-if="isShowKf == 1"
      />
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {};
  },
  computed: {
    ...mapState({
      pageObj: (state) => state.modulePage.moduledata,
      slidesList: (state) => state.modulePage.data.slides,
      headericon: (state) => state.modulePage.data.headericon,
    }),
    isShowKf() {
      if (this.pageObj.is_search == "1") {
        return true;
      } else {
        return false;
      }
    },
    leftIcon() {
      try {
        if (this.headericon.banner[0]) {
          return this.headericon.banner[0];
        } else {
          return {};
        }
      } catch {
        return {};
      }
    },
    rightIcon() {
      try {
        if (this.headericon.banner[1]) {
          return this.headericon.banner[1];
        } else {
          return {};
        }
      } catch {
        return {};
      }
    },

    bannerList() {
      if (this.slidesList && this.slidesList.style == 1) {
        //有背景样式
        return [{ piclink: this.slidesList.other }];
      } else {
        return this.slidesList.banner || [];
      }
    },
    innerBannerList() {
      if (this.slidesList && this.slidesList.style == 1) {
        return this.slidesList.banner || [];
      } else {
        return [];
      }
    },
  },
  created() {},
  mounted() {},
  methods: {},
};
</script>

<style scoped lang="less">
.new-phone-top-new {
  width: 100%;
  position: relative;

  /deep/.el-carousel__arrow--right,
  /deep/.el-carousel__arrow--left {
    display: none;
  }

  .new-phone-top-con {
    width: 100%;
    height: 100%;
    // position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 10;
    padding: 0 13px;
  }

  .new-phone-top-search-middle {
    display: flex;
    flex-wrap: nowrap;
    justify-content: flex-start;
    align-items: center;
    height: 35px;
    background-color: #fff;
    border-radius: 25px;
    border: 1px solid #f3f3f3;
    padding: 5px 3.5px 5px 15px;

    > img {
      width: 15px;
      height: 15px;
      object-fit: cover;
    }

    > span {
      width: 1px;
      height: 15px;
      background-color: #d8d8d8;
      margin: 0 10px;
    }

    > p {
      flex: 1;
      font-size: 14px;
      color: #d7d7d7;
    }

    > div {
      width: 50px;
      height: 27px;
      border-radius: 25px;
      color: #fff;
      font-size: 13px;
      margin-left: auto;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #13ce66;
    }
  }
}

.new-phone-top-imags {
  width: 100%;
  // position: absolute;
  // bottom: -40px;
  // left: 0;
  margin-top: -30px;
  position: relative;
  z-index: 9;

  > img {
    width: 100%;
  }
}
</style>
