<template>
  <div class="clearfix">
    <el-dialog
      :close-on-click-modal="false"
      title="批量修改商品分类"
      :append-to-body="true"
      :visible.sync="showCate"
      width="600px"
      center
    >
      <el-form>
        <el-form-item label="商品栏目" style="margin-bottom: 0px">
          <el-col :span="14">
            <el-col
              :span="24"
              v-for="(domain, index) in formLabelAlign"
              :key="index"
            >
              <el-col :span="20" class="mr">
                <el-cascader
                  :options="productCateOption"
                  :props="optionProps"
                  :show-all-levels="false"
                  change-on-select
                  style="width: 100%"
                  v-model="domain.value"
                  placeholder="请选择栏目"
                ></el-cascader>
              </el-col>

              <el-col :span="1" v-if="index == 0">
                <el-button
                  :loading="$store.state.isLoading"
                  @click="addDomain"
                  type="primary"
                  icon="el-icon-plus"
                ></el-button>
              </el-col>
              <el-col :span="1" v-if="index > 0">
                <el-button
                  :loading="$store.state.isLoading"
                  @click.prevent="removeDomain(domain)"
                  type="danger"
                  icon="el-icon-delete"
                ></el-button>
              </el-col>
            </el-col>
          </el-col>
        </el-form-item>
        <el-form-item label="商品：">
          <el-col>
            <el-tag
              v-for="(tag, t) in pid_str_cn"
              :key="t"
              closable
              style="margin: 0 10px"
              @close="delPidCn(t)"
            >
              {{ tag }}
            </el-tag>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-col class="lh size_12 sizeColor">
            <div>
              PS：选择商品相关分类，点击选择栏目左侧 "[+]"
              可增加所属分类选择器，就是指一个产品可以放在多个分类下
            </div>
          </el-col>
        </el-form-item>
        <div class="tc" style="width: 100%">
          <el-button
            :loading="$store.state.isLoading"
            type="primary"
            @click="changeCateBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      title="审核商品"
      :append-to-body="true"
      :visible.sync="check_show"
      width="800px"
      class="tl size_13"
    >
      <el-form ref="form" label-width="120px">
        <el-form-item label="状态：">
          <el-col :span="12">
            <el-radio-group v-model="check_form.is_check">
              <el-radio label="0">未审核</el-radio>
              <el-radio label="1">已审核</el-radio>
              <el-radio label="3">驳回</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="备注：">
          <el-col :span="12">
            <el-input
              size="small"
              clearable
              type="text"
              v-model="check_form.reback_msg"
              placeholder="请输入备注"
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            type="primary"
            @click="check_shop_btn()"
            >确 定</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>
    <el-dialog
      title="采集"
      :visible.sync="collect_show"
      width="30%"
      :close-on-click-modal="false"
    >
      <el-form ref="form" :model="collectdata" label-width="80px">
        <el-form-item label="采集文本" prop="title">
          <el-col :span="24">
            <el-input
              v-model="collectdata.text"
              autocomplete="off"
              size="small"
            ></el-input>
          </el-col>
          <p style="text-align: left">
            采集阿里巴巴商品，网址：https://re.1688.com/，注意必须登陆后复制链接采集才能成功
            ==》
            <a style="color: red" href="https://re.1688.com/" target="_blank"
              >链接</a
            >
          </p>
        </el-form-item>
        <el-button
          :loading="$store.state.isLoading"
          @click="collect_btn"
          type="primary"
          size="small"
          style="margin-left: 10px"
          >采集</el-button
        >
      </el-form>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      title="上传视频"
      :append-to-body="true"
      :visible.sync="dialogFormVisible"
    >
      <uploadVideo
        @send_url="rev_send_url"
        :pro_src="formVideo.video"
        v-if="dialogFormVisible"
      ></uploadVideo>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      title="二维码"
      class="tc"
      :append-to-body="true"
      :visible.sync="ewmdio"
      width="370px"
      center
    >
      <iframe
        :src="qr_url"
        width="75%"
        height="250"
        frameborder="0"
        class="iframe_img"
      ></iframe>
      <span slot="footer" class="dialog-footer">
        <el-button :loading="$store.state.isLoading" @click="ewmdio = false"
          >取 消</el-button
        >
      </span>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="复制商品"
      :modal-append-to-body="false"
      :visible.sync="copy_show"
      class="tl size_13"
      width="800px"
    >
      <el-form ref="data" class="mar_top" label-width="150px">
        <el-form-item label="商品分类选择：">
          <el-cascader
            :options="productCateOption"
            :props="optionProps"
            :show-all-levels="false"
            v-model="copy_form.cate_id"
            size="small"
            change-on-select
            placeholder="商品分类"
            clearable
          ></el-cascader>
        </el-form-item>

        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            size="medium"
            type="primary"
            @click.prevent="copy_shop_btn()"
            >复制</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>

    <tableComponents
      :pagination="{ currentPage: currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      @toAdd="add"
    >
      <template v-slot:headRight>
        <div
          class="fx head-right-icon"
          v-if="
            $store.state.plugin &&
            $store.state.plugin.sjcj &&
            $store.state.plugin.sjcj.is_open != 0
          "
        >
          <p @click="collect_flag">
            <i class="el-icon-goods" />
            &nbsp;&nbsp;采集
          </p>
        </div>
        <div class="fx head-right-icon">
          <p @click="exportShop">
            <i class="el-icon-upload" />
            &nbsp;&nbsp;导出商品
          </p>
        </div>
        <div class="fx head-right-icon">
          <p @click="gotoImport">
            <i class="el-icon-upload" />
            &nbsp;&nbsp;导入商品
          </p>
        </div>
      </template>
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="商品类型">
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="cateIndex"
                size="small"
                class="tl money-group"
                @change="cateIndexChange"
              >
                <el-radio-button
                  v-for="(item, i) in cateOption"
                  :label="item.iden"
                  :key="i"
                  >{{ item.title }}</el-radio-button
                >
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          stripe
          v-loading="tableLoading"
          header-row-class-name="head_color"
          :data="list.data"
          tooltip-effect="dark"
          style="width: 99.8%"
          :default-sort="{ prop: 'sort' }"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            class="tc"
            width="35"
          ></el-table-column>
          <el-table-column
            prop="sort"
            sortable
            :sort-method="sorta"
            label="排序"
            min-width="80"
          >
            <template slot-scope="scope">
              <el-input
                @change="sortNew(scope.$index, scope.row)"
                v-model.number="scope.row.sort"
                autocomplete="off"
                size="small"
              ></el-input>
            </template>
          </el-table-column>
          <el-table-column
            prop="picture"
            header-align="center"
            align="center"
            width="220px"
            label="图片"
          >
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.piclink" style="width: 500px" />
                <img
                  slot="reference"
                  :src="scope.row.piclink"
                  :alt="scope.row.piclink"
                  style="width: 100px"
                />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="商品信息" min-width="400">
            <template slot-scope="scope" style="vertical-align: text-top">
              <div class="tab_div">
                <div>
                  <span>商品标题：</span>
                  <span>{{ scope.row.title }}</span>
                  <br />
                  <span style="font-weight: bold">商品分类：</span>
                  <span>{{ scope.row.cate_title || "----" }}</span>
                  <br />

                  <div v-if="$route.path.indexOf('suppliershops') >= 0">
                    <span style="font-weight: bold">商户商品分类：</span>
                    <span>{{ scope.row.shop_cate_title || "----" }}</span>
                  </div>

                  <div v-if="scope.row.label && scope.row.label.length > 0">
                    <span>商品标签：</span>
                    <el-tag
                      v-for="(label, l) in scope.row.label"
                      style="margin-right: 5px; color: #ffffff; margin-left: 0"
                      size="mini"
                      :key="l"
                      effect="dark"
                      >{{ label }}</el-tag
                    >
                  </div>
                  <div
                    v-if="
                      $store.state.plugin &&
                      $store.state.plugin.lswm &&
                      $store.state.plugin.lswm.is_open == 1 &&
                      scope.row.sid > 0 &&
                      scope.row.tags &&
                      scope.row.tags.length > 0
                    "
                  >
                    <span>连锁标签：</span>
                    <span
                      class="lswm_tag"
                      v-for="(tag, t) in json_to_arr(scope.row.tags)"
                      :key="t"
                      :style="{ color: tag.c, background: tag.b }"
                    >
                      {{ tag.n }}
                    </span>
                  </div>

                  
                  <span style="font-weight: bold">所属语言：</span>
                  <span>{{ scope.row.language_cn || "--" }}【{{ scope.row.language_iden || "--" }}】</span>
                  <br />

                </div>
                <div v-if="scope.row.is_exchange == '1'">
                  <span class="rat">积分兑换</span>
                </div>
                <div v-if="scope.row.is_publicflat == '1'">
                  <span class="rat mar_lf_15">公排</span>
                </div>
                <div v-if="$route.path.indexOf('suppliershops') >= 0">
                  <span>供应商账号：</span>
                  <span>{{ scope.row.sid_username }}</span>
                </div>
                <div
                  v-if="
                    $route.path.indexOf('suppliershops') >= 0 &&
                    scope.row.sid_nickname
                  "
                >
                  <span>供应商昵称：</span>
                  <span>{{ scope.row.sid_nickname }}</span>
                </div>
                <div
                  v-if="
                    $route.path.indexOf('suppliershops') >= 0 &&
                    scope.row.shop_title != ''
                  "
                >
                  <span>店铺昵称：</span>
                  <span>{{ scope.row.shop_title }}</span>
                </div>
                <div
                  v-if="
                    $route.path.indexOf('suppliershops') >= 0 &&
                    scope.row.reback_msg != ''
                  "
                >
                  <span>不通过原因：</span>
                  <span>{{ scope.row.reback_msg }}</span>
                </div>
                <div v-show="scope.row.admin_account">
                  <span>上传管理员：</span>
                  <span>{{ scope.row.admin_account }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="售价" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>售价：</span>
                  <span>{{ scope.row.price }}</span>
                </div>
                <div
                  v-if="
                    $store.state.plugin.jh &&
                    $store.state.plugin.jh.is_open == 1
                  "
                >
                  <span>批发价：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.trade_price) }}</span>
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
                  <span>浏览量：</span>
                  <span>{{ scope.row.views }}</span>
                </div>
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

          <el-table-column
            label="是否推荐"
            v-if="cateSearch.is_check != '0' && cateSearch.is_check != '3'"
            min-width="130"
            show-overflow-tooltip
          >
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_tuijian"
                active-color="#13ce66"
                inactive-color="#ffffff"
                active-text="是"
                inactive-text="否"
                active-value="1"
                @change="getIstop123($event, scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column
            label="是否置顶"
            v-if="cateSearch.is_check != '0' && cateSearch.is_check != '3'"
            min-width="130"
            show-overflow-tooltip
          >
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_top"
                active-color="#13ce66"
                inactive-color="#ffffff"
                active-text="置顶"
                inactive-text="未置顶"
                active-value="1"
                @change="getIstop($event, scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column
            label="是否审核"
            min-width="130"
            show-overflow-tooltip
          >
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_check"
                active-color="#13ce66"
                inactive-color="#ffffff"
                active-text="审核"
                inactive-text="未审核"
                active-value="1"
                @change="getIskeck($event, scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="215">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-dropdown @command="handleCommand">
                  <el-button type="primary" plain size="mini">
                    操作
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </el-button>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item :command="toObj(scope.row, '编辑')"
                      >编辑</el-dropdown-item
                    >
                    <el-dropdown-item :command="toObj(scope.row, '删除')"
                      >删除</el-dropdown-item
                    >
                    <el-dropdown-item :command="toObj(scope.row, '复制')"
                      >复制</el-dropdown-item
                    >
                    <!-- <el-button style="padding: 7px 20px;" type="warning" plain :loading="$store.state.isLoading"
                        v-if=" $store.state.plugin &&  $store.state.plugin.yspdb.is_open != 0" @click="uploadVideo(scope.row.id, scope.row.video)" size="mini">短视频</el-button> -->
                    <el-dropdown-item
                      v-if="
                        $store.state.plugin &&
                        $store.state.plugin.yspdb &&
                        $store.state.plugin.yspdb.is_open != 0
                      "
                      :command="toObj(scope.row, '短视频')"
                      >短视频
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>

                <el-dropdown @command="handleCommand">
                  <el-button type="primary" plain size="mini">
                    推广
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </el-button>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item :command="toObj(scope.row, '二维码')"
                      >二维码</el-dropdown-item
                    >
                    <el-dropdown-item :command="toObj(scope.row, '产品链接')"
                      >产品链接</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>

                <el-dropdown @command="handleCommand">
                  <el-button type="warning" plain size="mini">
                    促销
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </el-button>
                  <el-dropdown-menu slot="dropdown">
                    <!-- <el-dropdown-item :command="toObj(scope.row, '添加促销')">添加促销</el-dropdown-item> -->
                    <el-dropdown-item :command="toObj(scope.row, '移动促销')"
                      >移动促销</el-dropdown-item
                    >
                  </el-dropdown-menu>
                </el-dropdown>

                <el-dropdown @command="handleCommand" v-if="scope.row.sid == 0">
                  <el-button type="success" plain size="mini">
                    进销
                    <i class="el-icon-arrow-down el-icon--right"></i>
                  </el-button>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item :command="toObj(scope.row, '入库')">
                      入库
                    </el-dropdown-item>
                    <el-dropdown-item
                      :command="toObj(scope.row, '调拨')"
                      v-if="
                        is_lifting_stock == 1 ||
                        ($store.state.plugin &&
                          $store.state.plugin.qsps &&
                          $store.state.plugin.qsps.is_open == 1) ||
                        ($store.state.plugin &&
                          $store.state.plugin.qyyy &&
                          $store.state.plugin.qyyy.is_open == 1)
                      "
                    >
                      调拨
                    </el-dropdown-item>
                    <el-dropdown-item :command="toObj(scope.row, '退货')">
                      退货
                    </el-dropdown-item>
                    <el-dropdown-item :command="toObj(scope.row, '记录')">
                      记录
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>

                <el-button
                  :loading="$store.state.isLoading"
                  v-if="$route.path.indexOf('suppliershops') >= 0"
                  size="mini"
                  plain
                  type="warning"
                  @click="check_supplier_shop(scope.row)"
                  >审核</el-button
                >
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <el-button
          :loading="$store.state.isLoading"
          type="success"
          size="mini"
          @click="changeCate"
        >
          修改分类
        </el-button>
        <el-button
          :loading="$store.state.isLoading"
          v-if="cateSearch.show == '1'"
          type="primary"
          size="mini"
          @click="upShow('0')"
        >
          下架
        </el-button>
        <el-button
          :loading="$store.state.isLoading"
          v-if="cateSearch.show == '0'"
          type="primary"
          size="mini"
          @click="upShow('1')"
        >
          上架
        </el-button>
        <el-button
          :loading="$store.state.isLoading"
          v-if="cateSearch.is_check != '1'"
          type="primary"
          size="mini"
          @click="upischeckAll"
        >
          审核
        </el-button>
        <el-button
          :loading="$store.state.isLoading"
          type="primary"
          size="mini"
          @click="deleteLises"
        >
          删除
        </el-button>
      </template>
    </tableComponents>

    <productActivity ref="productActivity"></productActivity>
  </div>
