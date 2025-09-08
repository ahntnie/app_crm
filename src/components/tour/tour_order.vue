<template>
  <div class>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getOrderSearch"
      :searchData="userSearchData"
      exportUrl="/api/admin/export/order"
      :isHaveAdd="false"
    >
      <template v-slot:table>
        <el-checkbox-group
          v-model="checkedOrder"
          @change="handleCheckedOrderChange"
        >
          <div class="bg_write" v-loading="loading">
            <div v-for="(vo, i) in list.data" :key="i" v-show="list.data">
              <el-row :gutter="1">
                <el-col :span="24" class="tl">
                  <div class="grid-content bg-purple-light">
                    <span class="gray-font gray_set">
                      &nbsp;&nbsp;{{ vo.created_time | getTimeFormat }}
                      &nbsp;&nbsp;订单号：
                    </span>
                    <!-- {{list.all_num}} -->
                    {{ vo.oid }}
                    <span class="gray-font gray_set" v-if="vo.sid != 0"
                      >&nbsp;&nbsp;&nbsp;&nbsp;商家：{{ vo.sid_cn }}</span
                    >
                    <span class="gray-font gray_set" v-if="vo.sid == 0"
                      >&nbsp;&nbsp;&nbsp;&nbsp;自营</span
                    >
                    <span class="gray-font gray_set" v-if="vo.fid_cn"
                      >&nbsp;&nbsp;&nbsp;&nbsp;{{ vo.fid_cn }}</span
                    >
                    <span style="padding-left: 20px"
                      >订单类型：{{ vo.types_cn }}</span
                    >
                    <span
                      class="gray-font gray_set"
                      style="float: right"
                      @click="getPrintTemplate(vo)"
                      v-if="vo.print_template"
                    >
                      电子面单 &nbsp; &nbsp;&nbsp;&nbsp;
                    </span>

                    <span
                      class="gray-font gray_set"
                      style="float: right"
                      @click="getPrintInfo(vo)"
                    >
                      打印 &nbsp; &nbsp;&nbsp;&nbsp;
                    </span>
                    <span
                      class="gray-font gray_set"
                      style="float: right"
                      @click="showRewardDialog(i, vo.oid)"
                    >
                      奖金审核 &nbsp; &nbsp;&nbsp;&nbsp;
                    </span>
                  </div>
                </el-col>
              </el-row>

              <el-row :gutter="1">
                <div class="order_list">
                  <table class="big_table">
                    <tr>
                      <td class="li_1 big_table_td tl" style="padding: 0px">
                        <table class="small_table tl">
                          <tr v-for="(po, j) in vo.product" :key="j">
                            <td>
                              <el-checkbox
                                v-if="vo.print_template"
                                :label="vo.id"
                                >&nbsp;</el-checkbox
                              >
                            </td>

                            <td>
                              <router-link
                                :to="'/index/shop/addproduct?id=' + po.pid"
                                target="_blank"
                              >
                                <div class="table_img">
                                  <img
                                    :src="imgError(po.piclink)"
                                    class="image"
                                  />
                                </div>
                              </router-link>
                            </td>
                            <td :title="po.title" style="flex: 23">
                              <router-link
                                :to="'/index/shop/addproduct?id=' + po.pid"
                                target="_blank"
                              >
                                {{ po.title }}
                                <br />

                                <span>{{ po.sku_cn }}</span>
                                <br />
                                <el-tag
                                  v-if="po.order_return"
                                  size="mini"
                                  type="danger"
                                  effect="dark"
                                  >{{ po.order_return }}</el-tag
                                >
                              </router-link>
                              <p
                                v-if="
                                  po.card != '' &&
                                  po.card != undefined &&
                                  po.card != null
                                "
                              >
                                卡密：
                                <span ref="card_num">{{ po.card }}</span>

                                <el-tag
                                  effect="dark"
                                  type
                                  size="mini"
                                  color="#f56c6c"
                                  style="margin-left: 10px; border: none"
                                >
                                  <small
                                    id="tjm_btn"
                                    style="
                                      color: white;
                                      font-weight: normal;
                                      cursor: pointer;
                                    "
                                    @click="copy_tjm($event)"
                                    >点击复制</small
                                  >
                                </el-tag>
                              </p>
                            </td>

                            <td>
                              <span class="gray-font">x{{ po.number }}</span>
                            </td>
                            <td>价格：￥{{ po.money | keepTwoNum }}</td>
                          </tr>
                        </table>
                      </td>

                      <td class="li_2 big_table_td">
                        <div class="uname">
                          <span @click="went_user(vo.uid)">{{
                            vo.uid_cn
                          }}</span>
                          <br />
                          <span @click="went_user(vo.uid)">{{
                            vo.uid_nick
                          }}</span>
                          <br />
                          <!-- <span v-if="vo.tid >0"> -->

                          <span @click="went_user(vo.tid)"
                            >推广员：{{ vo.tid > 0 ? vo.tid_cn : "" }}</span
                          >

                          <!-- </span> -->
                        </div>
                      </td>

                      <td class="li_3 big_table_td">
                        <span class="gray-font">
                          总价 ¥{{ vo.sum_price | keepTwoNum }}
                          <br />
                          实付 ¥{{ vo.money | keepTwoNum }}
                          <span class="pay_info">{{ vo.pay || "未支付" }}</span>
                          <span v-if="vo.pay"
                            >付款时间：{{ vo.pay_time | getTimeFormat }}</span
                          >
                        </span>
                      </td>

                      <td class="li_4 big_table_td">
                        {{ vo.status }}
                        <br />
                        <!-- <a href="" class="order_details" @click.prevent="getOrderInfo(vo)">订单详情</a> -->
                      </td>
                      <td class="li_5 big_table_td">
                        <span v-if="vo.is_pay == 1">
                          <el-button
                            :loading="$store.state.isLoading"
                            type="primary"
                            size="mini"
                            v-if="vo.is_virtual == 0"
                            @click="showEditDialog(i, vo)"
                            >{{
                              vo.status == "已发货" || vo.status == "已完成"
                                ? "已"
                                : ""
                            }}发货</el-button
                          >
                        </span>
                        <span v-if="vo.is_pay == 0">
                          <el-button
                            :loading="$store.state.isLoading"
                            type="primary"
                            size="mini"
                            v-if="vo.is_virtual == 0"
                            @click="comfirmPay(vo.id)"
                            >确认支付</el-button
                          >
                        </span>
                        <br />
                        <br />
                        <el-button
                          :loading="$store.state.isLoading"
                          type="success"
                          size="mini"
                          @click="getOrderInfo(vo)"
                          >订单详情</el-button
                        >
                      </td>
                    </tr>
                  </table>
                </div>
              </el-row>
            </div>
            <div
              v-show="list.data == ''"
              class="bg_write"
              style="
                border-bottom: 1px solid #ddd;
                height: 60px;
                line-height: 40px;
                color: #999;
              "
            >
              暂无数据
              <br />
            </div>
          </div>
        </el-checkbox-group>
      </template>
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item>
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="acIndex"
                size="small"
                class="tl money-group"
              >
                <el-radio-button
                  v-for="(item, i) in prodType"
                  :label="item.iden"
                  v-show="!item.show"
                  :key="i"
                  >{{ item.title }}</el-radio-button
                >
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:footerLeft>
        <el-checkbox
          :indeterminate="isIndeterminate"
          v-model="checkAll"
          @change="handleCheckAllChange"
          >全选</el-checkbox
        >
        <span class="gray-font gray_set" @click="getPrintTemplateAll()"
          >批量电子面单</span
        >
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="发货"
      class="tl size_13"
      width="800px"
      :visible.sync="dialogTableVisible"
    >
      <el-form :model="form" class="mar_top" label-width="120px">
        <el-form-item label="订单号">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              v-model="form.oid"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="下单会员">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              v-model="form.uid_cn"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="金额">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              :value="$fnc.toFixedZ(form.money)"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="收货地址">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              :value="
                $fnc.deleteNumber(
                  form.mail_province +
                    form.mail_city +
                    form.mail_area +
                    form.mail_town
                ) + form.mail_address
              "
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="收货人">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              v-model="form.mail_name"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="联系电话">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              v-model="form.mail_tel"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="发货方式" v-if="iskdlwnjk">
          <el-col :span="12" class="tl">
            <el-radio v-model="form.mail_type" label="0">常规发货</el-radio>
            <el-radio v-model="form.mail_type" label="1" @change="check_kdn()"
              >快递鸟电子面单</el-radio
            >
          </el-col>
        </el-form-item>

        <el-form-item label="快递鸟面单号" v-if="form.mail_type == 1">
          <el-col :span="12">
            <el-input
              :disabled="true"
              placeholder
              v-model="form.kdn_order_code"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="物流单号">
          <el-col :span="12">
            <el-input
              v-if="form.mail_type == 1"
              :disabled="true"
              placeholder
              v-model="form.mail_oid"
              clearable
            ></el-input>

            <el-input
              v-else
              placeholder
              v-model="form.mail_oid"
              style="width: 400px"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="物流公司">
          <el-col :span="12">
            <el-input
              placeholder
              :disabled="true"
              v-model="form.mail_courier"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="发货时间">
          <el-col :span="12">
            <el-date-picker
              v-if="form.mail_type == 1"
              :disabled="true"
              v-model="form.mail_time"
              type="datetime"
              value-format="timestamp"
              placeholder="选择日期"
              style="width: 100%"
            ></el-date-picker>
            <el-date-picker
              v-else
              v-model="form.mail_time"
              type="datetime"
              value-format="timestamp"
              placeholder="选择日期"
              style="width: 100%"
            ></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="管理员备注">
          <el-col :span="12">
            <el-input
              type="textarea"
              placeholder
              v-model="form.remark"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            size="medium"
            type="primary"
            @click.prevent="subForm()"
            >确定</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="奖金审核"
      :visible.sync="dialogRewardVisible"
      class="tl size_13"
      width="1200px"
    >
      <el-table
        ref="multipleTable"
        :data="moneylist"
        border
        tooltip-effect="dark"
        style="width: 100%"
      >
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
            {{ scope.row.money | keepTwoNum }}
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
            {{ scope.row.balance | keepTwoNum }}
            {{ scope.row.style_cn }}
          </template>
        </el-table-column>

        <el-table-column label="交易类型" min-width="50">
          <template slot-scope="scope">{{ scope.row.style }}</template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>
