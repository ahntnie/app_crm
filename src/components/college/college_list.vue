<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80">
            <template slot-scope="scope">
              <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off" size="mini"></el-input>
            </template>
          </el-table-column>
          <el-table-column prop="picture" min-width="120" label="封面图">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover" v-if="scope.row.piclink">
                <img :src="scope.row.piclink" style="width: 500px" />
                <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 200px" />
              </el-popover>
              <div v-else>暂无图片</div>
            </template>
          </el-table-column>
          <el-table-column prop="picture" min-width="120" label="视频">
            <template slot-scope="scope">
              <video :src="scope.row.video" :poster="scope.row.piclink" style="width: 200px" controls v-if="scope.row.video"></video>
              <div v-else>暂无视频</div>
            </template>
          </el-table-column>
          <el-table-column label="商学院信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>标题：</span>
                  <span>{{ scope.row.title || "----" }}</span>
                </div>
                <div>
                  <span>参与人数：</span>
                  <span>{{ scope.row.number || "---" }}</span>
                </div>
                <div>
                  <span>收藏数：</span>
                  <span>{{ scope.row.collect || "---" }}</span>
                </div>
                <div>
                  <span>是否需要考试：</span>
                  <span>{{ scope.row.is_examination == 1 ?'是':'否'  }}</span>
                </div>
                <div>
                  <span>添加时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>修改时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
                <!-- <div>
                  <span>内容：</span>
                  <span>{{ scope.row.content || "---" }}</span>
                </div> -->
              </div>
            </template>
          </el-table-column>

          <el-table-column label="激活" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="220">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                <el-button v-if="scope.row.is_examination == 1" :loading="$store.state.isLoading" size="mini" @click="openQuestion(scope.row)" type="primary">管理题目</el-button>
                <el-button v-if="scope.row.is_examination == 1" :loading="$store.state.isLoading" size="mini" @click="openResult(scope.row)" type="primary">考试结果</el-button>
                <el-button v-if="scope.row.is_examination == 1" :loading="$store.state.isLoading" size="mini" @click="openUserRecord(scope.row)" type="primary">考试记录</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <!-- <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a> -->
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="选择用户：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.username" autocomplete="off"></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="评论内容：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.content" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="图片" prop="piclink">
          <el-col :span="12">
            <el-input v-model="edit_data.piclink" disabled></el-input>
            <uploadpic :piclink="edit_data.piclink" :width="300" :height="175" :real_width="140" :real_height="90" :is_more="false" @send_pic="onSuccess"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <collegeQuestion ref="collegeQuestion"></collegeQuestion>
    <collegeResult ref="collegeResult"></collegeResult>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { collegeListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import collegeQuestion from "@/components/college/college_question";
import collegeResult from "@/components/college/college_result";
export default {
  data() {
    return {
      queryObj: {},
      searchDataInfo: collegeListSearchData,
      current: "",
      shows: false,
      isEdit: false,
      dialogFormVisible: false,
      edit_data: {
        piclink: "",
      },
      tableLoading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      multipleSelection: [],
    };
  },
  components: {
    uploadpic,
    collegeQuestion,
    collegeResult,
  },
  methods: {
    openUserRecord(item) {
      var url = `/index/college/college_user_record?did=${item.id}`;
      this.$store.commit("addbreadcrumbs", {
        title: "考试记录",
        url: url,
      });
      this.$router.push(url);
    },
    openResult(item) {
      this.$refs.collegeResult.init(item.id);
    },
    openQuestion(item) {
      this.$refs.collegeQuestion.init(item.id);
    },
    getShow(val) {
      this.shows = val;
    },
    getSend(info) {
      this.edit_data.username = info.username;
      this.edit_data.uid = info.id;
    },
    xzshop() {
      this.shows = true;
    },

    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    moreDelete() {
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
          cancelButtonText: "容我三思",
        }).then((willDelete) => {
          if (willDelete.value) {
            this.$api.getCollege
              .del_college_list({ id_str: str })
              .then((res) => {
                if (res.data.code == 200) {
                  this.$swal("删除成功！", res.data.result, "success");
                  this.getNewsAll();
                } else {
                  this.$swal("删除失败！", res.data.result, "error");
                }
              });
          }
        });
      }
    },
    openDelete(id) {
      //删除
      this.$swal({
        title: "您确定要删除这些信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.$api.getCollege.del_college_list({ id: id }).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", res.data.result, "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },

    openAdd() {
      //   this.edit_data = {};
      //   this.isEdit = false;
      //   this.dialogFormVisible = true;
      let routeData = this.$router.resolve({
        path: "/index/college/college_edit",
      });
      window.open(routeData.href, "_blank");
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      //   this.isEdit = true;
      //   this.edit_data = JSON.parse(JSON.stringify(item));
      //   this.dialogFormVisible = true;

      let routeData = this.$router.resolve({
        path: "/index/college/college_edit",
        query: { id: item.id },
      });
      window.open(routeData.href, "_blank");
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.show = val;
      this.$api.getCollege.edit_college_list(params).then((res) => {
        if (res.data.code != 200) {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
    },

    sorta(a, b) {
      return b - a;
    },
    sortNew(index, item) {
      var params = item;
      params.sort = item.sort;
      this.$api.getCollege.edit_college_list(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
    },
    saveEdit(item) {
      var params = {};
      params = item;
      if (this.isEdit == false) {
        this.$api.getCollege.add_college_list(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.currentPage = 1;
            this.getNewsAll();
            this.$swal("添加成功！", res.data.result, "success");
          } else {
            this.$swal("添加失败！", res.data.result, "error");
          }
        });
      } else {
        this.$api.getCollege.edit_college_list(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.getNewsAll();
            this.$swal("编辑成功！", res.data.result, "success");
          } else {
            this.$swal("编辑失败！", res.data.result, "error");
          }
        });
      }
    },
    getNewsAll() {
      this.tableLoading = true;
      var params = {};
      params = JSON.parse(JSON.stringify(this.searchAll));
      params.page = this.currentPage || 1;
      params.page_size = this.pageSize || "";
      for (var i in params) {
        if (!params[i]) {
          params[i] = "";
        }
      }
      var query = JSON.parse(JSON.stringify(this.queryObj || {}));
      var obj = Object.assign(query, params);
      this.$api.getCollege.get_college_list(obj).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        setTimeout(() => {
          this.tableLoading = false;
        }, 200);
      });
    },
    handleSizeChange(val) {
      this.currentPage = 1;
      this.pageSize = val;
      this.getNewsAll();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getNewsAll();
    },
  },
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = this.$route.query.page;
        delete this.queryObj.page;
      }
    }
    this.getNewsAll();
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
