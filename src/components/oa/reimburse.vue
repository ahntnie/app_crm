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
          <el-table-column label="姓名" min-width="80">
            <template slot-scope="scope">
              {{ scope.row.name }}
            </template>
          </el-table-column>

          <el-table-column label="申请类型" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.cate }}
            </template>
          </el-table-column>

          <el-table-column label="申请金额" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.money | keepTwoNum }}
            </template>
          </el-table-column>

          <el-table-column label="申请事由" min-width="160">
            <template slot-scope="scope">
              {{ scope.row.content }}
            </template>
          </el-table-column>

          <el-table-column label="凭证" min-width="120">
            <template slot-scope="scope">
              <el-image
                style="width: 100px; height: 100px"
                :src="scope.row.piclink"
                :preview-src-list="[scope.row.piclink]"
              >
              </el-image>
            </template>
          </el-table-column>

          <el-table-column label="报销方式" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.types || "----" }}
            </template>
          </el-table-column>

          <el-table-column label="提交时间" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.created_time | getTimeFormat }}
            </template>
          </el-table-column>

          <el-table-column label="审核状态" min-width="180">
            <template slot-scope="scope">
              {{
                scope.row.is_check == 1
                  ? "审核通过"
                  : scope.row.is_check == 2
                  ? "审核驳回"
                  : "待审核"
              }}
              <p>是否发放：{{ scope.row.is_money == 1 ? "是" : "否" }}</p>
              <p v-if="scope.row.check_time > 0">
                审核时间：{{ scope.row.check_time | getTimeFormat }}
              </p>
              <p v-if="scope.row.check_remark">
                审核批注：{{ scope.row.check_remark }}
              </p>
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
                审核
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                type="success"
                size="mini"
                :disabled="scope.row.is_money == 1"
                @click="editBtn1(scope.row.id)"
              >
                发放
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
      title="审核"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="600px"
    >
      <el-form label-width="120px">
        <el-form-item label="报销方式：">
          <el-col :span="20">
            <el-input v-model="editInfo.types" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="审核状态：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.is_check">
              <el-radio label="0">待审核</el-radio>
              <el-radio label="1">审核通过</el-radio>
              <el-radio label="2">审核驳回</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="审核批注：">
          <el-col :span="20">
            <el-input v-model="editInfo.check_remark" size="small"></el-input>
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
import { reimburseSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: reimburseSearchData,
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
    editBtn1(id) {
      this.$swal({
        title: "您确定要发放报销到员工工资吗",
        text: "请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要发放",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = { id };
          this.$api.getStation.reimburse_save_money(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("发放成功！", "您已经发放了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("发放失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      this.$api.getStation.reimburse_saveedit(params).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "操作成功" });
          this.getNewsAll(this.searchAll);
          this.show_edit = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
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
          this.$api.getStation.reimburse_del(data).then((res) => {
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
      this.editInfo = item;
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
      this.$api.getStation.reimburse_lists(params).then((res) => {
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