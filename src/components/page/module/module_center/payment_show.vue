<template>
  <div class="fx paymentshow" v-if="partListCon">
    <img
      src="https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/page/index_pay_icon.png"
    />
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
      pageObj: (state) => state.modulePage.moduledata,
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
.paymentshow {
  // width: 235px;
  // background: rgba(0, 0, 0, 0.7);
  // border-radius: 6px;
  // padding: 5px;
  // color: #fff;
  // font-size: 12px;
  // line-height: 12px;
  // justify-content: flex-start;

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
