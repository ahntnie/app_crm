<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange" :isHaveAdd="false" @handleSizeChange="handleSizeChange"
      @sendUserSearch="receive_search" :searchData="userSearchData" :isHaveExport="false" @toAdd="add_data">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color"
          tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>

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
          <el-table-column label="足迹类型" min-width="80">
            <template slot-scope="scope">
              <el-tag type="primary">{{ scope.row.types }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="picture"  width="120" label="图片">
            <template slot-scope="scope">
              <el-image v-if="scope.row.piclink" style="width:60px; height: 60px;" fit="cover"
                :src="$fnc.getImgUrl(scope.row.piclink)" :preview-src-list="[$fnc.getImgUrl(scope.row.piclink)]">
              </el-image>
            </template>
          </el-table-column>

          <el-table-column label="足迹信息" min-width="320">
            <template slot-scope="scope">

              <div class="tab_div">
                <div>
                  <span>足迹信息：</span>
                  <span>{{ scope.row.title }}</span>
                </div>
                <div>
                  <span>浏览时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
         
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                
                <!-- <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)"
                  type="primary">编辑</el-button> -->
                <el-button :loading="$store.state.isLoading" size="mini" type="danger"
                  @click="deletebtn(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="deleteAll">删除</a>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px"
      :visible.sync="dialogFormVisible">
      <el-form :model="live_single" ref="form">
        <el-form-item label="标题：">
          <el-col :span="16">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="live_single.title"
              autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="封面：" prop="avatar">
          <el-col :span="10">
            <el-input v-model="live_single.piclink" autocomplete="off" class="mar_bottom_5"></el-input>
            <uploadpic :piclink="live_single.piclink" :width="150" :height="150" :is_more="false" @send_pic="onSuccess">
            </uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="价格：">
          <el-col :span="16">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="live_single.price"
              autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item class="tc">
          <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(live_single)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import uploadpic from "@/components/page/pic/up_pic";
import { footprintSearchDate } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: footprintSearchDate,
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
    sorta(a, b) {
      return b - a;
    },
    sortNew(index, row) {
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
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    deleteAll() {
      //批量删除
      var str = "";
      if (this.multipleSelection.length <= 0) {
        this.$message.error("未选择批量删除");
      } else {
        for (var i in this.multipleSelection) {
          str += this.multipleSelection[i].id + "@";
        }
        str = str.slice(0, -1);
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
            this.$api.getPage.del_footprintlist({ id_str: str }).then(res => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", "您已经删除了这条信息。", "success");
                this.getNewsAll(this.searchAll);
              } else {
                this.$swal("删除失败！", "出错啦！", "success");
                this.getNewsAll(this.searchAll);
              }
            });
          }
        });
      }
    },
    deletebtn(id) {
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
          this.$api.getPage.del_footprintlist({ id_str: id }).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll(this.searchAll);
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
              this.getNewsAll(this.searchAll);
            }
          });
        }
      });
    },
    add_data() {
      this.live_single = {
        title: "",
        piclink: "",
        price: "0"
      };
      this.is_edit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      console.log(pic);
      this.live_single.piclink = pic;
    },
    getIs(val, row) {
      this.is_edit = true;
      var params = {};
      params = row;
      params.id = row.id;
      params.show = val;
      this.editlive(params);
    },

    editlive(item) {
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
        this.$api.getPage.edit_livepresent(params).then(res => {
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
    editbtn(item) {
      var types = item.types;
      var path = "";
      switch (true) {
        case types == "浏览商品":
          path = "/index/shop/addproduct?id=" + item.pid;
          break;
        case types == "浏览新闻":
          path = "/index/news/addNews?id=" + item.pid;
          break;
        case types == "主题页面":
          path = "/index/page/module?id=" + item.pid;
          break;
        case types == "商家店铺":
          path = "/index/user/supplier";
          break;
        default:
          break;
      }
      let routeData = this.$router.resolve({
        path: path
      });
      window.open(routeData.href, "_blank");
    },

    receive_search(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getPage.get_footprintlist(params).then(res => {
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
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },

    reload() {
      this.getNewsAll(this.searchAll);
    }
  },
  beforeCreate() { },
  created() {
    this.$store.dispatch("getfootprinttype");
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
