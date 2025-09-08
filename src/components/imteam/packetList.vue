<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      :isShow="true"
      :isHaveExport="false"
      :isHaveAdd="false"
      @toAdd="showEditDialog"
      :searchData="userSearchData"
      @sendUserSearch="getUserSearch"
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
        >
          <!-- <el-table-column type="selection" class="tc" width="35"></el-table-column> -->

          <el-table-column label="群ID" min-width="80">
            <template slot-scope="scope">{{ scope.row.id }}</template>
          </el-table-column>

          <el-table-column label="群名称" min-width="80">
            <template slot-scope="scope">{{
              scope.row.title || "----"
            }}</template>
          </el-table-column>

          <el-table-column label="发放人" min-width="80">
            <template slot-scope="scope">{{ scope.row.username }}</template>
          </el-table-column>

          <el-table-column label="红包数" min-width="80">
            <template slot-scope="scope">{{ scope.row.number }}</template>
          </el-table-column>

          <el-table-column label="金额(元)" min-width="50">
            <template slot-scope="scope">{{
              scope.row.money | keepTwoNum
            }}</template>
          </el-table-column>

          <el-table-column label="红包标识语句" min-width="80">
            <template slot-scope="scope">{{ scope.row.content }}</template>
          </el-table-column>

          <el-table-column label="领取状态" min-width="50">
            <template slot-scope="scope">{{
              scope.row.money_sy > 0 ? "未领完" : "已领完"
            }}</template>
          </el-table-column>

          <el-table-column label="发送时间" min-width="80">
            <template slot-scope="scope">{{
              scope.row.created_time | getTimeFormat
            }}</template>
          </el-table-column>

          <el-table-column label="领取详情" align="center" min-width="50">
            <template slot-scope="scope">
              <!-- <span class="cansee" @click="$router.push(`/index/news/groupPacketDetail?id=${scope.row.id}`)">查看</span> -->
              <span class="cansee" @click="seeDetail(scope.row.id)">查看</span>
            </template>
          </el-table-column>

          <!-- <el-table-column label="红包名称" min-width="80">
            <template slot-scope="scope">{{ scope.row.title }}</template>
          </el-table-column> -->

          <!-- <el-table-column label="红包支付类型" min-width="80">
            <template slot-scope="scope">
              <el-tag effect="dark" v-if="scope.row.pay_types == 0">普通红包</el-tag>
              <el-tag effect="dark" type="success" v-if="scope.row.pay_types == 1">积分兑换</el-tag>
              <el-tag effect="dark" type="warning" v-if="scope.row.pay_types == 2">余额兑换</el-tag>
            </template>
          </el-table-column>

          

          <el-table-column label="积分兑换" min-width="50">
            <template slot-scope="scope">{{ scope.row.jf_change }}</template>
          </el-table-column>

          <el-table-column label="每人限量" min-width="50">
            <template slot-scope="scope">{{ scope.row.limit_num }}</template>
          </el-table-column> -->

          <!-- <el-table-column label="发布总数" min-width="50">
            <template slot-scope="scope">{{ scope.row.full_num }}</template>
          </el-table-column>

          <el-table-column label="已领取数" min-width="50">
            <template slot-scope="scope">{{ scope.row.receive_num }}</template>
          </el-table-column>

          <el-table-column label="操作" align="center" min-width="100">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="primary"
                @click="showEditDialog(scope.row.id)"
              >编辑</el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNew(scope.$index, scope.row.id)"
                type="danger"
              >删除</el-button>
            </template>
          </el-table-column> -->
        </el-table>
      </template>
      <!-- <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="delSelection">删除</a>
      </template> -->
    </tableComponents>

    <PacketEdit
      @parent="reload"
      :show.sync="myshow"
      :editId="editId"
      :clickNum="clickNum"
    ></PacketEdit>
  </div>
</template>
<script>
import switchc from "@/components/currency/Swich";
import PacketEdit from "@/components/news/packet_edit.vue";
import { groupPacketSearch } from "@/assets/js/searchData/searchData"; //引入搜索的数据

export default {
  data() {
    return {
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
      userSearchData: groupPacketSearch,
    };
  },
  components: {
    switchc,
    PacketEdit,
  },
  methods: {
    seeDetail(id) {
      this.$store.commit("addbreadcrumbs", {
        title: "领取详情",
        url: `/index/imteam/groupPacketDetail?id=${id}`,
      });
      //       this.$router.push("/index/driver/driver_agent_detail?id=" + id);
      this.$router.push(`/index/imteam/groupPacketDetail?id=${id}`);
    },
    getUserSearch(obj) {
      this.searchAll = obj;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.getNewsAll(obj);
    },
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
      this.$api.getIMteam.packetLists(params).then((res) => {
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
      this.$api.getUser.msgCheck(params).then((res) => {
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
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var str = "";
          for (var i in this.multipleSelection) {
            str += this.multipleSelection[i].id + "@";
          }
          str = str.slice(0, -1);

          var data = { id_str: str };
          this.$api.getNews.PacketDel(data).then((res) => {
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
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = { id_str: id };
          this.$api.getNews.PacketDel(data).then((res) => {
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
    },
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
    },
  },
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

.cansee {
  color: rgb(33, 119, 199);
  cursor: pointer;
}
</style>
