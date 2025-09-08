<template>
  <div class="new_phone_part border-box">
    <div
      class="new_phone_part_body"
      :style="{
        paddingTop: info.title ? '0' : '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
      }"
    >
      <div
        class="new_phone_title"
        v-show="info.title"
        :style="{
          paddingLeft: '0',
        }"
      >
        <p>
          {{ info.title }}
        </p>
        <p v-if="info.title_en">
          {{ info.title_en }} <i class="el-icon-arrow-right"></i>
        </p>
      </div>
      <div class="new_phone_part_content" v-if="info.style == 0">
        <div
          class="new_phone_part_one_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>
      <div class="new_phone_part_content" v-else-if="info.style == 1">
        <div
          class="new_phone_part_two_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>
      <div class="new_phone_part_content" v-else-if="info.style == 2">
        <div
          class="new_phone_part_three_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
            alt
          />
        </div>
      </div>

      <div class="new_phone_part_content" v-else-if="info.style == 3">
        <div
          class="new_phone_part_four_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>
      <div class="new_phone_part_content" v-else-if="info.style == 4">
        <div
          class="new_phone_part_five_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>
      <div class="new_phone_part_content" v-else-if="info.style == 5">
        <div
          class="new_phone_part_six_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>
      <div class="new_phone_part_content" v-else-if="info.style == 6">
        <div
          class="new_phone_part_six1_img"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>

      <div class="new_phone_part_content" v-else-if="info.style == 7">
        <el-carousel
          indicator-position="none"
          style="width: 100%"
          :height="bannerHeight + 'px'"
        >
          <el-carousel-item v-for="(item, i) in info.banner" :key="i">
            <img
              :src="$fnc.getImgUrl(item.piclink)"
              ref="image"
              @load="imageload"
              crossOrigin="anonymous"
            />
          </el-carousel-item>
        </el-carousel>
      </div>

      <div class="new_phone_part_content" v-else-if="info.style == 8">
        <div
          class=""
          :class="['new_phone_part_eight_img']"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>

      <div class="new_phone_part_content" v-else-if="info.style == 9">
        <div
          class=""
          :class="['new_phone_part_nine_img']"
          v-for="(item, i) in info.banner"
          :key="i"
        >
          <img
            :src="$fnc.getImgUrl(item.piclink + '?' + new Date().getTime())"
            crossOrigin="anonymous"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      bannerHeight: "",
    };
  },
  props: {
    index: {
      type: Number,
      default: -1,
    },
    info: {
      type: Object,
      default: () => {},
    },
  },
  components: {},
  methods: {
    getImg(url) {
      if (url == "" || url == undefined) {
        return require("./../../../../assets/img/home/noimg.png");
      }
      if (url.indexOf("blob") >= 0) {
        return url;
      }

      if (url.indexOf("assets") >= 0) {
        return url;
      } else if (url.indexOf("data") >= 0) {
        return url;
      } else if (url.indexOf("api") >= 0 || url.indexOf("http") >= 0) {
        return url;
      } else {
        return "/api/" + url;
      }
    },
    imageload() {
      this.bannerHeight = this.$refs.image[0].height;
    },
  },
};
</script>

<style scoped lang="less">
.new_phone_part {
  width: 100%;
  background-color: transparent;
  margin: 10px 0;
  position: relative;
}
.new_phone_part_body {
  width: 100%;
  margin: 0 auto;
  // background-color: white;
  border-radius: 8px;
  padding: 0 10px;
}

.new_phone_title {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
}
.new_phone_title p:nth-of-type(1) {
  padding: 5px 0;
  font-size: 18px;
  font-weight: bold;
  color: #000000;
}
.new_phone_title p:nth-of-type(2) {
  font-size: 14px;
  color: #949494;
}
.new_phone_part_content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}
.new_phone_part_one_img {
  width: 100%;
  padding-bottom: 10px;
}
.new_phone_part_one_img a {
  display: block;
}
.new_phone_part_one_img img {
  width: 100%;
  border-radius: 8px;
  display: block;
}
.new_phone_part_two_content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}

.new_phone_part_two_img {
  width: 48%;
  padding: 5px 0;
}
.new_phone_part_two_img img {
  width: 100%;
  border-radius: 8px;
}
.new_phone_part_three_content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}
.new_phone_part_three_img {
  width: 32%;
  padding: 5px 0;
}
.new_phone_part_three_img img {
  width: 100%;
  border-radius: 8px;
}
.new_phone_part_six1_img {
  width: 24%;
  padding: 5px 0;
}
.new_phone_part_six1_img img {
  width: 100%;
  border-radius: 8px;
}
.new_phone_part_four_img:nth-of-type(3n + 1),
.new_phone_part_five_img:nth-of-type(3n + 1) {
  width: 100%;
  border-radius: 8px;
  padding: 5px 0;
}

.new_phone_part_four_img:nth-of-type(3n + 2),
.new_phone_part_four_img:nth-of-type(3n + 3) {
  width: 48%;
  border-radius: 8px;
  padding: 5px 0;
}
.new_phone_part_four_img img {
  width: 100%;
  border-radius: 8px;
}
// 1+3
.new_phone_part_five_img:nth-of-type(4n + 1) {
  width: 100%;
  border-radius: 8px;
  padding: 5px 0;
}
.new_phone_part_five_img:nth-of-type(4n + 2),
.new_phone_part_five_img:nth-of-type(4n + 3),
.new_phone_part_five_img:nth-of-type(4n + 4) {
  width: 32%;
  border-radius: 8px;
  padding: 5px 0;
}
.new_phone_part_five_img img {
  width: 100%;
  border-radius: 8px;
  display: block;
}

