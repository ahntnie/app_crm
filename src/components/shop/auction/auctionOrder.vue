<template>
  <div>
    <div style="margin-left: 20px; margin-right: 20px" class="bg_write" v-loading="loading"></div>

    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" @sendUserSearch="getOrderSearch" :searchData="userSearchData" exportUrl="/api/admin/export/order"
        :isHaveAdd="false">
      <!-- <template v-slot:headRight>
        <div class="fx head-right-icon" @click="export_goods">
          <p><i class="el-icon-upload"></i>&nbsp;&nbsp;导出发货单</p>
        </div>
        <div
          class="fx head-right-icon"
          @click="$router.push('/index/order/import')"
        >
          <p><i class="el-icon-upload"></i>&nbsp;&nbsp;导入运单</p>
        </div>
        <div class="fx head-right-icon" @click="export_danpin">
          <p><i class="el-icon-upload"></i>&nbsp;&nbsp;导出单品</p>
        </div>
        
      </template> -->

      <template v-slot:table>
        <el-table :data="sort_data" style="width: 100%; margin-bottom: 20px" border row-key="id">
          <el-table-column label="等级名称" min-width="100" align="center">
            <template slot-scope="scope">{{ scope.row.title }}</template>
          </el-table-column>
          <el-table-column label="团队奖励" min-width="100" align="center">
            <template slot-scope="scope">{{ scope.row.auction_team }}‰</template>
          </el-table-column>
          <el-table-column label="操作" min-width="100" align="center">
            <template slot-scope="scope">
              <el-button :loading="$store.state.isLoading" type="primary" size="mini" @click="edit_info(scope.row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:table>
        <div v-for="(vo, i) in list.data" :key="i" v-show="list.data">
          <el-row :gutter="1">
            <el-col :span="24" class="tl">
              <div class="grid-content bg-purple-light">
                <span class="gray-font gray_set">
                  &nbsp;&nbsp;{{ vo.created_time | getTimeFormat }}
                  &nbsp;&nbsp;订单号：
                </span>
                {{ vo.oid }}
                <span class="gray-font gray_set" v-if="vo.sid != 0"
                    @click="toSupplierDetila(vo.sid)">&nbsp;&nbsp;&nbsp;&nbsp;商家：{{ vo.sid_cn }}</span>
                <span class="gray-font gray_set" v-if="vo.sid == 0">&nbsp;&nbsp;&nbsp;&nbsp;自营</span>

                <span style="padding-left: 20px">订单类型：竞拍商城</span>

                <span class="gray-font gray_set" style="float: right" @click="showRewardDialog(i, vo.oid)">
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
                      <tr>
                        <td>
                          <router-link :to="'/index/shop/addproduct?id=' + vo.pid" target="_blank">
                            <div class="table_img">
                              <img :src="imgError(vo.piclink)" class="image" />
                            </div>
                          </router-link>
                        </td>
                        <td :title="vo.title" style="flex: 23">
                          <router-link :to="'/index/shop/addproduct?id=' + vo.pid" target="_blank">
                            {{ vo.title }}
                            <br />
                          </router-link>
                        </td>

                        <td style="flex: auto">
                          价格：￥{{ vo.rear_price | keepTwoNum }}
                        </td>
                      </tr>
                    </table>
                  </td>

                  <td class="li_2 big_table_td">
                    <div class="uname">
                      <span @click="went_user(vo.uid)">{{ vo.uid_cn }}</span>
                      <br />
                      <span @click="went_user(vo.uid)">{{ vo.username }}</span>
                      <br />
                      <span @click="went_user(vo.uid)">{{
                        vo.nickname || "--"
                      }}</span>
                      <br />
                    </div>
                  </td>

                  <td class="li_3 big_table_td">
                    <span class="gray-font">
                      起拍价： ¥{{ vo.starting_price | keepTwoNum }}
                      <br />
                      出价： ¥{{ vo.rear_price | keepTwoNum }}
                      <br />
                      竞拍状态：{{
                        vo.status == 0
                          ? "参拍中"
                          : vo.status == 1
                          ? "已流拍"
                          : vo.status == 2
                          ? "未获拍"
                          : vo.status == 3
                          ? "已获拍"
                          : ""
                      }}
                      <span class="pay_info">{{ vo.pay || "未支付" }}</span>
                      <span v-if="vo.pay">付款时间：{{ vo.pay_time | getTimeFormat }}</span>
                    </span>
                  </td>

                  <td class="li_5 big_table_td">
                    <!-- <div v-if="vo.is_pay == 0">
                      <el-button
                        :loading="$store.state.isLoading"
                        type="primary"
                        size="mini"
                        @click="comfirmPay(vo.id)"
                        >确认支付</el-button
                      >
                    </div> -->
                    <br />
                    <el-button v-if="vo.status == 3" type="success" size="mini" @click="$router.push('/index/order?oid=' + vo.order_id)">订单详情
                    </el-button>
                  </td>
                </tr>
              </table>
            </div>
          </el-row>
        </div>
        <div v-show="list.data == ''" class="bg_write" style="
            border-bottom: 1px solid #ddd;
            height: 60px;
            line-height: 40px;
            color: #999;
          ">
          暂无数据
          <br />
        </div>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="发货" :visible.sync="dialogTableVisible">
      <el-form :model="form" class="mar_top" label-width="100px">
        <el-form-item label="订单号">
          <el-col :span="4">
            <el-input :disabled="true" placeholder v-model="form.oid" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="下单会员">
          <el-col :span="4">
            <el-input :disabled="true" placeholder v-model="form.uid_cn" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="金额">
          <el-col :span="4">
            <el-input :disabled="true" placeholder :value="$fnc.toFixedZ(form.money)" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="收货地址">
          <el-col :span="4">
            <el-input :disabled="true" placeholder :value="
                $fnc.deleteNumber(
                  form.mail_province +
                    form.mail_city +
                    form.mail_area +
                    form.mail_town
                ) + form.mail_address
              " style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="收货人">
          <el-col :span="4">
            <el-input :disabled="true" placeholder v-model="form.mail_name" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="联系电话">
          <el-col :span="4">
            <el-input :disabled="true" placeholder v-model="form.mail_tel" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="发货方式" v-if="isOpenKdn && isMailOpen">
          <el-col :span="20" class="tl">
            <el-radio v-model="form.mail_type" label="0">常规发货</el-radio>
            <el-radio v-model="form.mail_type" v-if="isOpenKdn && isMailOpen" label="1">快递鸟电子面单</el-radio>
          </el-col>
        </el-form-item>

        <el-form-item label="快递鸟面单号" v-if="form.mail_type == 1 && isOpenKdn && isMailOpen">
          <el-col :span="4">
            <el-input :disabled="true" placeholder v-model="form.kdn_order_code" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="物流单号">
          <el-col :span="4">
            <el-input v-if="form.mail_type == 1 && isOpenKdn && isMailOpen" :disabled="true" placeholder v-model="form.mail_oid" style="width: 400px"
                clearable></el-input>

            <el-input v-else placeholder v-model="form.mail_oid" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="物流公司" v-if="form.mail_type == 0">
          <el-col :span="8">
            <el-select v-model="form.mail_courier" placeholder="请选择" @change="mail_change">
              <el-option v-for="item in company" :key="item.id" clearable :label="item.title" :value="item"></el-option>
            </el-select>
            <!-- <el-input placeholder
                            :disabled="true"
                            v-model="form.mail_courier"
                            style="width:400px"
            clearable></el-input>-->
          </el-col>
        </el-form-item>

        <el-form-item label="发货时间">
          <el-col :span="4">
            <el-date-picker v-if="form.mail_type == 1" :disabled="true" v-model="form.mail_time" type="datetime" value-format="timestamp"
                placeholder="选择日期"></el-date-picker>
            <el-date-picker v-else v-model="form.mail_time" type="datetime" value-format="timestamp" placeholder="选择日期"></el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="管理员备注">
          <el-col :span="4">
            <el-input type="textarea" placeholder v-model="form.remark" style="width: 400px" clearable></el-input>
          </el-col>
        </el-form-item>

        <div class="mar_bottom_15">
          <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click.prevent="subForm()">确定</el-button>
        </div>
      </el-form>
    </el-dialog>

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

    <el-dialog :close-on-click-modal="false" title="物流详情" :lock-scroll="true" :visible.sync="mail_show" class="tl size_13" width="1000px">
      <div v-if="mail_form && mail_form.Traces" class="mail_box">
        <h1 style="padding: 20px 0">
          {{ mail_form.mail_courier }}
          【物流单号：{{ mail_form.LogisticCode }}】
          <el-tag type="danger" @click="copy_btn(mail_form.LogisticCode)" effect="dark">复制</el-tag>
        </h1>
        <el-timeline>
          <el-timeline-item v-for="(activity, index) in mail_form.Traces" :key="index" :timestamp="activity.AcceptTime">{{ activity.AcceptStation }}
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { mapState } from "vuex";
import { auctionorderSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data () {
    return {
      userSearchData: auctionorderSearchData,
      mail_form: {},
      mail_show: false,
      sel_mail: {},
      company: [],
      dialogTableVisible: false,
      dialogRewardVisible: false,
      dialogPrintVisible: false,
      show: false,
      myshow: false,
      loading: false,
      list: [],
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
        mail_courier: "",
        mail_courier_en: "",
      },
      moneylist: [],
      val: "",
      index: "",
      vo: "",
      searchAll: {
        status: this.$route.query.status,
        oid: this.$route.query.oid || "",
      },
      iskdlwnjk: false,
      payList: [],
      types_option: [],
      acIndex: "所有订单",
    };
  },

  methods: {
    export_danpin () {
      var params = {};
      params = this.searchAll;
      this.$fnc.postExcelFile(params, "/api/admin/export/order_product");
    },
    export_goods () {
      this.$fnc.postExcelFile({}, "/api/admin/export_order/order_goods");
    },
    getInfo (iddex) {
      this.acIndex = iddex;
      if (iddex == "所有订单") {
        this.searchAll.status = "";
      } else {
        this.searchAll.status = iddex;
      }
      this.getStatus(this.searchAll.status);
    },
    get_ordertype () {
      this.$api.getShops.get_orderoption({}).then((res) => {
        if (res.data.code == 200) {
          var arr = [];
          for (var i in res.data.result) {
            var obj = {};
            obj.index = i;
            obj.title = res.data.result[i];

            arr.push(obj);
          }
          this.$store.commit("setTypesOption", arr);
          // this.types_option = arr;
        }
      });
    },

    getPrintreceipt (vo) {
      // this.$router.push({ path: "/printorder", query: { id: vo.id } });
      this.$api.getShops.printer_ticket({ id: vo.id }).then((res) => {
        if (res.data.code == 200) {
          if (res.data.result) {
            this.$swal("打印成功！", "正在打印中", "success");
          } else {
            let routeData = this.$router.resolve({
              path: "/printreceipt",
              query: { id: vo.id },
            });
            window.open(routeData.href, "_blank");
          }
        } else {
          let routeData = this.$router.resolve({
            path: "/printreceipt",
            query: { id: vo.id },
          });
          window.open(routeData.href, "_blank");
        }
      });
    },
    copy_btn (str) {
      var oInput = document.createElement("input");
      oInput.value = str;
      document.body.appendChild(oInput);
      oInput.select();
      document.execCommand("Copy");
      oInput.className = "oInput";
      oInput.style.display = "none";
      this.$message({
        showClose: true,
        message: "复制成功",
        type: "success",
      });
    },
    open_mail (item) {
      this.mail_show = true;
      this.$api.getShops.get_mail({ id: item.id }).then((res) => {
        if (res.data.code == 200) {
          this.mail_form = res.data.result.mail;
          this.mail_form.mail_courier = res.data.result.mail_courier;
        }
      });
    },
    mail_change (value) {
      this.form.mail_courier = value.title;
      this.form.mail_courier_en = value.title_en;
    },
    comfirmPay (id) {
      var taht = this;
      this.$confirm("是否确认已经支付?", "确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          taht.$api.getShops.confirm_pay({ id }).then((res) => {
            if (res.data.code === 200) {
              taht.reload();
              taht.$message({
                type: "success",
                message: "确认成功!",
              });
            } else {
              console.log(res);
            }
          });
        })
        .catch(() => {
          taht.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    copy_tjm ($event) {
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
    went_user (tid) {
      let routeData = this.$router.resolve({
        path: "/index/user/user_info",
        query: { id: tid },
      });
      window.open(routeData.href, "_blank");
    },
    getOrderSearch (obj) {
      this.searchAll = obj;

      this.getNewsAll(obj);
    },
    getStatus (sta) {
      this.searchAll.status = sta;
      // var path = this.$route.path + "?page=" + 1;
      // if (this.$route.query.action) {
      //   path = path + "&action" + this.$route.query.action;
      // }
      // this.$router.push(path);
      this.getNewsAll({ status: sta });
    },
    check_kdn () {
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
    imgError (item) {
      if (!item) {
        return require("./../../../../src/assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0 || item.indexOf("api") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    toSupplierDetila (id) {
      let routeData = this.$router.resolve({
        path: "/index/user/user_info",
        query: { id: id },
      });
      window.open(routeData.href, "_blank");
    },
    getOrderInfo (vo) {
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

    getPrintInfo (vo) {
      // this.$router.push({ path: "/printorder", query: { id: vo.id } });
      let routeData = this.$router.resolve({
        path: "/printorder",
        query: { id: vo.id },
      });
      window.open(routeData.href, "_blank");
    },
    getPrintTemplate (vo) {
      let routeData = this.$router.resolve({
        path: "/printtemplate",
        query: { id: vo.id },
      });
      window.open(routeData.href, "_blank");
    },
    getNewsAll (data) {
      this.loading = true;
      data = data || {};
      var params = {};
      var sid = this.$route.query.sid || "";
      params = data;
      params.sid = sid;
      if (this.$route.path.indexOf("supplierorder") >= 0) {
        params.is_supplier = 1;
      }
      params.types = 18;

      this.$api.getShops.getAuctionOrder(params).then((res) => {
        if (res.data.code == 200 && res.data.status == 1) {
          this.list = res.data.result;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }

        this.loading = false;
      });
    },
    handleSizeChange (val) {
      this.getNewsAll("", val);
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange (val) {
      var path = this.$route.path + "?page=" + val;
      if (this.$route.query.action) {
        path = path + "&action=" + this.$route.query.action;
      }
      this.$router.push(path);
    },
    handleSwitch (val, id) {
      //审核
      var params = {};
      params["id"] = id;
      val == true ? (params["is_check"] = 1) : (params["is_check"] = 0);
      this.$api.getUser.msgCheck(params).then((res) => {
        // this.getNewsAll();
      });
    },
    handleSelectionChange (val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    showEditDialog (index, vo) {
      var mail_courier = this.form.mail_courier;
      var mail_courier_en = this.form.mail_courier_en;
      this.index = index;
      this.form = vo;
      this.form.mail_time = this.$fnc.vuetime(vo.mail_time);

      if (!this.isMailOpen || !this.isOpenKdn) {
        this.form.mail_type = 0;
      }

      if (
        vo.mail_courier == "" ||
        vo.mail_courier == null ||
        vo.mail_courier == undefined
      ) {
        this.form.mail_courier = mail_courier;
        this.form.mail_courier_en = mail_courier_en;
      }
      this.dialogTableVisible = true;
      this.clickNum++;
    },
    showRewardDialog (index, oid) {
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
    reload (id) {
      var params = this.searchAll;
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
      this.currentPage = Number(this.$route.query.page) || 1;
    },
    subForm () {
      var data = {};
      data["id"] = this.form.id;

      data["mail_courier"] = this.form.mail_courier;
      data["mail_courier_en"] = this.form.mail_courier_en;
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
    getPage () {
      var params = this.searchAll;
      if (this.$route.query.action) {
        params.types = this.$route.query.action;
      }
      params.page = this.$route.query.page || 1;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
      this.currentPage = Number(this.$route.query.page) || 1;
    },
    setReserve (index, vo) {
      var data = {};
      data["id"] = vo.id;
      this.$api.getUser.orderServeSave(data).then((res) => {
        if (res.data.status == 1 && res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "开始服务成功" });
          this.getPage();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
  },
  created () {
    this.$store.dispatch("getMailOpen");
    this.get_ordertype();
    this.getNewsAll(this.searchAll);
    this.$api.getSupplier.get_mail_company({}).then((res) => {
      if (res.data.code == 200) {
        this.company = res.data.result;
        if (res.data.result != undefined && res.data.result.length > 0) {
          this.form.mail_courier = this.company[0].title;
          this.form.mail_courier_en = this.company[0].title_en;
        }
      }
    });
  },
  mounted () {
    var kdlwnjk =
      JSON.parse(localStorage.getItem("limit")).kdlwnjk &&
        JSON.parse(localStorage.getItem("limit")).kdlwnjk.is_open
        ? JSON.parse(localStorage.getItem("limit")).kdlwnjk.is_open
        : 0 || 0;
    kdlwnjk == 1 ? (this.iskdlwnjk = true) : (this.iskdlwnjk = false);
  },
  computed: {
    ...mapState({
      plugin: (state) => state.plugin,
      isMailOpen: (state) => state.isMailOpen,
    }),
    isOpenKdn () {
      if (this.plugin.kdlwnjk && this.plugin.kdlwnjk.is_open == 1) {
        return true;
      } else {
        return false;
      }
    },
    mailType () {
      return this.form.mail_type;
    },
    ifOpenqsps () {
      if (
        typeof this.plugin.qsps != undefined &&
        this.plugin.qsps &&
        this.plugin.qsps.is_open == "1"
      ) {
        console.log(111);
        return true;
      } else {
        console.log(222);
        return false;
      }
    },
    prodType () {
      if (this.$route.query.action == 4) {
        return [
          { iden: "所有订单", title: "所有订单" },
          { iden: "拼团成功", title: "拼团成功" },
          { iden: "拼团失败", title: "拼团失败" },
        ];
      } else {
        return [
          { iden: "所有订单", title: "所有订单" },
          { iden: "未支付", title: "待付款" },
          { iden: "配货中", title: "待发货" },
          { iden: "已发货", title: "待收货" },
          { iden: "用户自提", title: "用户自提" },
          { iden: "已完成", title: "交易完成" },
          { iden: "退货中", title: "退货中" },
          { iden: "待领单", title: "待领单", show: !this.ifOpenqsps },
          { iden: "配送中", title: "配送中", show: !this.ifOpenqsps },
        ];
      }
    },
  },
  watch: {
    $route () {
      this.getPage();
    },
    acIndex (val) {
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
.fixed-info {
  span {
    display: inline-block;
    width: 60px;
  }
}
.mail_box {
  width: 100%;
  height: 600px;
  overflow-y: scroll;
}
</style>
