<template>
  <div style="height: 100%" class="index-list-edit-containar moduleedit">
    <el-row style="background: #fff; width: 100%">
      <el-col :span="24" class="content_title clearfix">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
        <el-col :span="12" class="tr">
          <p style="margin-right: 40px">
            <span class="edit-box-btn" @click="editIndexBox">
              <i class="el-icon-edit"></i>
              <span>保存</span>
            </span>
          </p>
        </el-col>
      </el-col>
    </el-row>
    <el-container style="height: 100%">
      <el-aside width="300px" style="background-color: rgb(255, 255, 255)">
        <el-row
          style="
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-start;
            align-items: flex-start;
            padding: 10px 5px;
          "
        >
          <template
            v-if="
              $route.query.id == 5 ||
              $route.query.id == 54 ||
              $route.query.id == 55 ||
              $route.query.id == 50
            "
          >
            <div
              class="home_module_left_menu"
              :class="
                $store.state.modulePage.active == 'slides'
                  ? 'home_module_left_menu_active'
                  : $store.state.modulePage.active == ''
                  ? 'home_module_left_menu_disabled'
                  : ''
              "
              @click="tabclick('slides', 0, '')"
            >
              <i class="el-icon-s-tools"></i>
              <p>头部模块</p>
            </div>
          </template>
          <template v-else>
            <div
              class="home_module_left_menu"
              :class="
                $store.state.modulePage.active == 'top'
                  ? 'home_module_left_menu_active'
                  : $store.state.modulePage.active == ''
                  ? 'home_module_left_menu_disabled'
                  : ''
              "
              @click="tabclick('top', 0, '')"
            >
              <i class="el-icon-s-tools"></i>
              <p>头部模块</p>
            </div>

            <div
              class="home_module_left_menu"
              :class="
                $store.state.modulePage.active == 'slides'
                  ? 'home_module_left_menu_active'
                  : $store.state.modulePage.active == ''
                  ? 'home_module_left_menu_disabled'
                  : ''
              "
              @click="tabclick('slides', 0, '')"
            >
              <i class="el-icon-picture"></i>
              <p>幻灯片模块</p>
            </div>
          </template>

          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == 'menu'
                ? 'home_module_left_menu_active'
                : $store.state.modulePage.active == ''
                ? 'home_module_left_menu_disabled'
                : ''
            "
            @click="tabclick('menu', 0, '')"
          >
            <i class="el-icon-menu"></i>
            <p>金刚导航</p>
          </div>
          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('product', 0, '', '商品')"
          >
            <i class="el-icon-s-goods"></i>
            <p>产品模组</p>
          </div>
          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('carousel', 0, '', '图片轮播')"
          >
            <img src="@/assets/img/homeModule/tupianlunbo.svg" />
            <p>图片轮播</p>
          </div>
          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('banner', 0, '', '图组模快')"
          >
            <img src="@/assets/img/homeModule/dantuzu.svg" />
            <p>图组模快</p>
          </div>
          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('porcelain', 0, '', '瓷片广告')"
          >
            <img src="@/assets/img/homeModule/tile.svg" />
            <p>瓷片广告</p>
          </div>
          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('text', 0, '', '富文本')"
          >
            <img src="@/assets/img/homeModule/fuwenben.svg" />
            <p>富文本</p>
          </div>
          <!-- <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('news', 0, '', '社区种草')"
          >
            <i class="el-icon-document"></i>
            <p>社区种草</p>
          </div> -->

          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('supplier', 0, '', '商户')"
            v-if="isShowMerchant"
          >
            <i class="el-icon-s-custom"></i>
            <p>商户模组</p>
          </div>

          <!-- <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == ''
                ? ''
                : 'home_module_left_menu_disabled'
            "
            @click="tabclick('wechat', 0, '', '关注公众号')"
          >
            <i class="el-icon-circle-plus"></i>
            <p>关注公众号</p>
          </div> -->

          <!-- <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == 'payment'
                ? 'home_module_left_menu_active'
                : $store.state.modulePage.active == ''
                ? 'home_module_left_menu_disabled'
                : ''
            "
            @click="tabclick('payment', 0, '', '支付提醒')"
          >
            <i class="el-icon-wallet"></i>
            <p>支付提醒</p>
          </div> -->

          <div
            class="home_module_left_menu"
            :class="
              $store.state.modulePage.active == 'topback'
                ? 'home_module_left_menu_active'
                : $store.state.modulePage.active == ''
                ? 'home_module_left_menu_disabled'
                : ''
            "
            @click="tabclick('topback', 0, '', '返回顶部')"
          >
            <i class="el-icon-top"></i>
            <p>返回顶部</p>
          </div>
        </el-row>
      </el-aside>
      <el-container>
        <el-main style="width: 60%">
          <modulecenter ref="modulecenter"></modulecenter>
        </el-main>
        <el-main style="width: 40%" class="bg_write">
          <moduleright></moduleright>
        </el-main>
      </el-container>
    </el-container>
    <preview
      :show="dia_show"
      :info="sel_item"
      @closedia="dia_show = false"
    ></preview>
  </div>
