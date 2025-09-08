<template>
  <div class="bg_write" style="position:relative">
    <el-row>
      <el-col :span="24" class="content_title">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
        <el-col :span="12"></el-col>
      </el-col>
    </el-row>
    <el-row class="home">
      <el-col :span="24" class="home_box">
        <div class="phone">
          <div class="phone_top" style="height:auto">
            <!-- 头部LOGO -->
            <div class="phone_top_img" @click="show_btn(2)" style="background:#fff">
              <div class="phone_top_search">
                <div class="ykb-head">
                  <div>
                    <img src="../../assets/img/ava.jpg" alt />
                  </div>
                  <div>
                    <img :src="transaction_logo" alt />
                  </div>
                </div>
              </div>

              <div class="index_control index_head" v-show="search_show">
                <div
                  class="control_item control_sanjiao on"
                  style="margin-top:70px"
                  v-show="search_show"
                >
                  <el-form>
                    <el-form-item label="背景图片" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <div class="img_nav">
                          <img :src="transaction_logo" class="nav_view_pic" alt />
                          <span class="imgnav-reselect">
                            <el-upload
                              action="/api/common/upload/index/"
                              multiple
                              :on-success="uploadSuccess"
                              :show-file-list="false"
                            >重新选择</el-upload>
                          </span>
                        </div>
                      </el-col>
                    </el-form-item>
                  </el-form>
                </div>
              </div>
            </div>

            <!-- 轮播图 -->

            <div class="carousel">
              <div class="block" style="z-index: 10" @click="show_btn(3)">
                <div class style="width:100%">
                  <div class="bannerBox">
                    <div class="swiper-container">
                      <div class="swiper-wrapper">
                        <div
                          class="swiper-slide"
                          v-for="(item,index) in  bannerList.banner"
                          :key="index"
                        >
                          <img :src="item.piclink" alt />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="index_control index_head" v-show="carousel_show" style="margin-top: 60px">
                <div class="control_item control_sanjiao on">
                  <el-form>
                    <el-form-item label="栏目是否显示" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-switch
                          v-model="bannerList.is_show"
                          active-color="#13ce66"
                          inactive-color="#999999"
                          class="hone_switch"
                          :width="70"
                          active-value="1"
                          inactive-value="0"
                        ></el-switch>
                      </el-col>
                      <el-col :span="12" class="tr pd_right_15 sizeColor_red"></el-col>
                    </el-form-item>
                    <upcard
                      class="banner"
                      @sendDel="getSendDel"
                      @send_baner_id="get_banner_id"
                      :data="bannerList.banner"
                      :cart="list_card"
                    ></upcard>
                  </el-form>
                </div>
              </div>
            </div>
            <!-- 公告    -->
            <div class="merchant_carousel">
              <div class="block" @click="show_btn('公告')">
                <div class="ykb-notice">
                  <img src="../../assets/img/ykb/ykb3.png" alt />
                  <div v-text="transaction_news"></div>
                </div>
              </div>
              <div class="index_control index_head4" v-show="carousel4" style="margin-top: 180px">
                <div class="control_item control_sanjiao on">
                  <el-form>
                    <el-form-item label="公告" :label-width="formLabelWidth">
                      <el-row :gutter="20">
                        <el-col :span="12">
                          <el-input v-model="transaction_news"></el-input>
                        </el-col>
                        <el-col :span="4">
                          <el-button type="primary" @click="showNews">选择新闻分类</el-button>
                        </el-col>
                      </el-row>
                    </el-form-item>
                  </el-form>
                </div>
              </div>
            </div>
          </div>

          <div class="phone_menu" @click="show_btn(4)">
            <div class="phone_menu_body">
              <div
                class="phone_menu_item"
                :style="{width:(menuList.style?100/menuList.style+'%':'20%')}"
                v-for="(item,i) in menuList.banner"
                :key="i"
              >
                <div class="phone_menu_item_icon">
                  <img :src="$fnc.getImgUrl(item.piclink)" alt />
                </div>
                <span>{{item.title}}</span>
              </div>
            </div>
            <div class="index_control index_head" v-show="menu_show">
              <div class="control_item control_sanjiao on">
                <el-form>
                  <el-form-item label="栏目是否显示" :label-width="formLabelWidth">
                    <el-col :span="12">
                      <el-switch
                        v-model="menuList.is_show"
                        active-color="#13ce66"
                        inactive-color="#999999"
                        class="hone_switch"
                        :width="70"
                        active-value="1"
                        inactive-value="0"
                      ></el-switch>
                    </el-col>
                    <el-col :span="12" class="tr pd_right_15 sizeColor_red"></el-col>
                  </el-form-item>
                  <el-form-item label="选择栏目个数" :label-width="formLabelWidth">
                    <el-col :span="12">
                      <el-select v-model="menuList.style" placeholder="请选择个数" @change="changeMenu">
                        <el-option label="一行五个" value="5"></el-option>
                        <el-option label="一行四个" value="4"></el-option>
                        <el-option label="一行三个" value="3"></el-option>
                      </el-select>
                    </el-col>
                  </el-form-item>
                  <upcard
                    class="menu"
                    @sendDel="getSendDel"
                    @send_baner_id="get_banner_id"
                    :data="menuList.banner"
                    :cart="list_menu"
                    :is_index="true"
                  ></upcard>
                </el-form>
              </div>
            </div>
          </div>

          <all-module-item
            @del_banner="get_banner_id"
            @show_btn="show_btn"
            @getSendDel="getSendDel"
            @del_part="del_part"
            :partListCon="partList"
          />

          <!-- 币种 -->
          <div class="merchant_carousel">
            <div class="block" @click="show_btn('ptb')">
              <div class="ykb-table">
                <table>
                  <thead>
                    <tr>
                      <th class="tl tab-th1">
                        名称
                        <span class="caret-wrapper">
                          <i class="sort-caret ascending"></i>
                          <i class="sort-caret descending"></i>
                        </span>
                      </th>
                      <th class="tl">
                        最新价
                        <span class="caret-wrapper">
                          <i class="sort-caret ascending"></i>
                          <i class="sort-caret descending"></i>
                        </span>
                      </th>
                      <th class="tr tab-th3">
                        涨跌幅
                        <span class="caret-wrapper">
                          <i class="sort-caret ascending"></i>
                          <i class="sort-caret descending"></i>
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(item,i) in coinList" :key="i" v-show="item.show==1">
                      <td class="tab-th1 tl">
                        <p>
                          {{item.iden}}
                          <span>/usdt</span>
                        </p>
                        <p>24H量 26773</p>
                      </td>
                      <td class="tl">
                        <p>{{item.price_usdt}}</p>
                        <p>￥{{item.price_cny}}</p>
                      </td>
                      <td class="tab-th3 tr">
                        <el-button type="danger" size="small" disabled>-1.22%</el-button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div class="index_control index_head_ptb" v-show="ptb" style="margin-top: 212px">
              <div class="control_item control_sanjiao on">
                <el-form>
                  <el-row v-for="(item,i) in coinList" :key="i" class="ptb-con">
                    <el-col :span="4" class="tl">{{item.iden}}</el-col>
                    <el-col :span="6">
                      <el-input
                        @change="getSort($event,item)"
                        v-model="item.sort"
                        placeholder="请输入内容"
                      ></el-input>
                    </el-col>
                    <el-col :span="8">
                      <el-switch
                        class="zdySwith"
                        :width="82"
                        v-model="item.show"
                        active-color="#1aad19"
                        inactive-color="#ffffff"
                        active-text="已开启"
                        inactive-text="已关闭"
                        active-value="1"
                        @change="getIsShow($event,item)"
                        inactive-value="0"
                      ></el-switch>
                    </el-col>
                  </el-row>
                </el-form>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
    <el-col :span="22" class="men_add">
      <el-card shadow="always">
        <el-button :loading="$store.state.isLoading" @click="save" @keydown.13="save">保存</el-button>
      </el-card>
    </el-col>
    <xz-news :show="show" showType="list" @sendShop="getSend"></xz-news>
  </div>
