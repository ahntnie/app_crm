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
            <div class="phone_header">
              <img src="./../../../assets/img/home/phone_header.png" alt />
            </div>
            <div
              class="lesson_top"
              @click="show_btn(1)"
              :style="{'background': headList.banner&&headList.banner.length == 0?'#fec700':'url('+$fnc.getImgUrl(headList.banner[0].piclink)+') no-repeat center top/100% 100% '}"
            >
              <div class="lesson_top_content">
                <div class="lesson_top_input">
                  <input type="text" placeholder="学设计上虎课网，每天进步一点点" />
                </div>
                <i class="el-icon-search"></i>
              </div>
              <div class="lesson_top_carousel">
                <div class="block" style="z-index: 10">
                  <el-carousel trigger="click" height="130px" style="z-index: 10;">
                    <el-carousel-item v-for="(item,index) in bannerList.banner" :key="index">
                      <img :src="$fnc.getImgUrl(item.piclink)" alt />
                    </el-carousel-item>
                  </el-carousel>
                </div>
              </div>
              <div class="index_control index_head" v-show="top_show">
                <div
                  class="control_item control_sanjiao on"
                  style="margin-top:70px"
                  v-show="top_show"
                >
                  <el-form>
                    <el-form-item label="背景图片：" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <div class="img_nav">
                          <img
                            :src="headList.banner && headList.banner.length == 0 ? '' : $fnc.getImgUrl(headList.banner[0].piclink) "
                            class="nav_view_pic"
                            alt
                          />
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

                    <el-col :span="12" class="tr pd_right_15 sizeColor_red"></el-col>

                    <el-divider></el-divider>
                    <el-form-item label="轮播图是否显示" :label-width="formLabelWidth">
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
          </div>
          <div class="phone_menu" @click="show_btn(2)">
            <div class="phone_menu_body">
              <div class="phone_menu_item" v-for="(item,i) in menuList.banner" :key="i">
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
          <!-- <div class="phone_part" @click="show_btn(3,Item)" v-for="(Item,y) in partList" :key="y">
            <div class="phone_part_body">
              <div class="phone_title" v-show="Item.title != ''">
                <p>
                  {{Item.title}}
                  <span>{{Item.title_en}}</span>
                </p>
              </div>
              <div class="phone_part_content" v-if="Item.style == 0">
                <div class="phone_part_one_img" v-for="(item,i) in Item.banner" :key="i">
                  <img :src="$fnc.getImgUrl(item.piclink)" alt />
                </div>
              </div>
              <div class="phone_part_content" v-else-if="Item.style == 1">
                <div class="phone_part_two_img" v-for="(item,i) in Item.banner" :key="i">
                  <img :src="$fnc.getImgUrl(item.piclink)" alt />
                </div>
              </div>
              <div class="phone_part_content" v-else-if="Item.style == 2">
                <div class="phone_part_three_img" v-for="(item,i) in Item.banner" :key="i">
                  <img :src="$fnc.getImgUrl(item.piclink)" alt />
                </div>
              </div>
              <div class="phone_part_content" v-else-if="Item.style == 3">
                <div class="phone_part_four_img" v-for="(item,i) in Item.banner" :key="i">
                  <img :src="$fnc.getImgUrl(item.piclink)" alt />
                </div>
              </div>
              <div class="index_control index_head" v-show="Item.part_show">
                <div class="control_item control_sanjiao on">
                  <el-form>
                    <el-form-item label="栏目是否显示" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-switch
                          v-model="Item.is_show"
                          active-color="#13ce66"
                          inactive-color="#999999"
                          hone_switch
                          :width="70"
                          active-value="1"
                          inactive-value="0"
                        ></el-switch>
                      </el-col>
                      <el-col :span="12" class="tr pd_right_15 sizeColor_red">
                        <el-button
                          :loading="$store.state.isLoading"
                          type="danger"
                          size="small"
                          @click="del_part(Item.id,y)"
                        >删除</el-button>
                      </el-col>
                    </el-form-item>
                    <el-form-item label="主标题" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-input v-model="Item.title" autocomplete="off"></el-input>
                      </el-col>
                    </el-form-item>
                    <el-form-item label="副标题" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-input v-model="Item.title_en" autocomplete="off"></el-input>
                      </el-col>
                    </el-form-item>
                    <el-form-item label="排序" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-input v-model="Item.sort"></el-input>
                      </el-col>
                    </el-form-item>
                    <el-form-item label="样式选择" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-select v-model="Item.style" placeholder="请选择">
                          <el-option
                            v-for="item in style_option"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                          ></el-option>
                        </el-select>
                      </el-col>
                    </el-form-item>
                    <upcard
                      class="module"
                      @sendDel="getSendDel(y)"
                      @send_baner_id="get_banner_id"
                      :data="Item.banner"
                      :cart="list_card"
                      :is_index="true"
                    ></upcard>
                  </el-form>
                </div>
              </div>
            </div>
          </div>
          <div class="bg_con add_banner" @click="add_part">
            <i class="el-icon-plus"></i>
          </div>-->

          <all-module-item
            style=" background-color: white;"
            @del_banner="get_banner_id"
            @show_btn="show_btn"
            @getSendDel="getSendDel"
            @del_part="del_part"
            :partListCon="partList"
          />

          <div class="phone_lesson" @click="show_btn(4)">
            <div class="phone_lesson_body">
              <div class="phone_title_lesson">
                <div class="phone_title_left">
                  <p>
                    {{shopList.title}}
                    <span>{{this.shopList.title_en}}</span>
                  </p>
                </div>
              </div>
              <div class="phone_course_content">
                <div class="lesson_article_item" v-for="(item,i) in this.shopList.pro" :key="i">
                  <div class="lesson_article_img">
                    <img :src="$fnc.getImgUrl(item.piclink)" alt />
                  </div>
                  <div class="lesson_article_content">
                    <p>{{item.title}}</p>
                    <p>
                      {{$fnc.toFixedZ(item.price)}}
                      <span>{{item.hit}}人最近报名</span>
                    </p>
                  </div>
                </div>
              </div>
              <div class="index_control index_head" v-show="lessonshow">
                <div class="control_item control_sanjiao on">
                  <el-form>
                    <el-form-item label="栏目是否显示" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <!--                                                是否显示本栏目-->
                        <el-switch
                          v-model="shopList.is_show"
                          active-color="#13ce66"
                          inactive-color="#999999"
                          :width="70"
                          class="hone_switch"
                          active-value="1"
                          inactive-value="0"
                        ></el-switch>
                      </el-col>
                      <el-col :span="12" class="tr pd_right_15 sizeColor_red"></el-col>
                    </el-form-item>
                    <el-form-item label="主标题" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-input v-model="shopList.title" autocomplete="off"></el-input>
                      </el-col>
                    </el-form-item>
                    <el-form-item label="副标题" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-input v-model="shopList.title_en" autocomplete="off"></el-input>
                      </el-col>
                    </el-form-item>
                    <upcard
                      @setId="setId"
                      :is_index="true"
                      class="shop shop"
                      @sendDel="getSendDel"
                      :data="shopList.pro"
                      :cart="list_item"
                    ></upcard>
                  </el-form>
                </div>
              </div>
            </div>
          </div>
          <div class="phone_news" @click="show_btn(3)">
            <div class="phone_news_body">
              <div class="phone_title_lesson">
                <div class="phone_title_left">
                  <p>{{pageis_show_new_title}}</p>
                </div>
              </div>
              <div class="phone_course_content">
                <div
                  class="news_list_item"
                  v-for="(item,i) in this.news_form.newslist.data"
                  :key="i"
                >
                  <div class="news_list_item_left">
                    <p>{{item.title}}</p>
                    <div class="news_list_item_other">
                      <span>
                        <i class="el-icon-view"></i>
                        {{item.hit}}
                      </span>
                      <!--                            <span>{{item.author}}</span>-->
                      <span>{{item.created_time |getTimeFormat}}</span>
                    </div>
                  </div>
                  <div class="news_list_item_right">
                    <img :src="$fnc.getImgUrl(item.piclink)" alt />
                  </div>
                </div>
              </div>
              <div class="index_control index_head" v-show="newsshow">
                <div class="control_item control_sanjiao on">
                  <el-form>
                    <el-form-item label="栏目是否显示" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <!--                                                是否显示本栏目-->
                        <el-switch
                          v-model="news_form.pageis_show_new"
                          active-color="#13ce66"
                          inactive-color="#999999"
                          :width="70"
                          class="hone_switch"
                          active-value="1"
                          inactive-value="0"
                        ></el-switch>
                      </el-col>
                      <el-col :span="12" class="tr pd_right_15 sizeColor_red"></el-col>
                    </el-form-item>

                    <el-form-item label="新闻标题" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-input
                          size="small"
                          clearable
                          placeholder="请输入新闻标题"
                          v-model="pageis_show_new_title"
                        ></el-input>
                      </el-col>
                    </el-form-item>

                    <el-form-item label="资讯分类选择" :label-width="formLabelWidth">
                      <el-col :span="12">
                        <el-cascader
                          :options="news_cate"
                          @change="sel_cate"
                          :props="optionProps"
                          :show-all-levels="false"
                          v-model="news_form.pageis_show_new_cate"
                          size="small"
                          change-on-select
                          placeholder="请选择资讯分类"
                          clearable
                        ></el-cascader>
                      </el-col>
                    </el-form-item>
                  </el-form>
                </div>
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
  </div>
