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
                  <span>标题：</span>
                  <span>{{ scope.row.title }} </span>
                </div>
                <div>
                  <span>包时计费价格：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.money) }} </span>
                </div>
                <div>
                  <span>包公里数：</span>
                  <span>{{ $fnc.toFixedZ(scope.row.mileage) }} 公里</span>
                </div>
                <div>
                  <span>时间：</span>
                  <span>{{ scope.row.times }} 小时</span>
                </div>

                <div>
                  <span>以上等级允许接单：</span>
                  <span>{{ scope.row.rating_cn }} </span>
                </div>
                <div>
                  <span>里程费：</span>
                  <span>
                    每增加
                    <b>{{ $fnc.toFixedZ(scope.row.march_kilometer) }}</b>
                    km，加收费用
                    <b>{{ $fnc.toFixedZ(scope.row.march_price) }}</b>元
                  </span>
                </div>
                <div>
                  <span>行驶前等待：</span>
                  <span>
                    每超过分钟数
                    <b>{{ scope.row.wait_minute }}</b>
                    分钟，加收费用
                    <b>{{ $fnc.toFixedZ(scope.row.wait_price) }}</b>元
                  </span>
                </div>

                <div>
                  <span>取消订单违约金：</span>
                  <span>
                    取消订单超过
                    <b>{{ scope.row.cancel }}</b>
                    分钟后，每超
                    <b>{{ scope.row.cancel_times }}</b>
                    分钟加
                    <b>{{ $fnc.toFixedZ(scope.row.wait_price) }}</b>元
                  </span>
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
        <el-form-item label="标题：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入标题" v-model="live_single.title" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="包时计费价格：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入包时计费价格" v-model="live_single.money" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="包公里数：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入包公里数" v-model="live_single.mileage" autocomplete="off">
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="包时段：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入时间（小时）" v-model="live_single.times" autocomplete="off">
              <span slot="append">小时</span>
            </el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="以上等级允许接单：">
          <el-col :span="12">
            <el-select v-model="live_single.rating" placeholder="请选择" style="width: 100%;">
              <el-option v-for="item in rating_list" :key="item.id" clearable :label="item.title" :value="item.id"></el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="里程费：">
          <el-col :span="10">
            <el-input type="text" :rows="6" clearable placeholder="km" v-model="live_single.march_kilometer" autocomplete="off">
              <span slot="prepend">每增加</span>
              <span slot="append">km，加收费用</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" :rows="6" clearable placeholder="km" v-model="live_single.march_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="行驶前等待：">
          <el-col :span="8">
            <el-input type="text" :rows="6" clearable placeholder="min" v-model="live_single.wait_minute" autocomplete="off">
              <span slot="prepend">每超过</span>
              <span slot="append">分钟，加收</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" :rows="6" clearable placeholder="元" v-model="live_single.wait_price" autocomplete="off">
              <span slot="append">元</span>
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="取消订单收取违约金：">
          <el-col :span="8">
            <el-input type="text" :rows="6" clearable placeholder="min" v-model="live_single.cancel" autocomplete="off">
              <span slot="prepend">取消订单超过</span>
              <span slot="append">分钟后，每超</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" :rows="6" clearable placeholder="min" v-model="live_single.cancel_times" autocomplete="off">
              <span slot="append">分钟加</span>
            </el-input>
          </el-col>
          <el-col :span="6">
            <el-input type="text" :rows="6" clearable placeholder="元" v-model="live_single.cancel_price" autocomplete="off">
              <span slot="append">元</span>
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
import { driverPackageTimeSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

import xz_driverwork from "@/components/currency/xz_driverwork.vue";
export default {
  data () {
    return {
      rating_list: [],
      userSearchData: driverPackageTimeSearchData,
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
    get_driverrating () {
      var params = {};

      this.$api.getDriver.get_ratinglist(params).then(res => {
        if (res.data.code == 200) {
          this.rating_list = res.data.result;
        }
        this.loading = false;
      });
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
      this.$api.getDriver.edit_driving_package_time(params).then(res => {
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
            this.$api.getDriver
              .del_driving_package_time({ id: str })
              .then(res => {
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
          this.$api.getDriver.del_driving_package_time({ id: id }).then(res => {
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
        this.$api.getDriver.add_driving_package_time(params).then(res => {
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
        this.$api.getDriver.edit_driving_package_time(params).then(res => {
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
      this.$api.getDriver.get_driving_package_time(params).then(res => {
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
    this.get_driverrating();
  },
  computed: {}
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
