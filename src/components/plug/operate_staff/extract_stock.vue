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
                <div class="tc" style="margin-right: 16px">
                  <img
                    width="80px"
                    height="80px"
                    style="object-fit: fill"
                    :src="$fnc.getImgUrl(scope.row.extract.piclink)"
                  />
                </div>
                <div class="user_table">
                  <p>
                    <span>店铺名称：</span>
                    <small>{{ scope.row.extract.title }}</small>
                  </p>
                  <!-- <p>
                    <span>联系姓名：</span>
                    <small>{{ scope.row.extract.name }}</small>
                  </p>
                  <p>
                    <span>联系电话：</span>
                    <small>{{ scope.row.extract.tel }}</small>
                  </p> -->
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

          <el-table-column label="商品信息" min-width="180">
            <template slot-scope="scope">
              <div
                class="fx"
                style="justify-content: flex-start"
                v-if="scope.row.product || scope.row.sku"
              >
                <div class="tc" style="margin-right: 16px">
                  <img
                    width="80px"
                    height="80px"
                    style="object-fit: fill"
                    :src="$fnc.getImgUrl(scope.row.product.piclink)"
                  />
                </div>
                <div class="user_table">
                  <p>
                    <span>名称：</span>
                    <small>{{ scope.row.product.title }}</small>
                  </p>
                  <p>
                    <span>规格：</span>
                    <small>{{ scope.row.sku_cn || "---" }}</small>
                  </p>
                  <p>
                    <span>库存：</span>
                    <small>{{ scope.row.sku.stock }}</small>
                  </p>
                  <p>
                    <span>售价：</span>
                    <small>{{
                      scope.row.sku.price ||
                      scope.row.product.price | keepTwoNum
                    }}</small>
                  </p>
                  <p>
                    <span>成本价：</span>
                    <small>{{
                      scope.row.sku.cost_price ||
                      scope.row.product.cost_price | keepTwoNum
                    }}</small>
                  </p>
                  <p>
                    <span>总库存：</span>
                    <small>{{ scope.row.product.stock }}</small>
                  </p>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="当前库存" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.stock || 0 }} 件
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editBtn(scope.row)"
              >
                入库
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="入库"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="600px"
    >
      <el-form label-width="120px">
        <el-form-item label="类型：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.types">
              <el-radio label="0">减库存</el-radio>
              <el-radio label="1">加库存</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="数量：">
          <el-col :span="20">
            <el-input v-model="editInfo.stock" size="small"></el-input>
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
  </div>
</template>

<script>
import { extractStockSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: extractStockSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
    };
  },
  components: {},
  created() {
    this.getNewsAll();
  },
  methods: {
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      this.$api.getStation.extract_stock_edit_stock(params).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "操作成功" });
          this.getNewsAll(this.searchAll);
          this.show_edit = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    editBtn(item) {
      this.editInfo = {
        id: item.id,
        types: "1",
        stock: "",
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

      if (this.$route.query.id) {
        params.id = this.$route.query.id;
      }

      this.$api.getStation.extract_stock_stock_lists(params).then((res) => {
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