</template>

<script>
import HeadTitle from "@/components/currency/HeadTitle.vue";
// import myUpload from "@/components/currency/MyUpload.vue";
import upcard from "@/components/currency/IndexSet_upload.vue";
import allModuleItem from "@/components/currency/page/all-module-item/all-module-item";
export default {
  name: "new_home",
  components: {
    HeadTitle,

    upcard,
    allModuleItem
  },
  data() {
    return {
      pageis_show_new_title: "推荐新闻",
      optionProps: {
        value: "id",
        label: "title",
        children: "z"
      },
      news_cate: [],
      news_form: {
        newslist: [],
        pageis_show_new: "", // 是否显示新闻开关
        pageis_show_new_cate: "" // 显示的分类
      },
      newsshow: false,
      header_iconList: [
        {
          title: "",
          id: ""
        },
        {
          title: "",
          id: ""
        }
      ],
      is_show_cate: "",
      copyright: "",
      action: "course",
      del_banner: "",
      del_module: "",
      list_footer: "list_footer",
      list_item: "list_lesson",
      list_menu: "list_menu",
      list_card: "list_card",
      menuListShow: 1,
      copyright_show: false,
      footer_show: false,
      lessonshow: false,
      ad_show: false,
      menu_show: false,
      carousel_show: false,
      top_show: false,
      header_show: false,
      top_del: {
        del_top_banner: [],
        del_top_menu: [],
        del_top_brand: [],
        del_top_day: [],
        del_top_find: [],
        del_top_list: [],
        del_top_shopList: [],
        del_top_adv: []
      },
      style_option: [
        {
          label: "1行1图",
          value: "0"
        },
        {
          label: "1行2图",
          value: "1"
        },
        {
          label: "1行3图",
          value: "2"
        },
        {
          label: "1+2",
          value: "3"
        }
      ],
      del_item: {
        delbannerList: [],
        delmenuList: [],
        delshopList: [],
        delpartList: []
      },
      //商品详情
      shopList: {
        is_show: "1",
        title: null,
        title_en: null,
        types: "product",
        pro: [
          {
            title: ""
          }
        ]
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
            desc: ""
          }
        ]
      },

      // 模块
      partList: [
        {
          banner: [
            {
              piclink: "",
              title: ""
            }
          ],
          title: "",
          title_en: ""
        }
      ],
      footerList: [
        {
          title: "",
          id: ""
        }
      ],
      //菜单选项
      menuList: {
        banner: [
          {
            title: null,
            piclink: null
          }
        ]
      },
      //轮播图
      bannerList: {
        banner: [
          {
            id: null,
            title: null,
            piclink: null
          }
        ]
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
            links: ""
          }
        ]
      },

      //头部文件
      topList: {
        title: "",
        logo: ""
      },
      searchList: [
        { title: "" },
        { title: "" },
        { title: "" },
        { title: "" },
        { title: "" },
        { title: "" }
      ],
      search_input: "",
      formLabelWidth: "120px"
    };
  },
  created() {
    this.get_info();
    this.getNewFenLeiTree();
  },
  methods: {
    sel_cate(id) {
      this.news_form.pageis_show_new_cate = id[0];
      var params = {};
      params.cate_id = id[0];
      params.page = 1;
      params.page_size = 10;
      this.$api.getNews.getNewsList(params).then(res => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.news_form.newslist = res.data.result;
        }
      });
    },
    getNewFenLeiTree() {
      var params = {};
      params.parent_id = "0";
      this.$api.getNewsFenlei.getNewsList(params).then(res => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.news_cate = res.data.result;
        }
      });
    },
    get_banner_id(item) {
      if (item.id != 0 && item.id != undefined) {
        this.del_banner += item.id + "@";
      }
    },
    setId(od) {
      console.log(od);
      this.$api.getPage.page_add_lesson({ id: od });
    },
    del_part(id) {
      //删除模块
      if (id != 0) {
        this.del_module += id + "@";
      }
    },

    save() {
      var temp = {};
      temp.iden = "course";
      temp.head = this.topList.title;
      temp.logo = this.topList.logo;

      temp.background = JSON.stringify(this.headList);
      temp.slide = JSON.stringify(this.bannerList);
      temp.navigation = JSON.stringify(this.menuList);
      temp.module = JSON.stringify(this.partList);

      var sort_str = "";
      this.shopList.pro.forEach(item => {
        sort_str = sort_str + item.id + "@";
      });
      let shop_List = {};
      shop_List = this.shopList;
      shop_List.pro = [];
      temp.product = JSON.stringify(shop_List);
      temp.del_module = this.del_module;
      temp.del_banner = this.del_banner;
      temp.is_show_cate = this.is_show_cate;
      temp.header = JSON.stringify(this.header_iconList);

      temp.pageis_show_new = this.news_form.pageis_show_new;
      temp.pageis_show_new_title = this.pageis_show_new_title;
      temp.pageis_show_new_cate = this.news_form.pageis_show_new_cate;
      this.$api.getPage.changeindex(temp).then(res => {
        if (res.data.code == 200) {
          this.$api.getPage
            .page_sort_lesson({ sort_str: sort_str })
            .then(res => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess("");
                this.get_info();
              }
            });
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
          { id: "", cate: "", title: "", piclink: "", links: "", desc: "" }
        ]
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
        pro: [{}]
      };
    },
    get_info() {
      this.Initialize_array();
      this.$api.getPage.getindex({ iden: "course" }).then(res => {
        if (res.data.code == 200) {
          this.topList.title = res.data.result.head;
          this.topList.logo = res.data.result.logo;
          this.headList = res.data.result.info.background || { banner: [] };
          this.bannerList = res.data.result.info.slide;
          this.menuList = res.data.result.info.navigation;
          this.shopList = res.data.result.info.product;
          this.partList = res.data.result.module;
          this.footerList = res.data.result.footer;
          this.searchList = res.data.result.product_cate;
          this.copyright = res.data.result.copyright;
          this.is_show_cate = res.data.result.is_show_cate;
          this.header_iconList = [];
          this.header_iconList.push(res.data.result.header[0]);
          this.header_iconList.push(res.data.result.header[1]);

          this.news_form.pageis_show_new = res.data.result.pageis_show_new;
          this.news_form.pageis_show_new_cate =
            res.data.result.pageis_show_new_cate;
          this.sel_cate(this.news_form.pageis_show_new_cate);
          if (res.data.result.pageis_show_new_title) {
            this.pageis_show_new_title = res.data.result.pageis_show_new_title;
          }
        }
      });
    },
    homeAdd() {
      //写入数据库
    },
    judge(args, flag) {
      //奇偶数判断
      var odd = [];
      var even = [];
      var length = args.length || 0;
      for (var i = 0; i <= length - 1; i++) {
        if (i % 2 == 0) {
          odd.push(i);
        } else {
          even.push(i);
        }
      }
      if (flag == "odd") {
        return odd;
      } else {
        return even;
      }
    },
    getSendDel(obj) {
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
          this.$api.getPage.page_del_lesson({ id: obj.id });
          break;
        case "module":
          this.del_item.delpartList.push(obj.id);
          break;
        case "footer":
          this.del_item.delpartList.push(obj.id);
          break;
      }
    },

    del_headerbj() {
      //删除背景图片
      this.headList.piclink = "";
    },
    topuploadSuccess(response) {
      //上传图片
      if (response.code == 200 && response.code_desc == "请求成功") {
        this.topList.logo = response.result;
        this.$message.success("上传成功");
      } else if (response.code == 400) {
        this.$message.error("上传失败！不支持的类型");
      }
    },
    uploadSuccess(response) {
      //上传图片
      if (response.code == 200 && response.code_desc == "请求成功") {
        if (this.headList.banner.length == 0) {
          this.headList.banner.push({ piclink: "" });
        }
        this.headList.banner[0].piclink = response.result;
        this.$message.success("上传成功");
      } else if (response.code == 400) {
        this.$message.error("上传失败！不支持的类型");
      }
    },
    show_btn(id, Item) {
      //显示 修改窗口按钮
      this.top_show = false;
      this.menu_show = false;
      this.partList.forEach(function(item) {
        item.part_show = false;
      });
      this.lessonshow = false;
      this.newsshow = false;
      switch (id) {
        case 1:
          this.top_show = true;
          break;
        case 2:
          this.menu_show = true;
          break;
        case 5:
          Item.part_show = true;
          break;
        case 4:
          this.lessonshow = true;
          break;
        case 3:
          this.newsshow = true;
          break;
      }
    }
  },
  watch: {
    //查询参数改变，再次执行数据获取方法
    $route() {
      this.Initialize_array();
      this.get_info();
    }
  },
  filters: {
    toFix(val) {
      return parseFloat(val).toFixed(2);
    }
  }
};
</script>

