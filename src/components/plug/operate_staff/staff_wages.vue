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
          <el-table-column label="月份" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                {{ scope.row.begin_time | getTimeFormat3 }}
              </div>
            </template>
          </el-table-column>

          <el-table-column label="员工信息" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                {{ scope.row.name }}
              </div>
            </template>
          </el-table-column>

          <el-table-column label="基础底薪" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.base_salary | keepTwoNum }}
            </template>
          </el-table-column>

          <el-table-column label="考勤奖惩" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.kqjc }}
              <el-tag
                size="mini"
                style="margin-left: 5px"
                @click="editBtn1('wages_income_4', scope.row)"
                >明细</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column label="销售提成" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.sxtc }}
              <el-tag
                size="mini"
                style="margin-left: 5px"
                @click="editBtn1('wages_income_2', scope.row)"
                >明细</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column label="收银奖励" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.syjl }}
              <el-tag
                size="mini"
                style="margin-left: 5px"
                @click="editBtn1('wages_income_1', scope.row)"
                >明细</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column label="市场奖金" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.scjj }}
              <el-tag
                size="mini"
                style="margin-left: 5px"
                @click="editBtn1('wages_income_3', scope.row)"
                >明细</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column label="主管收益" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.zgsy }}
              <el-tag
                size="mini"
                style="margin-left: 5px"
                @click="editBtn1('wages_income_5', scope.row)"
                >明细</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column label="财务补贴" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.cwbt }}
              <el-tag
                size="mini"
                style="margin-left: 5px"
                @click="editBtn1('wages_income_6', scope.row)"
                >明细</el-tag
              >
            </template>
          </el-table-column>

          <el-table-column label="总计" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.all_money | keepTwoNum }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editBtn(scope.row)"
              >
                财务补贴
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
      <el-form label-width="120px">
        <el-form-item label="员工">
          <el-col :span="18">
            <el-input v-model="editInfo.name" size="small" disabled></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="类型：">
          <el-col :span="18">
            <el-radio-group v-model="editInfo.types">
              <el-radio label="1">加</el-radio>
              <el-radio label="2">减</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="金额">
          <el-col :span="18">
            <el-input
              type="number"
              v-model="editInfo.money"
              size="small"
            ></el-input>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            @click="addBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="明细"
      :modal-append-to-body="false"
      :visible.sync="show_edit1"
      class="tl size_13"
      width="800px"
    >
      <el-table
        ref="multipleTable"
        :data="edit_list"
        stripe
        tooltip-effect="dark"
        style="width: 99%"
      >
        <el-table-column label="日期" min-width="100">
          <template slot-scope="scope">
            {{ scope.row.created_time | getTimeFormat2 }}
          </template>
        </el-table-column>
        <el-table-column label="订单号" min-width="100">
          <template slot-scope="scope">
            {{ scope.row.oid_cn }}
          </template>
        </el-table-column>
        <el-table-column label="类型" min-width="80">
          <template slot-scope="scope">
            {{ scope.row.types == 2 ? "减" : "加" }}
          </template>
        </el-table-column>
        <el-table-column label="金额" min-width="120">
          <template slot-scope="scope">
            {{ scope.row.money | keepTwoNum }}
          </template>
        </el-table-column>
        <el-table-column label="类别" min-width="100">
          <template slot-scope="scope">
            {{ scope.row.iden_cn }}
          </template>
        </el-table-column>
        <el-table-column label="备注" min-width="120">
          <template slot-scope="scope">
            {{ scope.row.remark || "----" }}
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>

<script>
import { staffWagesSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: staffWagesSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      show_edit1: false,
      edit_list: [],
    };
  },
  components: {},
  created() {
    this.getNewsAll();
  },
  methods: {
    editBtn1(iden, row) {
      var params = {
        iden: iden,
        id: row.uid,
        time: row.begin_time,
      };
      this.$api.getStation.staff_wages_staff_wages_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.edit_list = res.data.result;
          this.show_edit1 = true;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      this.$api.getStation.staff_wages_saveadd(params).then((res) => {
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
        types: "1",
        uid: item.uid,
        money: "",
        name: item.name,
      };
      this.show_edit = true;
    },
    getSearch(obj) {
      console.log(obj);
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
      params = JSON.parse(JSON.stringify(data));

      if (params.time) {
        params.time = this.$fnc.phptime(params.time);
      }

      this.$api.getStation.get_staff_wages_lists(params).then((res) => {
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