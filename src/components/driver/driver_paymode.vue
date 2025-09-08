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

          <el-table-column label="详细信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>开始时间：</span>
                  <span>{{ scope.row.open_time | timeFormat }}</span>
                </div>
                <div>
                  <span>结束时间：</span>
                  <span>{{ scope.row.end_time | timeFormat }} </span>
                </div>
                <div>
                  <span>起步：</span>
                  <span>
                    起步
                    <b>{{ $fnc.toFixedZ(scope.row.started_kilometer) }}</b>
                    km/内
                    <b>{{ $fnc.toFixedZ(scope.row.started_price) }}</b>
                    元，每新增
                    <b>{{ $fnc.toFixedZ(scope.row.march_kilometer) }}</b>
                    km，加
                    <b>{{ $fnc.toFixedZ(scope.row.march_price) }}元</b>
                  </span>
                </div>
                <div>
                  <span>超出：</span>
                  <span>
                    超出
                    <b>{{ $fnc.toFixedZ(scope.row.beyond) }}</b>
                    km后，每增
                    <b>{{ $fnc.toFixedZ(scope.row.beyond_kilometer) }}</b>
                    km加
                    <b>{{ $fnc.toFixedZ(scope.row.beyond_price) }}元</b>
                  </span>
                </div>

                <div>
                  <span>行驶前等待：</span>
                  <span>
                    等待
                    <b>{{ $fnc.toFixedZ(scope.row.wait) }}</b>
                    分钟后，每超
                    <b>{{ $fnc.toFixedZ(scope.row.wait_minute) }}</b>
                    分钟加
                    <b>{{ $fnc.toFixedZ(scope.row.wait_price) }}元</b>
                  </span>
                </div>
                <div>
                  <span>行驶中等待：</span>
                  <span>
                    等待
                    <b>{{ $fnc.toFixedZ(scope.row.during) }}</b>
                    分钟后，每超
                    <b>{{ $fnc.toFixedZ(scope.row.during_minute) }}</b>
                    分钟加
                    <b>{{ $fnc.toFixedZ(scope.row.during_price) }}元</b>
                  </span>
                </div>
                <div>
                  <span>取消订单：</span>
                  <span>
                    超过
                    <b>{{ $fnc.toFixedZ(scope.row.cancel) }}</b>
                    分钟后，每超
                    <b>{{ $fnc.toFixedZ(scope.row.cancel_times) }}</b>
                    分钟加
                    <b>{{ $fnc.toFixedZ(scope.row.cancel_price) }}元</b>
                  </span>
                </div>

                <div>
                  <span>超出km数加收返程费：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.return_kilometer) }}km
                  </span>
                </div>
                <div>
                  <span>返程费比例：</span>
                  <span>{{ scope.row.return_proportion }} ‰</span>
                </div>
                <div>
                  <span>下雨加价比例 ：</span>
                  <span>{{ scope.row.rain }}‰ </span>
                </div>
                <div>
                  <span>下雪加价比例 ：</span>
                  <span>{{ scope.row.snowing }}‰ </span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="name" label="是否开启" min-width="80">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="已开启"
                  inactive-text="已关闭" active-value="1" @change="getIs($event, scope.row)" inactive-value="0"></el-switch>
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

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="1200px" :visible.sync="dialogFormVisible">
      <el-form :model="live_single" ref="form" label-width="160px">
        <el-form-item label="代理商：" prop="uid" v-if="is_edit == false">
          <el-col :span="12">
            <el-input placeholder="请选择代理商" v-model="live_single.username" :disabled="true" clearable></el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="开始时间：">
          <el-col :span="4">
            <el-input type="text" clearable placeholder="" v-model="live_single.open_time_h" autocomplete="off">
              <span slot="append">时</span>
            </el-input>
          </el-col>
          <el-col :span="4">
            <el-input type="text" clearable placeholder="" v-model="live_single.open_time_m" autocomplete="off">
              <span slot="append">分</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="结束时间：">
          <el-col :span="4">
            <el-input type="text" clearable placeholder="" v-model="live_single.end_time_h" autocomplete="off">
              <span slot="append">时</span>
            </el-input>
          </el-col>
          <el-col :span="4">
            <el-input type="text" clearable placeholder="" v-model="live_single.end_time_m" autocomplete="off">
              <span slot="append">分</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="起步：">
          <el-col :span="6">
            <el-input type="text" clearable placeholder="km" v-model="live_single.started_kilometer" autocomplete="off">
              <span slot="prepend">起步</span>
              <span slot="append">km/内</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="元" v-model="live_single.started_price" autocomplete="off">
              <span slot="append">元，每新增</span>
            </el-input>
          </el-col>
          <el-col :span="5">
            <el-input type="text" clearable placeholder="km" v-model="live_single.march_kilometer" autocomplete="off">
              <span slot="append">km，加</span>
            </el-input>
          </el-col>
          <el-col :span="4">
            <el-input type="text" clearable placeholder="元" v-model="live_single.march_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="超出：">
          <el-col :span="8">
            <el-input type="text" clearable placeholder="km" v-model="live_single.beyond" autocomplete="off">
              <span slot="prepend">超出</span>
              <span slot="append">km后，每增</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="km" v-model="live_single.beyond_kilometer" autocomplete="off">
              <span slot="append">km加</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="元" v-model="live_single.beyond_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="行驶前等待：">
          <el-col :span="8">
            <el-input type="text" clearable placeholder="min" v-model="live_single.wait" autocomplete="off">
              <span slot="prepend">等待</span>
              <span slot="append">分钟后，每超</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="min" v-model="live_single.wait_minute" autocomplete="off">
              <span slot="append">分钟加</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="元" v-model="live_single.wait_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="行驶中等待：">
          <el-col :span="8">
            <el-input type="text" clearable placeholder="min" v-model="live_single.during" autocomplete="off">
              <span slot="prepend">等待</span>
              <span slot="append">分钟后，每超</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="min" v-model="live_single.during_minute" autocomplete="off">
              <span slot="append">分钟加</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="元" v-model="live_single.during_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="取消订单：">
          <el-col :span="8">
            <el-input type="text" clearable placeholder="min" v-model="live_single.cancel" autocomplete="off">
              <span slot="prepend">超过</span>
              <span slot="append">分钟后，每超</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="min" v-model="live_single.cancel_times" autocomplete="off">
              <span slot="append">分钟加</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" clearable placeholder="元" v-model="live_single.cancel_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="超出km数加收返程费：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="超出km数加收返程费" v-model="live_single.return_kilometer" autocomplete="off">
              <span slot="append">km</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="返程费比例：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="返程费比例（返程费=里程费*返程费比例）" v-model="live_single.return_proportion" autocomplete="off">
              <span slot="append">‰</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="下雨加价比例 ：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="下雨加价比例" v-model="live_single.rain" autocomplete="off">
              <span slot="append">‰</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="下雪加价比例：">
          <el-col :span="12">
            <el-input type="text" clearable placeholder="下雪加价比例" v-model="live_single.snowing" autocomplete="off">
              <span slot="append">‰</span>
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
import { driverPayModeSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

import xz_driverwork from "@/components/currency/xz_driverwork.vue";
export default {
  data () {
    return {
      userSearchData: driverPayModeSearchData,
      current: "xz_driverwork",
      shows: false,
      is_edit: false,
      dialogFormVisible: false,
      live_single: {
        open_time_h: "",
        open_time_m: "",
        end_time_h: "",
        end_time_m: ""
      },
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
  filters: {
    timeFormat (s) {
      var h = parseInt(s / 3600, 10);
      var n = parseInt((s - h * 3600) / 60, 10);
      s = s % 60;
      var r = "";
      r = h == 0 ? r || "0时" : h + "时";
      r = n == 0 && s == 0 ? r : r + n + "分";
      r = s == 0 ? r : r + s + "秒";
      return r;
    }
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
      this.$api.getDriver.edit_driving_paymode(params).then(res => {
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
            this.$api.getDriver.del_driving_paymode({ id: str }).then(res => {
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
          this.$api.getDriver.del_driving_paymode({ id: id }).then(res => {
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
      params = item;
      params.open_time = item.open_time_h * 3600 + item.open_time_m * 60;
      params.end_time = item.end_time_h * 3600 + item.end_time_m * 60;
      if (this.is_edit == false) {
        params.vid = this.$route.query.id;
        params.show = 1;

        this.$api.getDriver.add_driving_paymode(params).then(res => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.$fnc.alertSuccess(res.data.result);
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        params.vid = this.$route.query.id;
        this.$api.getDriver.edit_driving_paymode(params).then(res => {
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
    fmt (s) {
      var h = parseInt(s / 3600, 10);
      var n = parseInt((s - h * 3600) / 60, 10);
      // var s = s % 60;
      // var r = "";
      // r = h == 0 ? r : h + "小时";
      // r = n == 0 && s == 0 ? r : r + n + "分";
      // r = s == 0 ? r : r + s + "秒";

      return { h: h, n: n };
    },
    editbtn (item) {
      this.is_edit = true;
      this.live_single = JSON.parse(JSON.stringify(item));
      this.$set(this.live_single, "open_time_h", this.fmt(item.open_time).h);
      this.$set(this.live_single, "open_time_m", this.fmt(item.open_time).n);
      this.$set(this.live_single, "end_time_h", this.fmt(item.end_time).h);
      this.$set(this.live_single, "end_time_m", this.fmt(item.end_time).n);
      // this.live_single.open_time_h = this.fmt(item.open_time).h;
      // this.live_single.open_time_m = this.fmt(item.open_time).n;
      // this.live_single.end_time_h = this.fmt(item.end_time).h;
      // this.live_single.end_time_m = this.fmt(item.end_time).n;

      // this.live_single.started_kilometer = Number(
      //   this.live_single.started_kilometer
      // );
      // this.live_single.started_price = Number(this.live_single.started_price);
      // this.live_single.march_kilometer = Number(
      //   this.live_single.march_kilometer
      // );
      // this.live_single.march_price = Number(this.live_single.march_price);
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
      this.$api.getDriver.get_driving_paymode(params).then(res => {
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
