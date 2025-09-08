<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isHaveAdd="false"
    >
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="审核状态">
            <el-row class="tl mar_bottom_15">
              <el-radio-group
                v-model="is_check"
                size="small"
                class="tl money-group"
                @change="reload"
              >
                <el-radio-button label=""> 全部 </el-radio-button>
                <el-radio-button label="0"> 待审核 </el-radio-button>
                <el-radio-button label="1"> 审核通过 </el-radio-button>
                <el-radio-button label="2"> 已签约 </el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          v-loading="loading"
          header-row-class-name="head_color"
          stripe
          tooltip-effect="dark"
          style="width: 99.9%"
        >
          <el-table-column label="客户信息" min-width="160">
            <template slot-scope="scope">
              <div class="fx" style="justify-content: flex-start">
                <div class="tc" style="margin-right: 20px">
                  <img
                    style="width: 50px; height: 50px"
                    :src="imgError(scope.row.avatar)"
                    class="user_img"
                  />
                </div>
                <div class="user_table">
                  <p>
                    <span>账号/手机号：</span>
                    <small>{{ scope.row.username || "---" }}</small>
                  </p>
                  <p>
                    <span>昵称：</span>
                    <small>{{ scope.row.nickname || "---" }}</small>
                  </p>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="员工信息" min-width="160">
            <template slot-scope="scope">
              <div class="fx" style="justify-content: flex-start">
                <div class="tc" style="margin-right: 20px">
                  <img
                    style="width: 50px; height: 50px"
                    :src="imgError(scope.row.s_avatar)"
                    class="user_img"
                  />
                </div>
                <div class="user_table">
                  <p>
                    <span>姓名：</span>
                    <small>{{ scope.row.s_name || "---" }}</small>
                  </p>
                  <p>
                    <span>账号/手机号：</span>
                    <small>{{ scope.row.s_username || "---" }}</small>
                  </p>
                  <p>
                    <span>昵称：</span>
                    <small>{{ scope.row.s_nickname || "---" }}</small>
                  </p>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="合同信息" min-width="140">
            <template slot-scope="scope">
              <div class="user_table">
                <p><span>客户姓名：</span>{{ scope.row.name }}</p>
                <p><span>公司名称：</span>{{ scope.row.company_name }}</p>
                <p><span>公司地址：</span>{{ scope.row.company_address }}</p>
                <p><span>公司电话：</span>{{ scope.row.company_tel }}</p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="合同信息" min-width="140">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>合同总金额：</span>{{ scope.row.money | keepTwoNum }}
                </p>
                <p><span>支付方式：</span>{{ scope.row.pay_types }}</p>
                <p><span>合同期限：</span>{{ scope.row.term }}</p>
                <p v-if="scope.row.phase_1 > 0">
                  <span>一期款：</span>{{ scope.row.phase_1 | keepTwoNum }}
                </p>
                <p v-if="scope.row.phase_2 > 0">
                  <span>二期款：</span>{{ scope.row.phase_2 | keepTwoNum }}
                </p>
                <p v-if="scope.row.phase_3 > 0">
                  <span>三期款：</span>{{ scope.row.phase_3 | keepTwoNum }}
                </p>
                <p v-if="scope.row.phase_4 > 0">
                  <span>四期款：</span>{{ scope.row.phase_4 | keepTwoNum }}
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="合同信息" min-width="160">
            <template slot-scope="scope">
              <div class="user_table">
                <p>
                  <span>订单号：</span>{{ scope.row.oid_cn || "----" }}
                  <span
                    v-if="scope.row.oid"
                    @click="
                      $router.push('/index/order?oid=' + scope.row.oid_cn)
                    "
                    style="color: #1c89d5"
                  >
                    查看
                  </span>
                </p>
                <p><span>合同备注：</span>{{ scope.row.remark || "----" }}</p>
                <p>
                  <span>签约时间：</span
                  >{{ scope.row.deal_time | getTimeFormat }}
                </p>
                <p>
                  <span>合同状态：</span>
                  {{
                    scope.row.is_check == 2
                      ? "已签约"
                      : scope.row.is_check == 1
                      ? "审核通过"
                      : "待审核"
                  }}
                </p>
                <p>
                  <span>审核时间：</span
                  >{{ scope.row.check_time | getTimeFormat }}
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editBtn(scope.row)"
                v-if="scope.row.is_check == 0"
              >
                审核
              </el-button>

              <el-button
                :loading="$store.state.isLoading"
                type="success"
                size="mini"
                @click="yulanBtn(scope.row)"
              >
                查看合同
              </el-button>

              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNews(scope.row.id)"
                type="danger"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="审核"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="600px"
    >
      <el-form label-width="120px">
        <el-form-item label="审核状态：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.is_check">
              <el-radio label="0">待审核</el-radio>
              <el-radio label="1">审核通过</el-radio>
              <el-radio label="2" disabled>已签约</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <div class="tc">
          <el-button
            :loading="$store.state.isLoading"
            size="small"
            type="primary"
            @click="addBtn"
          >
            确定
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="合同"
      class="tl size_13"
      width="820px"
      :visible.sync="show_yulan1"
    >
      <el-image
        v-for="(item, i) in textList"
        :key="i"
        :src="item"
        :preview-src-list="textList"
      >
      </el-image>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      title="合同"
      class="tl size_13"
      width="820px"
      :visible.sync="show_yulan2"
    >
      <yulan :textList="textList" :textId="textId" />
    </el-dialog>
  </div>
</template>

<script>
import yulan from "@/components/oa/yulan1.vue";
import { contractSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: contractSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      is_check: "",
      show_text: false,
      textList: [],
      textId: {},
      show_yulan1: false,
      show_yulan2: false,
    };
  },
  components: { yulan },
  created() {
    this.getNewsAll();
  },
  methods: {
    yulanBtn(val) {
      if (val.is_check == 2 && val.piclink) {
        this.textList = JSON.parse(val.piclink);
        this.show_yulan1 = true;
      } else {
        this.textId = val;
        this.$api.getStation
          .contract_proper_lists_all({ id: val.contract_id, is_all: 1 })
          .then((res) => {
            if (res.data.code == 200) {
              this.textId.collection_cn = res.data.result.collection || [];
              this.textId.custom = res.data.result.custom || [];
              this.textId.template = res.data.result.template || {};
              this.textList = res.data.result.proper || [];
              this.show_yulan2 = true;
            } else {
              this.$fnc.alertError(res.data.result);
            }
          });
      }
    },
    imgError(item) {
      if (!item) {
        return require("@/assets/img/default_head.png");
      }
      if (item.indexOf("http") >= 0) {
        return item;
      } else {
        return "/api/" + item;
      }
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      this.$api.getStation.contract_saveedit(params).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "操作成功" });
          this.getNewsAll(this.searchAll);
          this.show_edit = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    deleteNews(id) {
      this.$swal({
        title: "您确定要删除这条信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var data = { id };
          this.$api.getStation.contract_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    editBtn(item) {
      this.editInfo = {
        id: item.id,
        is_check: item.is_check,
      };
      this.show_edit = true;
    },
    reload() {
      this.getNewsAll(this.searchAll);
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    handleSizeChange(val) {
      var params = this.searchAll;
      params.page = "";
      params.page_size = val;
      this.getNewsAll(params);
      this.pageSize = val;
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      params.is_check = this.is_check;
      this.$api.getStation.contract_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
  },
};
</script>

<style>
</style>