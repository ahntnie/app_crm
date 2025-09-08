<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      @toAdd="editBtn()"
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
          <el-table-column label="类型" min-width="120">
            <template slot-scope="scope">
              {{
                scope.row.types == 1
                  ? "微信"
                  : scope.row.types == 2
                  ? "支付宝"
                  : "银行"
              }}
            </template>
          </el-table-column>

          <el-table-column label="标题" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.title || "----" }}
            </template>
          </el-table-column>

          <el-table-column label="收款信息" min-width="150">
            <template slot-scope="scope">
              <div class="user_table">
                <template v-if="scope.row.types == 1 || scope.row.types == 2">
                  <el-image
                    style="width: 100px; height: 100px"
                    :src="scope.row.piclink"
                    :preview-src-list="[scope.row.piclink]"
                  >
                  </el-image>
                  <p>
                    <span>名称：</span>
                    <small>{{ scope.row.name || "----" }}</small>
                  </p>
                </template>
                <template v-else>
                  <p>
                    <span>收款账号：</span>
                    <small>{{ scope.row.account_num }}</small>
                  </p>
                  <p>
                    <span>账户名称：</span>
                    <small>{{ scope.row.account_name }}</small>
                  </p>
                  <p>
                    <span>开户银行：</span>
                    <small>{{ scope.row.account_bank }}</small>
                  </p>
                </template>
              </div>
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
                编辑
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNews(scope.row.id)"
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
      title="修改"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="600px"
    >
      <el-form label-width="120px">
        <el-form-item label="类型：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.types">
              <el-radio label="0">银行</el-radio>
              <el-radio label="1">微信</el-radio>
              <el-radio label="2">支付宝</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="标题：">
          <el-col :span="20">
            <el-input
              v-model="editInfo.title"
              placeholder="用于内部识别，不对外展示"
              size="small"
            ></el-input>
          </el-col>
        </el-form-item>

        <template v-if="editInfo.types == 0">
          <el-form-item label="收款账号：">
            <el-col :span="20">
              <el-input
                v-model="editInfo.account_num"
                size="small"
                placeholder="请输入收款账号"
              ></el-input>
            </el-col>
          </el-form-item>

          <el-form-item label="账户名称：">
            <el-col :span="20">
              <el-input
                v-model="editInfo.account_name"
                size="small"
                placeholder="请输入账户名称"
              ></el-input>
            </el-col>
          </el-form-item>

          <el-form-item label="开户银行：">
            <el-col :span="20">
              <el-input
                v-model="editInfo.account_bank"
                size="small"
                placeholder="请输入开户银行"
              ></el-input>
            </el-col>
          </el-form-item>
        </template>

        <template v-if="editInfo.types == 1 || editInfo.types == 2">
          <el-form-item label="名称：">
            <el-col :span="20">
              <el-input
                v-model="editInfo.name"
                size="small"
                placeholder="用于合同展示"
              ></el-input>
            </el-col>
          </el-form-item>
          <el-form-item label="收款码：">
            <el-col :span="20">
              <el-input
                v-model="editInfo.piclink"
                size="small"
                clearable
              ></el-input>
              <compressimgUpload
                :onSuccess="onSuccess"
                :pic="editInfo.piclink"
                :isOneImg="true"
                :isCropper="false"
                :files="[]"
              ></compressimgUpload>
            </el-col>
          </el-form-item>
        </template>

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
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import { collectionSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: collectionSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
    };
  },
  components: {
    compressimgUpload,
  },
  created() {
    this.getNewsAll();
  },
  methods: {
    onSuccess(pic) {
      this.editInfo.piclink = pic;
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      if (params.id) {
        this.$api.getStation.collection_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getStation.collection_saveadd(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    deleteNews(id) {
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
          this.$api.getStation.collection_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    editBtn(item) {
      if (item) {
        this.editInfo = item;
      } else {
        this.editInfo = {
          types: "0",
        };
      }
      this.show_edit = true;
    },
    reload() {
      this.getNewsAll(this.searchAll);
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
      this.$api.getStation.collection_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
  },
};
</script>

<style>
</style>