// 2+3 new_phone_part_six_img

.new_phone_part_six_img:nth-of-type(5n + 1),
.new_phone_part_six_img:nth-of-type(5n + 2) {
  width: 48%;
  border-radius: 8px;
  padding: 5px 0;
}
.new_phone_part_six_img:nth-of-type(5n + 3),
.new_phone_part_six_img:nth-of-type(5n + 4),
.new_phone_part_six_img:nth-of-type(5n + 5) {
  width: 32%;
  border-radius: 8px;
  padding: 5px 0;
}

.new_phone_part_six_img img {
  width: 100%;
  border-radius: 8px;
  display: block;
}

.new_phone_part_five_content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 300px;
}
.new_phone_part_five_left {
  width: 49%;
  height: 100%;
  border-radius: 8px;
}
.new_phone_part_five_left_img {
  width: 100%;
  height: 100%;
  padding: 5px 0;
}
.new_phone_part_five_right {
  width: 49%;
  height: 100%;
  border-radius: 8px;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: center;
}
.new_phone_part_five_right_img {
  width: 100%;
  height: 50%;
  padding: 5px 0;
}
.new_phone_part_five_left_img img,
.new_phone_part_five_right_img img {
  width: 100%;
  height: 100%;
  border-radius: 8px;
}
.el-carousel__container {
  height: 100% !important;
}

img {
  display: inline-block;
  height: auto;
  max-width: 100%;
}

.new_phone_part_four_img1:nth-of-type(3n + 1),
.new_phone_part_four_img1:nth-of-type(3n + 1) {
  width: 100%;
  padding: 0;
}

.new_phone_part_four_img1:nth-of-type(3n + 2),
.new_phone_part_four_img1:nth-of-type(3n + 3) {
  width: 50%;
  padding: 0;
}
.new_phone_part_five_img1:nth-of-type(4n + 1) {
  width: 100%;
  padding: 0;
}
.new_phone_part_five_img1:nth-of-type(4n + 2),
.new_phone_part_five_img1:nth-of-type(4n + 3),
.new_phone_part_five_img1:nth-of-type(4n + 4) {
  width: 33.33%;
  padding: 0;
}
.new_phone_part_six_img1:nth-of-type(5n + 1),
.new_phone_part_six_img1:nth-of-type(5n + 2) {
  width: 50%;
  padding: 0;
}
.new_phone_part_six_img1:nth-of-type(5n + 3),
.new_phone_part_six_img1:nth-of-type(5n + 4),
.new_phone_part_six_img1:nth-of-type(5n + 5) {
  width: 33.33%;
  padding: 0;
}

// 1+ 4
.new_phone_part_content .new_phone_part_eight_img:nth-of-type(5n + 1) {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
}
.new_phone_part_content .new_phone_part_eight_img:nth-of-type(5n + 2),
.new_phone_part_content .new_phone_part_eight_img:nth-of-type(5n + 3),
.new_phone_part_content .new_phone_part_eight_img:nth-of-type(5n + 4),
.new_phone_part_content .new_phone_part_eight_img:nth-of-type(5n + 5) {
  width: 48%;
  height: auto;
  display: flex;
  justify-content: center;
}
// 1+4无边距
.new_phone_part_content
  .new_phone_part_eight_img_no_border:nth-of-type(5n + 1) {
  width: 100%;
  display: flex;
  justify-content: center;
}
.new_phone_part_content .new_phone_part_eight_img_no_border:nth-of-type(5n + 2),
.new_phone_part_content .new_phone_part_eight_img_no_border:nth-of-type(5n + 3),
.new_phone_part_content .new_phone_part_eight_img_no_border:nth-of-type(5n + 4),
.new_phone_part_content
  .new_phone_part_eight_img_no_border:nth-of-type(5n + 5) {
  width: 50%;
  height: auto;
  display: flex;
  justify-content: center;
}

// 2+ 4
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(6n + 1),
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(6n + 2) {
  width: 48.5%;
  display: flex;
  justify-content: center;
  margin-top: 8px;
  margin-bottom: 8px;
}

.new_phone_part_content .new_phone_part_nine_img:nth-of-type(1),
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(2) {
  margin-top: 0;
}
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(6n + 3),
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(6n + 4),
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(6n + 5),
.new_phone_part_content .new_phone_part_nine_img:nth-of-type(6n + 6) {
  width: 23%;
  height: auto;
  display: flex;
  justify-content: center;
}
// 2+4无边距
.new_phone_part_content .new_phone_part_nine_img_no_border:nth-of-type(6n + 1),
.new_phone_part_content .new_phone_part_nine_img_no_border:nth-of-type(6n + 2) {
  width: 50%;
  display: flex;
  justify-content: center;
}
.new_phone_part_content .new_phone_part_nine_img_no_border:nth-of-type(6n + 3),
.new_phone_part_content .new_phone_part_nine_img_no_border:nth-of-type(6n + 4),
.new_phone_part_content .new_phone_part_nine_img_no_border:nth-of-type(6n + 5),
.new_phone_part_content .new_phone_part_nine_img_no_border:nth-of-type(6n + 6) {
  width: 25%;
  height: auto;
  display: flex;
  justify-content: center;
}
</style>
