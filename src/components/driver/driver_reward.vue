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
          <el-table-column label="奖励标题" min-width="120">
            <template slot-scope="scope">{{ scope.row.title }}</template>
          </el-table-column>
          <el-table-column label="详细信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>类型：</span>
                  <span>{{
                    scope.row.types == 0 ? "接单任务" : "推广任务"
                  }}</span>
                </div>
                <div>
                  <span>推荐人数：</span>
                  <span>{{ scope.row.referrals }}</span>
                </div>
                <div>
                  <span>在线时长分钟：</span>
                  <span>{{ scope.row.online }}</span>
                </div>

                <div>
                  <span>每人每天可领数量：</span>
                  <span>{{ scope.row.one_day_number }}</span>
                </div>

                <div>
                  <span>指派数量：</span>
                  <span>{{ scope.row.assigned }}</span>
                </div>
                <div>
                  <span>代叫数量：</span>
                  <span>{{ scope.row.calls }}</span>
                </div>
                <div>
                  <span>抢单数量：</span>
                  <span>{{ scope.row.grab }}</span>
                </div>
                <div>
                  <span>奖励金额：</span>
                  <span>{{ scope.row.money }}</span>
                </div>
                <div>
                  <span>奖励人数：</span>
                  <span>{{ scope.row.number }}</span>
                </div>
                <div>
                  <span>活动说明：</span>
                  <span>{{ scope.row.content }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="时间信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>每日开始时间：</span>
                  <span>{{ scope.row.online_open_time | timeFormat }}</span>
                </div>
                <div>
                  <span>每日结束时间：</span>
                  <span>{{ scope.row.online_end_time | timeFormat }}</span>
                </div>
                <div>
                  <span>开始时间：</span>
                  <span>{{ scope.row.open_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>结束时间：</span>
                  <span>{{ scope.row.end_time | getTimeFormat }}</span>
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
      <el-form :model="live_single" ref="form" label-width="120px">
        <el-form-item label="代理商：" prop="uid" v-if="is_edit == false">
          <el-col :span="12">
            <el-input placeholder="请选择代理商" v-model="live_single.username" :disabled="true" clearable></el-input>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="奖励标题：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入奖励标题" v-model="live_single.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="奖励类型：">
          <el-col :span="12">
            <el-select v-model="live_single.types" placeholder="请选择" style="width:150px ;">
              <el-option label="接单任务" value="0"></el-option>
              <el-option label="推广任务" value="1"></el-option>
            </el-select>
          </el-col>
        </el-form-item>
        <el-form-item label="推荐人数：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入推荐人数" v-model="live_single.referrals" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="在线时长分钟：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入在线时长分钟" v-model="live_single.online" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="开始时间：">
          <el-col :span="8">
            <el-input type="text" :rows="6" clearable placeholder="" v-model="live_single.online_open_time_h" autocomplete="off">
              <span slot="append">时</span>
            </el-input>
          </el-col>
          <el-col :span="8">
            <el-input type="text" :rows="6" clearable placeholder="" v-model="live_single.online_open_time_m" autocomplete="off">
              <span slot="append">分</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="结束时间：">
          <el-col :span="8">
            <el-input type="text" :rows="6" clearable placeholder="" v-model="live_single.online_end_time_h" autocomplete="off">
              <span slot="append">时</span>
            </el-input>
          </el-col>
          <el-col :span="8">
            <el-input type="text" :rows="6" clearable placeholder="" v-model="live_single.online_end_time_m" autocomplete="off">
              <span slot="append">分</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="每人每天可领数量：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入每人每天可领数量" v-model="live_single.one_day_number" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="指派数量：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入指派数量" v-model="live_single.assigned" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="代叫数量：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入代叫数量" v-model="live_single.calls" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="抢单数量：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入抢单数量" v-model="live_single.grab" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="奖励金额：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入奖励金额" v-model="live_single.money" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="奖励人数：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入奖励人数" v-model="live_single.number" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="活动说明：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入活动说明" v-model="live_single.content" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="开始时间：">
          <el-col :span="12">
            <el-date-picker v-model="live_single.open_time_cn" type="datetime" style="width:100%" placeholder="选择开始时间">
            </el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="结束时间：">
          <el-col :span="12">
            <el-date-picker v-model="live_single.end_time_cn" type="datetime" style="width:100%" placeholder="选择开始时间">
            </el-date-picker>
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
import { driverRewardSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

import xz_driverwork from "@/components/currency/xz_driverwork.vue";
export default {
  data () {
    return {
      userSearchData: driverRewardSearchData,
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
      this.$api.getDriver.edit_driving_reward(params).then(res => {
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
            this.$api.getDriver.del_driving_reward({ id: str }).then(res => {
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
          this.$api.getDriver.del_driving_reward({ id: id }).then(res => {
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
    getIs (val, item) {
      this.is_edit = true;
      var params = {};
      this.live_single = JSON.parse(JSON.stringify(item));
      this.$set(
        this.live_single,
        "open_time_cn",
        new Date(Number(item.open_time) * 1000)
      );
      this.$set(
        this.live_single,
        "end_time_cn",
        new Date(Number(item.end_time) * 1000)
      );
      this.$set(
        this.live_single,
        "online_open_time_h",
        this.fmt(item.online_open_time).h
      );
      this.$set(
        this.live_single,
        "online_open_time_m",
        this.fmt(item.online_open_time).n
      );
      this.$set(
        this.live_single,
        "online_end_time_h",
        this.fmt(item.online_end_time).h
      );
      this.$set(
        this.live_single,
        "online_end_time_m",
        this.fmt(item.online_end_time).n
      );
      params = this.live_single;
      params.show = val;
      this.$api.getDriver.edit_driving_reward(params).then(res => {
        if (res.data.code == 200) {
          this.dialogFormVisible = false;
          this.$fnc.alertSuccess(res.data.result);
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },

    editlive (item) {
      item.open_time = this.live_single.open_time_cn.getTime() / 1000;
      item.end_time = this.live_single.end_time_cn.getTime() / 1000;
      item.online_open_time =
        item.online_open_time_h * 3600 + item.online_open_time_m * 60;
      item.online_end_time =
        item.online_end_time_h * 3600 + item.online_end_time_m * 60;
      var params = {};
      if (this.is_edit == false) {
        params = item;
        params.vid = this.$route.query.id;
        params.show = 1;
        this.$api.getDriver.add_driving_reward(params).then(res => {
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
        this.$api.getDriver.edit_driving_reward(params).then(res => {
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
      this.$set(
        this.live_single,
        "open_time_cn",
        new Date(Number(item.open_time) * 1000)
      );
      this.$set(
        this.live_single,
        "end_time_cn",
        new Date(Number(item.end_time) * 1000)
      );
      this.$set(
        this.live_single,
        "online_open_time_h",
        this.fmt(item.online_open_time).h
      );
      this.$set(
        this.live_single,
        "online_open_time_m",
        this.fmt(item.online_open_time).n
      );
      this.$set(
        this.live_single,
        "online_end_time_h",
        this.fmt(item.online_end_time).h
      );
      this.$set(
        this.live_single,
        "online_end_time_m",
        this.fmt(item.online_end_time).n
      );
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
      this.$api.getDriver.get_driving_reward(params).then(res => {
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
