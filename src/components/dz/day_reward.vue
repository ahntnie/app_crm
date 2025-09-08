<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: dataList.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="receiveSearch"
      :searchData="searchDataInfo"
      :isHaveExport="false"
      @toAdd="openAdd"
      :isHaveAdd="true"
      :isShow="true"
      :isHavePagination="true"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="dataList.data"
          stripe
          v-loading="tableLoading"
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column
            type="selection"
            class="tc"
            width="35"
          ></el-table-column>
          <el-table-column label="头像" min-width="50">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="80">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{ scope.row.username || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="资金类型" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.account_cn }}
            </template>
          </el-table-column>
          <el-table-column label="金额" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.money | keepTwoNum }}
            </template>
          </el-table-column>
          <el-table-column label="开始发放时间" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.time | getTimeFormat }}
            </template>
          </el-table-column>
          <el-table-column label="是否发放" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.is_end == 1 ? "是" : "否" }}
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>添加时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>修改时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button
                  :loading="$store.state.isLoading"
                  size="mini"
                  type="danger"
                  @click="openDelete(scope.row.id)"
                  >删除</el-button
                >
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="isEdit ? '编辑' : '添加'"
      class="tl size_13"
      width="800px"
      :visible.sync="dialogFormVisible"
    >
      <el-form :model="editForm" ref="form" label-width="120px">
        <el-form-item label="用户：">
          <el-col :span="15">
            <el-input
              type="text"
              clearable
              placeholder="请输入"
              v-model="editForm.username"
              disabled
              autocomplete="off"
            ></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              type="primary"
              @click="selectOpen('xzuser')"
              >选择用户</el-button
            >
          </el-col>
        </el-form-item>
        <el-form-item label="资金类型：">
          <el-col :span="20">
            <el-radio-group v-model="editForm.account">
              <el-radio
                :label="item.value"
                v-for="(item, i) in $store.state.rewardOption"
                :key="i"
                style="margin-right: 20px"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="金额：">
          <el-col :span="20">
            <el-input
              type="text"
              clearable
              placeholder="请输入"
              v-model="editForm.money"
              autocomplete="off"
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="开始发放时间：">
          <el-col :span="20">
            <el-date-picker
              v-model="editForm.time"
              type="datetime"
              value-format="timestamp"
              placeholder="选择日期时间"
            >
            </el-date-picker>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            type="primary"
            @click="saveEdit"
            >保 存</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>

    <keep-alive>
      <component
        :is="'xzuser'"
        :show="shows"
        :isAll="false"
        showType="list"
        @sendShop="getSend"
        @isshow="getShow"
      ></component>
    </keep-alive>
  </div>
</template>

<script>
import { day_rewardSearchData } from "@/assets/js/searchData/searchData"; // 引入搜索的数据
import xzuser from "@/components/currency/xz_user.vue";
export default {
  data() {
    return {
      queryObj: {},
      searchDataInfo: day_rewardSearchData,
      selectVisible: false,
      isEdit: false,
      dialogFormVisible: false,
      editForm: {},
      tableLoading: false,
      dataList: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      multipleSelection: [],
      shows: false,
    };
  },
  components: { xzuser },
  methods: {
    get_seloption() {
      var params = {};
      this.$api.getPlugin.rewardOp(params).then((res) => {
        if (res.data.code == 200) {
          this.$store.commit("setRewardOption", res.data.result);
        }
      });
    },
    getShow(val) {
      this.shows = val;
    },
    getSend(info) {
      this.editForm.username = info.username;
      this.editForm.uid = info.id;
    },
    selectOpen() {
      this.shows = true;
    },
    locationChange(value) {
      this.editForm.province = "";
      this.editForm.city = "";
      this.editForm.area = "";
      this.editForm.town = "";
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.editForm.province = value[i];
          if (i == 1) this.editForm.city = value[i];
          if (i == 2) this.editForm.area = value[i];
          if (i == 3) this.editForm.town = value[i];
        }
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    moreDelete() {
      // 批量删除
      if (this.multipleSelection.length <= 0) {
        this.$message.error("未选择批量删除");
      } else {
        const str = this.multipleSelection.map((item) => item.id).join("@");
        this.$confirm("此操作将删除这些信息, 是否继续?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }).then(() => {
          this.$api.getDz.del_day_reward({ id_str: str }).then((res) => {
            if (res.data.code == 200) {
              this.$message.success("删除成功！");
              this.getDataList();
            } else {
              this.$message.error(res.data.result || "删除失败");
            }
          });
        });
      }
    },
    openDelete(id) {
      this.$confirm("此操作将删除这条信息, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        // 删除
        this.$api.getDz.del_day_reward({ id_str: id }).then((res) => {
          if (res.data.code == 200) {
            this.$message.success("删除成功！");
            this.getDataList();
          } else {
            this.$message.error(res.data.result || "删除失败");
          }
        });
      });
    },
    openEdit(item) {
      this.isEdit = true;
      let info = JSON.parse(JSON.stringify(item));
      this.editForm = info;
      this.dialogFormVisible = true;
    },
    openAdd() {
      this.editForm = {};
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    piclinkSuccess(value, iden) {
      this.$set(this.editForm, iden, value);
    },
    receiveSearch(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getDataList();
    },
    switchEdit(val, item) {
      var params = item;
      params.show = val;
      this.$api.getDz.edit_day_reward(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$message.error("编辑失败" || res.data.result);
          this.getDataList();
        }
      });
    },
    sorta(a, b) {
      return b - a;
    },
    sortEdit(index, item) {
      var params = item;
      params.sort = item.sort;
      this.$api.getDz.edit_day_reward(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$message.error("编辑失败" || res.data.result);
          this.getDataList();
        }
      });
    },
    saveEdit() {
      var params = {};
      params = JSON.parse(JSON.stringify(this.editForm));
      params.time = this.$fnc.phptime(params.time);
      if (this.isEdit == false) {
        this.$api.getDz.add_day_reward(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.currentPage = 1;
            this.getDataList();
            this.$message.success("添加成功！");
          } else {
            this.$message.error(res.data.result || "添加失败");
          }
        });
      } else {
        this.$api.getDz.edit_day_reward(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.getDataList();
            this.$message.success("编辑成功！");
          } else {
            this.$message.error(res.data.result || "编辑失败");
          }
        });
      }
    },
    getDataList() {
      this.tableLoading = true;
      const params = {
        ...this.queryObj,
        ...this.searchAll,
        page: this.currentPage || 1,
        page_size: this.pageSize || "",
      };
      Object.keys(params).forEach((key) => {
        params[key] = params[key] || "";
        // 将空值转换为空字符串
      });
      this.$api.getDz.get_day_reward(params).then((res) => {
        if (res.data.code == 200) {
          this.dataList = res.data.result;
        } else {
          this.$message.error(res.data.result);
        }
        this.tableLoading = false;
      });
    },
    handleSizeChange(val) {
      this.currentPage = 1;
      this.pageSize = val;
      this.getDataList();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getDataList();
    },
  },
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = Number(this.$route.query.page);
        delete this.queryObj.page;
      }
    }
    this.getDataList();
    this.get_seloption();
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