</template>

<script>
import HeadTitle from "@/components/currency/HeadTitle.vue";
import upcard from "@/components/currency/IndexSet_upload.vue";
import "swiper/css/swiper.min.css";
import Swiper from "swiper";
import xzNews from "@/components/currency/xz_newscate.vue";
import allModuleItem from "@/components/currency/page/all-module-item/all-module-item";
export default {
  name: "new_home",
  components: {
    HeadTitle,
    upcard,
    xzNews,
    allModuleItem,
  },
  data() {
    return {
      show: false,
      transaction_logo: "", //头部LOGO
      transaction_news_id: "", //新闻ID
      transaction_news: "", //新闻标题
      del_module: "", // 删除模块
      del_banner: "", // 删除广告
      copyright: "",
      action: "home",
      del_banner: "",
      del_module: "",
      list_footer: "list_footer",
      list_item: "list",
      list_menu: "list_menu",
      list_card: "list_card",
      menuListShow: 1,
      copyright_show: false,
      footer_show: false,
      carousel4: false,
      shopListShow: false,
      ad_show: false,
      menu_show: false,
      carousel_show: false,
      search_show: false,
      header_show: false,
      ptb: false,
      top_del: {
        del_top_banner: [],
        del_top_menu: [],
        del_top_brand: [],
        del_top_day: [],
        del_top_find: [],
        del_top_list: [],
        del_top_shopList: [],
        del_top_adv: [],
      },
      style_option: [
        {
          label: "1行1图",
          value: "0",
        },
        {
          label: "1行2图",
          value: "1",
        },
        {
          label: "1行3图",
          value: "2",
        },
        {
          label: "1+2",
          value: "3",
        },
      ],
      del_item: {
        delbannerList: [],
        delmenuList: [],
        delshopList: [],
        delpartList: [],
      },
      //商品详情
      shopList: {
        is_show: "1",
        title: null,
        title_en: null,
        types: "product",
        pro: [
          {
            title: "",
          },
        ],
      },

      add_part_item: {
        id: "",
        is_show: "1",
        part_show: false,
        title: "主标题",
        title_en: "副标题",
        style: "0",
        types: "module",
        banner: [
          {
            id: "",
            cate: null,
            title: null,
            piclink: "",
            links: null,
            show: "",
            desc: "",
          },
        ],
      },

      // 模块
      partList: [
        {
          banner: [
            {
              piclink: "",
              title: "",
            },
          ],
          title: "",
          title_en: "",
        },
      ],
      footerList: [
        {
          title: "",
          id: "",
        },
      ],
      //菜单选项
      menuList: {
        banner: [
          {
            title: null,
            piclink: null,
          },
        ],
      },
      //轮播图
      bannerList: {
        banner: [
          {
            id: null,
            title: null,
            piclink: null,
          },
        ],
      },

      //头部背景
      headList: {
        id: "",
        iden: "",
        is_show: "1",
        title: "",
        title_en: "",
        style: "0",
        types: "background",
        banner: [
          {
            id: "",
            cate: "",
            title: "",
            piclink: "",
            links: "",
          },
        ],
      },

      //头部文件
      topList: {
        title: "",
        logo: "",
      },
      searchList: [
        { title: "" },
        { title: "" },
        { title: "" },
        { title: "" },
        { title: "" },
        { title: "" },
      ],
      search_input: "",
      formLabelWidth: "120px",
      coinList: [],
    };
  },
  created() {
    this.get_info();
    this.getCoinListDetails();
  },
  methods: {
    changeMenu(e) {
      this.$set(this.menuList, "style", e);
    },
    showNews() {
      this.show = true;
      // this.$store.dispatch("getNewsList", {});
    },
    getSort(e, row) {
      var params = {};
      params.id = row.id;
      params.sort = e;
      var that = this;
      that.$api.getCoin.changeTransationSort(params).then((res) => {
        if (res.data.code == 200) {
          that.getCoinListDetails();
        }
      });
    },
    getIsShow(val, row) {
      var params = {};
      params.id = row.id;
      params.show = val;
      var that = this;
      this.$api.getCoin.changeShow(params).then((res) => {
        if (res.data.code == 200) {
          that.coinList.filter((item) => {
            if (row.id == item.id) {
              item.show = val;
            }
          });
        }
      });
    },
    getCoinListDetails() {
      this.$api.getCoin.getCoinListDetails({}).then((res) => {
        if (res.data.code == 200) {
          this.coinList = res.data.result;
        }
      });
    },
    getSend(row) {
      this.transaction_news_id = row.id;
      this.transaction_news = row.title;
    },
    get_banner_id(item) {
      if (item.id != 0 && item.id != undefined) {
        this.del_banner += item.id + "@";
      }
    },
    setId(od) {
      this.$api.getPage.change_shop({ id: od, iden: this.$route.query.action });
    },
    del_part(id, num) {
      //删除模块
      if (id != 0) {
        this.del_module += id + "@";
      }
    },
    save() {
      var temp = {};
      temp.iden = this.$route.query.action;

      temp.transaction_news_id = this.transaction_news_id;
      temp.transaction_logo = this.transaction_logo;

      temp.slide = JSON.stringify(this.bannerList);
      temp.navigation = JSON.stringify(this.menuList);

      temp.module = JSON.stringify(this.partList);

      temp.del_module = this.del_module;
      temp.del_banner = this.del_banner;

      this.$api.getCoin.changeTransation(temp).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess("");
          this.get_info();
        }
      });
    },
    Initialize_array() {
      this.topList = { title: "", logo: "" };
      this.headList = {
        id: "",
        iden: "",
        is_show: "1",
        title: "",
        title_en: "",
        style: "0",
        types: "background",
        banner: [
          { id: "", cate: "", title: "", piclink: "", links: "", desc: "" },
        ],
      };
      this.bannerList = { banner: [{ id: null, title: null, piclink: null }] };
      this.menuList = { banner: [{}] };
      this.footerList = [];
      this.partList = [{ banner: [{ piclink: "" }] }];
      this.shopList = {
        is_show: "1",
        title: null,
        title_en: null,
        types: "product",
        pro: [{}],
      };
    },
    get_info() {
      this.Initialize_array();
      this.$api.getCoin
        .getTransationConfig({ iden: this.$route.query.action })
        .then((res) => {
          if (res.data.code == 200) {
            this.transaction_news_id = res.data.result.transaction_news_id;
            this.transaction_logo = res.data.result.transaction_logo;

            if (res.data.result.transaction_news) {
              this.transaction_news = res.data.result.transaction_news.title;
            }

            if (res.data.result.info.slide) {
              this.bannerList = res.data.result.info.slide;
            }

            if (res.data.result.module) {
              this.partList = res.data.result.module;
            }

            this.menuList = res.data.result.info.navigation || {
              banner: [
                {
                  title: null,
                  piclink: null,
                },
              ],
            };

            // this.footerList = res.data.result.footer;
            // this.searchList = res.data.result.product_cate;
            // this.copyright = res.data.result.copyright;
          }
        });
    },

    getSendDel(obj) {
      console.log(obj);
      if (obj.id == 0 || obj.id == undefined) return;
      switch (obj.title) {
        case "banner":
          this.del_item.delbannerList.push(obj.id);
          break;
        case "menu":
          this.del_item.delmenuList.push(obj.id);
          break;
        case "shop":
          this.del_item.delshopList.push(obj.id);
          this.$api.getPage.del_shop({ id: obj.id });
          break;
        case "module":
          this.del_item.delpartList.push(obj.id);
          break;
        case "footer":
          this.del_item.delpartList.push(obj.id);
          break;
      }
    },
    uploadSuccess(response) {
      //上传图片
      if (response.code == 200 && response.code_desc == "请求成功") {
        this.transaction_logo = response.result;
        this.$message.success("上传成功");
      } else if (response.code == 400) {
        this.$message.error("上传失败！不支持的类型");
      }
    },
    show_btn(id, Item) {
      //显示 修改窗口按钮
      this.search_show = false;
      this.header_show = false;
      this.carousel_show = false;
      this.menu_show = false;
      this.ad_show = false;
      this.ptb = false;
      this.carousel4 = false; // 公告

      this.partList.forEach(function (item) {
        item.part_show = false;
      });
      this.shopListShow = false;
      this.footer_show = false;
      this.copyright_show = false;
      switch (id) {
        case 1:
          this.header_show = true;
          break;
        case 2:
          this.search_show = true;
          break;
        case 3:
          this.carousel_show = true;
          break;
        case 4:
          this.menu_show = true;
          break;
        case 5:
          Item.part_show = true;
          break;
        case 6:
          this.shopListShow = true;
          break;
        case 7:
          this.footer_show = true;
          break;
        case 8:
          this.copyright_show = true;
          break;
        case "公告":
          this.carousel4 = true;
          break;
        case "ptb":
          this.ptb = true;
          break;
      }
    },
  },
  mounted() {
    /* eslint-disable */
    let mySwiper = new Swiper(".swiper-container", {
      direction: "horizontal", //滑动方向，可设置水平(horizontal)或垂直(vertical)。
      loop: false, // 设置为true 则开启loop模式
      autoplay: 3000, // 自动切换时间
      slidesPerView: "auto", // 设置slider容器能够同时显示的slides数量(carousel模式)。类型：number or auto
      centeredSlides: true, // 设定为true时，active slide会居中，而不是默认状态下的居左。
      spaceBetween: 10, // 在slide之间设置距离（单位px）。
      loopAdditionaSlider: 0, // loop模式下会在slides前后复制若干个slide,，前后复制的个数不会大于原总个数。
    });
  },
  watch: {
    //查询参数改变，再次执行数据获取方法
    $route(to, from) {
      this.Initialize_array();
      this.get_info();
    },
  },
  filters: {
    toFix(val) {
      return parseFloat(val).toFixed(2);
    },
  },
};
</script>

