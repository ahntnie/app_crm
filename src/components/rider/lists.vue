<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="receive_search"
      :searchData="searchDataInfo"
      :isHaveExport="false"
      @toAdd="openAdd"
    >
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="配送区域">
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="rid"
                size="small"
                class="tl money-group"
                @change="getNewsAll()"
              >
                <el-radio-button label=""> 全部 </el-radio-button>
                <el-radio-button
                  :label="item.id"
                  v-for="(item, i) in rider_map"
                  :key="i"
                >
                  {{ item.title }}
                </el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          stripe
          v-loading="tableLoading"
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
        >
          <el-table-column label="用户头像" min-width="80">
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
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{ scope.row.username || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="骑手信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>工资：</span>
                  <span>{{ Number(scope.row.wages || 0) }}</span>
                </div>
                <div>
                  <span>保证金：</span>
                  <span>{{ Number(scope.row.margin || 0) }}</span>
                </div>
                <div>
                  <span>累计接单量：</span>
                  <span>{{ Number(scope.row.rider_number || 0) }}</span>
                </div>
                <div>
                  <span>本月接单量：</span>
                  <span>{{ Number(scope.row.month_number || 0) }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="配送区域" min-width="120">
            <template slot-scope="scope">
              <div
                style="
                  display: flex;
                  flex-flow: column;
                  justify-content: center;
                  align-items: flex-start;
                "
              >
                <el-tag
                  style="margin: 5px 0"
                  size="mini"
                  v-for="(item, i) in scope.row.rider_map"
                  :key="i"
                  effect="dark"
                  >{{ item.title }}</el-tag
                >
              </div>
            </template>
          </el-table-column>
          <el-table-column label="上下班状态" min-width="120">
            <template slot-scope="scope">
              <el-tag
                type="warning"
                v-if="scope.row.is_rider_work == 0"
                effect="dark"
                >下班</el-tag
              >
              <el-tag
                type="success"
                v-else-if="scope.row.is_rider_work == 1"
                effect="dark"
                >上班</el-tag
              >
            </template>
          </el-table-column>
          <!-- <el-table-column label="上下班状态" min-width="65">
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_rider_work"
                active-color="#1aad19"
                inactive-color="#ffffff"
                active-text="上班中"
                inactive-text="off"
                active-value="下班中"
                @change="handleSwitch($event, scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column> -->

          <!-- <el-table-column label="时间信息" min-width="220">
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
          </el-table-column> -->
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button
                  :loading="$store.state.isLoading"
                  size="mini"
                  @click="openEdit(scope.row)"
                  type="primary"
                  >编辑</el-button
                >
                <el-button
                  :loading="$store.state.isLoading"
                  size="mini"
                  type="danger"
                  @click="openDelete(scope.row.id)"
                  >删除</el-button
                >
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <!-- <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a> -->
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="isEdit ? '编辑' : '添加'"
      class="tl size_13"
      width="800px"
      :visible.sync="dialogFormVisible"
    >
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="选择用户：" v-if="!isEdit">
          <el-col :span="12">
            <el-input
              type="text"
              :rows="6"
              clearable
              placeholder="请输入"
              v-model="edit_data.username"
              autocomplete="off"
            ></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button
              :loading="$store.state.isLoading"
              size="medium"
              type="primary"
              @click="xzshop('xzuser')"
              >选择用户</el-button
            >
          </el-col>
        </el-form-item>
        <el-form-item label="配送区域：">
          <el-col :span="12">
            <el-checkbox-group v-model="edit_data.area_arr">
              <el-checkbox
                :label="item.id"
                :name="item.id"
                v-for="(item, i) in rider_map"
                :key="i"
                >{{ item.title }}</el-checkbox
              >
            </el-checkbox-group>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            type="primary"
            @click="saveEdit(edit_data)"
            >保 存</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <component
        :is="'xzuser'"
        :show="shows"
        :isAll="false"
        showType="list"
        @sendShop="getSend"
        @isshow="getShow"
      ></component>
    </keep-alive>
  </div>
</template>
<script>
import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { riderListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      searchDataInfo: riderListSearchData,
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
      rider_map: [],
      rid: "",
    };
  },
  components: {
    uploadpic,
    xzuser,
  },
  methods: {
    getShow(val) {
      this.shows = val;
    },
    getSend(info) {
      this.edit_data.username = info.username;
      this.edit_data.id = info.id;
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
            this.$api.getRider.delRider({ id_str: str }).then((res) => {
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
          this.$api.getRider.delRider({ id: id }).then((res) => {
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
        username: "",
        area_arr: [],
        id: "",
      };
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;
      if (item.rider_map && item.rider_map.length > 0) {
        item.area_arr = [];
        item.rider_map.forEach((son, s) => {
          item.area_arr.push(son.rid);
        });
      } else {
        item.area_arr = [];
      }
      // if (item.id_str) {
      //   item.area_arr = item.id_str.split("@");
      // } else {
      //   item.area_arr = [];
      // }
      console.log(item.id_str);
      this.edit_data = JSON.parse(JSON.stringify(item));
      this.dialogFormVisible = true;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = JSON.parse(JSON.stringify(item));
      params.is_rider_work = val;
      delete params.extract;
      this.$api.getRider.saveRider(params).then((res) => {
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
      var params = JSON.parse(JSON.stringify(item));
      params.sort = item.sort;
      delete params.extract;
      this.$api.getRider.saveRider(params).then((res) => {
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
      if (params.area_arr && params.area_arr.length > 0) {
        params.id_str = params.area_arr.join("@");
      } else {
        params.id_str = "";
      }
      delete params.area_arr;
      delete params.rider_map;
      if (this.isEdit == false) {
        this.$api.getRider.addRider(params).then((res) => {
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
        this.$api.getRider.saveRider(params).then((res) => {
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
      if (this.rid) {
        params.rid = this.rid;
      }
      var query = JSON.parse(JSON.stringify(this.queryObj || {}));
      var obj = Object.assign(query, params);
      this.$api.getRider.getRiderList(obj).then((res) => {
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

    // this.$api.getUser.getExtractList({ page_size: 999 }).then((res) => {
    //   if (res.data.code == 200) {
    //     this.$store.commit("setExtractList", res.data.result.data);
    //   }
    // });

    this.$api.getRider.get_rider_map({}).then((res) => {
      if (res.data.code == 200) {
        this.rider_map = res.data.result;
      }
    });
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
