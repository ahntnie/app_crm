<template>
  <div>
    <tableComponents
      :pagination="{currentPage,pageSize,total:list.all_num}"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      :isShow="true"
       :searchData="userSearchData"
       @sendUserSearch="getSearch"
      :isHaveExport="false"
      :isHaveAdd="false"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          v-loading="loading"
          stripe
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.9%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column label="基础金额" min-width="60">
            <template slot-scope="scope">{{ scope.row.base_amount |keepTwoNum}}</template>
          </el-table-column>

          <el-table-column label="第一阶段金额" min-width="80">
           <template slot-scope="scope">{{ scope.row.phase_amount_1 |keepTwoNum}}</template>
          </el-table-column>
            <el-table-column label="第二阶段金额" min-width="80">
           <template slot-scope="scope">{{ scope.row.phase_amount_2 |keepTwoNum}}</template>
          </el-table-column>
          <el-table-column label="提现金额" min-width="50">
            <template slot-scope="scope">{{ scope.row.event_amount |keepTwoNum}}</template>
          </el-table-column>

          <el-table-column label="当前金额" min-width="50">
            <template slot-scope="scope">{{ scope.row.current_amount |keepTwoNum}}</template>
          </el-table-column>
         <el-table-column label="用户名" min-width="50">
            <template slot-scope="scope">{{ scope.row.uid }}</template>
          </el-table-column>
           <el-table-column label="账号" min-width="50">
            <template slot-scope="scope">{{ scope.row.uid }}</template>
          </el-table-column>
          <el-table-column label="是否完成" min-width="50">
            <template slot-scope="scope">{{ scope.row.is_complete==0 ?'未完成' :scope.row.is_complete==1 ?'已完成' :'超时'}}</template>
          </el-table-column>
        <el-table-column label="是否结算" min-width="50">
            <template slot-scope="scope">{{ scope.row.is_settle==0 ?'未结算' :scope.row.is_complete==1 ?'已结算' :'超时' }}</template>
          </el-table-column>
          <el-table-column label="操作" align="center" min-width="100">
            <template slot-scope="scope">

                 <el-button
                size="mini"
                type="primary"
                @click="$router.push({path:'/index/help/help',query:{id:scope.row.id}})"
              >助力列表
              </el-button>
            
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

 
  </div>
</template>
<script>
import switchc from "../currency/Swich";
import { actionSearch } from "@/assets/js/searchData/searchData"; //引入搜索的数据


export default {
  data() {
    return {
      userSearchData: actionSearch,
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
      searchAll: {}
    };
  },
  components: {
    switchc,
    
  },
  methods: {
    showAddDialog() {
      this.show = true;
      console.log(this.show);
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
      this.$api.getHelps.getActionList(params).then(res => {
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
    handleSwitch(val, id) {
      //审核
      var params = {};
      params["id"] = id;
      val == true ? (params["is_check"] = 1) : (params["is_check"] = 0);
      this.$api.getUser.msgCheck(params).then(res => {
        // this.getNewsAll();
      });
    },
    handleSelectionChange(val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    delSelection() {
      //删除
      this.$swal({
        title: "您确定要删除所选信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          var str = "";
          for (var i in this.multipleSelection) {
            str += this.multipleSelection[i].id + "@";
          }
          str = str.slice(0, -1);

          var data = { id_str: str };
          this.$api.getNews.PacketDel(data).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了所选信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
            }
          });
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
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          var data = { id_str: id };
          this.$api.getNews.PacketDel(data).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              console.log(this.list);
              this.getNewsAll();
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
    }
  },

  created() {
    this.getNewsAll();
  },
  watch: {
    $route() {
      var params = this.searchAll;
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
      this.currentPage = Number(this.$route.query.page) || 1;
    }
  }
};
</script>

<style lang="less" scoped>
thead > tr > th {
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