<script>
import switchc from "@/components/currency/Swich";
import orderSearch from "@/components/tour/tour_ordersearch.vue";
import { tourOrderSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: tourOrderSearchData,
      dialogTableVisible: false,
      dialogRewardVisible: false,
      dialogPrintVisible: false,
      show: false,
      myshow: false,
      loading: false,
      list: [],
      orderOptions: [],
      checkAll: false,
      checkedOrder: [],
      isIndeterminate: true,
      allPage: 0,
      allNum: 0,
      pageSize: 10,
      currentPage: 1,
      editId: "",
      multipleSelection: "",
      arr: [],
      visible: false,
      clickNum: 1,
      updataIndex: "",
      form: {
        id: "",
        oid: "",
        mail_oid: "",
        mail_time: "",
        remark: "",
        kdn_order_code: "",
        mail_type: "0",
      },
      acIndex: "所有订单",
      moneylist: [],
      val: "",
      index: "",
      vo: "",
      searchAll: {
        status: this.$route.query.status,
        oid: this.$route.query.oid || "",
      },
      iskdlwnjk: false,
    };
  },
  components: {
    switchc,
    orderSearch,
  },
  methods: {
    getPayList() {
      var params = {};
      params.parent_id = "";
      this.$api.getConfig.payLists(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.$store.commit("setPayList", res.data.result);
        }
      });
    },
    getInfo(iddex) {
      this.acIndex = iddex;
      if (iddex == "所有订单") {
        this.searchAll.status = "";
      } else {
        this.searchAll.status = iddex;
      }
      this.getOrderSearch(this.searchAll);
    },
    handleCheckAllChange(val) {
      this.checkedOrder = val ? this.orderOptions : [];
      this.isIndeterminate = false;
    },
    handleCheckedOrderChange(value) {
      let checkedCount = value.length;
      this.checkAll = checkedCount === this.list.data.length;
      this.isIndeterminate =
        checkedCount > 0 && checkedCount < this.list.data.length;
    },
    copy_tjm($event) {
      var dom = $event.currentTarget.parentElement.previousElementSibling;
      var span = dom.innerText;
      var oInput = document.createElement("input");
      oInput.value = span;
      document.body.appendChild(oInput);
      oInput.select();
      document.execCommand("Copy");
      oInput.className = "oInput";
      oInput.style.display = "none";
      this.$fnc.alertSuccess("复制成功");
    },
    went_user(tid) {
      let routeData = this.$router.resolve({
        path: "/index/user/user_info",
        query: { id: tid },
      });
      window.open(routeData.href, "_blank");
    },
    getOrderSearch(obj) {
      this.searchAll = obj;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.getNewsAll(obj);
    },
    getStatus(sta) {
      this.searchAll.status = sta;
      this.$router.push(this.$route.path + "?page=" + 1);
      this.getNewsAll({ status: sta });
    },
    check_kdn() {
      var data = { sid: this.vo.sid };

      this.$api.getUser.checkKdn(data).then((res) => {
        if (res.data.code != 200) {
          this.$fnc.alertError("请先到设置中配置快递鸟接口");
          this.form.mail_type = "0";
          if (this.vo) {
            this.vo.mail_type = "0";
          }

          return false;
        }
      });
    },
    imgError(item) {
      if (!item) {
        return require("../../assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0 || item.indexOf("api") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    getOrderInfo(vo) {
      // this.$router.push({
      //   path: "/index/order/addorder",
      //   query: { id: vo.id }
      // });
      let routeData = this.$router.resolve({
        path: "/index/order/addorder",
        query: { id: vo.id },
      });
      window.open(routeData.href, "_blank");
    },
    getPrintInfo(vo) {
      // this.$router.push({ path: "/printorder", query: { id: vo.id } });
      let routeData = this.$router.resolve({
        path: "/printorder",
        query: { id: vo.id },
      });
      window.open(routeData.href, "_blank");
    },
    getPrintTemplate(vo) {
      let routeData = this.$router.resolve({
        path: "/printtemplate",
        query: { id: vo.id },
      });
      window.open(routeData.href, "_blank");
    },
    getPrintTemplateAll() {
      let ids = "";
      this.checkedOrder.map((res, index) => {
        if (index === 0) {
          ids = res;
        } else {
          ids = ids + "@" + res;
        }
      });
      if (ids === "") {
        console.log("未选中");
      } else {
        let routeData = this.$router.resolve({
          path: "/batchPrintTemplate",
          query: { id: ids },
        });
        window.open(routeData.href, "_blank");
      }
    },
    getNewsAll(data) {
      this.loading = true;
      data = data || {};
      var params = {};
      var sid = this.$route.query.sid || "";
      params = data;
      params.sid = sid;
      if (this.$route.path.indexOf("supplierorder") >= 0) {
        params.is_supplier = 1;
      }
      params.types = 9;
      this.$api.getUser.getOrderList(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1) {
          let result = res.data.result;
          this.list = result;
          result.data.map((res) => {
            if (res.print_template) {
              this.orderOptions.push(res.id);
            }
          });
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }

        this.loading = false;
      });
    },
    handleSizeChange(val) {
      this.getNewsAll("", val);
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.$router.push(this.$route.path + "?page=" + val);
    },
    handleSwitch(val, id) {
      //审核
      var params = {};
      params["id"] = id;
      val == true ? (params["is_check"] = 1) : (params["is_check"] = 0);
      this.$api.getUser.msgCheck(params).then((res) => {
        // this.getNewsAll();
      });
    },
    handleSelectionChange(val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    showEditDialog(index, vo) {
      this.index = index;
      this.form = vo;
      this.form.mail_time = this.$fnc.vuetime(vo.mail_time);
      this.dialogTableVisible = true;
      this.clickNum++;
    },
    comfirmPay(id) {
      this.$confirm("是否确认已经支付?", "确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          let data = {};
          data.id = id;
          this.$api.getShops.comfirm_pay(data).then((res) => {
            if (res.data.code === 200) {
              this.reload();
              this.$message({
                type: "success",
                message: "确认成功!",
              });
            } else {
              console.log(res);
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    showRewardDialog(index, oid) {
      this.dialogRewardVisible = true;
      var data = {};
      data["oid"] = oid;
      this.$api.getUser.orderMoneyList(data).then((res) => {
        if (res.data.status == 1 && res.data.code == 200) {
          this.moneylist = res.data.result;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    reload(id) {
      var params = this.searchAll;
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
      this.currentPage = Number(this.$route.query.page) || 1;
    },
    subForm() {
      var data = {};
      data["id"] = this.form.id;

      data["mail_courier"] = this.form.mail_courier;
      data["mail_oid"] = this.form.mail_oid;

      var str = this.form.mail_time;
      str = str.toString();
      var s1 = str.substring(0, str.length - 3);

      data["mail_time"] = s1;
      data["remark"] = this.form.remark;

      data["mail_type"] = this.form.mail_type;
      this.$api.getUser.orderMailSave(data).then((res) => {
        this.dialogTableVisible = false;

        if (res.data.status == 1 && res.data.code == 200) {
          this.form.kdn_order_code = res.data.result.kdn_order_code;
          this.form.mail_oid = res.data.result.mail_oid;
          this.$fnc.alertSuccess({ text: "添加成功" });
          this.getPage();

          this.visible = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    getPage() {
      var params = this.searchAll;
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
      this.currentPage = Number(this.$route.query.page) || 1;
    },
  },
  created() {
    this.getNewsAll(this.searchAll);
  },
  mounted() {
    if (this.$route.query.status) {
      this.searchAll.status = this.$route.query.status;
      this.acIndex = this.$route.query.status;
    }
    var kdlwnjk =
      JSON.parse(localStorage.getItem("limit")).kdlwnjk &&
      JSON.parse(localStorage.getItem("limit")).kdlwnjk.is_open
        ? JSON.parse(localStorage.getItem("limit")).kdlwnjk.is_open
        : 0 || 0;
    kdlwnjk == 1 ? (this.iskdlwnjk = true) : (this.iskdlwnjk = false);
  },
  computed: {
    prodType() {
      return [
        { iden: "所有订单", title: "所有订单" },
        { iden: "未支付", title: "待付款" },
        { iden: "配货中", title: "待发货" },
        { iden: "已发货", title: "待收货" },
        { iden: "已完成", title: "交易完成" },
        { iden: "退货中", title: "退货中" },
      ];
    },
  },
  watch: {
    $route() {
      this.getPage();
    },
    acIndex(val) {
      this.getInfo(val);
    },
  },
};
</script>

<style lang="less" scoped>
.el-col {
  border-radius: 4px;
}
.image {
  /*border: 1px solid #efefef;*/
  /*width: 60px;*/
  /*height: 60px;*/
  /*margin: 0 14px;*/
}
.bg-purple {
  background: #ffffff;
}
.bg-purple-light {
  background: #f5f5f5;
}
.grid-content {
  background: #f5f5f5;
  height: 31px;
  line-height: 31px;
  font-size: 12px;
  color: #aaa;
  overflow: hidden;
  border: 1px solid #e5e5e5;
}
.grid-content2 {
  float: left;
  font-size: 14px;
  min-height: 100px;
}
.order_num {
  color: #333;
}
.line-balck {
  border-right: 1px solid #e5e9f2;
  border-bottom: 1px solid #e5e9f2;
}
.line-left {
  border-left: 1px solid #e5e9f2;
}
.gray-font {
  color: #aaa;
  cursor: pointer;
}
.gray_set:hover {
  color: #333 !important;
}
.pay_info {
  display: block;
  margin: 0 auto;
  margin-top: 5px;
  padding-top: 5px;
  border-top: solid 1px #e5e5e5;
  line-height: 19px;
  overflow: hidden;

  width: 95px;
}
.pd_5 {
  padding-top: 0px;
  padding-left: 20px;
  padding-right: 20px;
}
.v_c {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
}
.order_list .big_table {
  width: 100%;
}
.big_table_td {
  vertical-align: top;
  min-height: 100px;
  padding: 25px 15px 15px;
  border-right: 1px solid #e5e9f2;
  border-bottom: 1px solid #e5e9f2;
  font-size: 12px;
  color: #666;
  line-height: 20px;
}
.uname {
  cursor: pointer;
}
.uname:hover a {
  color: red !important;
}

.small_table {
  width: 100%;
  min-height: 100px;
  border: none;
}
.small_table tr {
  border-bottom: 1px #e5e9f2 solid;
  display: flex;
  align-items: center;
}
.small_table tr:last-child {
  border-bottom: none;
}

.small_table td {
  padding: 10px 10px 20px 10px;
  line-height: 20px;
  color: #333;
  font-size: 12px;
  flex: 1;
}

.li_1 {
  width: 40%;
  border-left: 1px solid #e5e9f2;
}
.li_2 {
  width: 15%;
}
.li_3 {
  width: 15%;
}
.li_4 {
  width: 15%;
}
.li_5 {
  width: 15%;
}
.order_details {
  color: #333;
  line-height: 22px;
}
.table_img {
  width: 100px;
  height: 100px;
  display: flex;
  justify-content: center;
  align-content: center;
}
.table_img img {
  width: 100%;
}
</style>
