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
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="类型">
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="types"
                size="small"
                class="tl money-group"
                @change="reload"
              >
                <el-radio-button label="0"> 线索来源 </el-radio-button>
                <el-radio-button label="1"> 快捷标签 </el-radio-button>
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
          <el-table-column label="类型" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.types == 1 ? "线索标签" : "线索来源" }}
            </template>
          </el-table-column>

          <el-table-column label="名称" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.title }}
            </template>
          </el-table-column>

          <el-table-column label="分类" min-width="140">
            <template slot-scope="scope">
              {{ scope.row.desc || "----" }}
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
      <el-form label-width="80px">
        <el-form-item label="类型：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.types">
              <el-radio label="0">线索来源</el-radio>
              <el-radio label="1">快捷标签</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="名称：">
          <el-col :span="20">
            <el-input v-model="editInfo.title" size="small"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="分类：" v-if="editInfo.types == 1">
          <el-col :span="24">
            <el-radio-group v-model="editInfo.desc">
              <el-radio label="角色"></el-radio>
              <el-radio label="性别"></el-radio>
              <el-radio label="年龄"></el-radio>
              <el-radio label="语气"></el-radio>
              <el-radio label="总结"></el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="备注：" v-if="editInfo.types == 0">
          <el-col :span="20">
            <el-input v-model="editInfo.desc" size="small"></el-input>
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
import { clueLabelSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: clueLabelSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      types: this.$route.query.types || 0,
    };
  },
  components: {},
  created() {
    this.getNewsAll();
  },
  methods: {
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      if (params.id) {
        this.$api.getStation.clue_label_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getStation.clue_label_saveadd(params).then((res) => {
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
          this.$api.getStation.clue_label_del(data).then((res) => {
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
          types: this.types || "0",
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
      params.types = this.types;
      this.$api.getStation.clue_label_lists(params).then((res) => {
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