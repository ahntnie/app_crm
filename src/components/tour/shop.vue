<template>
  <div class=" clearfix">
    <tableComponents :pagination="{ currentPage: currentPage1, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch"
      :searchData="userSearchData" :isHaveExport="false" @toAdd="add">
      <template v-slot:table>
        <el-table ref="multipleTable" stripe v-loading="loading" header-row-class-name="head_color" :data="list.data"
          tooltip-effect="dark" style="width: 99.8%" :default-sort="{ prop: 'sort' }"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="55">
            <template slot-scope="scope">
              <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off"
                size="small"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="商品图片" width="100" align="center">
            <template slot-scope="scope">
              <div class="img_bor">
                <img :src="$fnc.getImgUrl(scope.row.piclink)" alt />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="标题" min-width="220">
            <template slot-scope="scope" style="vertical-align: text-top;">
              <div class="tab_div">
                <div>{{ scope.row.title }}</div>
                <div>
                  <span></span>
                  <span class="rat" v-show="scope.row.is_exchange == '1'">积分兑换</span>
                  <span class="rat mar_lf_15" v-show="scope.row.is_publicflat == '1'">公排</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="售价" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>成人价：</span>
                  <span>{{ scope.row.price }}</span>
                </div>
                <div>
                  <span>儿童价：</span>
                  <span>{{ scope.row.baby_price }}</span>
                </div>
                <div>
                  <span>成本价：</span>
                  <span>{{ scope.row.cost_price }}</span>
                </div>
                <div>
                  <span>PV值：</span>
                  <span>{{ scope.row.pv }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="商品信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>真实销量：</span>
                  <span>{{ scope.row.real_sale }}</span>
                </div>
                <div>
                  <span>库存总量：</span>
                  <span>{{ scope.row.stock }}</span>
                </div>
                <div>
                  <span>赠送积分：</span>
                  <span>{{ scope.row.send_score }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="是否置顶" v-if="!item.is_check" min-width="130" show-overflow-tooltip>
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.is_top" active-color="#1aad19"
                inactive-color="#ffffff" active-text="置顶" inactive-text="未置顶" active-value="1"
                @change="getIstop($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="是否审核" min-width="130" v-if="item.is_check" show-overflow-tooltip>
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.is_check" active-color="#13ce66"
                inactive-color="#ffffff" active-text="审核" inactive-text="未审核" active-value="1"
                @change="getIskeck($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="215">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" type="primary"
                  @click="updateNews(scope.row.id)">编辑</el-button>
                <el-button :loading="$store.state.isLoading" @click="ewm_show(scope.row.qr)" size="mini">二维码</el-button>
                <el-button :loading="$store.state.isLoading" @click="uploadVideo(scope.row.id, scope.row.video)"
                  size="mini">短视频</el-button>
                <el-button :loading="$store.state.isLoading" @click="copyproduct(scope.row.id)"
                  size="mini">复制商品</el-button>

                <el-button :loading="$store.state.isLoading" @click="edit_price_btn(scope.row.id)"
                  size="mini">编辑价格</el-button>
                <el-button :loading="$store.state.isLoading" @click="
                  $router.push({
                    path: '/index/tour/trip',
                    query: { id: scope.row.id }
                  })
                  " size="mini">编辑行程</el-button>
                <el-button :loading="$store.state.isLoading" type="success"
                  @click="edit_rich_btn('price_readme', scope.row)" size="mini">编辑费用说明
                </el-button>
                <el-button :loading="$store.state.isLoading" type="success"
                  @click="edit_rich_btn('book_needknow', scope.row)" size="mini">编辑预订须知
                </el-button>
                <!-- <el-button :loading='$store.state.isLoading'
                                    @click="addactivity(scope.row.id)"
                  size="mini">添加活动商品</el-button>-->
                <el-button :loading="$store.state.isLoading" size="mini" type="danger"
                  @click="deleteShopItem(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <el-button :loading="$store.state.isLoading" v-if="item.show == '1'" type="primary" size="mini"
          @click="upShow('0')">下架</el-button>
        <el-button :loading="$store.state.isLoading" v-if="item.show == '0'" type="primary" size="mini"
          @click="upShow('1')">上架</el-button>
        <el-button :loading="$store.state.isLoading" v-if="item.is_check" type="primary" size="mini"
          @click="upischeckAll">审核</el-button>
        <el-button :loading="$store.state.isLoading" type="primary" size="mini" @click="deleteLises">删除</el-button>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="上传视频" :append-to-body="true" :visible.sync="dialogFormVisible">
      <uploadVideo @send_url="rev_send_url" :pro_src="formVideo.video"></uploadVideo>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" title="二维码" class="tc" :append-to-body="true" :visible.sync="ewmdio"
      width="370px" center>
      <iframe :src="qr_url" width="75%" height="250" frameborder="0" class="iframe_img"></iframe>
      <span slot="footer" class="dialog-footer">
        <el-button :loading="$store.state.isLoading" @click="ewmdio = false">取 消</el-button>
      </span>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" :title="edit_rich_form.type == 'price_readme' ? '编辑费用说明' : '编辑预订须知'
      " class="rich_dia" top="10px" :append-to-body="true" :visible.sync="dia_editor" @close="close_editor">
      <el-button :loading="$store.state.isLoading" type="primary" @click="saveEditRich">保 存</el-button>
      <el-row type="flex" :gutter="15">
        <div :span="6" style="padding-right: 30px">
          <div id="diy-phone">
            <div class="diy-phone-header">
              <i class="diy-phone-receiver"></i>
              <div class="diy-phone-title j-pagetitle"></div>
            </div>
            <div class="diy-phone-contain" id="j-materialPrev">
              <dl class="mgt20">
                <dt>
                  <div class="single-summary shop-content-box" v-html="edit_rich_form.content"></div>
                </dt>
              </dl>
            </div>
            <i class="diy-phone-footer"></i>
          </div>
        </div>
        <div :span="12" style="margin-top: 40px">
          <ue v-model="edit_rich_form.content" v-loading="!dia_editor" v-if="dia_editor" :value="edit_rich_form.content"
            style="width: 375px" upload-url="/api/common/upload/index/" fileName="file" />
          <!-- <editor
            v-show="!shopdetail_type "
            class="editor"
            :config="config"
            v-model="shopInfo.content"
            upload-url="/api/common/upload/index/"
            fileName="file"
          />-->
        </div>
      </el-row>

    </el-dialog>
    <el-dialog :close-on-click-modal="false" title="编辑价格" class="rich_dia" center width="1100px" :append-to-body="true"
      :visible.sync="dia_price">
      <tour_price :shopid="price_shopid" ref="tour"></tour_price>
    </el-dialog>
  </div>
</template>
<script>
import uploadVideo from "@/components/currency/uploadvideo";
import ue from "@/components/currency/Ue/ue.vue";
import tour_price from "@/components/currency/tour_price.vue";
import { tourShopSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: tourShopSearchData,
      price_shopid: null,
      dia_price: false,
      edit_rich_form: {
        id: null,
        type: null,
        content: ""
      },
      price_readme: "",
      dia_editor: false,
      qr_url: "",
      activity_form: {
        id: ""
      },

      activity: "", //活动场景
      time_option: [], //时区
      activity_option: {}, //活动场景
      activity_show: false,
      is_cj: "",
      shop_href: "",
      collectdata: {
        text: ""
      },
      collect_show: false,
      loading: false,
      currentPage1: 1,
      list: this.$store.state.shopSlist,
      pageSize: 10,
      multipleSelection: [],
      sort: "",
      Video: "",
      formVideo: {
        video: "",
        id: ""
      },
      dialogFormVisible: false,
      videoFlag: false, //刚开始的时候显示为flase
      videoUploadPercent: "0%", //进度条刚开始的时候为0%
      item: {
        show: this.$route.query.show || "1",
        sid: this.$route.query.sid || ""
      },
      searchAll: {
        show: this.$route.query.show,
        sid: this.$route.query.sid || "",
        stock: this.$route.query.stock
      },
      ewmdio: false
    };
  },
  components: {
    uploadVideo,
    ue,
    tour_price
  },

  methods: {
    saveEditRich() {
      var params = {};
      params.id = this.edit_rich_form.id;
      params.sku_json = this.edit_rich_form.sku_json;
      switch (true) {
        case this.edit_rich_form.type == "price_readme":
          params.price_readme = this.edit_rich_form.content;
          break;
        case this.edit_rich_form.type == "book_needknow":
          params.book_needknow = this.edit_rich_form.content;
          break;
        default:
          break;
      }

      this.$api.getShops.updataShopsItem(params).then(res => {
        if (res.data.code == 200 && res.data.result) {
          this.edit_rich_form = {};
          this.dia_editor = false;
          this.$fnc.alertSuccess({
            text: "修改成功"
          });
          this.getSearchShps();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    get_tourlist() {
      this.$api.getPage.get_triplist({ id: 2 }).then(res => {
        if (res.data.code == 200) {
        }
      });
    },
    edit_price_btn(id) {
      this.price_shopid = id;
      this.dia_price = true;
    },
    close_rich() {
      this.dia_editor = false;
      this.$store.dispatch("getShopsAll", this.searchAll);
    },
    close_editor() {
      // this.$refs.rich.clear_text();
      // this.edit_rich_form = {};
    },
    edit_rich_btn(type, item) {
      this.edit_rich_form.content = "";
      if (type == "price_readme") {
        this.edit_rich_form.content = item.price_readme;
      } else {
        this.edit_rich_form.content = item.book_needknow;
      }
      this.edit_rich_form.id = item.id;
      this.edit_rich_form.sku_json = item.sku_json;
      this.edit_rich_form.type = type;
      this.dia_editor = true;
    },
    uploadVideo(id, video) {
      this.dialogFormVisible = true;
      this.formVideo.id = id;
      this.formVideo.video = video || "";
    },
    rev_send_url(val) {
      var params = {};
      this.formVideo.video = val.video_url;
      this.formVideo.video_pic = val.video_pic;
      this.formVideo.video_id = val.video_id;
      params = this.formVideo;
      this.$api.getShops.setVideo(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "添加成功" });
          this.dialogFormVisible = false;
          this.$store.dispatch("getShopsAll", this.searchAll);
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    ewm_show(qr) {
      this.ewmdio = true;
      this.qr_url = qr;
    },
    sel_event(val) {
      if (val == 4) {
        this.$set(this.activity_form, "group_face", "0");
      }
      if (val == 7) {
        this.$api.getShops.get_limittime({}).then(res => {
          if (res.data.code == 200) {
            this.time_option = res.data.result;
            this.time_option.forEach(item => {
              var str1 = this.getTimeFormat(item.begin_time);
              var str2 = this.getTimeFormat(item.end_time);
              item.time_str = str1 + "---" + str2;
            });
          }
        });
      }

      for (var k in this.activity_option) {
        val == k ? (this.activity = this.activity_option[k]) : "";
      }
    },
    get_activity_option() {
      this.$api.getShops.get_activitylist({}).then(res => {
        if (res.data.code == 200) {
          this.activity_option = res.data.result;
        }
      });
    },
    getTimeFormat(time) {
      //time 1398250549490
      //时间数字转2014-04-23 18:55:49 格式
      // php 后端时间戳返回10位数，补3个 000
      if (time == "0" || time == "0000") {
        return "----";
      }
      time = time + "";
      var date = "";
      if (time.length >= 13) {
        date = new Date(parseInt(time));
      } else {
        date = new Date(parseInt(time + "000"));
      }
      var Y = date.getFullYear() + "-";
      var M =
        (date.getMonth() + 1 < 10
          ? "0" + (date.getMonth() + 1)
          : date.getMonth() + 1) + "-";
      var D =
        (date.getDate() < 10 ? "0" + date.getDate() : date.getDate()) + " ";
      var h =
        (date.getHours() < 10 ? "0" + date.getHours() : date.getHours()) + ":";
      var m =
        (date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes()) +
        ":";
      var s =
        date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
      return Y + M + D + h + m + s;
    },
    add_activity_submit() {
      var params = this.activity_form;
      this.$api.getShops.add_event(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess("添加成功");
          this.$store.commit("addbreadcrumbs", {
            title: "旅游活动商品",
            url: `/index/shop/event?action=${this.activity_form.types}`
          });
          this.$router.push({
            path: "/index/shop/event",
            query: { action: this.activity_form.types }
          });
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    addactivity(id) {
      this.activity_form.id = id;
      this.activity_show = true;
    },
    sorta(a, b) {
      return b - a;
    },
    sortNew(index, row) {
      var params = {};
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getShops.sortProduct(params).then(res => {
        if (res.data.code == 200 && res.data.result) {
          this.$store.dispatch("getShopsAll", this.searchAll);
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    collect_btn() {
      //采集按钮
      var url = this.collectdata.text;
      this.$api.getShops.collect({ web: url }).then(res => {
        if (res.data.code == 200) {
          if (res.data.result) {
            this.shop_href = res.data.result;
            this.$fnc.alertSuccess({ text: "采集成功,请点击链接跳转新页面" });
          } else {
            this.$fnc.alertError("采集失败");
          }

          // this.collect_show =false ;
          // nwin = window.open(res.data.result);
          // console.log(nwin)
        } else {
          this.$fnc.alertError("采集失败");
          this.collect_show = false;
        }
      });
    },
    collect_flag() {
      this.collectdata.text = "";
      this.collect_show = !this.collect_show;
    },
    copyproduct(id) {
      var params = {};
      params.id = id;
      this.$api.getShops.coprPouduct(params).then(res => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "复制成功" });
          var paramsss = this.searchAll;
          paramsss.page = "";
          paramsss.page_size = this.pageSize;
          (paramsss.types = 9), this.$store.dispatch("getShopsAll", paramsss);
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    getItem(obj) {
      this.loading = true;
      this.item = obj;
      for (var i in this.item) {
        obj[i] = this.item[i];
      }
      this.searchAll = obj;
      var _this = this;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.$store.dispatch("getShopsAll", obj).then(function () {
        _this.loading = false;
      });
    },
    getSearch(obj) {
      this.loading = true;
      for (var i in this.item) {
        obj[i] = this.item[i];
      }
      this.searchAll = obj;
      var _this = this;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.$store.dispatch("getShopsAll", obj).then(function () {
        _this.loading = false;
      });
    },
    add() {
      this.$store.commit("setShopsItemId", "");
      //   this.$router.push("/index/shop/addproduct");
      let routeData = this.$router.resolve({
        path: "/index/tour/addproduct"
      });
      window.open(routeData.href, "_blank");
    },

    beforeUploadVideo(file) {
      //视频上传之前判断他的大小
      const isLt10M = file.size / 1024 / 1024 < 100;
      if (!isLt10M) {
        this.$message.error("上传视频大小不能超过100MB哦!");
        return false;
      }
    },
    uploadVideoProcess(event, file, fileList) {
      //视频上传的时候获取上传进度传给进度条
      this.videoFlag = true;
      this.videoUploadPercent = parseInt(file.percentage);
    },
    handleVideoSuccess(res, file) {
      //视频上传成功之后返回视频地址
      this.videoFlag = false;
      this.videoUploadPercent = 0;
      this.formVideo.video = res.result;
    },
    getShopsAll(page, page_size) {
      this.loading = true;
      var sid = this.$route.query.sid || "";
      var _this = this;
      this.$store.dispatch("getShopsAll", { page, page_size, sid });
      setTimeout(() => {
        _this.loading = false;
      }, 1000);
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.$store.dispatch("getShopsAll", params);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.$router.push(this.$route.path + "?page=" + val);
    },
    updateNews(id) {
      let routeData = this.$router.resolve({
        path: "/index/tour/addproduct",
        query: { id: id }
      });
      window.open(routeData.href, "_blank");
    },
    deleteShopItem(id) {
      this.$swal({
        title: "您确定要删除这条信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          var data = { id };
          this.$api.getShops.deleteShopItem(data).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.$store.dispatch("getShopsAll", this.searchAll);
            } else {
              this.$fnc.alertError("删除失败！", res.data.result);
            }
          });
        }
      });
    },
    toggleSelection(rows) {
      if (rows) {
        rows.forEach(row => {
          this.$refs.multipleTable.toggleRowSelection(row);
        });
      } else {
        this.$refs.multipleTable.clearSelection();
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    getIstop(val, row) {
      var params = {};
      params.id = row.id;
      params.is_top = val;
      this.$api.getShops.isTop(params).then(res => {
        if (res.data.code == 200) {
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    getIskeck(val, row) {
      var params = {};
      params.id = row.id;
      params.is_check = val;
      this.updata(params);
    },
    upischeckAll() {
      if (this.multipleSelection.length != 0) {
        var id_str = "";
        var params = {};
        for (var i in this.multipleSelection) {
          id_str += this.multipleSelection[i].id + "@";
        }
        params.check_type = "0";
        params.id_str = id_str;
        this.$api.getShops.updateCheck(params).then(res => {
          if (res.data.code == 200 && res.data.result) {
            this.$fnc.alertSuccess({ text: title });
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    upShow(show) {
      if (this.multipleSelection.length != 0) {
        var id_str = "";
        var title = show == "1" ? "上架成功" : "下架成功";
        var params = {};
        for (var i in this.multipleSelection) {
          id_str += this.multipleSelection[i].id + "@";
        }
        params.show_type = show;
        params.id_str = id_str;
        this.$api.getShops.updateAll(params).then(res => {
          if (res.data.code == 200) {
            this.$store.dispatch("getShopsAll", this.searchAll);
            this.$fnc.alertSuccess({ text: title });
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    deleteLises() {
      //批量删除
      var str = "";
      if (this.multipleSelection.length <= 0) {
        this.$message.error("未选择批量删除");
      } else {
        for (var i in this.multipleSelection) {
          str += this.multipleSelection[i].id + "@";
        }
        // str = str.slice(0,-1);
        this.$swal({
          title: "您确定要删除这些信息吗",
          text: "删除后将无法恢复，请谨慎操作！",
          type: "warning",
          showCancelButton: true,
          confirmButtonColor: "#DD6B55",
          confirmButtonText: "是的，我要删除",
          cancelButtonText: "容我三思"
        }).then(willDelete => {
          if (willDelete.value) {
            var data = { id_str: str };
            this.$api.getShops.deleteShopItemsAll(data).then(res => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这些信息。", "success");
                this.$store.dispatch("getShopsAll", this.searchAll);
              } else {
                this.$swal("删除失败！", res.data.result, "success");
              }
            });
          }
        });
      }
    },
    updata(row, title) {
      title = title || "";
      var params = {};
      params = row;
      this.$api.getShops.updataShopsItem(params).then(res => {
        if (res.data.status == 1 && res.data.code == 200) {
          if (params.sort) {
            this.$store.dispatch("getShopsAll", this.searchAll);
          }
          if (title != "") {
            this.$fnc.alertSuccess({ text: title }); //成功弹出框
            this.$store.dispatch("getShopsAll", this.searchAll);
          }
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
          this.$store.dispatch("getShopsAll", this.searchAll);
        }
      });
    },
    sorta(a, b) {
      return b - a;
    },

    getSearchShps() {
      var params = this.searchAll;
      // console.log(params);
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      params.types = 9;
      this.$store.dispatch("getShopsAll", params);
      this.currentPage1 = Number(this.$route.query.page) || 1;
    }
  },
  beforeCreate() { },
  created() {
    if (this.$route.path.indexOf("suppliershops") >= 0) {
      this.searchAll.is_supplier = 1;
      this.item.is_supplier = 1;
    }
    this.is_cj = JSON.parse(localStorage.getItem("limit"));
    this.getSearchShps();
    this.get_activity_option();
    this.get_tourlist();
  },
  computed: {
    getMaterial() {
      return this.$store.state.shopSlist;
    }
  },
  watch: {
    getMaterial(val) {
      this.list = val;
    },
    $route(to, from) {
      this.getSearchShps();
    }
  }
};
</script>
<style lang="less" scoped></style>
