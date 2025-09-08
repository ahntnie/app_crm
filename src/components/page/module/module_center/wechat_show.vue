<template>
  <div class="wechatshow" v-if="partListCon">
    <div>
      <p>{{ pageObj.index_head }}关联的公众号</p>
      <div class="fx">
        <img :src="$fnc.getImgUrl(pageObj.index_logo)" />
        <div>
          <p>{{ pageObj.index_head }}的公众号</p>
          <p>欢迎来到{{ pageObj.index_head }}的公众号，点击关注有礼.....</p>
        </div>
        <div>关注</div>
      </div>
    </div>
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
.wechatshow {
  width: 100%;
  margin: 10px auto;

  > div {
    width: 100%;
    background: #fff;
    padding: 8px 10px;

    > p {
      font-size: 12px;
      line-height: 17px;
      color: #939799;
    }

    > div {
      width: 100%;
      margin-top: 7px;
      justify-content: flex-start;

      img {
        height: 44px;
        width: 44px;
        margin: 2px 4px 0 0;
        border-radius: 100%;
      }

      > div:nth-of-type(1) {
        min-width: 190px;
        flex: 1;
        font-size: 16px;
        line-height: 22px;
        > p:nth-of-type(2) {
          margin-top: 4px;
          color: #939799;
          font-size: 12px;
          line-height: 17px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }

      > div:nth-of-type(2) {
        height: 28px;
        width: 56px;
        border-radius: 4px;
        border: 1px solid #ff1d1d;
        color: #ff1d1d;
        font-size: 12px;
        line-height: 28px;
        text-align: center;
      }
    }
  }
}
</style>
