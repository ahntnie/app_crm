<template>
  <div>
    <el-dialog :close-on-click-modal="false" lock-scroll title="审核" :modal-append-to-body="false" top="10vh" :visible.sync="dialogVisible" class="tl size_13 business_check_dialog" width="70%">
      <el-form :inline="true">
        <!-- <el-form-item>
        <el-cascader size="small" :options="$store.state.furnitureCate" :props="optionProps" :show-all-levels="false" v-model="searchForm.cid_arr" change-on-select style="width:100%" placeholder="请选择分类" @change="cateChange"></el-cascader>
      </el-form-item> -->
        <!-- <el-form-item>
        <el-select v-model="searchForm.cid" filterable size="small">
          <el-option v-for="(item,i) in $store.state.furnitureCate" :key="i" :label="item.title" :value="item.id"></el-option>
        </el-select>
      </el-form-item> -->
        <!-- <el-form-item>
        <el-input v-model="searchForm.title" placeholder="标题" size="small" clearable></el-input>
      </el-form-item> -->
        <!-- <el-form-item>
        <el-button :loading="$store.state.isLoading" size="small" type="primary" @click="submitSearch">查询</el-button>
        <el-button :loading="$store.state.isLoading" size="small" type="primary" @click="clearSearch">一键清除</el-button>
      </el-form-item> -->
      </el-form>
      <el-table stripe :data="dataList.data" style="width: 100%" height="60vh" class="furniture_choose_table">
        <el-table-column label="用户信息" min-width="180">
          <template slot-scope="scope">
            <div style="display: flex; justify-content: flex-start; align-items: center;">
              <div class="img_bor_tx" style="margin-right:10px">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{ scope.row.username || "---" }}</span>
                </div>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="退款原因" min-width="220">
          <template slot-scope="scope">
            <div class="tab_div">
              <div>
                <span>退款原因：</span>
                <span>{{ scope.row.ret_txt || "---" }}</span>
              </div>
              <div>
                <span>补充原因：</span>
                <span>{{ scope.row.ret_txt2 || "---" }}</span>
              </div>
              <div v-if="scope.row.ret_admin">
                <span>驳回原因：</span>
                <span>{{ scope.row.ret_admin || "---" }}</span>
              </div>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="图片" min-width="220">
          <template slot-scope="scope">
            <div v-if="scope.row.ret_img">
              <el-image v-for="(piclink,p) in toParse(scope.row.ret_img)" :key="p" style="width: 60px; height: 60px;margin-right:10px" fit="cover" :src="piclink" :preview-src-list="toParse(scope.row.ret_img)">
              </el-image>
            </div>
          </template>
        </el-table-column>

        <el-table-column label="审核状态" min-width="80">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.ret_status == 2" type="success" effect="dark">退款成功</el-tag>
            <el-tag v-else-if="scope.row.ret_status == 3" type="danger" effect="dark">驳回</el-tag>
            <el-tag v-else type="warning" effect="dark">申请中</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" min-width="80">
          <template slot-scope="scope">
            <el-row class="myblank">
              <!-- <el-button :loading="$store.state.isLoading" size="mini" @click="selectItem(scope.row)" type="primary" >选择</el-button> -->
              <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" :disabled="scope.row.ret_status == 1 ? false : true" type="primary">审核</el-button>
            </el-row>
          </template>
        </el-table-column>
      </el-table>
      <el-row>
        <el-col :span="24" class="table_bottom">
          <el-col :span="24" class="tr">
            <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="currentPage" :page-sizes="[5, 10, 15, 20]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper" :total="dataList.all_num">
            </el-pagination>
          </el-col>
        </el-col>
      </el-row>

    </el-dialog>
    <el-dialog :close-on-click-modal="false" title="审核" class="tl size_13" width="800px" :visible.sync="editVisible">
      <el-form :model="editForm" ref="form" label-width="120px">
        <el-form-item label="审核：">
          <el-col :span="20">
            <el-radio-group v-model="editForm.ret_status">
              <el-radio label="1">申请退款</el-radio>
              <el-radio label="2">退款成功</el-radio>
              <el-radio label="3">驳回</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="驳回原因：" v-if="editForm.ret_status == 3">
          <el-col :span="20">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="editForm.ret_admin" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>

</template>

<script>
export default {
  props: {},
  data() {
    return {
      editVisible: false,
      editForm: {},
      //----------------------
      dataList: [],
      optionProps: {
        value: "id",
        label: "title",
        children: "children",
      },
      dialogVisible: false,
      searchForm: {
        // cid_arr: [],
      },
      currentPage: 1,
      pageSize: 10,
    };
  },
  created() {},
  methods: {
    toParse(str) {
      return str ? JSON.parse(str) : [];
    },
    saveEdit() {
      if (this.editForm.ret_status == 3 && !this.editForm.ret_admin) {
        this.$message.error("请输入驳回原因");
      } else {
        var params = JSON.parse(JSON.stringify(this.editForm));
        this.$api.getDz.check_business_return(params).then((res) => {
          if (res.data.code == 200) {
            this.getDataList();
            this.editVisible = false;
          } else {
            this.$message.error(res.data.result);
          }
        });
      }
    },
    openEdit(item) {
      this.editForm = JSON.parse(JSON.stringify(item));
      this.editVisible = true;
    },
    selectItem(row) {
      this.$emit("ok", row);
    },
    cateChange(val) {
      this.searchForm.cid = val[val.length - 1];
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

    getDataList() {
      this.loading = true;
      var params = {
        page: this.currentPage,
        page_size: this.pageSize,
        ...this.searchForm,
      };
      this.$api.getDz.get_business_return(params).then((res) => {
        if (res.data.code == 200) {
          this.dataList = res.data.result;
          this.dialogVisible = true;
        } else {
          this.$message.error(res.data.result);
        }
        this.loading = false;
      });
      this.loading = false;
    },
    submitSearch() {
      this.currentPage = 1;
      this.getDataList();
    },
    clearSearch() {
      this.currentPage = 1;
      this.searchForm = {
        // cid_arr: [],
      };
      this.getDataList();
    },
    open(id) {
      this.currentPage = 1;
      this.nowId = id;
      this.getDataList();
    },
  },
};
</script>

<style lang="less" scoped>
/deep/.furniture_choose_table .el-table td {
  padding: 0 !important;
}
</style>