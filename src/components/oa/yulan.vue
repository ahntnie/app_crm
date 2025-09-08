<template>
  <div class="contract">
    <!-- 页头 -->
    <div class="contract_page" v-for="(item, i) in textList" :key="i">
      <div class="contract_top">
        <div v-if="textId.logo">
          <img :src="$fnc.getImgUrl(textId.logo)" />
        </div>
      </div>
      <div class="contract_content">
        <h1 v-if="i == 0">{{ textId.title }}</h1>
        <div class="contract_content_name" v-if="i == 0">
          <div>
            <p>甲方：</p>
            <p>乙方：{{ textId.company_name || "" }}</p>
          </div>
          <div>
            <p>地址：</p>
            <p>地址：{{ textId.company_address || "" }}</p>
          </div>
          <div>
            <p>电话：</p>
            <p>电话：{{ textId.company_tel || "" }}</p>
          </div>
        </div>
        <div class="contract_content_html" v-html="item.content"></div>

        <div class="contract_content_stamp" v-if="i == textList.length - 1">
          <div>
            <p>甲方（盖章）</p>
            <p>
              乙方（盖章）
              <img
                v-if="textId.official_seal"
                :src="$fnc.getImgUrl(textId.official_seal)"
                style="position: absolute; width: 188px; top: -74px; left: 62%"
              />
            </p>
          </div>
          <div>
            <p>授权代表签字</p>
            <p>授权代表签字</p>
          </div>
          <div>
            <p>日期：</p>
            <p>日期：</p>
          </div>
        </div>
      </div>
      <div class="contract_bottom">
        <p>
          ------------------------------ 第 {{ i + 1 }} 页 / 总 页 数
          {{ pageCount }} 页 ------------------------------
        </p>
      </div>
    </div>
    <!-- 页尾 -->

    <div
      class="contract_page"
      v-if="textId.collection_cn && textId.collection_cn.length > 0"
    >
      <div class="contract_top">
        <div v-if="textId.logo">
          <img :src="$fnc.getImgUrl(textId.logo)" />
        </div>
      </div>
      <div class="contract_content">
        <h1>收款信息</h1>
        <table class="contract_content_pay">
          <tr>
            <td :rowspan="textId.collection_cn.length + 1" style="width: 17%">
              乙方账户信息
            </td>
            <td style="width: 27.5%">帐号</td>
            <td style="width: 27.5%">户名</td>
            <td style="width: 27.5%">开户银行</td>
          </tr>
          <tr
            v-for="(item, i) in textId.collection_cn"
            :key="i"
            v-show="item.types == 0"
          >
            <td>{{ item.account_num }}</td>
            <td>{{ item.account_name }}</td>
            <td>{{ item.account_bank }}</td>
          </tr>
          <tr v-if="payImgNum > 0">
            <td :rowspan="payImgNum">二维码付款方式</td>
            <td
              v-for="(item, i) in textId.collection_cn"
              :key="i"
              v-show="item.types > 0"
            >
              <p>{{ item.types == 1 ? "微信" : "支付宝" }}收款码</p>
              <div>
                <img :src="$fnc.getImgUrl(item.piclink)" />
              </div>
            </td>
            <td v-if="payImgNum == 1"></td>
          </tr>
        </table>
      </div>
      <div class="contract_bottom">
        <p>
          ------------------------------ 第 {{ textList.length + 1 }} 页 / 总 页
          数 {{ pageCount }} 页 ------------------------------
        </p>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data() {
    return {};
  },
  props: {
    textList: {
      type: Array,
      default: () => [],
    },
    textId: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    pageCount() {
      var num = 0;
      if (this.textList && this.textList.length > 0) {
        num += Number(this.textList.length);
      }
      if (this.textId.collection_cn && this.textId.collection_cn.length > 0) {
        num += 1;
      }
      return num;
    },
    payImgNum() {
      var num = 0;
      if (this.textId.collection_cn && this.textId.collection_cn.length > 0) {
        for (let i of this.textId.collection_cn) {
          if (i.types > 0) {
            num++;
          }
        }
      }
      return num;
    },
  },
  components: {},
  created() {},
  methods: {},
};
</script>
<style lang="less" scoped>
.contract {
  width: 100%;
  height: auto;
  background-color: transparent;

  .contract_page {
    width: 755px;
    height: 1069px;
    margin-bottom: 30px;

    .contract_top {
      width: 100%;
      height: 50px;
      display: flex;
      flex-wrap: nowrap;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2px solid #525252;
      > div {
        width: 120px;
        height: 50px;
        padding: 5px 0;
        display: flex;
        justify-content: center;
        align-items: center;
        > img {
          width: 100%;
        }
      }
    }

    .contract_content {
      width: 100%;
      height: 1000px;
      font-size: 14px;
      > h1 {
        font-size: 32px;
        letter-spacing: 10px;
        font-weight: 400;
        line-height: 70px;
        text-align: center;
        color: #000000;
      }

      .contract_content_name {
        width: 100%;
        display: flex;
        flex-flow: column;
        justify-content: flex-start;
        align-items: center;
        > div {
          width: 100%;
          display: flex;
          flex-wrap: nowrap;
          justify-content: flex-start;
          align-items: center;
          > p {
            width: 50%;
            font-size: 14px;
            color: #5a5a5a;
            text-align: left;
            line-height: 24px;
            margin-bottom: 15px;
          }
        }
      }

      .contract_content_html {
        width: 100%;
        line-height: 24px;
        font-size: 14px;
        color: #5a5a5a;
        /deep/p {
          width: 100%;
          margin-bottom: 10px;
          white-space: pre-wrap;
        }
      }
    }
    .contract_bottom {
      width: 100%;
      height: 40px;
      font-size: 13px;
      color: #bababa;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .contract_content_stamp {
      width: 100%;
      display: flex;
      flex-flow: column;
      justify-content: flex-start;
      align-items: center;
      margin-top: 80px;
      position: relative;
      > div {
        width: 100%;
        display: flex;
        flex-wrap: nowrap;
        justify-content: flex-start;
        align-items: center;
        > p {
          width: 50%;
          font-size: 16px;
          font-weight: 400;
          color: #5a5a5a;
          text-align: left;
          line-height: 50px;
          margin-bottom: 15px;
          display: flex;
          justify-content: flex-start;
          align-items: flex-start;
          img {
            width: 100px;
            margin-left: 10px;
          }
        }
      }
    }

    .contract_content_pay {
      width: 100%;
      color: #5a5a5a;
      margin: 16px auto;
      text-align: center;
      border: 1px solid #6b6b6b;
      border-collapse: collapse;

      tr td {
        text-align: center;
        border: 1px solid #6b6b6b;
        border-collapse: collapse;
        line-height: 42px;

        > p {
          width: 100%;
          line-height: 42px;
          border-bottom: 1px solid #6b6b6b;
          text-align: center;
        }
        > div {
          width: 100%;
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          margin: 16px auto;
          img {
            width: 125px;
          }
        }
      }
    }
  }
}
</style>
