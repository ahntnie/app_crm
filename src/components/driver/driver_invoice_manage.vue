<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange"
        @handleSizeChange="handleSizeChange" :isHaveExport="false" :isHaveAdd="false" @toAdd="add_data" :searchData="userSearchData"
        @sendUserSearch="receive_search">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="类型">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="is_check" size="small" class="tl money-group">
                <el-radio-button v-for="(item, i) in typeOption" :label="item.iden" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="loading" header-row-class-name="head_color" tooltip-effect="dark"
            style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column label="用户头像" min-width="70">
            <template slot-scope="scope">
              <div class="img_bor_tx">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="110">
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
          <el-table-column label="代理商信息" min-width="110">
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
          <el-table-column label="发票信息" min-width="100">
            <template slot-scope="scope">
              <el-tag :type="scope.row.status == 0 ? 'success' : 'danger'" effect="dark">
                {{ scope.row.status == 0 ? "申请中" : "已开票" }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="详细信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>单号：</span>
                  <span>{{scope.row.oid}}</span>
                </div>
                <div>
                  <span>发票抬头类型：</span>
                  <span>{{ scope.row.lookup_types == 0 ?'个人/非企业单位':'企业单位' }}</span>
                </div>
                <div>
                  <span>发票抬头：</span>
                  <span>{{ scope.row.lookup }}</span>
                </div>
                <div>
                  <span>发票金额：</span>
                  <span>{{ scope.row.money }}</span>
                </div>
                <div>
                  <span>发票内容：</span>
                  <span>{{ scope.row.warm_tips }}</span>
                </div>
                <div>
                  <span>纳税人识别号：</span>
                  <span>{{ scope.row.unit_tax }}</span>
                </div>
                <div>
                  <span>备注：</span>
                  <span>{{ scope.row.remark }}</span>
                </div>

              </div>
            </template>
          </el-table-column>
          <el-table-column label="发票图" min-width="160" v-if="is_check == 1">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.invoice " style="width:500px;" />
                <img slot="reference" :src="scope.row.invoice " :alt="scope.row.invoice " style="width:100px" />
              </el-popover>
            </template>
          </el-table-column>

          <el-table-column label="时间信息" min-width="160">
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
                <el-button :loading="$store.state.isLoading" size="mini" @click="editbtn(scope.row)" type="primary" v-if="is_check !=1">审核</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deletebtn(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" title="编辑" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="live_single" ref="form" label-width="140px">
        <el-form-item label="审核状态：">
          <el-col :span="12">
            <el-radio-group v-model="live_single.status">
              <el-radio label="0">申请中</el-radio>
              <el-radio label="1">已开票</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="上传发票图片：">
          <el-col :span="12">
            <el-input v-model="live_single.invoice" autocomplete="off" disabled="disabled" class="mar_bottom_5"></el-input>
            <uploadpic :piclink="live_single.invoice" :width="150" :height="150" :is_more="false" @send_pic="get_pic"></uploadpic>
          </el-col>
        </el-form-item>

        <el-form-item class="tc">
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
import { driverInvoiceManageSearchData } from "../../assets/js/searchData/searchData"; //引入搜索的数据

import xz_driverwork from "@/components/currency/xz_driverwork.vue";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import uploadpic from "@/components/page/pic/up_pic";
export default {
  data () {
    return {
      plad: "",
      company: [],
      is_check: 1,
      typeOption: [
        { iden: 1, title: "管理列表" },
        { iden: 0, title: "申请列表" }
      ],
      userSearchData: driverInvoiceManageSearchData,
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
    cityCascader,
    uploadpic
  },
  methods: {
    get_pic (pic) {
      this.$set(this.live_single, 'invoice', pic)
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
    mail_change (value) {
      this.live_single.mail_courier = value.title;
      this.live_single.mail_courier_en = value.title_en;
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
            this.$api.getDriver
              .del_driving_invoice_manage({ id: str })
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
          this.$api.getDriver
            .del_driving_invoice_manage({ id: id })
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
      if (this.is_edit == false) {
        params = item;
        params.show = 1;
        this.$api.getDriver.add_driving_invoice_manage(params).then(res => {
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
        this.$api.getDriver.edit_driving_invoice_manage(params).then(res => {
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
      this.selectedOptions = [
        this.live_single.mail_province,
        this.live_single.mail_city,
        this.live_single.mail_area,
        this.live_single.mail_town
      ];
      this.plad = this.selectedOptions.join("-");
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
      params.status = this.is_check;
      this.$api.getDriver.get_driving_invoice_manage(params).then(res => {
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
    this.$api.getSupplier.get_mail_company({}).then(res => {
      if (res.data.code == 200) {
        this.company = res.data.result;
        if (res.data.result != undefined && res.data.result.length > 0) {
          this.live_single.mail_courier = this.company[0].title;
          this.live_single.mail_courier_en = this.company[0].title_en;
        }
      }
    });
  },
  computed: {},
  watch: {
    is_check (val) {
      this.getNewsAll(this.searchAll);
    }
  }
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