<style scoped>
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
  background-color: #ffffff;
  margin-left: 50px;
  margin-top: 50px;
  position: relative;
  border: 1px solid #e2e2e2;
}
.phone_top {
  width: 100%;
}
.phone_header {
  width: 100%;
  height: 75px;
  position: relative;
  border: 1px solid transparent;
}

.phone_header img {
  width: 100%;
  /*z-index: 5;*/
}

/**************顶部背景图片****************/
.lesson_top {
  width: 100%;
  height: 190px;
  position: relative;
  cursor: pointer;
  border: 1px solid transparent;
  z-index: 99;
}
.lesson_top:hover {
  border: 1px dashed red;
}
.lesson_top_bj {
  width: 100%;
}
.lesson_top_bj img {
  width: 100%;
}
.lesson_top_content {
  width: 100%;

  padding: 0 15px;
  display: flex;
  flex-wrap: nowrap;
  justify-content: center;
  align-items: center;
  position: absolute;
  top: 15px;
}
.lesson_top_input {
  width: 90%;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding-right: 10px;
}
.lesson_top_input input {
  width: 100%;
  height: 100%;
  padding: 0 30px;
  background-color: #f0f0f0;
  font-size: 12px;
  color: #babdc2;
  text-align: center;
  border-radius: 20px;
}