<style scoped lang='less'>
.home {
  padding: 20px 20px 22px;
  background: #fff;
  margin-bottom: 80px;
}
.home_box {
  width: 100%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
}
.phone {
  width: 375px;
  background-color: #f4f4f4;
  margin-left: 50px;
  margin-top: 50px;
  position: relative;
  border: 1px solid #e2e2e2;
}
.phone_top {
  width: 100%;
  /* height: auto !important; */
}
.phone_header {
  width: 100%;
  height: 75px;
  position: relative;
  border: 1px solid transparent;
}
.phone_header p {
  position: absolute;
  width: 100%;
  text-align: center;
  bottom: 15px;
  color: #ffffff;
  font-size: 20px;
  font-weight: 400;
}
.phone_header img {
  width: 100%;
  /*z-index: 5;*/
}
.phone_header:hover,
.phone_header:active {
  border: 1px dashed red;
  cursor: pointer;
}

/**************顶部背景图片****************/
.phone_top_img {
  width: 100%;
  position: relative;
  cursor: pointer;
  border: 1px solid transparent;
}
.phone_top_img:hover {
  border: 1px dashed red;
}
.phone_top_search {
  width: 90%;
  margin: 0 auto;
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: flex-start;
  z-index: 6;
}
.phone_top_search_left {
  width: 12%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: flex-start;
}
.phone_top_search_right {
  width: 12%;
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
}
.phone_top_search_middle {
  width: 76%;
}
.phone_top_search_middle input {
  width: 95%;
  border: none;
  border-radius: 20px;
  text-indent: 12px;
}