</template>

<script>
import modulecenter from "@/components/page/module/modulecenter";
import moduleright from "@/components/page/module/moduleright";

import HeadTitle from "@/components/currency/HeadTitle.vue";
import { mapState } from "vuex";
import { Loading } from "element-ui";
import html2canvas from "html2canvas";
import preview from "@/components/page/index/index-list/index-list-item/preview.vue";
export default {
  data() {
    return {
      urlHeader: "",
      sel_item: {},
      dia_show: false,
      modules: [],
    };
  },
  computed: {
    ...mapState({
      pageObj: (state) => state.modulePage.moduledata,
      plugin: (state) => state.plugin,
    }),
    isShowSeckill() {
      //秒杀插件
      var bool = false;
      for (var i in this.plugin) {
        if (this.plugin[i].iden == "xsth" && this.plugin[i].is_open == "1") {
          bool = true;
          break;
        }
      }
      return bool;
    },
    isShowMerchant() {
      //多商户
      var bool = false;
      for (var i in this.plugin) {
        if (this.plugin[i].iden == "shbxt" && this.plugin[i].is_open == "1") {
          bool = true;
          break;
        }
      }
      return bool;
    },
    isShowpresale() {
      //预售
      var bool = false;
      for (var i in this.plugin) {
        if (this.plugin[i].iden == "xsmk" && this.plugin[i].is_open == "1") {
          bool = true;
          break;
        }
      }
      return bool;
    },
    isShowCourse() {
      //知识付费
      var bool = false;
      for (var i in this.plugin) {
        if (this.plugin[i].iden == "nyffxt" && this.plugin[i].is_open == "1") {
          bool = true;
          break;
        }
      }
      return bool;
    },
    isShowCollage() {
      //拼团
      var bool = false;
      for (var i in this.plugin) {
        if (this.plugin[i].iden == "ptgw" && this.plugin[i].is_open == "1") {
          bool = true;
          break;
        }
      }
      return bool;
    },
  },
  components: {
    modulecenter,
    moduleright,
    HeadTitle,
    preview,
  },
  created() {
    this.$store.dispatch("getPlugin");
    this.$store.dispatch("getModule", { id: this.$route.query.id });
    if (
      this.$route.query.id == 5 ||
      this.$route.query.id == 54 ||
      this.$route.query.id == 55 ||
      this.$route.query.id == 50
    ) {
      this.$store.commit("setActive", "slides");
    } else {
      this.$store.commit("setActive", "top");
    }
    this.getIndexModules();
    this.geturlheader();
  },
  mounted() {},
  methods: {
    updateInputNew(e, type) {
      this.$store.commit("setActive", "slides");
      this.$store.commit("setbaseedit", { label: type, val: e });
      if (e == 1) {
        this.$store.commit("setbaseedit", {
          label: "background",
          val: "https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/resource/image/default/202211/b831e6bcda36491b8e6f09e534b55774.png",
        });
      } else {
        this.$store.commit("setbaseedit", {
          label: "background",
          val: "https://inexweb.oss-cn-shenzhen.aliyuncs.com/uni/resource/image/default/202211/40ba7eb96604b2bfae1308be82fc2b3f.png",
        });
      }
    },
    geturlheader() {
      this.$api.getSettings.getSettingsList({ cate: "wx" }).then((res) => {
        if (res.data.code == 200 && res.data.status == 1) {
          res.data.result.forEach((item) => {
            if (item.title == "手机端网址") {
              this.urlHeader = item.value;
            }
          });
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    //保存
    editIndexBox() {
      let loadingInstance = Loading.service({
        fullscreen: true,
        text: "提交中，请稍候",
        background: "rgba(0, 0, 0, 0.8)",
      });
      var htmlCanvas = this.$refs.modulecenter.$refs.htmlCanvas;
      var img;

      this.$nextTick(() => {
        setTimeout(() => {
          html2canvas(htmlCanvas, {
            useCORS: true,
            logging: true,
            allowTaint: false,
            height: 750,
          }).then((canvas) => {
            // 转成图片，生成图片地址
            img = canvas.toDataURL("image/png");
            console.log(img);
            this.$fnc.imgUploadBase64(img, (pic) => {
              //处理数据
              var params = {};
              try {
                params = JSON.parse(
                  JSON.stringify(this.$store.state.modulePage.moduledata)
                );
              } catch (error) {}

              var module = this.$store.state.modulePage.data;
              var allbanner = this.$store.state.modulePage.allbanner;

              var arr = [];
              for (const key in module) {
                if (module.hasOwnProperty(key)) {
                  const element = module[key];
                  arr.push(element);
                }
              }
              //广告添加
              arr = [...arr, ...allbanner];

              //广告排序
              arr.forEach((item, i) => {
                item.sort = i + 1;
                var text = "";
                item.banner.forEach((ban, k) => {
                  if (ban) {
                    ban.sort = k + 1;
                    text = text + ban.id + "@";
                  }
                  // if(item.types == 5 ){
                  //   console.log(ban)
                  // }
                  if (item.types == "slides" && item.tid == 5) {
                    ban.introduction =
                      ban.introduction && ban.introduction.length > 0
                        ? JSON.stringify(ban.introduction)
                        : "";
                  }
                });
                if (item.types == "product" && item.links == "together") {
                  //如果是拼购商品，text额外传1
                  item.text = "1";
                } else if (item.types == "product") {
                  item.text = text;
                }
              });

              //如果是商品 banner里的数据去掉
              allbanner.forEach((item, i) => {
                if (item.types == "product" || item.types == "spike") {
                  item.banner = [];
                }
              });
              params.module = JSON.stringify(arr);

              params.id = this.$route.query.id;
              params.del_module = this.$store.state.modulePage.delMudeules;
              params.del_banner = this.$store.state.modulePage.delBanners;
              params.del_footer_banner =
                this.$store.state.modulePage.del_footer_banner;
              params.piclink = pic;
              var footer = JSON.stringify(
                this.$store.state.modulePage.moduledata.footer
              );
              params.footer = footer;
              this.$api.getPage.editPageIndexListItem(params).then((res) => {
                if (res.data.code == 200) {
                  loadingInstance.close();
                  this.$message({
                    message: "提交成功",
                    type: "success",
                  });
                  if (this.$route.query.id != 5) {
                    this.sel_item.iframeurl =
                      this.urlHeader +
                      "/pages/sub/theme/theme?iden=" +
                      this.$store.state.modulePage.moduledata.iden;
                  } else {
                    this.sel_item.iframeurl =
                      this.urlHeader + "/pages/home/index/index";
                  }
                  this.sel_item.title =
                    this.$store.state.modulePage.moduledata.title;
                  this.dia_show = true;
                  this.$store.dispatch("getModule", {
                    id: this.$route.query.id,
                  });
                } else {
                  loadingInstance.close();
                  this.$fnc.alertError(res.data.result);
                }
              });
            });
            // console.log(img);
          });
        }, 500);
      });
    },

    tabclick(types) {
      if (
        this.$store.state.modulePage.active != "" &&
        types != "top" &&
        types != "menu" &&
        types != "payment" &&
        types != "topback" &&
        types != "slides"
      ) {
        return;
      }
      if (
        types == "top" ||
        types == "slides" ||
        types == "menu" ||
        types == "payment"
      ) {
        this.$refs.modulecenter.scroolTopORBottom(0);
      } else if (types == "footer" || types == "topback") {
        this.$refs.modulecenter.scroolTopORBottom(1);
      }
      if (types == "headericon") {
        types = "top";
      }
      this.$store.commit("setActive", types);
    },
    toActiveModules(types, i, title) {
      switch (true) {
        case types == "slides":
          this.$store.commit("showModeules", "slides");
          break;
        default:
          this.$store.commit("addNewModules", { types, i, title });
          break;
      }
    },
    getIndexModules() {
      this.$api.getPage.getIndexModules({}).then((res) => {
        if (res.data.code == 200) {
          // nav: "导航"
          // group: "拼团"
          // knowledge: "知识付费"
          // news: "资讯"
          // presale: "预售商品"
          // product: "商品"
          // slides: "幻灯片"
          // spike: "秒杀商品"
          // supplier: "商户列表"
          // tour: "旅游商品"
          // text: "文本"
          // banner: "广告"
          var arr = [];
          var result = res.data.result;
          for (var i in result) {
            var obj = {};
            obj.types = i;
            obj.title = result[i];
            arr.push(obj);
          }
          this.modules = arr;
          // console.log(arr);
        }
      });
    },
    toActive(type) {
      this.$store.commit("toActive", type);
      if (type == "advertisement") {
        this.$store.commit("addAdvertisementArr");
      }
      if (
        type == "menu" ||
        type == "shop" ||
        type == "collage" ||
        type == "news" ||
        type == "course" ||
        type == "presale" ||
        type == "seckill" ||
        type == "merchant"
      ) {
        var str = "";
        if (str == "menu") {
          str = "menuList";
        } else {
          str = type;
        }
        this.$store.commit("showModeules", str);
      }
      if (type == "carousel") {
        this.$store.commit("showModeules", "carousel");
      }
    },
  },
  watch: {
    $route(newval, oldval) {
      this.$store.dispatch("getModule", { id: this.$route.query.id });
      if (
        this.$route.query.id == 5 ||
        this.$route.query.id == 54 ||
        this.$route.query.id == 55 ||
        this.$route.query.id == 50
      ) {
        this.$store.commit("setActive", "slides");
      } else {
        this.$store.commit("setActive", "top");
      }
      this.getIndexModules();
      this.geturlheader();
    },
  },
};
</script>

<style scoped lang="less">
.el-header {
  background-color: #b3c0d1;
  color: #333;
  line-height: 60px;
}

.el-aside {
  color: #333;
}

.module_top_types {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60px;
  background-color: #f3f3f3;

  > p {
    font-size: 14px;
  }
}

.home_module_left_menu {
  margin: 5px;
  cursor: pointer;
  width: 86px;
  height: 86px;
  border-radius: 8px;
  background: #f8f9ff;
  text-align: center;
  font-weight: bold;
  font-size: 14px;
  line-height: 20px;
  border: 2px solid transparent;
  color: #3c4b7a;
  display: flex;
  flex-direction: column;
  img {
    width: 24px;
    height: 24px;
    font-size: 24px;
    text-align: center;
    line-height: 24px;
    margin: 11px auto;
  }

  i {
    line-height: 24px;
    font-size: 24px;
    margin: 11px auto;
    color: #2d8cf0;
  }

  &:hover:not(.home_module_left_menu_disabled) {
    border-color: #2d8cf0;
    // background: #c9e9ff;
  }
}

.home_module_left_menu_active {
  border-color: #c9e9ff;
}
.home_module_left_menu_disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #f4f4f4;
}
</style>
