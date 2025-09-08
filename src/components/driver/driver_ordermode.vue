.<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" :isHaveExport="false" @toAdd="add_data"
        @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" :searchData="userSearchData" @sendUserSearch="receive_search">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column label="头像" min-width="50">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="代理商信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>代理商昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>代理商用户名：</span>
                  <span>{{ scope.row.username || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="详细信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>派单人数：</span>
                  <span>{{ scope.row.grabs }} 秒</span>
                </div>
                <div>
                  <span>抢单距离范围：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.distance) }} 公里</span>
                </div>
                <div>
                  <span>派单没接单次数：</span>
                  <span>{{ scope.row.started_kilometer }} 次</span>
                </div>
                <div>
                  <span>派单没接单扣费：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.started_price) }} 元</span>
                </div>
                <div>
                  <span>派单几秒没接单指派下一个司机：</span>
                  <span>{{ scope.row.march_kilometer }} 秒</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="时间信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>创建时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>编辑时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="live_single" ref="form" label-width="230px">
        <el-form-item label="代理商：" prop="uid" v-if="is_edit == false">
          <el-col :span="12">
            <el-input placeholder="请选择代理商" v-model="live_single.username" :disabled="true" clearable></el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="派单人数：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="派单人数" v-model="live_single.grabs" autocomplete="off">
              <span slot="append">秒</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="抢单距离范围：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="抢单距离范围" v-model="live_single.distance" autocomplete="off">
              <span slot="append">公里</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="派单没接单次数：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="派单没接单次数" v-model="live_single.started_kilometer" autocomplete="off">
              <span slot="append">次</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="派单没接单扣费：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="派单没接单扣费" v-model="live_single.started_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="派单几秒没接单指派下一个司机：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="派单几秒没接单指派下一个司机" v-model="live_single.march_kilometer" autocomplete="off">
              <span slot="append">秒</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(live_single)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <component :is="current" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import { driverOrderModeSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

import xz_driverwork from "@/components/currency/xz_driverwork.vue";
export default {
  data () {
    return {
      userSearchData: driverOrderModeSearchData,
      current: "xz_driverwork",
      shows: false,
      is_edit: false,
      dialogFormVisible: false,
      live_single: {},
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
    xz_driverwork
  },
  methods: {
    getShow (val) {
      this.shows = val;
    },
    getSend (row) {
      this.live_single.username = row.username;
      this.live_single.uid = row.uid;
    },
    xzshop () {
      this.shows = true;
    },
    sorta (a, b) {
      return b - a;
    },
    sortNew (index, row) {
      var params = {};
      params = row;
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getDriver.edit_driving_ordermode(params).then(res => {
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
    deleteAll () {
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
            this.$api.getDriver.del_driving_ordermode({ id: str }).then(res => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", res.data.result, "success");
                this.getNewsAll(this.searchAll);
              } else {
                this.$swal("删除失败！", res.data.result, "success");
                this.getNewsAll(this.searchAll);
              }
            });
          }
        });
      }
    },
    deletebtn (id) {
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
          this.$api.getDriver.del_driving_ordermode({ id: id }).then(res => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", res.data.result, "success");
              this.getNewsAll(this.searchAll);
            } else {
              this.$swal("删除失败！", res.data.result, "success");
              this.getNewsAll(this.searchAll);
            }
          });
        }
      });
    },
    add_data () {
      this.live_single = {};
      this.is_edit = false;
      this.dialogFormVisible = true;
    },
    onSuccess (pic) {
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
        params.vid = this.$route.query.id;
        params.show = 1;
        this.$api.getDriver.add_driving_ordermode(params).then(res => {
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
        params.vid = this.$route.query.id;
        this.$api.getDriver.edit_driving_ordermode(params).then(res => {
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
      this.live_single = JSON.parse(JSON.stringify(item));

      this.dialogFormVisible = true;
    },

    receive_search (obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    getNewsAll (data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      this.$api.getDriver.get_driving_ordermode(params).then(res => {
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
