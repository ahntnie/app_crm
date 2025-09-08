<template>
  <div class="driver_orderdetail">
    <el-row class="content-head" style="width:100%">
      <el-col :span="24" class="content_title">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
      </el-col>
    </el-row>
    <div class="orderdetail_box">
      <div class="info">
        <h5>基本信息</h5>
        <div class="props_box">
          <div class="table_props">
            <div>
              <div class="props_item">
                <p>下单用户ID：</p>
                <span>{{ info.uid }}</span>
              </div>
              <div class="props_item">
                <p>下单用户昵称：</p>
                <span>{{ info.nickname }}</span>
              </div>
              <div class="props_item">
                <p>下单用户用户名：</p>
                <span>{{ info.username }}</span>
              </div>
              <div class="props_item">
                <p>下单用户姓名：</p>
                <span>{{ info.name }}</span>
              </div>
              <div class="props_item">
                <p>下单用户电话：</p>
                <span>{{ info.tel }}</span>
              </div>
            </div>
            <div>
              <div class="props_item">
                <p>司机ID：</p>
                <span>{{ info.did }}</span>
              </div>
              <div class="props_item">
                <p>司机昵称：</p>
                <span>{{ info.d_nickname }}</span>
              </div>
              <div class="props_item">
                <p>司机用户名：</p>
                <span>{{ info.d_username }}</span>
              </div>
              <div class="props_item">
                <p>司机姓名：</p>
                <span>{{ info.driving_name }}</span>
              </div>
              <div class="props_item">
                <p>司机电话：</p>
                <span>{{ info.driving_tel }}</span>
              </div>
            </div>
            <div>
              <div class="props_item">
                <p>代理商ID：</p>
                <span>{{ info.sid == 0 ? "自营" : info.sid }}</span>
              </div>
              <div class="props_item" v-if="info.sid > 0">
                <p>代理商昵称：</p>
                <span>{{ info.s_nickname }}</span>
              </div>
              <div class="props_item" v-if="info.sid > 0">
                <p>代理商用户名：</p>
                <span>{{ info.s_username }}</span>
              </div>
            </div>
            <div>
              <div class="props_item">
                <p>订单ID：</p>
                <span>{{ info.id }}</span>
              </div>
              <div class="props_item">
                <p>订单号：</p>
                <span>{{ info.oid }}</span>
              </div>

              <div class="props_item">
                <p>订单类型：</p>
                <span>
                  <el-tag style="color:#fff" effect="dark" v-if="info.types == 0">自己叫车</el-tag>
                  <el-tag style="color:#fff" effect="dark" v-else-if="info.types == 1">帮人叫车</el-tag>
                  <el-tag style="color:#fff" effect="dark" v-else-if="info.types == 2">司机下单</el-tag>
                  <el-tag style="color:#fff" effect="dark" v-else-if="info.types == 3">一口价</el-tag>
                  <el-tag style="color:#fff" effect="dark" v-else-if="info.types == 4">系统下单</el-tag>
                  <el-tag style="color:#fff" effect="dark" v-else-if="info.types == 5">包时代驾</el-tag>
                </span>
              </div>
            </div>
            <div>
              <div class="props_item">
                <p>天气：</p>
                <span>{{ info.weather }}</span>
              </div>
              <div class="props_item">
                <p>天气加价：</p>
                <span>{{ $fnc.toFixedZ(info.weather_money) }}</span>
              </div>
              <div class="props_item">
                <p>返程加价：</p>
                <span>{{ $fnc.toFixedZ(info.return_money) }}</span>
              </div>

              <div class="props_item">
                <p>起步费用/包时费用：</p>
                <span>{{ $fnc.toFixedZ(info.start_money) }}</span>
              </div>
              <div class="props_item">
                <p>每增加公里费用：</p>
                <span>{{ $fnc.toFixedZ(info.zj_money) }}</span>
              </div>
              <div class="props_item">
                <p>超出每增加公里费用/包时超出里程：</p>
                <span>{{ $fnc.toFixedZ(info.cc_money) }}</span>
              </div>
              <div class="props_item">
                <p>行驶前等待费用/包时超出时间：</p>
                <span>{{ $fnc.toFixedZ(info.started_money) }}</span>
              </div>
              <div class="props_item">
                <p>行驶中等待费用：</p>
                <span>{{ $fnc.toFixedZ(info.during_money) }}</span>
              </div>
              <div class="props_item">
                <p>其他费用：</p>
                <span>{{ $fnc.toFixedZ(info.other_money) }}</span>
              </div>
              <div class="props_item" v-if="info.red_id && info.red_id > 0">
                <p>优惠券ID：</p>
                <span>{{ info.red_id }}</span>
              </div>
              <div class="props_item">
                <p>红包金额：</p>
                <span>{{ $fnc.toFixedZ(info.red_money) }}</span>
              </div>
              <div class="props_item">
                <p>平台手续费：</p>
                <span>{{ $fnc.toFixedZ(info.platform_money) }}</span>
              </div>
              <div class="props_item">
                <p>司机保险：</p>
                <span>{{ $fnc.toFixedZ(info.insurance_money) }}</span>
              </div>
              <div class="props_item">
                <p>司机责任险：</p>
                <span>{{ $fnc.toFixedZ(info.liability_money) }}</span>
              </div>
              <div class="props_item">
                <p>总里程：</p>
                <span>{{ info.mileage }}</span>
              </div>
              <div class="props_item">
                <p>里程费用：</p>
                <span>{{ $fnc.toFixedZ(info.mileage_money) }}</span>
              </div>
              <div class="props_item">
                <p>总费用：</p>
                <span>{{ $fnc.toFixedZ(info.money) }}</span>
              </div>
              <div class="props_item">
                <p>是否支付：</p>
                <span>{{ info.is_pay == 0 ? "未支付" : "已支付" }}</span>
              </div>
              <div class="props_item">
                <p>支付方式：</p>
                <span>{{ info.pay }}</span>
              </div>
            </div>
            <div>
              <div class="props_item">
                <p>所在省：</p>
                <span>{{ info.province }}</span>
              </div>
              <div class="props_item">
                <p>所在市：</p>
                <span>{{ info.city }}</span>
              </div>
              <div class="props_item">
                <p>起点:</p>
                <span>{{ info.open_address }}</span>
              </div>
              <div class="props_item">
                <p>起点经度：</p>
                <span>{{ info.open_longitude }}</span>
              </div>
              <div class="props_item">
                <p>起点纬度：</p>
                <span>{{ info.open_latitude }}</span>
              </div>
              <div class="props_item">
                <p>终点：</p>
                <span>{{ info.end_address }}</span>
              </div>
              <div class="props_item">
                <p>终点经度：</p>
                <span>{{ info.end_longitude }}</span>
              </div>
              <div class="props_item">
                <p>终点纬度：</p>
                <span>{{ info.end_latitude }}</span>
              </div>
              <div class="props_item">
                <p>预估里程：</p>
                <span>{{ info.yg_mileage }}</span>
              </div>

              <div class="props_item">
                <p>真实起点：</p>
                <span>{{ info.real_open_address }}</span>
              </div>
              <div class="props_item">
                <p>真实起点经度：</p>
                <span>{{ info.real_open_longitude }}</span>
              </div>
              <div class="props_item">
                <p>真实起点纬度：</p>
                <span>{{ info.real_open_latitude }}</span>
              </div>
              <div class="props_item">
                <p>真实终点：</p>
                <span>{{ info.real_address }}</span>
              </div>
              <div class="props_item">
                <p>真实终点经度：</p>
                <span>{{ info.real_longitude }}</span>
              </div>
              <div class="props_item">
                <p>真实终点纬度：</p>
                <span>{{ info.real_latitude }}</span>
              </div>
            </div>

            <div>
              <div class="props_item">
                <p>车牌：</p>
                <span>{{ info.car_plate }}</span>
              </div>
              <div class="props_item ">
                <p>车型：</p>
                <span>{{ info.car_model }} &nbsp &nbsp </span>

                <el-popover placement="right" title trigger="hover">
                  <img :src="info.car_piclink" style="width:500px;" />
                  <img slot="reference" :src="info.car_piclink" :alt="info.car_piclink" style="height:30px" />
                </el-popover>
              </div>
            </div>
            <div>
              <div class="props_item ">
                <p>是否异常：</p>
                <span>{{
                  info.is_complaint == 0
                    ? "正常"
                    : info.is_complaint == 1
                    ? "投诉"
                    : "已处理"
                }}</span>
              </div>
              <div class="props_item ">
                <p>投诉内容：</p>
                <span>{{ info.complaint }}</span>
              </div>
            </div>
            <div>
              <div class="props_item ">
                <p>预约时间：</p>
                <span>{{ info.appointment_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>派单时间：</p>
                <span>{{ info.dispatch_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>接单时间：</p>
                <span>{{ info.orders_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>到达时间：</p>
                <span>{{ info.arrivals_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>出发时间：</p>
                <span>{{ info.setoff_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>完成时间：</p>
                <span>{{ info.complete_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>预约时间：</p>
                <span>{{ info.appointment_time | getTimeFormat }}</span>
              </div>
              <div class="props_item ">
                <p>取消时间：</p>
                <span>{{ info.cancel_time | getTimeFormat }}</span>
              </div>
            </div>
            <div>
              <div class="props_item " style="width:100%" v-if="info.status == '已取消'">
                <p>
                  取消类型：
                </p>
                <span v-if="info.cancel_types == 0">乘客取消</span>
                <span v-else-if="info.cancel_types == 1">司机取消</span>
                <span v-else-if="info.cancel_types == 2">后台取消</span>
                <span v-else-if="info.cancel_types == 3">代理商取消</span>
                <span v-else-if="info.cancel_types == 4">时间到自动取消</span>
              </div>
              <div class="props_item " style="width:100%" v-if="info.status == '已取消' && info.cancel_reason">
                <p>
                  取消订单原因：
                </p>
                <span>{{ info.cancel_reason }}</span>
              </div>
              <div class="props_item " style="width:100%" v-if="info.status == '已取消' && info.cancel_reason_remark">
                <p>司机取消订单备注：</p>
                <span>{{ info.cancel_reason_remark }}</span>
              </div>

              <div class="props_item " style="width:100%">
                <p>备注：</p>
                <span>{{ info.remark }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="info" v-if="info.driving_cost && info.driving_cost.length > 0">
        <h5>计费模式</h5>
        <div class="props_box" v-for="(item, i) in info.driving_cost" :key="i">
          <div class="table_props">
            <div>
              <div class="props_item">
                <p>开始时间：</p>
                <span>{{ item.open_time }} 秒</span>
              </div>
              <div class="props_item">
                <p>结束时间：</p>
                <span>{{ item.end_time }} 秒</span>
              </div>
              <div class="props_item">
                <p>起步：</p>
                <span>
                  起步
                  <b>{{ $fnc.toFixedZ(item.started_kilometer) }}</b>
                  km/内
                  <b>{{ $fnc.toFixedZ(item.started_price) }}</b>
                  元，每新增
                  <b>{{ $fnc.toFixedZ(item.march_kilometer) }}</b>
                  km，加
                  <b>{{ $fnc.toFixedZ(item.march_price) }}元</b>
                </span>
              </div>
              <div class="props_item">
                <p>超出：</p>
                <span>
                  超出
                  <b>{{ $fnc.toFixedZ(item.beyond) }}</b>
                  km后，每增
                  <b>{{ $fnc.toFixedZ(item.beyond_kilometer) }}</b>
                  km加
                  <b>{{ $fnc.toFixedZ(item.beyond_price) }}元</b>
                </span>
              </div>
              <div class="props_item">
                <p>行驶前等待：</p>
                <span>
                  等待
                  <b>{{ $fnc.toFixedZ(item.wait) }}</b>
                  分钟后，每超
                  <b>{{ $fnc.toFixedZ(item.wait_minute) }}</b>
                  分钟加
                  <b>{{ $fnc.toFixedZ(item.wait_price) }}元</b>
                </span>
              </div>
              <div class="props_item">
                <p>行驶中等待：</p>
                <span>
                  等待
                  <b>{{ $fnc.toFixedZ(item.during) }}</b>
                  分钟后，每超
                  <b>{{ $fnc.toFixedZ(item.during_minute) }}</b>
                  分钟加
                  <b>{{ $fnc.toFixedZ(item.during_price) }}元</b>
                </span>
              </div>
              <div class="props_item">
                <p>取消订单：</p>
                <span>
                  超过
                  <b>{{ $fnc.toFixedZ(item.cancel) }}</b>
                  分钟后，每超
                  <b>{{ $fnc.toFixedZ(item.cancel_times) }}</b>
                  分钟加
                  <b>{{ $fnc.toFixedZ(item.cancel_price) }}元</b>
                </span>
              </div>
              <div class="props_item">
                <p>超出km数加收返程费：</p>
                <span>{{ $fnc.toFixedZ(item.return_kilometer) }}km </span>
              </div>
              <div class="props_item">
                <p>返程费比例：</p>
                <span>{{ item.return_proportion }} ‰</span>
              </div>
              <div class="props_item">
                <p>下雨加价比例</p>
                <span>{{ item.rain }}‰ </span>
              </div>
              <div class="props_item">
                <p>下雪加价比例</p>
                <span>{{ item.snowing }}‰ </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="info" v-if="info.driving_package && info.driving_package.length > 0">
        <h5>计费模式</h5>
        <div class="props_box" v-for="(item, i) in info.driving_package" :key="i">
          <div class="table_props">
            <div>
              <div class="props_item">
                <p>标题：</p>
                <span>{{ item.title }} </span>
              </div>
              <div class="props_item">
                <p>包公里数：</p>
                <span>{{ $fnc.toFixedZ(item.mileage) }} 公里</span>
              </div>
              <div class="props_item">
                <p>时间：</p>
                <span>{{ item.times }} 小时</span>
              </div>
              <div class="props_item">
                <p>以上等级允许接单：</p>
                <span>{{ item.rating_cn }} </span>
              </div>
              <div class="props_item">
                <p>里程费：</p>
                <span>
                  每增加
                  <b>{{ $fnc.toFixedZ(item.march_kilometer) }}</b>
                  km，加收费用
                  <b>{{ $fnc.toFixedZ(item.march_price) }}</b>元
                </span>
              </div>
              <div class="props_item">
                <p>行驶前等待：</p>
                <span>
                  每超过分钟数
                  <b>{{ item.wait_minute }}</b>
                  分钟，加收费用
                  <b>{{ $fnc.toFixedZ(item.wait_price) }}</b>元
                </span>
              </div>
              <div class="props_item">
                <p>取消订单违约金：</p>
                <span>
                  取消订单超过
                  <b>{{ item.cancel }}</b>
                  分钟后，每超
                  <b>{{ item.cancel_times }}</b>
                  分钟加
                  <b>{{ $fnc.toFixedZ(item.wait_price) }}</b>元
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="info">
        <h5>等待</h5>
        <div class="props_box">
          <el-table :data="info.wait" style="width: 100%">
            <el-table-column prop="address" label="开始时间" min-width="220">
              <template slot-scope="scope">
                {{ scope.row.open_time | getTimeFormat }}
              </template>
            </el-table-column>
            <el-table-column prop="address" label="结束时间" min-width="220">
              <template slot-scope="scope">
                {{ scope.row.end_time | getTimeFormat }}
              </template>
            </el-table-column>

            <el-table-column prop="address" label="创建时间" min-width="220">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <div class="info">
        <h5>其他费用</h5>
        <div class="props_box">
          <el-table :data="info.driving_order_other" style="width: 100%">
            <el-table-column prop="oid" label="订单号" min-width="180">
              <template slot-scope="scope">
                {{ scope.row.oid }}
              </template>
            </el-table-column>
            <el-table-column prop="content" label="费用说明" min-width="180">
              <template slot-scope="scope">
                {{ scope.row.content }}
              </template>
            </el-table-column>
            <el-table-column prop="money" label="费用金额" min-width="180">
              <template slot-scope="scope">
                {{ $fnc.toFixedZ(scope.row.money) }}
              </template>
            </el-table-column>
            <el-table-column prop="address" label="创建时间">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>

      <div class="info">
        <h5>派单记录</h5>
        <div class="props_box">
          <el-table :data="info.driving_order_receiving" style="width: 100%">
            <el-table-column label="头像" min-width="80">
              <template slot-scope="scope">
                <div class="img_bor_tx">
                  <img :src="$fnc.getImgUrl(scope.row.d_avatar)" alt />
                </div>
              </template>
            </el-table-column>

            <el-table-column label="司机信息" min-width="120">
              <template slot-scope="scope">
                <div class="tab_div">
                  <div>
                    <span>用户昵称：</span>
                    <span>{{ scope.row.d_nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>会员账号：</span>
                    <span>{{ scope.row.d_username }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>

            <el-table-column prop="oid" label="订单号" min-width="180">
              <template slot-scope="scope">
                {{ scope.row.oid }}
              </template>
            </el-table-column>
            <el-table-column prop="content" label="状态" min-width="180">
              <template slot-scope="scope">
                {{ scope.row.status == 1 ? "未接单" : "派单" }}
              </template>
            </el-table-column>

            <el-table-column prop="address" label="创建时间">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
      <div class="info">
        <h5>报警记录</h5>
        <div class="props_box">
          <el-table :data="info.driving_police" style="width: 100%">
            <el-table-column label="用户头像" min-width="70">
              <template slot-scope="scope">
                <div class="img_bor_tx">
                  <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                </div>
              </template>
            </el-table-column>
            <el-table-column label="乘客信息" min-width="120">
              <template slot-scope="scope">
                <div class="tab_div">
                  <div>
                    <span>乘客昵称：</span>
                    <span>{{ scope.row.nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>乘客用户名：</span>
                    <span>{{ scope.row.username || "----" }}</span>
                  </div>
                  <div>
                    <span>乘客姓名：</span>
                    <span>{{ scope.row.name || "----" }}</span>
                  </div>
                  <div>
                    <span>乘客电话：</span>
                    <span>{{ scope.row.tel || "----" }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="司机头像" min-width="70">
              <template slot-scope="scope">
                <div class="img_bor_tx">
                  <img :src="$fnc.getImgUrl(scope.row.d_avatar)" alt />
                </div>
              </template>
            </el-table-column>
            <el-table-column label="司机信息" min-width="120">
              <template slot-scope="scope">
                <div class="tab_div">
                  <div>
                    <span>司机昵称：</span>
                    <span>{{ scope.row.d_nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>司机用户名：</span>
                    <span>{{ scope.row.d_username || "----" }}</span>
                  </div>
                  <div>
                    <span>司机姓名：</span>
                    <span>{{ scope.row.driving_name || "----" }}</span>
                  </div>
                  <div>
                    <span>司机电话：</span>
                    <span>{{ scope.row.driving_tel || "----" }}</span>
                  </div>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="代理商头像" min-width="70">
              <template slot-scope="scope">
                <div class="img_bor_tx">
                  <img :src="$fnc.getImgUrl(scope.row.s_avatar)" alt />
                </div>
              </template>
            </el-table-column>
            <el-table-column label="代理商信息" min-width="120">
              <template slot-scope="scope">
                <div class="tab_div">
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

            <el-table-column prop="content" label="状态" min-width="120">
              <template slot-scope="scope">
                {{ scope.row.status }}
              </template>
            </el-table-column>

            <el-table-column prop="address" label="创建时间" min-width="220">
              <template slot-scope="scope">
                {{ scope.row.created_time | getTimeFormat }}
              </template>
            </el-table-column>
          </el-table>
        </div>
      </div>
      <div class="info">
        <h5>资金流水</h5>
        <div class="props_box">
          <el-table ref="multipleTable" :data="moneylist" border tooltip-effect="dark" style="width: 99.8%">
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
        </div>
      </div>
      <div class="info" v-if="trajectory && trajectory.length > 0">
        <h5>行驶轨迹</h5>
        <div id="containerMap"></div>
      </div>
    </div>
  </div>
</template>
<script>
import HeadTitle from "@/components/currency/HeadTitle.vue";
const GPSKEY = "9ea145d7d33cad98b37ddb1eb43dcb2d";
export default {
  name: "driver_orderdetail",
  data () {
    return {
      Marker1: null,
      Marker2: null,
      trajectory: [],
      moneylist: [],
      info: {}
    };
  },
  components: {
    HeadTitle
  },
  created () {
    this.getinfo();
  },
  methods: {
    getmonsylist (oid) {
      var data = {};
      data["oid"] = this.info.oid;
      this.$api.getUser.orderMoneyList(data).then(res => {
        if (res.data.status == 1 && res.data.code == 200) {
          this.moneylist = res.data.result;
          console.log(res);
        } else {
          this.$fnc.alertError(res.data.result);
        }
      });
    },
    setMarker (obj, name) {
      var icon = "";
      if (name == "Marker1") {
        icon = new AMap.Icon({
          image: require("./../../assets/img/index/01.png"), // 添加 Icon 图标 URL
          size: new AMap.Size(24, 32), //图标大小
          imageSize: new AMap.Size(24, 32)
        });
      } else if (name == "Marker2") {
        icon = new AMap.Icon({
          image: require("./../../assets/img/index/02.png"), // 添加 Icon 图标 URL
          size: new AMap.Size(24, 32), //图标大小
          imageSize: new AMap.Size(24, 32)
        });
      }
      var that = this;
      if (that[name]) {
        that[name].setPosition(obj);
      } else {
        // 标记不存在则实例化一个新的标记，且把当前地图中心点设置给标记
        that[name] = new AMap.Marker({
          position: obj,
          animation: "AMAP_ANIMATION_DROP",
          offset: new AMap.Pixel(0, 0),
          anchor: "center", //设置锚点
          icon: icon
        });
        // 把标记加入地图实例
        that[name].setMap(that.map);
      }
    },
    setPoint () {
      var that = this;
      var open_obj = [];
      if (Number(that.info.real_open_longitude)) {
        open_obj.push(that.info.real_open_longitude);
        open_obj.push(that.info.real_open_latitude);
      } else {
        open_obj.push(that.info.open_longitude);
        open_obj.push(that.info.open_latitude);
      }
      var end_obj = [];
      if (Number(that.info.real_longitude)) {
        end_obj.push(that.info.real_longitude);
        end_obj.push(that.info.real_latitude);
      } else {
        end_obj.push(that.info.end_longitude);
        end_obj.push(that.info.end_latitude);
      }
      console.log(open_obj);
      console.log(end_obj);
      that.setMarker(new AMap.LngLat(open_obj[0], open_obj[1]), "Marker1");
      that.setMarker(new AMap.LngLat(end_obj[0], end_obj[1]), "Marker2");
      that.setRouteLine(
        new AMap.LngLat(that.info.open_longitude, that.info.open_latitude),
        new AMap.LngLat(that.info.end_longitude, that.info.end_latitude)
      );
    },
    setRouteLine (startMarker, endMarker) {
      // 绘制轨迹
      var lineArr = [];
      if (!this.info.trajectory) {
        return;
      }
      var arr = JSON.parse(this.info.trajectory);
      var pathParam = [];
      arr.forEach((item, i) => {
        lineArr.push([item.longitude, item.latitude]);
        var obj = {
          x: item.x || item.longitude,
          y: item.y || item.longitude,
          sp: item.sp || 0,
          ag: item.ag || 0,
          // sp: 0,
          // ag: 0,
          tm: item.tm || 0
          // time: item.created_time
        };
        pathParam.push(obj);
      });

      //tm从小到大排序
      var sortData = function (a, b) {
        return b.tm - a.tm;
      };
      pathParam.sort(sortData);

      // var polyline = new AMap.Polyline({
      //   map: this.map,
      //   path: lineArr,
      //   showDir: true,
      //   strokeColor: "#28F",  //线颜色
      //   strokeWeight: 6,      //线宽
      // });
      // var passedPolyline = new AMap.Polyline({
      //   map: this.map,
      //   strokeColor: "#AF5",  //线颜色
      //   strokeWeight: 6,      //线宽
      // });

      //新的轨迹纠偏
      var newPathParams = this.spArr(pathParam, 500);
      var path2 = [];
      // newPathParams.forEach((PathArr, i) => {

      //   var graspRoad = new AMap.GraspRoad()
      //   graspRoad.driving(PathArr, (error, result) => {
      //     if (!error) {
      //       var newPath = result.data.points;
      //       for (var i = 0; i < newPath.length; i += 1) {
      //         path2.push([newPath[i].x, newPath[i].y])
      //       }
      //     }
      //   })
      // })
      console.log(newPathParams);
      var that = this;
      function setPolyline (path) {
        var newLine = new AMap.Polyline({
          path: path,
          strokeWeight: 8,
          strokeOpacity: 0.8,
          strokeColor: "#0091ea",
          showDir: true
        });
        console.log(newLine);
        that.map.add(newLine);
        that.setMapFitView();
      }
      function startapi () {
        let counts = 0;
        return function apirequest (PathArr) {
          let a = new Promise((resove, reject) => {
            var graspRoad = new AMap.GraspRoad();
            console.log(PathArr);
            graspRoad.driving(PathArr, (error, result) => {
              console.log(error);
              if (!error) {
                var newPath = result.data.points;
                for (var i = 0; i < newPath.length; i += 1) {
                  path2.push([newPath[i].x, newPath[i].y]);
                }
                resove();
              } else {
                reject();
              }
            });
          });
          a.then(res => {
            counts++;
            if (counts >= newPathParams.length) {
              setPolyline(path2);
              return;
            }
            apirequest(newPathParams[counts]);
          }).catch(error => {
            setPolyline(path2);
            if (counts > newPathParams.length) {
              return;
            }
          });
        };
      }
      let newapiget = startapi();
      newapiget(newPathParams[0]);
      // this.setMapFitView();
    },
    spArr (arr, num) {
      //arr是你要分割的数组，num是以几个为一组
      let newArr = []; //首先创建一个新的空数组。用来存放分割好的数组
      for (let i = 0; i < arr.length;) {
        //注意：这里与for循环不太一样的是，没有i++
        newArr.push(arr.slice(i, (i += num)));
      }
      return newArr;
    },
    setMapFitView () {
      var arr = [];
      this.Marker1 && arr.push(this.Marker1);
      this.Marker2 && arr.push(this.Marker2);
      this.driverMarker && arr.push(this.driverMarker);

      this.map.setFitView(arr, true, this.mapscalp);
    },
    init () {
      var that = this;
      that.map = new AMap.Map("containerMap", {
        resizeEnable: true,
        mapStyle: "amap://styles/light",
        zoom: 12
      });

      that.map.plugin(
        ["AMap.ControlBar", "AMap.MapType", "AMap.Scale"],
        function () {
          var controlBar = new AMap.ControlBar({
            showZoomBar: true,
            showControlButton: true,
            position: { bottom: "0px", right: "10px" }
          });
          //地图类型切换
          var type = new AMap.MapType({
            defaultType: 0 //使用2D地图
          });
          var scale = new AMap.Scale();
          that.map.addControl(controlBar);
          that.map.addControl(scale);
          that.map.addControl(type);
        }
      );
      that.setPoint();
    },
    initMap () {
      var url = `https://webapi.amap.com/maps?v=1.4.15&key=${GPSKEY}&callback=onLoad&plugin=AMap.Driving,AMap.GraspRoad`;
      var jsapi = document.createElement("script");
      jsapi.charset = "utf-8";
      jsapi.src = url;
      document.head.appendChild(jsapi);
    },
    getinfo () {
      var params = {
        id: this.$route.query.id
      };
      this.$api.getDriver.single_order(params).then(res => {
        if (res.data.code == 200) {
          this.info = res.data.result;
          this.getmonsylist();
          if (this.info.trajectory) {
            this.trajectory = JSON.parse(this.info.trajectory) || [];
          }
          if (this.trajectory && this.trajectory.length > 0) {
            var that = this;
            this.initMap();
            window.onLoad = () => {
              that.init();
            };
          }
        }
      });
    }
  }
};
</script>
<style lang="less" scoped>
.driver_orderdetail {
  width: 100%;
  height: 100%;
  display: flex;
  flex-flow: column;
  justify-content: flex-start;
  background-color: #fff;

  > div {
    width: 100%;
  }
  .orderdetail_box {
    width: 100%;
    flex: 1;
    display: flex;
    flex-flow: column;
    justify-content: flex-start;
    padding: 20px;
    align-items: flex-start;
    overflow: auto;
    .info {
      width: 100%;
      background: #fcfcfc;
      border: 1px #e8e8e8 solid;
      margin-bottom: 20px;
      padding-bottom: 20px;
      h5 {
        width: 100%;
        line-height: 16px;
        border-left: 3px solid #1c89d5;
        padding-left: 15px;
        font-weight: 700;
        color: #333;
        margin: 20px;
        font-size: 14px;
        text-align: left;
      }
      .props_box {
        width: 100%;
        padding: 5px 25px;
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
      }
      #containerMap {
        height: 500px;
        margin: 0 20px;
      }
    }
  }
}
</style>
