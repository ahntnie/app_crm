<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isShow="false"
      :isHavePagination="false"
      @toAdd="editBtn()"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list"
          v-loading="loading"
          header-row-class-name="head_color"
          stripe
          tooltip-effect="dark"
          style="width: 99.9%"
        >
          <el-table-column label="排序" min-width="80">
            <template slot-scope="scope">
              <el-input
                @change="sortNew(scope.row)"
                v-model.number="scope.row.sort"
                size="mini"
                style="width: 80px;"
              ></el-input>
            </template>
          </el-table-column>

          <el-table-column label="标题" min-width="200">
            <template slot-scope="scope">
              {{ scope.row.title }}
            </template>
          </el-table-column>

          <el-table-column label="添加时间" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.created_time | getTimeFormat }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="100">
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
      :title="editInfo.id ? '编辑' : '添加'"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="700px"
    >
      <el-form
        label-width="120px"
        :rules="rules"
        :model="editInfo"
        ref="ruleForm"
      >
        <el-form-item label="标题：">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="请输入"
              v-model="editInfo.title"
            >
            </el-input>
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
import { staffListsSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: staffListsSearchData,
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
    sortNew(item) {
      var params = {};
      params.id = item.id;
      params.title = item.title;
      params.sort = item.sort;
      this.$api.getLayout.unit_cate_saveedit(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
          this.getNewsAll(this.searchAll);
        }
      });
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
          this.$api.getLayout.unit_cate_del(data).then((res) => {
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
      if (params.id) {
        this.$api.getLayout.unit_cate_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getLayout.unit_cate_saveadd(params).then((res) => {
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
    editBtn(item) {
      if (item) {
        this.editInfo = {
          id: item.id,
          title: item.title,
          sort: item.sort,
        };
      } else {
        this.editInfo = {
          title: "",
        };
      }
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
      this.$api.getLayout.unit_cate_lists(params).then((res) => {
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