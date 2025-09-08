<template>
  <div>
    <tableComponents
      :isHaveExport="false"
      :isHaveAdd="false"
      :isHavePagination="false"
      :isShow="false"
    >
      <template slot="table">
        <el-table
          ref="multipleTable"
          :data="list"
          header-row-class-name="head_color"
          stripe
          v-loading="loading"
          tooltip-effect="dark"
          style="width: 99.9%"
        >
          <el-table-column label="任务名称" min-width="130">
            <template slot-scope="scope">
              {{ scope.row.title }}
            </template>
          </el-table-column>

          <el-table-column label="任务标识" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.iden }}
            </template>
          </el-table-column>

          <el-table-column label="每日目标" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.today_goal }}
            </template>
          </el-table-column>

          <el-table-column label="奖励分数" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.reward }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="100">
            <template slot-scope="scope">
              <el-button
                size="mini"
                :loading="$store.state.isLoading"
                type="primary"
                @click="saveBtn(scope.row)"
              >
                编辑
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="editInfo.id ? '编辑' : '添加'"
      class="tl size_13"
      width="600px"
      :visible.sync="show_edit"
    >
      <el-form label-width="120px">
        <el-form-item label="每日目标：">
          <el-col :span="18">
            <el-input v-model="editInfo.today_goal" size="small"> </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="奖励分数：">
          <el-col :span="18">
            <el-input v-model="editInfo.reward" size="small"> </el-input>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            type="primary"
            @click="subBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      list: [],
      searchAll: {},
      editInfo: {},
      show_edit: false,
    };
  },
  components: {},
  methods: {
    subBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo)) || {};
      this.$api.getStation.task_oa_saveedit(params).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "修改成功" });
          this.show_edit = false;
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    saveBtn(val) {
      if (val) {
        this.editInfo = JSON.parse(JSON.stringify(val));
      } else {
        this.editInfo = {};
      }
      this.show_edit = true;
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;

      this.$api.getStation.task_oa_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
      });
      this.loading = false;
    },
  },
  created() {
    this.getNewsAll();
  },
};
</script>

<style lang="less" scoped>
/deep/.remark-text {
  overflow: unset !important;
}
</style>
