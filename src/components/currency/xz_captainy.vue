<template>
  <el-dialog title="团队长添加" :append-to-body="true" @close="closeDio" :visible.sync="dialogTableVisible" width="800px" style="padding: 20px">
    <el-row class="seaheaad">
      <el-col :span="24">
        <xzUserSearch @sendSearch="getSearch"></xzUserSearch>
      </el-col>
    </el-row>
    <!-- <el-row class="seaheaad" v-if="isAll || isPart">
      <el-col :span="4">
        <el-button :loading="$store.state.isLoading" type="success" v-if="isAll" size="small" @click="addShops({ id: '0' })">选择所有团队长</el-button>
      </el-col>
      <el-col :span="4">
        <el-button :loading="$store.state.isLoading" type="primary" size="small" v-if="isPart" @click="addParts()">添加选中团队长</el-button>
      </el-col>
    </el-row> -->
    <el-table ref="multipleTable" :data="list.data" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.9%"
        @selection-change="handleSelectionChange">
      <!-- <el-table-column type="selection" class="tc" width="35"></el-table-column> -->

      <el-table-column label="头像" min-width="50">
        <template slot-scope="scope">
          <div class="img_bor_tx">
            <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
          </div>
        </template>
      </el-table-column>
      <el-table-column label="用户信息" min-width="120">
        <template slot-scope="scope">
          <div class="tab_div">
            <div>
              <span>昵称：</span>
              <span>{{ scope.row.nickname || "----" }}</span>
            </div>
            <div>
              <span>用户名：</span>
              <span>{{ scope.row.username || "----" }}</span>
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="详细信息" min-width="160">
        <template slot-scope="scope">
          <div class="tab_div">
            <div>
              <span>单号：</span>
              <span>{{ scope.row.oid }}</span>
            </div>
            <div>
              <span>姓名：</span>
              <span>{{ scope.row.name }}</span>
            </div>
            <div>
              <span>电话：</span>
              <span>{{ scope.row.tel }}</span>
            </div>
            <div>
              <span>是否支付：</span>
              <span>{{ scope.row.is_pay }}</span>
            </div>

            <div>
              <span>发票类型：</span>
              <span>{{
                scope.row.is_check == "0"
                  ? "未审核"
                  : scope.row.is_check == "1"
                  ? "已审核"
                  : "审核不通过"
              }}</span>
            </div>

            <div>
              <span>审核不通过原因：</span>
              <span>{{ scope.row.remark }}</span>
            </div>
          </div>
        </template>
      </el-table-column>

      <el-table-column label="操作" min-width="80">
        <template slot-scope="scope">
          <el-row class="myblank">
            <el-button :loading="$store.state.isLoading" size="mini" @click="addShops(scope.row)" type="primary">添加</el-button>
          </el-row>
        </template>
      </el-table-column>
    </el-table>
    <el-row>
      <el-col :span="24" class="table_bottom">
        <el-col :span="24" class="tr">
          <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page.sync="currentPage1"
              :page-sizes="[5, 10, 15, 20]" :page-size="pageSize" layout="total, sizes, prev, pager, next, jumper" :total="list.all_num">
          </el-pagination>
        </el-col>
      </el-col>
    </el-row>
  </el-dialog>
</template>
<script>
import xzUserSearch from "@/components/currency/xzUserSearch.vue";
export default {
  name: "xzuser",
  components: {
    xzUserSearch
  },
  props: {
    show: {
      type: Boolean,
      default: false
    },
    showType: {
      type: String,
      default: "table"
    },
    isAll: {
      type: Boolean,
      default: false
    },
    isPart: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      list: [],
      currentPage1: 1,
      pageSize: 10,
      dialogTableVisible: this.show,
      loading: false,
      searchAll: {},
      multipleSelection: ""
    };
  },
  methods: {
    getSearch (obj) {
      this.loading = true;
      this.searchAll = obj;
      this.getNewsAll(this.searchAll);
    },
    getNewsAll (params) {
      params = params || {};
      this.loading = true;
      params.is_captain = 1;
      this.$api.getDriver.get_driving_employee(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
      this.loading = false;
    },
    imgError (item) {
      if (!item) {
        return require("../../assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    addShops (row) {
      this.$emit("sendShop", row);
      this.dialogTableVisible = false;
    },
    handleSizeChange (val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange (val) {
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    closeDio () {
      this.$emit("isshow", false);
      this.dialogTableVisible = false;
    },
    handleSelectionChange (val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    addParts () {
      this.$emit("sendShop", this.multipleSelection, "obj");
      this.dialogTableVisible = false;
    }
  },
  watch: {
    show (val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.dialogTableVisible = val1;
      this.currentPage1 = 1;
    },
    dialogTableVisible (val1, val2) {
      if (val1 == val2) {
        return;
      }
      this.$emit("isshow", val1);
    }
  },

  created () {
    this.getNewsAll();
  }
};
</script>
<style lang="less" scoped>
.list_ul {
  // height: 610px;
  overflow: auto;
}
.list_card {
  padding: 15px;
  cursor: pointer;
}
.card_list {
  line-height: 2;
  padding: 5px 0 0 5px;
}
.price_card {
  color: red;
}
.image {
  height: 200px;
  max-width: none;
  max-height: none;
}
.sead {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}
.seaheaad {
  padding-bottom: 10px !important;
}
</style>
