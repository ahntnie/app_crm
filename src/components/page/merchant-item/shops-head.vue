<template>
  <div class="shops-head">
    <div class="fx shops-head-coty">
      <span :style="{ color: size_color }">
        {{ address }}
      </span>
      <i class="el-icon-arrow-down" :style="{ color: size_color }"></i>
    </div>
    <el-input placeholder="请输入搜索关键词"  readonly size="mini" style="flex: 1;margin-top: 10px;">
      <i slot="prefix" class="el-input__icon el-icon-search" style="line-height: 1;height: 28px;"></i>
    </el-input>

    <div class="fx shops-head-icon" v-if="header_iconList && header_iconList.length > 0">
      <div v-for="(item, i) in header_iconList" :key="i">
        <img :src="$fnc.getImgUrl(item.piclink)" alt="" style="width: 25px;height: 25px;margin-left: 10px;margin-top: 5px;object-fit: cover;" v-show="item.piclink">
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "",
  props: {
    dia_show: {
      type: Boolean,
      default: false,
    },
    paramsCity: {
      type: Object,
      default: () => { },
    },
    placeholder: {
      type: String,
      default: "请输入店铺名",
    },
    size_color: [String],
    size_color1: [String],
    header_iconList: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      address: "福州市",
      active: 0,
      cateList: [],
      show: false,
      params: {
        province: "",
        city: "",
        area: "",
      },
      search: "",
    };
  },

  components: {
  },
  created() { },
  mounted() { },
  methods: {},
};
</script>
<style lang='less' scoped>
.shops-head {
  position: relative;
  width: 100%;
  height: 46px;
  display: flex;
  z-index: 10;
  padding: 0 14px;

  .shops-head-coty {
    height: 46px;
    padding: 5px 0;
    margin-right: 10px;

    >span {
      color: #fff;
      font-weight: bold;
      font-size: 17px;
      text-align: center;
    }

    
  }

  .van-search {
    flex: 1;
    padding: 5px 0;
    background: transparent;

    .van-search__content {
      border-radius: 8px;
    }
  }

  .shops-head-icon {
    height: 46px;
    padding: 5px 0;

  }
}
</style>
