<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" :isHaveAdd="false"
        @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="userSearchData" :isHaveExport="false" @toAdd="add_data">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column label="预约人头像" min-width="80">
            <template slot-scope="scope">
              <div class="tab_div">
                <div class="img_bor_tx">
                  <img :src="$fnc.getImgUrl(scope.row.avatar_h)" alt />
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预约人信息" min-width="80">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户账号：</span>
                  <span>{{ scope.row.username_h }}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{ scope.row.nickname_h }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="发布人头像" min-width="80">
            <template slot-scope="scope">
              <div class="tab_div">
                <div class="img_bor_tx">
                  <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="发布人信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户账号：</span>
                  <span>{{ scope.row.username }}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{ scope.row.nickname }}</span>
                </div>
                <div>
                  <span>发布编号：</span>
                  <span>{{ scope.row.info_number }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预约详情" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>预约姓名：</span>
                  <span>{{ scope.row.name || "---" }}</span>
                </div>
                <div>
                  <span>预约电话：</span>
                  <span>{{ scope.row.phone || "---" }}</span>
                </div>
                <div>
                  <span>预约信息：</span>
                  <span>{{ scope.row.reply_info || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="回复时间" min-width="150">
            <template slot-scope="scope">{{
              scope.row.update_time | getTimeFormat
            }}</template>
          </el-table-column>
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id, scope.row.cid)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="live_single" ref="form" label-width="120px">
        <el-form-item label="预约姓名：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="live_single.name" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="预约电话：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="live_single.phone" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="预约信息：">
          <el-col :span="12">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="live_single.reply_info" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(live_single)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import uploadpic from "@/components/page/pic/up_pic";
import { classifycommentsSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data () {
    return {
      userSearchData: classifycommentsSearchData,
      is_edit: false,
      dialogFormVisible: false,
      live_single: {
        piclink: ""
      },
      current: "",
      loading: false,
      list: [],
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      row: {},
      multipleSelection: [],
      showCity: true
    };
  },
  components: {
    uploadpic
  },
  methods: {
    gotolink (id, type) {
      var url =
        type == 1 ? "/index/classify/comments" : "/index/classify/reserve";
      let routeData = this.$router.resolve({
        path: url,
        query: { id: id }
      });
      window.open(routeData.href, "_blank");
    },
    sorta (a, b) {
      return b - a;
    },
    sortNew (index, row) {
      var params = {};
      params = row;
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getPage.edit_livepresent(params).then(res => {
        if (res.data.code == 200 && res.data.result) {
          return;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    handleSelectionChange (val) {
      this.multipleSelection = val;
    },

    deletebtn (id, bid) {
      //删除
      this.$swal({
        title: "您确定要删除这些信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思"
      }).then(willDelete => {
        if (willDelete.value) {
          this.$api.getClassify
            .delreserve({ id: id, bid: this.$route.query.id })
            .then(res => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这条信息。", "success");
                this.getNewsAll(this.searchAll);
              } else {
                this.$swal("删除失败！", res.data.result, "error");
                this.getNewsAll(this.searchAll);
              }
            });
        }
      });
    },
    add_data () {
      this.live_single = {
        title: "",
        piclink: "",
        price: "0"
      };
      this.is_edit = false;
      this.dialogFormVisible = true;
    },
    onSuccess (pic) {
      console.log(pic);
      this.live_single.piclink = pic;
    },
    getIs (val, row) {
      this.is_edit = true;
      var params = {};
      params = row;
      params.id = row.id;
      params.show = val;
      this.editlive(params);
    },

    editlive (item) {
      var params = {};
      if (this.is_edit == false) {
        params = item;
        this.$api.getPage.add_livepresent(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        params = item;
        this.$api.getClassify.editreserve(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      }
    },
    editbtn (item) {
      this.is_edit = true;
      this.live_single = item;
      this.dialogFormVisible = true;
    },

    receive_search (obj) {
      console.log(obj);
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll (data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      if (!params.info_number) {
        params.info_number = this.$route.query.id;
      }
      this.$api.getClassify.getreserve(params).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    handleSizeChange (val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange (val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },

    reload () {
      this.getNewsAll(this.searchAll);
    }
  },
  beforeCreate () { },
  created () {
    this.$store.dispatch("getcityinfoCate");
    this.getNewsAll();
  },
  computed: {}
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
