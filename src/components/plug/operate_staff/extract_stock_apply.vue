<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
    >
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="审核状态">
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="is_check"
                size="small"
                class="tl money-group"
                @change="reload"
              >
                <el-radio-button label=""> 全部 </el-radio-button>
                <el-radio-button label="0"> 待审核 </el-radio-button>
                <el-radio-button label="1"> 审核通过 </el-radio-button>
                <el-radio-button label="2"> 审核驳回 </el-radio-button>
                <el-radio-button label="3"> 已发货 </el-radio-button>
                <el-radio-button label="4"> 已收货/退货 </el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          v-loading="loading"
          header-row-class-name="head_color"
          stripe
          tooltip-effect="dark"
          style="width: 99.9%"
        >
          <el-table-column label="店铺信息" min-width="160">
            <template slot-scope="scope">
              <div
                class="fx"
                style="justify-content: flex-start"
                v-if="scope.row.extract"
              >
                <div class="user_table">
                  <p>
                    <span>店铺名称：</span>
                    <small>{{ scope.row.extract.title }}</small>
                  </p>
                  <p>
                    <span>地区：</span>
                    <small>
                      {{
                        scope.row.extract.province +
                        scope.row.extract.city +
                        scope.row.extract.area
                      }}{{ scope.row.extract.add }}
                    </small>
                  </p>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作员" min-width="140">
            <template slot-scope="scope">
              {{ scope.row.operator_name || "---" }}
            </template>
          </el-table-column>

          <el-table-column label="申请信息" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>单号：</span>
                  <small> {{ scope.row.oid }}</small>
                </p>
                <p>
                  <span>类型：</span>
                  <small> {{ scope.row.types == 1 ? "退货" : "补货" }}</small>
                </p>
                <p>
                  <span>商品数量：</span>
                  <small> {{ scope.row.num || 0 }}</small>
                </p>
                <p>
                  <span>商品件数：</span>
                  <small> {{ scope.row.number || 0 }} 件</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="审核信息" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>审核状态：</span>
                  <small>{{
                    scope.row.is_check == 0
                      ? "待审核"
                      : scope.row.is_check == 1
                      ? "已审核"
                      : scope.row.is_check == 3
                      ? "已发货"
                      : scope.row.is_check == 4
                      ? `${scope.row.types == 1 ? "确认退货" : "确认收货"}`
                      : "驳回"
                  }}</small>
                </p>
                <p>
                  <span>审核备注：</span>
                  <small>{{ scope.row.remark || "---" }}</small>
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="loadChild(scope.row)"
                type="warning"
              >
                查看详情
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editBtn(scope.row)"
                :disabled="scope.row.is_check == 4"
              >
                审核
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNew(scope.row.id)"
                type="danger"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="审核"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="800px"
    >
      <el-form label-width="120px">
        <el-form-item label="审核状态：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.is_check">
              <el-radio label="0">待审核</el-radio>
              <el-radio label="1">审核通过</el-radio>
              <el-radio label="2">驳回</el-radio>
              <template v-if="editInfo.types == 1">
                <el-radio label="3" disabled>已发货</el-radio>
                <el-radio label="4"> 确认退货 </el-radio>
              </template>
              <template v-else>
                <el-radio label="3">已发货</el-radio>
                <el-radio label="4" disabled>确认收货</el-radio>
              </template>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="审核备注：">
          <el-col :span="20">
            <el-input
              type="textarea"
              v-model="editInfo.remark"
              size="small"
            ></el-input>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            type="primary"
            @click="addBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="清单详情"
      :modal-append-to-body="false"
      :visible.sync="showChild"
      class="tl size_13"
      width="1000px"
    >
      <div class="mar_bottom_20">
        单号：{{ childList.info.oid }} &nbsp;&nbsp;&nbsp; 商品数量：{{
          childList.info.num
        }}
        &nbsp;&nbsp;&nbsp; 总件数：{{
          childList.info.number
        }}
        &nbsp;&nbsp;&nbsp; 类型：{{
          childList.info.types == 1 ? "退货" : "补货"
        }}
        <div class="fx head-right-icon" @click="toExports">
          <p><i class="el-icon-upload"></i>&nbsp;&nbsp;生成清单</p>
        </div>
      </div>
      <el-table
        ref="multipleTable"
        :data="childList.data"
        header-row-class-name="head_color"
        stripe
        tooltip-effect="dark"
        style="width: 99.9%"
      >
        <el-table-column label="图片" min-width="80">
          <template slot-scope="scope">
            <div v-if="scope.row.product || scope.row.sku">
              <img
                width="80px"
                height="80px"
                style="object-fit: fill"
                :src="$fnc.getImgUrl(scope.row.product.piclink)"
              />
            </div>
          </template>
        </el-table-column>
        <el-table-column label="名称" min-width="120">
          <template slot-scope="scope">
            <div v-if="scope.row.product || scope.row.sku">
              {{ scope.row.product.title }}
            </div>
          </template>
        </el-table-column>

        <el-table-column label="价格信息" min-width="120">
          <template slot-scope="scope">
            <div class="user_table" v-if="scope.row.product || scope.row.sku">
              <p>
                <span>售价：</span>
                <small>
                  {{
                    scope.row.sku.price || scope.row.product.price | keepTwoNum
                  }}
                </small>
              </p>
              <p>
                <span>成本价：</span>
                <small>
                  {{
                    scope.row.sku.cost_price ||
                    scope.row.product.cost_price | keepTwoNum
                  }}
                </small>
              </p>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="库存信息" min-width="120">
          <template slot-scope="scope">
            <div class="user_table" v-if="scope.row.product || scope.row.sku">
              <p>
                <span>总库存：</span>
                <small>
                  {{ scope.row.product.stock }}
                </small>
              </p>
              <p>
                <span>规格库存：</span>
                <small>
                  {{ scope.row.sku.stock }}
                </small>
              </p>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="申请信息" min-width="140">
          <template slot-scope="scope">
            <div class="user_table">
              <p>
                <span>申请类型：</span>
                <small>
                  {{ scope.row.types == 1 ? "退货" : "补货" }}
                </small>
              </p>
              <p>
                <span>申请规格：</span>
                <small>
                  {{ scope.row.sku_cn || "---" }}
                </small>
              </p>
              <p>
                <span>申请数量：</span>
                <small>
                  {{ scope.row.stock || "---" }}
                </small>
              </p>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { extractStockApplySearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: extractStockApplySearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      is_check:
        this.$route.query.is_check == 0 ? 0 : this.$route.query.is_check || "",
      childList: { info: {} },
      showChild: false,
    };
  },
  components: {},
  created() {
    this.getNewsAll();
  },
  methods: {
    toExports() {
      var params = {
        id: this.childList.info.id,
      };
      this.$fnc.postExcelFile(params, "/api/admin/export/extract_stock_apply");
    },
    loadChild(tree) {
      var params = {
        p_id: tree.id,
        page: 1,
        page_size: tree.number,
      };

      this.$api.getStation.extract_stock_apply_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.childList = res.data.result;
          this.childList.info = tree;
          this.showChild = true;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    reload() {
      this.getNewsAll();
    },
    deleteNew(id) {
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
          var data = { id: id };
          this.$api.getStation.extract_stock_apply_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "操作成功" });
              this.getNewsAll(this.searchAll);
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      });
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      this.$api.getStation.extract_stock_savecheck(params).then((res) => {
        if (res.data.code == 200) {
          this.is_check = "";
          this.$fnc.alertSuccess({ text: "操作成功" });
          this.getNewsAll(this.searchAll);
          this.show_edit = false;
          this.showChild = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    editBtn(item) {
      this.editInfo = {
        id: item.id,
        is_check: item.is_check,
        remark: item.remark,
        types: item.types,
      };
      this.show_edit = true;
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      data.is_check = this.is_check;

      this.$api.getStation.extract_stock_apply_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    imgError(item) {
      if (!item) {
        return require("@/assets/img/default_head.png");
      }
      return item;
    },
  },
};
</script>

<style>
</style>