/***************轮播图**********************/
.lesson_top_carousel {
  width: 100%;
  height: 130px;
  padding: 0 15px;
  position: absolute;
  top: 55px;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  overflow: hidden;
  cursor: pointer;
  z-index: 10;
  border: 1px solid transparent;
}
/* .lesson_top_carousel:hover {
  border: 1px dashed red;
} */
.lesson_top_carousel img {
  width: 100%;
  height: 100%;
}

/***************菜单栏**********************/
.phone_menu {
  width: 100%;
  margin: 0 auto;
  background-color: #fff;
  border-radius: 5px;
  height: 150px;
  z-index: 10;
  padding: 0px 10px 10px 10px;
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

.phone_part {
  width: 100%;
  background-color: white;
  margin: 15px 0;
  position: relative;
  border: 1px solid transparent;
}
.phone_part_body {
  width: 90%;
  margin: 0 auto;
}
.phone_part:hover {
  border: 1px dashed red;
}
.phone_title {
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  height: 50px;
}
.phone_title p {
  font-size: 20px;
  color: #2f2f2f;
  font-weight: bold;
}
.phone_title span {
  font-size: 14px;
  color: #d4d4d4;
  font-weight: 400;
}
.phone_part_content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}
.phone_part_one_img {
  width: 100%;
  padding-bottom: 10px;
}
.phone_part_one_img img {
  width: 100%;
  border-radius: 8px;
}
.phone_part_two_content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}