.phone_top_search_middle i {
  font-size: 18px;
  color: #8b8b8b;
  line-height: 36px;
  text-indent: 16px;
  font-weight: bold;
}
.phone_top_search_left span,
.phone_top_search_right span {
  height: 14px;
  line-height: 14px;
  font-size: 12px;

  -webkit-transform-origin-x: 0;
  -webkit-transform: scale(0.9);
}
.phone_top_search_i1 {
  /****有背景图样式 i*****/
  font-size: 24px;
  color: #000000;
  z-index: 10;
}
.phone_top_search_i2 {
  /****有背景图样式 i*****/
  font-size: 24px;
  color: #ffffff;
  z-index: 10;
}
.phone_top_search_span1 {
  /**** 有背景图样式 span*****/
  color: #000000;
  z-index: 10;
}
.phone_top_search_span2 {
  /**** 有背景图样式 span*****/
  color: #ffffff;
  z-index: 10;
}
.phone_top_search_icon {
  color: #000;
}
/**************热搜关键词*************/
.phone_top_word {
  width: 90%;
  margin: 0 auto;
  z-index: 6;
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  height: 30px;
  padding: 25px 0;
}
.phone_top_word_p1 {
  font-size: 14px;
  color: #000000;
  z-index: 6;
}
.phone_top_word_p2 {
  font-size: 14px;
  color: #ffffff;
  z-index: 6;
}

