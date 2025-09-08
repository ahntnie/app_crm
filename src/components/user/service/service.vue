<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch"
      :searchData="userSearchData" :isHaveExport="false" @toAdd="showAddDialog">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" v-loading="loading" stripe header-row-class-name="head_color"
          tooltip-effect="dark" style="width: 99.9%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>

          <el-table-column label="站内信息" min-width="250">
            <template slot-scope="scope">{{ scope.row.msg }}</template>
          </el-table-column>

          <el-table-column label="链接" min-width="120">
            <template slot-scope="scope">{{ scope.row.links }}</template>
          </el-table-column>

          <!-- <el-table-column label="图片" min-width="80">
            <template slot-scope="scope">
              <img class="sucai" :src="$fnc.getImgUrl(scope.row.piclink)" alt />
            </template>
          </el-table-column>

          <el-table-column label="会员账号" min-width="50">
            <template slot-scope="scope">{{
              scope.row.username || "----"
            }}</template>
          </el-table-column>

          <el-table-column label="用户昵称" min-width="100">
            <template slot-scope="scope">{{
              scope.row.nickname || "----"
            }}</template>
          </el-table-column> -->

          <el-table-column label="会员等级" min-width="80">
            <template slot-scope="scope">
              <el-tag type="success" effect="dark">{{ scope.row.rating_cn || "----" }}</el-tag>
            </template>
          </el-table-column>

          <el-table-column label="时间" min-width="120">
            <template slot-scope="scope">{{
              scope.row.created_time | getTimeFormat
            }}</template>
          </el-table-column>

          <!-- <el-table-column label="操作" align="center" min-width="100">
          <template slot-scope="scope">
            <el-button  :loading='$store.state.isLoading' size="mini" type="primary" @click="showEditDialog(scope.row.id)">查看</el-button>
            <el-button  :loading='$store.state.isLoading' size="mini" @click="deleteNew(scope.$index, scope.row.id)" type="danger">删除</el-button>
          </template>
          </el-table-column>-->
        </el-table>
      </template>
    </tableComponents>
    <el-dialog :close-on-click-modal="false" title="添加客服消息" :modal-append-to-body="false" :visible.sync="showService"
      class="tl size_13" width="800px">
      <serviceAdd @openThis="getOpenThis" :service="{ types: 1 }"></serviceAdd>
    </el-dialog>
  </div>
</template>
<script>
import serviceAdd from "./servideAdd";
import { userServiceSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: userServiceSearchData,
      show: false,
      myshow: false,
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      editId: "",
      multipleSelection: "",
      arr: [],
      visible: false,
      clickNum: 1,
      updataIndex: "",
      searchAll: {},
      showService: false,
    };
  },
  components: {
    serviceAdd,
  },
  watch: {
    $route() {
      if (this.$route.query.page) {
        var params = this.searchAll;
        params.page = this.$route.query.page || 1;
        params.page_size = this.pageSize;
        this.getNewsAll(params);
        this.currentPage = Number(this.$route.query.page) || 1;
      }
    },
  },
  methods: {
    showAddDialog() {
      this.showService = true;
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;

      this.$api.getUser.getServiceList(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.$router.push(this.$route.path + "?page=" + val);
    },

    handleSelectionChange(val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    delSelection() {
      //删除
      var str = "";
      for (var i in this.multipleSelection) {
        str += this.multipleSelection[i].id + "@";
      }
      str = str.slice(0, -1);
      var data = { id_str: str };
      this.$api.getUser.letterDel(data).then((res) => {
        if (res.data.code == 200) {
          this.getNewsAll(this.searchAll);
        }
      });
    },
    deleteNew(index, id) {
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
          var data = { id_str: id };
          this.$api.getUser.letterDel(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              console.log(this.list);
              this.getNewsAll(this.searchAll);
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
            }
          });
        }
      });
    },
    showEditDialog(id) {
      this.myshow = true;
      this.editId = id;
      this.clickNum++;
    },
    reload(id) {
      this.getNewsAll(this.searchAll);
    },
    getOpenThis(bool) {
      if (bool) {
        this.getNewsAll(this.searchAll);
      } else {
        this.showService = false;
      }
    },
  },

  created() {
    this.getNewsAll();
  },
  computed: {},
};
</script>

<style lang="less" scoped>
thead>tr>th {
  height: 45px;
  line-height: 45px;
}

td,
th {
  border: 1px solid #e1e3e4;
  font-size: 12px;
}

th {
  background: #f8f8f8;
  font-weight: normal;
  color: #323437;
}

td {
  height: 75px;
  color: #000;
}

.caozuo {
  padding-left: 50px;
}

.pl {
  padding-left: 15px;
}

.chkBox {
  display: block;
  margin: 0 auto;
  width: 18px;
  height: 18px;
  background: #fff;
}

.aBtn_1 {
  padding: 10px;
}
</style>
