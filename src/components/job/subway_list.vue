<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80">
            <template slot-scope="scope">
              <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off" size="mini"></el-input>
            </template>
          </el-table-column>

          <el-table-column label="地铁信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>城市：</span>
                  <span>{{ scope.row.city || "----" }}</span>
                </div>
                <div>
                  <span>线路：</span>
                  <span>{{ scope.row.line || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="地铁信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>站点：</span>
                  <span>{{ scope.row.site || "---" }}</span>
                </div>
                <div>
                  <span>经纬度：</span>
                  <span> {{ scope.row.latitude + "," + scope.row.longitude }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <!-- <el-table-column prop="picture" header-align="center" align="center" min-width="160" label="图片">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.avatar" style="width: 500px" />
                <img slot="reference" :src="scope.row.avatar" :alt="scope.row.avatar" style="width: 100px" />
              </el-popover>
            </template>
          </el-table-column> -->
          <el-table-column label="激活" min-width="120">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.is_show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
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

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="城市：">
          <el-col :span="12">
            <city-cascader :level="1" size="large" :placeholder="edit_data.city" @change="handleChange" v-if="dialogFormVisible"/>
            <!-- <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.line" autocomplete="off"></el-input> -->
          </el-col>
        </el-form-item>
        <el-form-item label="线路：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.line" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="站点：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_data.site" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="经纬度：">
          <el-col :span="12">
            <el-input placeholder="请输入" v-model="czJWD" clearable>
              <template slot="append">
                <a target="_blank" :href="'https://lbs.qq.com/tool/getpoint/index.html'">
                  <el-button :loading="$store.state.isLoading" size="mini">查看经纬度</el-button>
                </a>
              </template>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
import cityCascader from "@/components/currency/cityCascader/cityCascader";
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { subwayListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      czJWD: "",
      queryObj: {},
      searchDataInfo: subwayListSearchData,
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
    cityCascader,
  },
  methods: {
    handleChange(value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 1) this.edit_data.city = value[i];
        }
      }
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
            this.$api.getJob.del_subway_list({ id_str: str }).then((res) => {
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
          this.$api.getJob.del_subway_list({ id: id }).then((res) => {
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
      this.edit_data = {};
      this.isEdit = false;
      this.czJWD = "";
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;
      this.edit_data = JSON.parse(JSON.stringify(item));

      this.czJWD = this.edit_data.latitude + "," + this.edit_data.longitude;
      this.dialogFormVisible = true;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.is_show = val;
      this.$api.getJob.edit_subway_list(params).then((res) => {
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
      this.$api.getJob.edit_subway_list(params).then((res) => {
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

      if (this.czJWD) {
        var jwd_ar = this.czJWD.split(",");
        params.longitude = jwd_ar[1]; //经度
        params.latitude = jwd_ar[0]; //纬度
      }

      if (this.isEdit == false) {
        this.$api.getJob.add_subway_list(params).then((res) => {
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
        this.$api.getJob.edit_subway_list(params).then((res) => {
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
      this.$api.getJob.get_subway_list(obj).then((res) => {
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
