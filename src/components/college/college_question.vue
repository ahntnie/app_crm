<template>

  <div>
    <el-dialog :close-on-click-modal="false" title="管理题目" class="tl size_13" width="90%" :visible.sync="dialogQuestionVisible">
      <div>
        <tableComponents :isShow="false" :isHavePagination="false" :navTitleShow="false" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
          <template v-slot:table>
            <el-table ref="multipleTable" :data="list" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">
              <el-table-column type="selection" class="tc" width="35"></el-table-column>
              <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80">
                <template slot-scope="scope">
                  <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off" size="mini"></el-input>
                </template>
              </el-table-column>
              <!-- <el-table-column prop="picture" header-align="center" align="center" min-width="160" label="图片">
                <template slot-scope="scope">
                  <el-popover placement="right" title trigger="hover">
                    <img :src="scope.row.piclink" style="width: 500px" />
                    <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 100px" />
                  </el-popover>
                </template>
              </el-table-column> -->

              <el-table-column label="题目信息" min-width="180">
                <template slot-scope="scope">
                  <div class="tab_div">
                    <div>
                      <span>题目标题：</span>
                      <span>{{ scope.row.title || "----" }}</span>
                    </div>
                    <div>
                      <span>答案：</span>
                      <span>{{ scope.row.answer || "---" }}</span>
                    </div>
                    <div>
                      <span>分数：</span>
                      <span>{{ scope.row.fraction || "---" }}</span>
                    </div>
                  </div>
                </template>
              </el-table-column>
              <el-table-column label="答案信息" min-width="220">
                <template slot-scope="scope">
                  <div class="tab_div">
                    <div v-for="(item,i) in scope.row.content_arr" :key="i">
                      <span>选项{{i + 1}}：</span>
                      <span>{{item|| "----" }}</span>
                    </div>

                  </div>
                </template>
              </el-table-column>

              <!-- <el-table-column label="激活" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column> -->
              <el-table-column label="时间信息" min-width="120">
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
                    <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                    <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
                  </el-row>
                </template>
              </el-table-column>
            </el-table>
          </template>
          <template v-slot:footerLeft>
            <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a>
          </template>
        </tableComponents>

      </div>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="1200px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">

        <el-form-item label="题目：">
          <el-col :span="18">
            <el-input type="textarea" :rows="3" clearable placeholder="请输入" v-model="edit_data.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <!-- <el-form-item label="图片" prop="piclink">
          <el-col :span="12">
            <el-input v-model="edit_data.piclink" disabled></el-input>
            <uploadpic :piclink="edit_data.piclink" :width="300" :height="175" :real_width="140" :real_height="90" :is_more="false" @send_pic="onSuccess"></uploadpic>
          </el-col>
        </el-form-item> -->
        <el-form-item label="选项：">
          <el-col :span="24" style="margin-bottom:15px" v-for="(item,i) in edit_data.content_arr" :key="i">
            <el-col :span="18">
              <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.content_arr[i]" autocomplete="off">
                <span slot="prepend">选项{{i + 1}}</span>
              </el-input>
            </el-col>
            <el-button :loading="$store.state.isLoading" @click="edit_data.content_arr.splice(i,1)" style="margin-left:15px" type="danger">删除</el-button>
          </el-col>

          <el-col :span="24">
            <el-button :loading="$store.state.isLoading" @click="edit_data.content_arr.push('')" type="success">添加选项</el-button>
          </el-col>
        </el-form-item>

        <el-form-item label="答案：">
          <el-col :span="18">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.answer" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="分数：">
          <el-col :span="18">
            <el-input type="number" :rows="6" clearable placeholder="请输入" v-model="edit_data.fraction" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { liveCommentSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      searchDataInfo: liveCommentSearchData,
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
      editID: "",
      dialogQuestionVisible: false,
    };
  },
  components: {
    uploadpic,
  },
  methods: {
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
              .del_college_question({ id_str: str })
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
          this.$api.getCollege
            .del_college_question({ id_str: id })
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
    },

    openAdd() {
      this.edit_data = {
        content_arr: [],
      };
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;
      if (item.content) {
        item.content_arr = JSON.parse(item.content);
      } else {
        item.content_arr = [];
      }

      this.edit_data = JSON.parse(JSON.stringify(item));
      this.dialogFormVisible = true;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.show = val;
      this.$api.getCollege.edit_college_question(params).then((res) => {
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
      this.$api.getCollege.edit_college_question(params).then((res) => {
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
      params = JSON.parse(JSON.stringify(item));
      if (params.content_arr && params.content_arr.length > 0) {
        params.content = JSON.stringify(params.content_arr);
      } else {
        params.content = "[]";
      }
      delete params.content_arr;
      if (this.isEdit == false) {
        params.id = this.editID;
        this.$api.getCollege.add_college_question(params).then((res) => {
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
        this.$api.getCollege.edit_college_question(params).then((res) => {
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
      obj.id = this.editID;
      this.$api.getCollege.get_college_question(obj).then((res) => {
        if (res.data.code == 200) {
          res.data.result.forEach((item, i) => {
            if (item.content) {
              item.content_arr = JSON.parse(item.content);
            } else {
              item.content_arr = [];
            }
          });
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
    init(id) {
      this.editID = id;
      this.dialogQuestionVisible = true;
      this.getNewsAll();
    },
  },
  created() {},
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