.phone_part_two_img {
  width: 48%;
  padding: 5px 0;
}
.phone_part_two_img img {
  width: 100%;
  border-radius: 8px;
}
.phone_part_three_content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}
.phone_part_three_img {
  width: 32%;
  padding: 5px 0;
}
.phone_part_three_img img {
  width: 100%;
  border-radius: 8px;
}
.phone_part_four_img:nth-of-type(3n + 1) {
  width: 100%;
  border-radius: 8px;
  padding: 5px 0;
}

.phone_part_four_img:nth-of-type(3n + 2),
.phone_part_four_img:nth-of-type(3n + 3) {
  width: 48%;
  border-radius: 8px;
  padding: 5px 0;
}
.phone_part_four_img img {
  width: 100%;
  border-radius: 8px;
}
.phone_part_five_content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 300px;
}
.phone_part_five_left {
  width: 49%;
  height: 100%;
  border-radius: 8px;
}
.phone_part_five_left_img {
  width: 100%;
  height: 100%;
  padding: 5px 0;
}
.phone_part_five_right {
  width: 49%;
  height: 100%;
  border-radius: 8px;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: center;
}
.phone_part_five_right_img {
  width: 100%;
  height: 50%;
  padding: 5px 0;
}
.phone_part_five_left_img img,
.phone_part_five_right_img img {
  width: 100%;
  height: 100%;
  border-radius: 8px;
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
.phone_lesson {
  width: 100%;
  border: 1px solid transparent;
}
.phone_lesson:hover {
  border: 1px dashed red;
}
.phone_lesson_body {
  width: 92%;
  margin: 0 auto;
  position: relative;
}
.phone_title_lesson {
  width: 100%;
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
.lesson_article_item {
  width: 100%;
  height: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.lesson_article_img {
  width: 35%;
}
.lesson_article_img img {
  width: 100%;
  height: 70px;
  border-radius: 5px;
}

.lesson_article_content {
  width: 62%;
  height: 100%;
  display: flex;
  flex-flow: column;
  justify-content: space-between;
  align-items: flex-start;
}
.lesson_article_content p:nth-of-type(1) {
  font-size: 13px;
  color: #000000;
  line-height: 20px;
  text-align: justify;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
.lesson_article_content p:nth-of-type(2) {
  font-size: 14px;
  font-weight: bold;
  color: #ea6c2b;
  line-height: 20px;
  text-align: left;
}
.lesson_article_content p:nth-of-type(2) span {
  font-size: 12px;
  color: #626262;
  font-weight: normal;
  padding-left: 10px;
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
.phone_news {
  width: 100%;
  border: 1px solid transparent;
}
.phone_news:hover {
  border: 1px dashed red;
}
.phone_news_body {
  width: 92%;
  margin: 0 auto;
  position: relative;
}
.news_list_item {
  width: 100%;
  background-color: white;
  height: 95px;
  margin: 0 auto;
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  border-bottom: 1px solid #f5f5f5;
}
.news_list_item_right {
  width: 35%;
  height: 80px;
  border-radius: 6px;
  overflow: hidden;
}
.news_list_item_right img {
  width: 100%;
  height: 100%;
}
.news_list_item_left {
  width: 65%;
  height: 80px;
  display: flex;
  flex-flow: column;
  justify-content: space-between;
  padding-right: 10px;
}
.news_list_item_left p {
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #000000;
  text-align: justify;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.news_list_item_other {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
}
.news_list_item_other span {
  font-size: 12px;
  color: #a8a8a8;
}
.news_list_item_otherspan:nth-of-type(1) {
  display: flex;
  height: 20px;
  align-items: center;
}
</style>