.phone_top_word span {
  font-size: 12px;
  color: #fff;
  padding: 3px 12px;
  background-color: rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  z-index: 6;
}
/***************轮播图**********************/
.carousel {
  left: 0;
  right: 0;
  cursor: pointer;
  z-index: 10;
}
.carousel:hover {
  border: 1px dashed red;
}
.carousel img {
  width: 100%;
  height: 100%;
}

.phone_menu {
  width: 90%;
  margin: 15px auto 0 auto;
  background-color: #fff;
  border-radius: 5px;
  height: 160px;
  z-index: 10;
  padding: 5px 10px 10px 10px;
  position: relative;
  border: 1px solid transparent;
}
.phone_menu:hover {
  border: 1px dashed red;
}

.phone_menu_body {
  height: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: flex-start;
}

.phone_menu_item {
  width: 20%;
  height: 40%;
  flex-flow: column;
  justify-content: center;
  align-items: center;
  padding-top: 10px;
  cursor: pointer;
}
.phone_menu_item_icon {
  height: 80%;
}
.phone_menu_item_icon img {
  height: 100%;
}
.phone_menu_item span {
  font-size: 12px;
  color: #333333;
  padding-bottom: 5px;
}

/*****************修改头部***********************/
.transitionBody > div {
  overflow: auto;
}
.index_head {
  right: 10px;
  display: block;
}
.index_head:after {
  content: ".";
  display: block;
  height: 0;
  clear: both;
  visibility: hidden;
}
.control_sanjiao::after {
  position: absolute;
  content: " ";
  top: 16px;
  left: -16px;
  display: block;
  width: 0;
  height: 0;
  border: 8px solid #f8f8f8;
  border-color: transparent #e0dbdb transparent transparent;
  z-index: 111;
}
.index_control {
  position: absolute;
  left: 400px;
}
.control_item {
  position: absolute;
  width: 630px;
  padding: 10px 10px 80px 10px;
  background-color: #f8f8f8;
  border: 1px solid #e2e2e2;
  border-radius: 5px;
  margin-top: 65px;
}
.img_nav {
  width: 200px;
  height: 100px;
  position: relative;
  padding: 1px;
  border: 1px solid #ddd;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
}
.phone_shop {
  width: 100%;
  border: 1px solid transparent;
}
.phone_shop:hover {
  border: 1px dashed red;
}
.phone_shop_body {
  width: 95%;
  margin: 0 auto;
  position: relative;
}
.phone_title_shop {
  width: 95%;
  height: 50px;
  margin: 0 auto;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
}
.phone_title_left {
  width: 70%;
}
.phone_title_left p {
  font-size: 20px;
  color: #2f2f2f;
  font-weight: bold;
  text-align: left;
}
.phone_title_left span {
  font-size: 14px;
  color: #d4d4d4;
  font-weight: 400;
}
.phone_title_right {
  width: 30%;
}
.phone_title_right p {
  font-size: 18px;
  color: #cccccc;
  font-weight: bold;
  text-align: right;
}
.phone_shop_content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
}
.phone_shop_left,
.phone_shop_right {
  width: 50%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: center;
}
.phone_shop_item {
  width: 95%;
  border-radius: 5px;
  background-color: white;
  padding: 10px;
  margin-bottom: 10px;
}
.shop_item_top {
  width: 100%;
}
.shop_item_top img {
  width: 100%;
}

