<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" :isHaveExport="false" :isHaveAdd="false" @toAdd="add_data" :searchData="userSearchData"
        @sendUserSearch="receive_search">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="类型">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="status" size="small" class="tl money-group">
                <el-radio-button v-for="(item, i) in typeOption" :label="item.iden" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="expand">
            <template slot-scope="props">
              <div class="props_box">
                <div class="table_props">
                  <div>
                    <div class="props_item">
                      <p>下单用户姓名：</p>
                      <span>{{ props.row.name }}</span>
                    </div>
                    <div class="props_item">
                      <p>下单用户电话：</p>
                      <span>{{ props.row.tel }}</span>
                    </div>
                  </div>
                  <div>
                    <div class="props_item">
                      <p>司机姓名：</p>
                      <span>{{ props.row.driving_name }}</span>
                    </div>
                    <div class="props_item">
                      <p>司机电话：</p>
                      <span>{{ props.row.driving_tel }}</span>
                    </div>
                  </div>
                  <div>
                    <div class="props_item">
                      <p>天气：</p>
                      <span>{{ props.row.weather }}</span>
                    </div>
                    <div class="props_item">
                      <p>天气加价：</p>
                      <span>{{ $fnc.toFixedZ(props.row.weather_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>返程加价：</p>
                      <span>{{ $fnc.toFixedZ(props.row.return_money) }}</span>
                    </div>

                    <div class="props_item">
                      <p>起步费用/包时费用：</p>
                      <span>{{ $fnc.toFixedZ(props.row.start_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>每增加公里费用：</p>
                      <span>{{ $fnc.toFixedZ(props.row.zj_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>超出每增加公里费用/包时超出里程：</p>
                      <span>{{ $fnc.toFixedZ(props.row.cc_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>行驶前等待费用/包时超出时间：</p>
                      <span>{{ $fnc.toFixedZ(props.row.started_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>行驶中等待费用：</p>
                      <span>{{ $fnc.toFixedZ(props.row.during_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>其他费用：</p>
                      <span>{{ $fnc.toFixedZ(props.row.other_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>红包金额：</p>
                      <span>{{ $fnc.toFixedZ(props.row.red_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>平台手续费：</p>
                      <span>{{ $fnc.toFixedZ(props.row.platform_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>司机保险：</p>
                      <span>{{
                        $fnc.toFixedZ(props.row.insurance_money)
                      }}</span>
                    </div>
                    <div class="props_item">
                      <p>司机责任险：</p>
                      <span>{{
                        $fnc.toFixedZ(props.row.liability_money)
                      }}</span>
                    </div>
                    <div class="props_item">
                      <p>总里程：</p>
                      <span>{{ props.row.mileage }}</span>
                    </div>
                    <div class="props_item">
                      <p>里程费用：</p>
                      <span>{{ $fnc.toFixedZ(props.row.mileage_money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>总费用：</p>
                      <span>{{ $fnc.toFixedZ(props.row.money) }}</span>
                    </div>
                    <div class="props_item">
                      <p>支付方式：</p>
                      <span>{{ props.row.pay }}</span>
                    </div>
                  </div>
                  <div>
                    <div class="props_item">
                      <p>所在省：</p>
                      <span>{{ props.row.province }}</span>
                    </div>
                    <div class="props_item">
                      <p>所在市：</p>
                      <span>{{ props.row.city }}</span>
                    </div>
                    <div class="props_item">
                      <p>起点:</p>
                      <span>{{ props.row.open_address }}</span>
                    </div>
                    <div class="props_item">
                      <p>起点经度：</p>
                      <span>{{ props.row.open_longitude }}</span>
                    </div>
                    <div class="props_item">
                      <p>起点纬度：</p>
                      <span>{{ props.row.open_latitude }}</span>
                    </div>
                    <div class="props_item">
                      <p>终点：</p>
                      <span>{{ props.row.end_address }}</span>
                    </div>
                    <div class="props_item">
                      <p>终点经度：</p>
                      <span>{{ props.row.end_longitude }}</span>
                    </div>
                    <div class="props_item">
                      <p>终点纬度：</p>
                      <span>{{ props.row.end_latitude }}</span>
                    </div>
                    <div class="props_item">
                      <p>预估里程：</p>
                      <span>{{ props.row.yg_mileage }}</span>
                    </div>

                    <div class="props_item">
                      <p>真实终点：</p>
                      <span>{{ props.row.real_address }}</span>
                    </div>
                    <div class="props_item">
                      <p>真实终点经度：</p>
                      <span>{{ props.row.real_longitude }}</span>
                    </div>
                    <div class="props_item">
                      <p>真实终点纬度：</p>
                      <span>{{ props.row.real_latitude }}</span>
                    </div>
                  </div>

                  <div>
                    <div class="props_item">
                      <p>车牌：</p>
                      <span>{{ props.row.car_plate }}</span>
                    </div>
                    <div class="props_item ">
                      <p>车型：</p>
                      <span>{{ props.row.car_model }} &nbsp &nbsp </span>
                      <el-popover placement="right" title trigger="hover">
                        <img :src="props.row.car_piclink" style="width:500px;" />
                        <img slot="reference" :src="props.row.car_piclink" :alt="props.row.car_piclink" style="height:30px" />
                      </el-popover>
                    </div>
                  </div>
                  <div>
                    <div class="props_item ">
                      <p>是否异常：</p>
                      <span>{{
                        props.row.is_complaint == 0
                          ? "正常"
                          : props.row.is_complaint == 1
                          ? "投诉"
                          : "已处理"
                      }}</span>
                    </div>
                    <div class="props_item ">
                      <p>投诉内容：</p>
                      <span>{{ props.row.complaint }}</span>
                    </div>
                  </div>
                  <div>
                    <div class="props_item " style="width:100%" v-if="props.row.status == '已取消'">
                      <p>取消类型：</p>
                      <span v-if="props.row.cancel_types == 0">乘客取消</span>
                      <span v-else-if="props.row.cancel_types == 1">司机取消</span>
                      <span v-else-if="props.row.cancel_types == 2">后台取消</span>
                      <span v-else-if="props.row.cancel_types == 3">代理商取消</span>
                      <span v-else-if="props.row.cancel_types == 4">时间到自动取消</span>
                    </div>
                    <div class="props_item " style="width:100%" v-if="
                        props.row.status == '已取消' && props.row.cancel_reason
                      ">
                      <p>
                        取消订单原因：
                      </p>
                      <span>{{ props.row.cancel_reason }}</span>
                    </div>
                    <div class="props_item " style="width:100%" v-if="
                        props.row.cancel_types == 1 &&
                          props.row.cancel_reason_remark
                      ">
                      <p>司机取消订单备注：</p>
                      <span>{{ props.row.cancel_reason_remark }}</span>
                    </div>
                    <div class="props_item " style="width:100%">
                      <p>备注：</p>
                      <span>{{ props.row.remark }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="下单用户头像" min-width="70">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{ scope.row.nickname || "----" }}</span>
                </div>
                <div>
                  <span>用户名：</span>
                  <span>{{ scope.row.username || "----" }}</span>
                </div>
                <div>
                  <span>司机昵称：</span>
                  <span>{{ scope.row.d_nickname || "----" }}</span>
                </div>
                <div>
                  <span>司机用户名：</span>
                  <span>{{ scope.row.d_username || "----" }}</span>
                </div>
                <div>
                  <span>代理商昵称：</span>
                  <span>{{ scope.row.s_nickname || "----" }}</span>
                </div>
                <div>
                  <span>代理商用户名：</span>
                  <span>{{ scope.row.s_username || "----" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="订单信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>订单号：</span>
                  <span>{{ scope.row.oid || "----" }}</span>
                </div>
                <div>
                  <span>当前状态：</span>
                  <span>
                    <el-tag effect="dark" style="color:#fff">{{
                      scope.row.status
                    }}</el-tag>
                  </span>
                </div>
                <div v-if="
                    scope.row.status == '已取消' ||
                      scope.row.status == '取消订单'
                  ">
                  <span>取消类型：</span>
                  <span>
                    <el-tag v-if="scope.row.cancel_types == 0" effect="dark" style="color:#fff">乘客取消</el-tag>
                    <el-tag v-else-if="scope.row.cancel_types == 1" effect="dark" style="color:#fff">司机取消</el-tag>
                    <el-tag v-else-if="scope.row.cancel_types == 2" effect="dark" style="color:#fff">后台取消</el-tag>
                    <el-tag v-else-if="scope.row.cancel_types == 3" effect="dark" style="color:#fff">代理商取消</el-tag>
                    <el-tag v-else-if="scope.row.cancel_types == 4" effect="dark" style="color:#fff">时间到自动取消</el-tag>
                  </span>
                </div>
                <div>
                  <span>订单类型：</span>
                  <span>
                    <el-tag style="color:#fff" effect="dark" v-if="scope.row.types == 0">自己叫车</el-tag>
                    <el-tag style="color:#fff" effect="dark" v-else-if="scope.row.types == 1">帮人叫车</el-tag>
                    <el-tag style="color:#fff" effect="dark" v-else-if="scope.row.types == 2">司机下单</el-tag>
                    <el-tag style="color:#fff" effect="dark" v-else-if="scope.row.types == 3">一口价</el-tag>
                    <el-tag style="color:#fff" effect="dark" v-else-if="scope.row.types == 4">系统下单</el-tag>
                    <el-tag style="color:#fff" effect="dark" v-else-if="scope.row.types == 5">包时代驾</el-tag>
                  </span>
                </div>
                <div>
                  <span>所在地区：</span>
                  <span>{{ scope.row.province || "" }}{{ scope.row.city }}</span>
                </div>
                <div>
                  <span>起点：</span>
                  <span>{{ scope.row.open_address }}</span>
                </div>
                <div>
                  <span>终点：</span>
                  <span>{{ scope.row.end_address }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="支付信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>里程费用：</span>
                  <span>{{ scope.row.mileage_money }}</span>
                </div>
                <div>
                  <span>总费用：</span>
                  <span>{{ scope.row.money }}</span>
                </div>
                <div>
                  <span>是否支付：</span>
                  <span>{{ scope.row.is_pay == 0 ? "未支付" : "已支付" }}</span>
                </div>
                <div>
                  <span>支付方式：</span>
                  <span>{{ scope.row.pay }}</span>
                </div>
                <div>
                  <span>支付时间：</span>
                  <span>{{ scope.row.pay_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>是否结算：</span>
                  <span>{{
                    scope.row.is_settle == 0 ? "未结算" : "已结算"
                  }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="投诉信息" min-width="160" v-if="$route.query.is_complaint == 1">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>当前状态：</span>
                  <span>
                    <el-tag effect="dark" v-if="scope.row.is_complaint == 0" style="color:#fff">正常</el-tag>
                    <el-tag effect="dark" v-else-if="scope.row.is_complaint == 1" style="color:#fff">投诉</el-tag>
                    <el-tag effect="dark" v-else-if="scope.row.is_complaint == 2" style="color:#fff">已处理</el-tag>
                  </span>
                </div>
                <div>
                  <span>投诉内容：</span>
                  <span>{{ scope.row.complaint }}</span>
                </div>

                <div>
                  <span>处理备注：</span>
                  <span>{{ scope.row.content }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>预约时间：</span>
                  <span>{{ scope.row.appointment_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>派单时间：</span>
                  <span>{{ scope.row.dispatch_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>接单时间：</span>
                  <span>{{ scope.row.orders_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>到达时间：</span>
                  <span>{{ scope.row.arrivals_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>出发时间：</span>
                  <span>{{ scope.row.setoff_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>完成时间：</span>
                  <span>{{ scope.row.complete_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>预约时间：</span>
                  <span>{{ scope.row.appointment_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>取消时间：</span>
                  <span>{{ scope.row.cancel_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="80">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" type="success" @click="goto_detail(scope.row.id)">订单详情</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="success" @click="comfirmPay(scope.row.id)"
                    v-if="Number(scope.row.money) > 0 && scope.row.is_pay == 0">确认支付</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="info" @click="cancelOrder(scope.row.id)" v-if="
                    scope.row.status != '已完成' &&
                      scope.row.status != '已支付' &&
                      scope.row.status != '已结算' &&
                      scope.row.status != '已取消' &&
                      scope.row.status != '取消订单'
                  ">
                  取消订单</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row, 'remark')" type="warning">编辑备注</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row, 'complaint')" type="warning"
                    v-if="$route.query.is_complaint == 1">处理投诉</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="editdriver(scope.row.id)" v-if="
                    scope.row.status != '已完成' &&
                      scope.row.status != '已支付' &&
                      scope.row.status != '已结算'
                  ">修改司机</el-button>

                <el-button :loading="$store.state.isLoading" size="mini" @click="showRewardDialog(scope.row.oid)" type="danger">订单流水</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>
    <el-dialog :close-on-click-modal="false" title="奖金审核" :visible.sync="dialogRewardVisible" class="tl size_13" width="1200px">
      <el-table ref="multipleTable" :data="moneylist" border tooltip-effect="dark" style="width: 100%">
        <el-table-column label="会员账号" min-width="50">
          <template slot-scope="scope">{{ scope.row.username }}</template>
        </el-table-column>

        <el-table-column label="会员昵称" min-width="50">
          <template slot-scope="scope">{{ scope.row.nickname }}</template>
        </el-table-column>

        <el-table-column label="订单号" min-width="50">
          <template slot-scope="scope">{{ scope.row.oid }}</template>
        </el-table-column>

        <el-table-column label="积分/现金" min-width="50">
          <template slot-scope="scope">
            {{ $fnc.toFixedZ(scope.row.money, 3) }}
            {{ scope.row.style_cn }}
          </template>
        </el-table-column>

        <el-table-column label="时间" min-width="50">
          <template slot-scope="scope">{{
            scope.row.created_time | getTimeFormat
          }}</template>
        </el-table-column>

        <el-table-column label="剩余积分/现金" min-width="50">
          <template slot-scope="scope">
            {{ $fnc.toFixedZ(scope.row.balance, 3) }}
            {{ scope.row.style_cn }}
          </template>
        </el-table-column>

        <el-table-column label="交易类型" min-width="50">
          <template slot-scope="scope">{{ scope.row.style }}</template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="live_single" ref="form" label-width="120px">
        <el-form-item label="审核：" v-if="edittype == 'complaint'">
          <el-col :span="14">
            <el-radio-group v-model="live_single.is_complaint">
              <el-radio label="1">投诉中</el-radio>
              <el-radio label="2">已处理</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="投诉备注：" v-if="edittype == 'complaint'">
          <el-col :span="12">
            <el-input placeholder v-model="live_single.content" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="备注：" v-if="edittype == 'remark'">
          <el-col :span="12">
            <el-input placeholder v-model="live_single.remark" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="editlive(live_single)">编 辑</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <keep-alive>
      <component :is="current" :show="shows" role="driver" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive>
  </div>
</template>
<script>
import { driverOrderListSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

import xz_driverwork from "@/components/currency/xz_driverwork.vue";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
export default {
  data () {
    return {
      dialogRewardVisible: false,
      moneylist: [],
      edittype: "",
      plad: "",
      company: [],
      status: "",
      typeOption: [
        { iden: "", title: "全部" },
        { iden: "待接单", title: "待接单" },
        { iden: "已派单", title: "已派单" },
        { iden: "已接单", title: "已接单" },
        { iden: "已到达", title: "已到达" },
        { iden: "已出发", title: "已出发" },
        { iden: "已完成", title: "已完成" },
        { iden: "已支付", title: "已支付" },
        { iden: "已取消", title: "已取消" }
      ],
      userSearchData: driverOrderListSearchData,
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
    xz_driverwork,
    cityCascader
  },
  methods: {
    showRewardDialog (oid) {
      this.dialogRewardVisible = true;
      var data = {};
      data["oid"] = oid;
      this.$api.getUser.orderMoneyList(data).then(res => {
        if (res.data.status == 1 && res.data.code == 200) {
          this.moneylist = res.data.result;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    goto_detail (id) {
      let routeData = this.$router.resolve({
        path: "/index/driver/driver_orderdetail",
        query: { id: id }
      });
      window.open(routeData.href, "_blank");
    },
    editdriver (id) {
      this.live_single.id = id;
      this.shows = true;
    },
    cancelOrder (id) {
      this.$confirm("是否确认取消订单?", "确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$api.getDriver.cancel_order({ id }).then(res => {
            if (res.data.code === 200) {
              this.reload();
              this.$message({
                type: "success",
                message: res.data.result
              });
            } else {
              this.$message({
                type: "info",
                message: res.data.result
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    comfirmPay (id) {
      this.$confirm("是否确认已经支付?", "确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.$api.getDriver.confirm_orderpay({ id }).then(res => {
            if (res.data.code === 200) {
              this.reload();
              this.$message({
                type: "success",
                message: "确认成功!"
              });
            } else {
              this.$message({
                type: "info",
                message: res.data.result
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    handleChange (value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.live_single.mail_province = value[i];
          if (i == 1) this.live_single.mail_city = value[i];
          if (i == 2) this.live_single.mail_area = value[i];
          if (i == 3) this.live_single.mail_town = value[i];
        }
      }
    },

    getShow (val) {
      this.shows = val;
    },
    getSend (row) {
      var params = {
        id: this.live_single.id,
        uid: row.uid
      };
      this.$api.getDriver.edit_orderdriver(params).then(res => {
        if (res.data.code == 200) {
          this.$swal("修改成功！", res.data.result, "success");
          this.getNewsAll(this.searchAll);
        } else {
          this.$swal("修改失败！", res.data.result, "success");
          this.getNewsAll(this.searchAll);
        }
      });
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
      this.$api.getDriver.edit_driving_invoice_setup(params).then(res => {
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
            this.$api.getDriver.del_driving_orderlist({ id: str }).then(res => {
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
          this.$api.getDriver.del_driving_orderlist({ id: id }).then(res => {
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
      this.plad = "";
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
      var methods = "";
      if (this.edittype == "complaint") {
        methods = "edit_ordercomplaint";
      } else if (this.edittype == "remark") {
        methods = "edit_orderremark";
      }
      this.$api.getDriver[methods](params).then(res => {
        if (res.data.code == 200) {
          this.dialogFormVisible = false;
          this.$fnc.alertSuccess(res.data.result);
          this.getNewsAll(this.searchAll);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    editbtn (item, type) {
      this.edittype = type;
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
      params.status = this.status;
      params.is_employed = this.$route.query.is_employed;
      params.is_complaint = this.$route.query.is_complaint;
      var query = this.$route.query || {};
      var obj = Object.assign(query ,params);
      this.$api.getDriver.get_driving_orderlist(obj).then(res => {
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
  computed: {},
  watch: {
    $route () {
      this.getNewsAll(this.searchAll);
    },
    status (val) {
      this.getNewsAll(this.searchAll);
    }
  }
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
.props_box {
  width: 100%;
  padding: 5px 25px;
}

.table_props {
  width: 100%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  align-items: flex-start;
  font-size: 14px;
  > div {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: center;
    border-bottom: 1px solid #f2f2f2;
    padding-top: 10px;
    .props_item {
      width: 30%;
      display: flex;
      flex-wrap: nowrap;
      justify-content: flex-start;
      align-items: center;
      heigt: 60px;
      padding-bottom: 15px;
      > p {
        font-weight: bold;
      }
      > span {
      }
      .hover_zoom:hover {
        cursor: pointer;
      }
    }
  }
}
</style>
