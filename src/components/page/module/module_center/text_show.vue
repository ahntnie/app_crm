<template>
  <div class="textshow" v-if="partListCon">
    <div v-html="partListCon.text"></div>
  </div>
</template>

<script>
import { mapState } from "vuex";
export default {
  data() {
    return {};
  },
  components: {},
  props: {
    index: {
      type: Number,
      default: -1,
    },
  },
  computed: {
    ...mapState({
      active: (state) => state.modulePage.active,
      bannerNowIndex: (state) => state.modulePage.bannerNowIndex || 0,
      allbanner: (state) => state.modulePage.allbanner,
      partListCon() {
        if (this.index >= 0) {
          return this.allbanner[this.index];
        } else {
          return {};
        }
      },
    }),
  },
  created() {},
  mounted() {},
  methods: {},
};
</script>

<style scoped lang="less">
.textshow {
  width: 100%;

  > div {
    width: 350px;
    min-height: 40px;
    padding: 10px;
    margin: 10px auto;
    border-radius: 10px;
    background-color: #fff;
    // font-size: 14px;
    // color: #333;

    /deep/p {
      font-size: 14px;
      line-height: 1.6;
      color: #333;
      font-weight: 400;
    }

    /deep/img {
      width: 100%;
      display: block;
    }
  }
}
</style>
