<template>
  <div class="moduleedit">
    <el-form ref="form" :model="pageObj" label-width="110px" size="small">
      <el-form-item label="网站标题">
        <el-input @input="updateInput($event, 'title')" :value="pageObj.title" placeholder="请输入网站标题"> </el-input>
      </el-form-item>

      <!-- <el-form-item label="网站简介">
        <el-input type="textarea" :value="pageObj.introduction" @input="updateInput($event, 'introduction')" placeholder="请输入网站简介"></el-input>
      </el-form-item>

      <el-form-item label="网站LOGO">
        <uploadpic :piclink="pageObj.logo" :width="100" :height="100" :real_width="50" :real_height="50" :is_more="false" @send_pic="onSuccess_logo">
        </uploadpic>
      </el-form-item> -->

      <el-form-item label="头部背景图">
        <uploadpic :piclink="pageObj.background || ''" width="300" :real_width="750" :real_height="735" :is_more="false" @send_pic="loadSuccess_bj"> </uploadpic>
      </el-form-item>
      <!-- <el-form-item label="是否显示搜索">
        <el-switch
          class="zdySwith"
          :width="80"
          :value="pageObj.is_search"
          active-color="#13ce66"
          @change="updateInput($event, 'is_search')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item>

      <el-form-item label="是否显示热搜">
        <el-switch
          class="zdySwith"
          :width="80"
          :value="pageObj.is_show_cate"
          active-color="#13ce66"
          @change="updateInput($event, 'is_show_cate')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item> -->
      <el-form-item label="搜索跳转链接">
        <el-col :span="16">
          <el-input @input="updateInput($event, 'search')" :value="pageObj.search" placeholder="请输入搜索跳转链接"> </el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getsearchlink($event)" :index="0"></LinkMenu>
        </el-col>
      </el-form-item>

      <!-- <el-form-item label="是否显示自提" v-if="$store.state.plugin.xxmk && $store.state.plugin.xxmk.is_open == 1">
        <el-switch
          class="zdySwith"
          :width="82"
          :value="pageObj.tuanzhang"
          active-color="#13ce66"
          @change="updateInput($event, 'tuanzhang')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item> -->

      <el-divider></el-divider>
      <el-form-item label="是否显示幻灯片">
        <el-switch
          class="zdySwith"
          :width="80"
          :value="slidesList.show"
          active-color="#13ce66"
          @change="updateSlides($event, 'show')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item>
      <div class="common-sjh-image-list-card" v-for="(item, i) in slidesList.banner" :key="i">
        <div class="image-card-wrap">
          <div class="image-card-move">
            <el-tooltip class="item" effect="dark" :content="i == 0 ? '第一个无法上移' : '上移'" placement="top-start">
              <i class="el-icon-top turn-up" @click="toCheckArrIndexSlides(i, 'up')" :class="{ notTurnUp: i == 0 }"></i>
            </el-tooltip>
            <el-tooltip class="item" effect="dark" :content="i == slidesList.banner.length - 1 ? '最后一个无法下移' : '下移'" placement="top-start">
              <i class="el-icon-bottom turn-down" @click="toCheckArrIndexSlides(i, 'down')" :class="{ notTurnUp: i == slidesList.banner.length - 1 }"></i>
            </el-tooltip>
          </div>
          <div class="image-card-cell common-sjh-img-card-image-4-3">
            <div class="sjh-image-editor">
              <uploadpic :piclink="item.piclink" :width="110" :height="70" :is_tip="false" :real_width="700" :real_height="360" :is_more="false" @send_pic="uploadPicSlides($event, i)"></uploadpic>
            </div>
            <div class="image-input-text">
              <div class="wt-link-comp">
                <div class="wt-link-comp-content">
                  <div class="add-btn" v-if="item.links == ''">
                    <LinkMenu :index="i" @sendRow="getSendRowSlides" style="position: absolute; z-index: 1; opacity: 0"></LinkMenu>
                    <div class="el-icon-plus"></div>
                    添加链接
                  </div>
                  <div class="link-detail-wrapper tl" v-else>
                    <div class="link-detail">
                      <div class="link-detail-url">
                        <el-input placeholder="请输入内容" v-model="item.links" size="mini">
                          <template slot="prepend">链接：{{ item.title | ellipsis }}</template>
                        </el-input>
                      </div>
                      <div class="link-detail-editor" @click="setBannerItemSlides('', { index: i, name: 'links' })" title="删除">
                        <div class="btns">删除链接</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <i class="el-icon-close del-advertiseme" @click="delBannerItemSlides(i, item.id)" title="删除"></i>
        </div>
      </div>

      <div class="btnAdd" @click="addBannerSlides">
        <i class="el-icon-plus"></i>
      </div>
      <el-divider></el-divider>
      <!-- <el-form-item label="是否显示商品栏">
        <el-switch
          class="zdySwith"
          :width="80"
          :value="menuList.show"
          active-color="#13ce66"
          @change="setMenuList($event, 'show')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item> -->
      <el-form-item label="商品栏标题">
        <el-col :span="24">
          <el-input :value="menuList.title" @input="setMenuList($event, 'title')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="商品栏副标题">
        <el-col :span="24">
          <el-input :value="menuList.title_en" @input="setMenuList($event, 'title_en')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="商品栏链接">
        <el-col :span="16">
          <el-input :value="menuList.links" @input="setMenuList($event, 'links')" class="mar-input"></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow3($event)"></LinkMenu>
        </el-col>
      </el-form-item>
      <el-divider></el-divider>
      <el-form-item label="是否显示栏目">
        <el-switch
          class="zdySwith"
          :width="80"
          :value="headericon.show"
          active-color="#13ce66"
          @change="setHeaderIcon($event, 0, 'show')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item>
      <el-form-item label="栏目标题">
        <el-col :span="24">
          <el-input :value="headericon.title" @input="setHeaderIcon($event, 0, 'title')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="栏目副标题">
        <el-col :span="24">
          <el-input :value="headericon.title_en" @input="setHeaderIcon($event, 0, 'title_en')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="右侧按钮名称">
        <el-col :span="24">
          <el-input :value="headericon.text" @input="setHeaderIcon($event, 0, 'text')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="右侧按钮链接">
        <el-col :span="16">
          <el-input :value="headericon.links" @input="setHeaderIcon($event, 0, 'links')" class="mar-input"></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow2($event)"></LinkMenu>
        </el-col>
      </el-form-item>
      <el-form-item label="左侧广告图">
        <uploadpic :piclink="leftIcon.title || ''" width="200" :real_width="375" :real_height="410" :is_more="false" @send_pic="load_lefticon"> </uploadpic>
      </el-form-item>
      <el-form-item label="链接到">
        <el-col :span="16">
          <el-input :value="leftIcon.links" @input="setIcon($event, 0, 'links')" class="mar-input"></el-input>
          <el-input :value="leftIcon.introduction" @input="setIcon($event, 0, 'introduction')"></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow($event)" :index="0"></LinkMenu>
        </el-col>
      </el-form-item>
      <el-form-item label="右侧广告图">
        <uploadpic :piclink="rightIcon.title || ''" width="200" :real_width="375" :real_height="410" :is_more="false" @send_pic="load_righticon"> </uploadpic>
      </el-form-item>
      <el-form-item label="链接到">
        <el-col :span="16">
          <el-input :value="rightIcon.links" @input="setIcon($event, 1, 'links')" class="mar-input"></el-input>
          <el-input :value="rightIcon.introduction" @input="setIcon($event, 1, 'introduction')"></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow" :index="1"></LinkMenu>
        </el-col>
      </el-form-item>
      <!-- <el-form-item label="左侧部分第一行">
        <el-col :span="24">
          <el-input :value="leftIcon.title" @input="setIcon($event, 0, 'title')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="左侧部分第二行">
        <el-col :span="24">
          <el-input :value="leftIcon.piclink" @input="setIcon($event, 0, 'piclink')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="链接到">
        <el-col :span="16">
          <el-input :value="leftIcon.links" @input="setIcon($event, 0, 'links')" class="mar-input"></el-input>
          <el-input :value="leftIcon.introduction" @input="setIcon($event, 0, 'introduction')"></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow($event)" :index="0"></LinkMenu>
        </el-col>
      </el-form-item>

      <el-form-item label="右侧部分第一行">
        <el-col :span="24">
          <el-input :value="rightIcon.title" @input="setIcon($event, 1, 'title')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="右侧部分第二行">
        <el-col :span="24">
          <el-input :value="rightIcon.piclink" @input="setIcon($event, 1, 'piclink')"></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="链接到">
        <el-col :span="16">
          <el-input :value="rightIcon.links" @input="setIcon($event, 1, 'links')" class="mar-input"></el-input>
          <el-input :value="rightIcon.introduction" @input="setIcon($event, 1, 'introduction')"></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow" :index="1"></LinkMenu>
        </el-col>
      </el-form-item> -->
    </el-form>
  </div>