</template>
<script>
import productActivity from "@/components/shop/product_activity";
import uploadVideo from "@/components/currency/uploadvideo";
import { productSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      cateSearch: {},
      cateOption: [
        { iden: "1", title: "出售中" },
        { iden: "2", title: "已售罄库存" },
        { iden: "3", title: "仓库中" },
        { iden: "4", title: "待审核" },
        { iden: "5", title: "驳回商品" },
        { iden: "6", title: "全部商品" },
      ],
      cateIndex: "1",
      queryObj: {},
      searchAll: {},
      list: [],
      pageSize: 10,
      currentPage: 1,
      productCateOption: [],
      tableLoading: false,
      userSearchData: productSearchData,
      optionProps: {
        value: "id",
        label: "title",
        children: "z",
      },
      copy_form: {
        id: "",
        cate_id: Number,
      },
      copy_show: false,
      check_form: {
        is_check: null,
        reback_msg: "",
      },
      check_show: false,
      qr_url: "",
      shop_href: "",
      collectdata: {
        text: "",
      },
      collect_show: false,
      loading: false,
      multipleSelection: [],
      sort: "",
      Video: "",
      formVideo: {
        video: "",
        video_pic: "",
        id: "",
      },
      dialogFormVisible: false,

      ewmdio: false,
      pid_str: [],
      pid_str_cn: [],
      showCate: false,
      formLabelAlign: [{ value: [] }],
      is_lifting_stock: 0,
    };
  },
  components: {
    uploadVideo,
    productActivity,
  },

  methods: {
    gotoImport() {
      if (this.$route.path == "/index/supplier/suppliershops") {
        this.$router.push("/index/shop/product_import?supplier=1");
      } else {
        this.$router.push("/index/shop/product_import");
      }
    },
    getCateSearchForm() {
      let obj = {};
      if (this.cateIndex == "1") {
        obj.show = "1";
        obj.stock = "";
        obj.is_check = "1";
      } else if (this.cateIndex == "2") {
        obj.stock = 0;
        obj.show = "";
      } else if (this.cateIndex == "3") {
        obj.show = "0";
        obj.stock = "";
      } else if (this.cateIndex == "4") {
        obj.is_check = "0";
      } else if (this.cateIndex == "5") {
        obj.is_check = "3";
      } else if (this.cateIndex == "6") {
        obj.is_all = "1";
      }
      this.cateSearch = obj;
    },
    cateIndexChange() {
      this.currentPage = 1;
      this.getCateSearchForm();
      this.getNewsAll();
    },
    json_to_arr(val) {
      try {
        var obj = JSON.parse(JSON.stringify(val));
        return JSON.parse(obj);
      } catch {
        return [];
      }
    },
    changeCateBtn() {
      this.$swal({
        title: "您确定要修改这些商品的分类吗",
        text: "请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要修改",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = {};
          data.pid_str = this.pid_str.join("@");
          var cate_Arr = this.formLabelAlign;
          var cate_ar = [];
          for (var i in cate_Arr) {
            cate_ar.push(cate_Arr[i].value[cate_Arr[i].value.length - 1]);
          }
          data.cate_ar = cate_ar.join("@");
          this.$api.getShops.product_saveedit_cate(data).then((res) => {
            if (res.data.code == 200) {
              this.showCate = false;
              this.pid_str = "";
              this.pid_str_cn = "";
              this.$swal("修改成功！", "您已经删除了这些信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("修改失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    addDomain() {
      this.formLabelAlign.push({
        value: [],
        key: Date.now(),
      });
    },
    removeDomain(item) {
      var index = this.formLabelAlign.indexOf(item);
      if (index !== -1) {
        this.formLabelAlign.splice(index, 1);
      }
    },
    delPidCn(index) {
      this.pid_str.splice(index, 1);
      this.pid_str_cn.splice(index, 1);
    },
    changeCate() {
      var str = [];
      var str1 = [];
      if (this.multipleSelection.length <= 0) {
        this.$message.error("未选择批量删除");
      } else {
        var params = {};
        params.parent_id = "";
        this.$api.getShops.getProductCateTreeList(params).then((res) => {
          if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
            this.productCateOption = res.data.result;
          }
        });
        for (var i in this.multipleSelection) {
          str.push(this.multipleSelection[i].id);
          str1.push(this.multipleSelection[i].title);
        }
        // str = str.slice(0, -1);
        this.pid_str = str;
        this.pid_str_cn = str1;
        this.showCate = true;
      }
    },
    exportShop() {
      var params = {};
      params = JSON.parse(JSON.stringify(this.searchAll));

      var query = JSON.parse(JSON.stringify(this.queryObj || {}));
      var obj = Object.assign(query, params, this.cateSearch);
      if (this.$route.path.indexOf("suppliershops") >= 0) {
        obj.is_supplier = 1;
      }
      this.$fnc.postExcelFile(obj, "/api/admin/export/excel_out_product");
    },
    toObj(obj, str) {
      obj = obj || {};
      obj = JSON.parse(JSON.stringify(obj));
      obj.commandStr = str;
      return JSON.parse(JSON.stringify(obj));
    },
    handleCommand(command) {
      var str = command.commandStr;
      switch (str) {
        case "编辑":
          this.updateNews(command.id);
          break;
        case "删除":
          this.deleteShopItem(command.id);
          break;
        case "复制":
          this.copyproduct(command.id);
          break;
        case "二维码":
          this.ewm_show(command.qr);
          break;
        case "产品链接":
          this.toQianTai(command.id);
          break;
        case "添加促销":
          this.$refs.productActivity.open(command.id, "add").then((res) => {
            this.getNewsAll();
          });
          break;
        case "移动促销":
          this.$refs.productActivity.open(command.id, "move").then((res) => {
            this.getNewsAll();
          });
          break;

        case "短视频":
          this.uploadVideo(command.id, command.video);
          break;
        case "入库":
          this.$store.commit("addbreadcrumbs", {
            title: "操作入库",
            url: `/index/shop/operation_stock?pid=` + command.id,
          });
          this.$router.push({
            path: "/index/shop/operation_stock",
            query: {
              pid: command.id,
            },
          });
          break;
        case "调拨":
          this.$store.commit("addbreadcrumbs", {
            title: "库存调拨",
            url: `/index/shop/allocation_stock?pid=` + command.id,
          });
          this.$router.push({
            path: "/index/shop/allocation_stock",
            query: {
              pid: command.id,
            },
          });
          break;
        case "退货":
          this.$store.commit("addbreadcrumbs", {
            title: "退货管理",
            url: `/index/shop/refund_stock?pid=` + command.id,
          });
          this.$router.push({
            path: "/index/shop/refund_stock",
            query: {
              pid: command.id,
            },
          });
          break;
        case "记录":
          this.$store.commit("addbreadcrumbs", {
            title: "流水记录",
            url: `/index/shop/product_stock?pid=` + command.id,
          });
          this.$router.push({
            path: "/index/shop/product_stock",
            query: {
              pid: command.id,
            },
          });
          break;
      }
    },
    getProductCate() {
      var params = {};
      params.parent_id = "";
      this.$api.getShops.getProductCateTreeList(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.$store.commit("setShopCateList", res.data.result);
        }
      });
    },

    copy_shop_btn() {
      var params = {};
      params.id = this.copy_form.id;
      params.cate_id =
        this.copy_form.cate_id[this.copy_form.cate_id.length - 1];

      this.$api.getShops.coprPouduct(params).then((res) => {
        if (res.data.code == 200) {
          this.$message.success("复制成功");
          this.cate = 2;
          // var paramsss = this.searchAll;
          // paramsss.page = "";
          // paramsss.page_size = this.pageSize;
          // this.$store.dispatch("getShopsAll", paramsss);
          this.copy_show = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    copyproduct(id) {
      var params = {};
      params.parent_id = "";
      this.$api.getShops.getProductCateTreeList(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.productCateOption = res.data.result;
        }
      });
      this.copy_form.id = id;
      this.copy_form.cate_id = "";
      this.copy_show = true;
    },
    check_shop_btn() {
      var params = this.check_form;
      this.$api.getSupplier.reback_suppliershop(params).then((res) => {
        if (res.data.code == 200) {
          this.$message.success("修改成功");
          this.check_show = false;
          this.check_form = {
            id: null,
            is_check: null,
            reback_msg: "",
          };
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    check_supplier_shop(item) {
      this.check_form = {
        is_check: null,
        reback_msg: "",
      };
      this.check_form.id = item.id;
      this.check_form.is_check = item.is_check;
      this.check_form.reback_msg = item.reback_msg;
      this.check_show = true;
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
      this.formVideo.vid = val.video_id;
      params = this.formVideo;
      this.$api.getShops.setVideo(params).then((res) => {
        if (res.data.code == 200) {
          this.$message.success("提交成功");
          this.dialogFormVisible = false;
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    ewm_show(qr) {
      this.ewmdio = true;
      this.qr_url = qr;
    },

    sorta(a, b) {
      return b - a;
    },
    sortNew(index, row) {
      var params = {};
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getShops.sortProduct(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          return;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    collect_btn() {
      //采集按钮
      var url = this.collectdata.text;
      this.$api.getShops.collect({ web: url }).then((res) => {
        if (res.data.code == 200) {
          if (res.data.result) {
            // if (typeof res.data.result == "object") {
            // this.shop_href = res.data.result[1];
            sessionStorage.setItem("title", this.$store.state.title);
            sessionStorage.setItem(
              "parentTitle",
              this.$store.state.parentTitle
            );
            let routeData = this.$router.resolve({
              path: "/index/shop/addproduct",
              query: { id: res.data.result },
            });
            window.open(routeData.href, "_blank");
            // } else {
            //   this.shop_href = res.data.result;
            // }
            this.$message.success("采集成功");
          } else {
            this.$fnc.alertError("采集失败");
          }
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

    getSearch(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    add() {
      this.$store.commit("setShopsItemId", "");
      //   this.$router.push("/index/shop/addproduct");
      sessionStorage.setItem("title", this.$store.state.title);
      sessionStorage.setItem("parentTitle", this.$store.state.parentTitle);
      let routeData = this.$router.resolve({
        path: "/index/shop/addproduct",
      });
      window.open(routeData.href, "_blank");
    },
    toQianTai(id) {
      var url = this.$store.state.phoneAddress;
      // window.open(url + "/pages/shop/shopdetail/shopdetail?id=" + id, "_blank");
      var span = url + "/pages/shop/shopdetail/shopdetail?id=" + id;
      var oInput = document.createElement("input");
      oInput.value = span;
      document.body.appendChild(oInput);
      oInput.select();
      document.execCommand("Copy");
      oInput.className = "oInput";
      oInput.style.display = "none";
      this.$fnc.alertError("复制成功", span, "success");
    },
    beforeUploadVideo(file) {
      //视频上传之前判断他的大小
      const isLt10M = file.size / 1024 / 1024 < 100;
      if (!isLt10M) {
        this.$message.error("上传视频大小不能超过100MB哦!");
        return false;
      }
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
      this.currentPage = 1;
      this.pageSize = val;
      this.getNewsAll();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getNewsAll();
    },

    updateNews(id) {
      //   this.$router.push({ path: "/index/shop/addproduct", query: { id: id } });
      sessionStorage.setItem("title", this.$store.state.title);
      sessionStorage.setItem("parentTitle", this.$store.state.parentTitle);
      let routeData = this.$router.resolve({
        path: "/index/shop/addproduct",
        query: { id: id },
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
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = { id };
          this.$api.getShops.deleteShopItem(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$fnc.alertError("删除失败！", res.data.result);
            }
          });
        }
      });
    },

    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    getIstop123(val, row) {
      var params = {};
      params.id = row.id;
      params.is_tuijian = val;
      this.$api.getShops.is_tuijian(params).then((res) => {
        if (res.data.code == 200) {
          this.$message.success("操作成功");
          return;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
          this.getNewsAll();
        }
      });
    },
    getIstop(val, row) {
      var params = {};
      params.id = row.id;
      params.is_top = val;
      this.$api.getShops.isTop(params).then((res) => {
        if (res.data.code == 200) {
          this.$message.success("操作成功");
          return;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
          this.getNewsAll();
        }
      });
    },
    getIskeck(val, row) {
      var params = {};
      params.id_str = row.id;
      params.check_type = val;
      this.$api.getShops.updateCheck(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          this.$message.success("审核成功");
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
          this.getNewsAll();
        }
      });
    },
    upischeckAll() {
      if (this.multipleSelection.length != 0) {
        var id_str = "";
        var params = {};
        for (var i in this.multipleSelection) {
          id_str += this.multipleSelection[i].id + "@";
        }
        params.check_type = "1";
        params.id_str = id_str;
        this.$api.getShops.updateCheck(params).then((res) => {
          if (res.data.code == 200 && res.data.result) {
            this.$message.success("审核成功");
            this.getNewsAll();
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
        this.$api.getShops.updateAll(params).then((res) => {
          if (res.data.code == 200) {
            this.getNewsAll();
            this.$message.success(title);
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
          cancelButtonText: "容我三思",
        }).then((willDelete) => {
          if (willDelete.value) {
            var data = { id_str: str };
            this.$api.getShops.deleteShopItemsAll(data).then((res) => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这些信息。", "success");
                this.getNewsAll();
              } else {
                this.$swal("删除失败！", res.data.result, "success");
              }
            });
          }
        });
      }
    },

    getNewsAll() {
      this.tableLoading = true;
      var params = {};
      params = JSON.parse(JSON.stringify(this.searchAll));
      params.page = this.currentPage || 1;
      params.page_size = this.pageSize || "";
      for (var i in params) {
        if (!params[i]) {
          params[i] = "";
        }
      }
      var query = JSON.parse(JSON.stringify(this.queryObj || {}));
      var obj = Object.assign(query, params, this.cateSearch);

      if (this.$route.path.indexOf("suppliershops") >= 0) {
        obj.is_supplier = 1;
      }

      this.$api.getShops.getShopsList(obj).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        setTimeout(() => {
          this.tableLoading = false;
        }, 200);
      });
    },
  },
  beforeCreate() {},
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = Number(this.$route.query.page);
        delete this.queryObj.page;
      }
      if (this.$route.query.cateIndex) {
        delete this.queryObj.cateIndex;
        this.cateIndex = this.$route.query.cateIndex;
      }
    }
    this.getCateSearchForm();
    this.getNewsAll();
    this.getProductCate();

    if (
      (this.$store.state.plugin &&
        this.$store.state.plugin.qsps &&
        this.$store.state.plugin.qsps.is_open == 1) ||
      (this.$store.state.plugin &&
        this.$store.state.plugin.qyyy &&
        this.$store.state.plugin.qyyy.is_open == 1)
    ) {
      this.$api.getSettings
        .findConfig({ iden: "is_lifting_stock" })
        .then((res) => {
          if (res.data.code == 200) {
            this.is_lifting_stock = res.data.result;
          }
        });
    }

    this.$api.getPage.get_languagetype({}).then((res) => {
      if (res.data.code == 200) {
        this.$store.commit("setlanguageList", res.data.result);
      }
    });
  },
  computed: {},
  watch: {},
};
</script>
<style lang="less" scoped></style>
