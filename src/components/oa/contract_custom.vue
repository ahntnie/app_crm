<template>
  <div>
    <el-row>
      <el-col
        :span="24"
        class="fx head-right-box mar_bottom_15"
        style="justify-content: flex-end"
      >
        <div class="fx head-right-icon" @click="editBtn(-1)">
          <p><i class="el-icon-plus"></i>&nbsp;&nbsp;添加</p>
        </div>
      </el-col>
    </el-row>
    <el-table
      ref="multipleTable"
      :data="list"
      v-loading="loading"
      header-row-class-name="head_color"
      stripe
      tooltip-effect="dark"
      style="width: 99.9%"
    >
      <el-table-column label="英文标识" min-width="100">
        <template slot-scope="scope">
          <div v-if="scope.row.show">
            <el-input
              v-model="scope.row.iden"
              :disabled="scope.row.id ? true : false"
            ></el-input>
          </div>
          <div v-else>
            {{ scope.row.iden }}
          </div>
        </template>
      </el-table-column>

      <el-table-column label="字段名称" min-width="120">
        <template slot-scope="scope">
          <div v-if="scope.row.show">
            <el-input v-model="scope.row.name"></el-input>
          </div>
          <div v-else>
            {{ scope.row.name }}
          </div>
        </template>
      </el-table-column>

      <el-table-column label="字段备注" min-width="120">
        <template slot-scope="scope">
          <div v-if="scope.row.show">
            <el-input v-model="scope.row.desc"></el-input>
          </div>
          <div v-else>
            {{ scope.row.desc || "----" }}
          </div>
        </template>
      </el-table-column>

      <el-table-column label="操作" min-width="100" align="center">
        <template slot-scope="scope">
          <template v-if="scope.row.show">
            <el-button
              :loading="$store.state.isLoading"
              type="primary"
              size="mini"
              @click="addBtn(scope.row)"
            >
              保存
            </el-button>
            <el-button
              :loading="$store.state.isLoading"
              size="mini"
              @click="scope.row.show = false"
            >
              取消
            </el-button>
          </template>
          <template v-else>
            <el-button
              :loading="$store.state.isLoading"
              type="primary"
              size="mini"
              @click="editBtn(scope.$index, scope.row)"
            >
              编辑
            </el-button>
          </template>
          <el-button
            v-if="!scope.row.show"
            :loading="$store.state.isLoading"
            size="mini"
            @click="deleteNews(scope.row, scope.$index)"
            type="danger"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchAll: {},
      loading: false,
      list: [],
    };
  },
  props: {
    contractInfo: {
      type: Object,
      default: () => {},
    },
  },
  components: {},
  mounted() {
    this.getNewsAll();
  },
  methods: {
    addBtn(item) {
      var params = item;
      params.contract_id = this.contractInfo.id;
      if (params.id) {
        this.$api.getStation.contract_custom_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            item.show = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getStation.contract_custom_saveadd(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            item.show = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    deleteNews(val, index) {
      if (val.id) {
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
            var data = { id: val.id };
            this.$api.getStation.contract_custom_del(data).then((res) => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这条信息。", "success");
                this.getNewsAll();
              } else {
                this.$swal("删除失败！", res.data.result, "error");
              }
            });
          }
        });
      } else {
        this.list.splice(index, 1);
      }
    },
    editBtn(item) {
      if (item > -1) {
        this.$set(this.list[item], "show", true);
      } else {
        this.list.push({
          iden: "",
          name: "",
          desc: "",
          show: true,
        });
      }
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
      params.id = this.contractInfo.id;
      this.$api.getStation.contract_custom_lists(params).then((res) => {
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