</template>

<script>
import { mapState } from "vuex";
import uploadpic from "@/components/page/pic/up_pic";
import myUpload from "@/components/currency/MyUpload.vue";
import LinkMenu from "@/components/currency/Link_menu.vue";
export default {
  data() {
    return {
      activeNames: ["1"],

      icon: [
        { label: "like-o", value: "like-o" },
        { label: "star-o", value: "star-o" },
        { label: "phone-o", value: "phone-o" },
        { label: "setting-o", value: "setting-o" },
        { label: "fire-o", value: "fire-o" },
        { label: "coupon-o", value: "coupon-o" },
        { label: "cart-o", value: "cart-o" },
        { label: "shopping-cart-o", value: "shopping-cart-o" },
        { label: "cart-circle-o", value: "cart-circle-o" },
        { label: "friends-o", value: "friends-o" },
        { label: "comment-o", value: "comment-o" },
        { label: "gem-o", value: "gem-o" },
        { label: "gift-o", value: "gift-o" },
        { label: "point-gift-o", value: "point-gift-o" },
        { label: "send-gift-o", value: "send-gift-o" },
        { label: "service-o", value: "service-o" },
        { label: "bag-o", value: "bag-o" },
        { label: "todo-list-o", value: "todo-list-o" },
        { label: "balance-list-o", value: "balance-list-o" },
        { label: "medel-o", value: "medel-o" },
        { label: "close", value: "close" },
        { label: "clock-o", value: "clock-o" },
        { label: "question-o", value: "question-o" },
        { label: "passed", value: "passed" },
        { label: "add-o", value: "add-o" },
        { label: "gold-coin-o", value: "gold-coin-o" },
        { label: "info-o", value: "info-o" },
        { label: "manager-o", value: "manager-o" },
        { label: "label-o", value: "label-o" },
        { label: "hot-o", value: "hot-o" },
        { label: "hot-sale-o", value: "hot-sale-o" },
        { label: "new-o", value: "new-o" },
        { label: "new-arrival-o", value: "new-arrival-o" },
        { label: "goods-collect-o", value: "goods-collect-o" },
        { label: "eye-o", value: "eye-o" },
        { label: "browsing-history-o", value: "browsing-history-o" },
        { label: "bookmark-o", value: "bookmark-o" },
        { label: "bill-o", value: "bill-o" },
        { label: "video-o", value: "video-o" },
        { label: "shop-o", value: "shop-o" },
        { label: "shop-collect-o", value: "shop-collect-o" },
        { label: "chat-o", value: "chat-o" },
        { label: "smile-comment-o", value: "smile-comment-o" },
        { label: "vip-card-o", value: "vip-card-o" },
        { label: "award-o", value: "award-o" },
        { label: "diamond-o", value: "diamond-o" },
        { label: "volume-o", value: "volume-o" },
        { label: "cluster-o", value: "cluster-o" },
        { label: "underway-o", value: "underway-o" },
        { label: "photo-o", value: "photo-o" },
        { label: "gift-card-o", value: "gift-card-o" },
        { label: "more-o", value: "more-o" },
        { label: "expand-o", value: "expand-o" },
        { label: "play-circle-o", value: "play-circle-o" },
        { label: "pause-circle-o", value: "pause-circle-o" },
        { label: "stop-circle-o", value: "stop-circle-o" },
        { label: "warning-o", value: "warning-o" },
        { label: "phone-circle-o", value: "phone-circle-o" },
        { label: "smile-o", value: "smile-o" },
        { label: "music-o", value: "music-o" },
        { label: "balance-o", value: "balance-o" },
        { label: "refund-o", value: "refund-o" },
        { label: "birthday-cake-o", value: "birthday-cake-o" },
        { label: "user-o", value: "user-o" },
        { label: "thumb-circle-o", value: "thumb-circle-o" },
        { label: "orders-o", value: "orders-o" },
        { label: "tv-o", value: "tv-o" },
        { label: "envelop-o", value: "envelop-o" },
        { label: "flag-o", value: "flag-o" },
        { label: "flower-o", value: "flower-o" },
        { label: "filter-o", value: "filter-o" },
        { label: "bar-chart-o", value: "bar-chart-o" },
        { label: "chart-trending-o", value: "chart-trending-o" },
        { label: "comment-circle-o", value: "comment-circle-o" },
        { label: "brush-o", value: "brush-o" },
        { label: "bullhorn-o", value: "bullhorn-o" },
        { label: "hotel-o", value: "hotel-o" },
        { label: "cashier-o", value: "cashier-o" },
        { label: "newspaper-o", value: "newspaper-o" },
        { label: "warn-o", value: "warn-o" },
        { label: "notes-o", value: "notes-o" },
        { label: "calender-o", value: "calender-o" },
        { label: "bulb-o", value: "bulb-o" },
        { label: "user-circle-o", value: "user-circle-o" },
        { label: "desktop-o", value: "desktop-o" },
        { label: "apps-o", value: "apps-o" },
        { label: "home-o", value: "home-o" },
        { label: "share", value: "share" },
        { label: "search", value: "search" },
        { label: "points", value: "points" },
        { label: "edit", value: "edit" },
        { label: "delete", value: "delete" },
        { label: "qr", value: "qr" },
        { label: "qr-invalid", value: "qr-invalid" },
        { label: "closed-eye", value: "closed-eye" },
        { label: "wap-home", value: "wap-home" },
        { label: "scan", value: "scan" },
        { label: "free-postage", value: "free-postage" },
        { label: "certificate", value: "certificate" },
        { label: "logistics", value: "logistics" },
        { label: "contact", value: "contact" },
        { label: "cash-back-record", value: "cash-back-record" },
        { label: "after-sale", value: "after-sale" },
        { label: "exchange", value: "exchange" },
        { label: "upgrade", value: "upgrade" },
        { label: "ellipsis", value: "ellipsis" },
        { label: "circle", value: "circle" },
        { label: "description", value: "description" },
        { label: "records", value: "records" },
        { label: "sign", value: "sign" },
        { label: "completed", value: "completed" },
        { label: "failure", value: "failure" },
        { label: "ecard-pay", value: "ecard-pay" },
        { label: "peer-pay", value: "peer-pay" },
        { label: "balance-pay", value: "balance-pay" },
        { label: "credit-pay", value: "credit-pay" },
        { label: "debit-pay", value: "debit-pay" },
        { label: "cash-on-deliver", value: "cash-on-deliver" },
        { label: "other-pay", value: "other-pay" },
        { label: "tosend", value: "tosend" },
        { label: "pending-payment", value: "pending-payment" },
        { label: "paid", value: "paid" },
        { label: "aim", value: "aim" },
        { label: "discount", value: "discount" },
        { label: "idcard", value: "idcard" },
        { label: "replay", value: "replay" },
        { label: "shrink", value: "shrink" },
      ],
    };
  },
  computed: {
    ...mapState({
      pageObj: (state) => state.modulePage.moduledata,
      headericon: (state) => state.modulePage.data.headericon,
      menuList: (state) => state.modulePage.data.menu,
      slidesList: (state) => state.modulePage.data.slides,
    }),
    leftIcon() {
      try {
        return this.headericon.banner[0];
      } catch {
        return {};
      }
    },
    rightIcon() {
      try {
        return this.headericon.banner[1];
      } catch {
        return {};
      }
    },
  },
  components: {
    uploadpic,
    myUpload,
    LinkMenu,
  },
  created() {
    // iconObj: {
    //   //首页左右图标
    //   types: "headericon",
    //   banner: [
    //     {
    //       title: "",
    //       links: "",
    //       text: "头部菜单左分类",
    //       show: "1",
    //       piclink: "send-gift-o",
    //     },
    //     {
    //       title: "",
    //       links: "",
    //       text: "头部菜单右分类",
    //       show: "1",
    //       piclink: "send-gift-o",
    //     },
    //   ],
    // },
    //index 0 左侧图标 1右侧图标
  },
  mounted() {},
  methods: {
    addBannerSlides() {
      this.$store.commit("addBanner", "slides");
    },
    getSendRowSlides(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      if (result.title != "自定义链接") {
        this.setBannerItemSlides(result.desc, { index: result.index, name: "title" });
        this.setBannerItemSlides(result.links, {
          index: result.index,
          name: "links",
        });
      } else {
        this.setBannerItemSlides("自定义链接", {
          index: result.index,
          name: "title",
        });
        this.setBannerItemSlides(" ", { index: result.index, name: "links" });
      }
    },
    delBannerItemSlides(i, id) {
      this.$store.commit("delBanner", { index: i, key: "slides", id: id || 0 });
    },
    setBannerItemSlides(val, obj) {
      this.$store.commit("setBanner", {
        key: "slides",
        index: obj.index,
        val: val,
        name: obj.name,
      });
    },
    uploadPicSlides(pic, i) {
      this.setBannerItemSlides(pic, { index: i, name: "piclink" });
    },
    toCheckArrIndexSlides(i, status) {
      //排序
      var index2 = "";
      if (status == "up") {
        index2 = i - 1;
      } else {
        index2 = i + 1;
      }
      this.$store.commit("sortBanner", {
        key: "slides",
        index1: i,
        index2: index2,
        status: status,
      });
    },
    updateSlides(e, type) {
      this.$store.commit("setModuleName", { key: "slides", name: type, val: e });
    },

    load_lefticon(pic) {
      this.setIcon(pic, 0, "title");
    },
    load_righticon(pic) {
      this.setIcon(pic, 1, "title");
    },
    setMenuList(val, name) {
      this.$store.commit("setModuleName", { key: "menu", name: name, val: val });
    },
    delIcon(type) {
      if (type == 1) {
        this.leftIcon.piclink = "";
      } else {
        this.rightIcon.piclink = "";
      }
    },
    changeMenu(e) {
      this.$store.commit("setModuleName", {
        key: "headericon",
        name: "style",
        val: e,
      });
    },
    befau() {},

    setHeaderIcon(val, index, name) {
      this.$store.commit("setModuleName", {
        key: "headericon",
        name: name,
        val: val,
      });
    },
    setIcon(val, index, name) {
      var obj = {
        val: val,
        index: index,
        name: name,
      };

      this.$store.commit("setheadericon", obj);
    },
    updateInput(e, type) {
      this.$store.commit("setbaseedit", { label: type, val: e });
    },

    onSuccess_logo(pic) {
      // 上传logo
      this.$store.commit("setbaseedit", { label: "logo", val: pic });
    },
    loadSuccess_bj(pic) {
      //上传背景图片
      this.$store.commit("setbaseedit", { label: "background", val: pic });
    },
    uploadSuccessright(response) {
      if (response.code == 200 && response.code_desc == "请求成功") {
        var obj = {
          val: response.result,
          index: 1,
          name: "piclink",
        };
        this.$store.commit("setheadericon", obj);
      } else if (response.code == 400) {
        this.$message.error("上传失败！不支持的类型");
      }
    },
    uploadSuccessleft(response) {
      if (response.code == 200 && response.code_desc == "请求成功") {
        var obj = {
          val: response.result,
          index: 0,
          name: "piclink",
        };
        this.$store.commit("setheadericon", obj);
      } else if (response.code == 400) {
        this.$message.error("上传失败！不支持的类型");
      }
    },
    getsearchlink(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      this.$store.commit("setbaseedit", { label: "search", val: result.links });
    },
    getSendRow(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      if (result.title == "自定义链接") {
        this.setIcon(result.desc, result.index, "introduction");
        this.setIcon(result.links, result.index, "links");
      } else {
        this.setIcon(result.desc, result.index, "introduction");
        this.setIcon(result.links, result.index, "links");
      }
    },
    getSendRow2(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      if (result.title == "自定义链接") {
        this.setHeaderIcon(result.links, 0, "links");
      } else {
        this.setHeaderIcon(result.links, 0, "links");
      }
    },

    getSendRow3(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      if (result.title == "自定义链接") {
        this.setMenuList(result.links, "links");
      } else {
        this.setMenuList(result.links, "links");
      }
    },
  },
};
</script>

<style scoped lang="less">
.mar_10 {
  margin-top: 10px;
}

.containerImgs {
  position: relative;
  .deleBtm {
    position: absolute;
    right: 5px;
    top: 5px;
    z-index: 100;
    transform: scale(1.2);
  }
}
</style>