.shop_item_title p {
  font-size: 12px;
  color: #000000;
  text-align: justify;
  text-justify: inter-character;
  line-height: 20px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.shop_item_title span {
  font-size: 12px;
  padding: 0 5px;
  background-color: #fd0036;
  border-radius: 5px;
  color: white;
}
.shop_item_label {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}
.shop_item_label span {
  font-size: 12px;
  padding: 0 4px;
  margin: 5px 0;
  border-radius: 5px;
  border: 1px solid red;
  color: red;
}
.shop_item_label span:nth-of-type(1) {
  border: 1px solid #fc022f;
  color: #fc022f;
}
.shop_item_label span:nth-of-type(2) {
  border: 1px solid #fac831;
  color: #fac831;
}
.shop_item_label span:nth-of-type(3) {
  border: 1px solid #54b5e2;
  color: #54b5e2;
}
.shop_item_price {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0 5px 0;
}
.shop_item_price p:nth-of-type(1) {
  font-size: 18px;
  color: #fc022f;
  font-weight: 400;
}
.shop_item_price p:nth-of-type(2) {
  font-size: 12px;
  color: #959595;
}
.hone_switch {
  width: 200px;
  /*height: 50px;*/
}
.el-switch__core {
  height: 30px;
  border-radius: 20px;
}
.el-switch__core:after {
  width: 27px;
  height: 27px;
}
.el-switch.is-checked .el-switch__core::after {
  left: 100%;
  margin-left: -26px;
}
.add {
  position: fixed;
  bottom: 0;
  width: 100%;
  height: 80px;
}
.phone_copyright {
  width: 100%;
  background-color: white;
  height: 50px;
  border: 1px solid transparent;
  position: relative;
}
.phone_copyright:hover {
  border: 1px dashed red;
}
.phone_copyright_box {
  width: 100%;
  height: 50px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-evenly;
  align-items: center;
  font-size: 14px;
  color: #cccccc;
  letter-spacing: 2px;
}
.phone_bottom {
  width: 100%;
  background-color: white;
  height: 60px;
  border: 1px solid transparent;
  position: relative;
}
.phone_bottom:hover {
  border: 1px dashed red;
}
.phone_bottom_box {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-evenly;
  align-items: center;
}
.phone_bottom_item {
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
  padding: 10px;
}

.phone_bottom_item_img {
  width: 25px;
}
.phone_bottom_item_img img {
  width: 100%;
}
.phone_bottom_item p {
  font-size: 12px;
  color: #7c7e82;
}
.ptb-con {
  display: flex;
  align-items: center;
  height: 71px;
  > div {
  }
}
.ptb-con:first-child {
  margin-top: 18px;
}
.ykb-head {
  padding: 0 38px 0 15px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background: #fff;
  flex: 4;
  > div:first-child {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    overflow: hidden;
    img {
      max-width: 100%;
      height: 100%;
    }
  }
  > div:last-child {
    height: 50px;
    flex: 3;
    img {
      max-height: 100%;
      // display: block;
    }
  }
}
.ykb-swiper {
  background: #fff;
}
.ykb-notice {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  background: #fff;
  padding: 0 16px;
  height: 40px;
  div {
    font-size: 14px;
    color: rgb(20, 53, 80);
    font-weight: bold;
    word-break: break-all;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  img {
    width: 16px;
  }
}
.ykb-ban1 {
  padding: 0 10px;
  margin-top: 10px;
  > div:first-child {
    width: 388px;
    height: 96px;
    margin-right: 10px;
    border-radius: 5px;
    overflow: hidden;
  }
  > div:last-child {
    min-height: 96px;
    > img:first-child {
      margin-bottom: 10px;
    }
    img {
      width: 153px;
      height: 42px;
      border-radius: 5px;
      overflow: hidden;
    }
  }
  img {
    max-height: 100%;
  }
}
.ykb-ban2 {
  padding: 0 10px;
  margin-top: 10px;
  border-radius: 5px;
  overflow: hidden;
  img {
    max-width: 100%;
    height: 73px;
  }
}
.ykb-table {
  width: 100%;
  margin-top: 10px;
  background: #fff;
  > table {
    width: 100%;
    .tab-th1 {
      width: 140px;
      padding-left: 11px;
    }
    .tab-th3 {
      padding-right: 11px;
    }
    th {
      font-size: 12px;
      font-weight: normal;
      color: #c6d0d9;
      span {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        height: 30px;
        width: 24px;
        vertical-align: middle;
        cursor: pointer;
        overflow: initial;
        position: relative;
      }
      .sort-caret {
        width: 0;
        height: 0;
        border: 5px solid transparent;
        position: absolute;
        left: 7px;
      }
      .sort-caret.ascending {
        border-bottom-color: #c2d0d7;
        top: 3px;
      }
      .sort-caret.descending {
        border-top-color: #c2d0d7;
        bottom: 5px;
      }
    }
    thead {
      tr > th {
        height: 32px;
      }
    }
    tbody {
      tr:not(:first-child) {
        border-top: 1px solid #fafafa;
      }
      tr {
        td {
          padding: 11px 0;
        }
        td > p:first-child {
          color: #2c475f;
          font-weight: bold;
          font-size: 18px;
          margin-bottom: 5px;
          > span {
            color: #c7cecd;
            font-size: 14px;
          }
        }
        td > p:last-child {
          color: #7e939d;
          font-size: 14px;
        }
      }
    }
  }
}
.img_ban {
  width: 344px;
  height: 150px;
}

.bannerBox {
  position: relative;
  height: 150px;
  background: #fff;
}
.swiper-container {
  width: 100%;
  height: 100%;
  background: #fff;
}
.swiper-container .swiper-wrapper .swiper-slide {
  width: 92% !important;
  overflow: hidden;
  display: flex;
  align-items: center;
  margin: 0 auto;
}
.swiper-container .swiper-wrapper .swiper-slide img {
  width: 100%;
  height: 150px;
  border-radius: 5px;
}
.swiper-container .swiper-wrapper .swiper-slide-prev,
.swiper-container .swiper-wrapper .swiper-slide-next {
  height: 135px !important;
  margin-top: 10px;
  margin-bottom: 10px;
}
.swiper-container .swiper-wrapper .swiper-slide-prev img,
.swiper-container .swiper-wrapper .swiper-slide-next img {
  width: 100%;
  height: 100%;
}
.transitionBody > div {
  background-color: #ffffff;
  overflow: auto;
}
.merchant_body {
  width: 100%;
  background-color: #f3f3f3;
}
.merchant_top {
  width: 100%;
  position: relative;
  background-color: #ffffff;
  border: 1px solid transparent;
}
.merchant_top:hover {
  border: 1px dashed red;
}
.merchant_top_box {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
  padding-top: 10px;
}
.merchant_item {
  width: 20%;
  padding: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.merchant_item_box {
  width: 70%;
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-content: center;
}
.merchant_item_box img {
  width: 100%;
}
.merchant_item_box p {
  font-size: 14px;
  color: #999999;
  padding-top: 5px;
}

/*幻灯片*/
.merchant_carousel {
  width: 100%;
}
.merchant_carousel > .block {
  border: 1px solid transparent;
  overflow: hidden;
}
.merchant_carousel > .block:hover {
  border: 1px dashed red;
}
.el-carousel__item {
  border-radius: 10px;
}
.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}

/*店铺列表*/
.merchant_shop {
  width: 100%;
}
.merchant_shop_box {
  width: 100%;

  padding-bottom: 15px;
  border: 1px solid transparent;
  display: relative;
  margin-bottom: 50px;
}
.merchant_shop_box:hover {
  border: 1px dashed red;
}
.merchant_shop_item {
  width: 94%;
  margin: 0 auto;
  background-color: #ffffff;
  padding: 15px 10px;
  border-radius: 10px;
  margin-top: 15px;
}
.merchant_shop_title {
  height: 30px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
}
.merchant_shop_title > p {
  font-size: 16px;
  color: #000000;
  font-weight: bold;
}
.merchant_shop_title > p span {
  background-color: #fab81c;
  font-size: 14px;
  color: #000000;
  border-radius: 5px;
  padding: 1px 5px;
  margin-left: 10px;
}

.merchant_shop_rate {
  width: 100%;
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  padding: 5px 0;
}
.merchant_shop_left {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
}
.merchant_shop_left > p {
  display: flex;
  font-size: 12px;
  color: #999999;
}
.merchant_shop_left > p span {
  font-size: 12px;
  color: #ff9900;
  padding-left: 5px;
}
.merchant_shop_rate > p {
  font-size: 12px;
  color: #999999;
}
.merchant_shop_item > p {
  width: 100%;
  font-size: 12px;
  color: #000000;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.merchant_shop_item > p > span {
  background-color: #f04e43;
  font-size: 14px;
  color: #ffffff;
  border-radius: 5px;
  padding: 1px 5px;
  margin-right: 5px;
}
.merchant_shop_goods {
  width: 100%;
  margin-top: 10px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
}
.merchant_shop_goods_item {
  width: 31%;
  margin-right: 12px;
}
.merchant_shop_goods_item img {
  width: 100%;

  border-radius: 10px;
}
.merchant_shop_goods_item p {
  width: 100%;
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ykb-index_head1 {
  top: 0px;
}
.ykb-index_head2 {
  top: -43px;
}
.index_head4 {
  top: -33px;
}
.index_head3 {
  top: 62px;
}
.index_head_ptb {
  top: 366px;
}
</style>