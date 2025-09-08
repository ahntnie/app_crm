<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize: pagesize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      :isShow="false"
      @toAdd="add_cate"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list"
          v-loading="loading"
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
          row-key="id"
          @selection-change="handleSelectionChange"
        >
          <el-table-column label="快递信息" min-width="80">
            <template slot-scope="scope">
              <div>
                <span>快递公司：</span>
                <small>{{ scope.row.mail_courier }}</small>
                <br />
                <span>快递公司编码：</span>
                <small>{{ scope.row.mail_courier_en }}</small>
                <br />
                <span>快递单号：</span>
                <small>{{ scope.row.mail_oid }}</small>
                <br />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="150">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="primary"
                @click="add_cate(scope.row)"
                >编辑</el-button
              >
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="success"
                @click="check_mail(scope.row)"
                >查看物流</el-button
              >
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="danger"
                @click="deleteNew(scope.row.id)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="edit_form.id ? '编辑' : '添加'"
      class="tl size_13"
      width="800px"
      :visible.sync="dialogaddVisible"
      :destroy-on-close="true"
    >
      <el-form
        :model="edit_form"
        ref="form"
        class="tl size_13"
        :label-width="formLabelWidth"
      >
        <el-form-item label="快递单号" label-width="150px">
          <el-col :span="12">
            <el-input
              type="text"
              :rows="6"
              clearable
              placeholder="请输入"
              v-model="edit_form.mail_oid"
              autocomplete="off"
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="物流公司" label-width="150px">
          <el-col :span="12">
            <el-select
              v-model="edit_form.mail_courier"
              placeholder="请选择"
              @change="mail_change"
              style="width: 100%"
            >
              <el-option
                v-for="item in company"
                :key="item.id"
                clearable
                :label="item.title"
                :value="item"
              ></el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label-width="150px">
          <el-button
            :loading="$store.state.isLoading"
            type="primary"
            @click="subInfo()"
            >确认</el-button
          >
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="物流详情"
      :lock-scroll="true"
      :visible.sync="mail_show"
      class="tl size_13"
      width="1000px"
    >
      <div v-if="mail_form && mail_form.Traces" class="mail_box">
        <h1 style="padding: 20px 0">
          {{ mail_form.mail_courier }}
          【物流单号：{{ mail_form.LogisticCode }}】
          <el-tag
            type="danger"
            @click="copy_btn(mail_form.LogisticCode)"
            effect="dark"
            >复制</el-tag
          >
        </h1>
        <el-timeline>
          <el-timeline-item
            v-for="(activity, index) in mail_form.Traces"
            :key="index"
            :timestamp="activity.AcceptTime"
            >{{ activity.AcceptStation }}
          </el-timeline-item>
        </el-timeline>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { userSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "cate",
  data() {
    return {
      loading: false,
      currentPage: 1, //初始页
      pagesize: 10, //    每页的数据
      formLabelWidth: "3.2rem",
      searchAll: {},
      userSearchData: userSearchData,
      editId: "", //判断是编辑还是新增
      multipleSelection: "", //多选删除
      effective_time: "", //时间
      JWD: "", //经纬度
      list: [],
      plad: "",
      selectedOptions: [],
      // 上面是必备的
      edit_form: {
        mail_oid: "",
        mail_courier: "",
        mail_courier_en: "",
      },
      dialogaddVisible: false,
      title: "",
      dialogaddVisibleFloor: false,
      parent_id: "",
      company: [],
      mail_courier: { title: "", title_cn: "" },
      mail_show: false,
      mail_form: {},
    };
  },
  components: {
    uploadpic,
    cityCascader,
  },
  created() {
    this.getNewsAll(this.searchAll);
    this.$api.getSupplier.get_mail_company({}).then((res) => {
      if (res.data.code == 200) {
        this.company = res.data.result;
      }
    });
  },
  methods: {
    check_mail(item) {
      this.mail_show = true;
      this.$api.getUser.kd_mail({ id: item.id }).then((res) => {
        if (res.data.code == 200) {
          this.mail_form = res.data.result.mail || {};
          this.mail_form.mail_courier = res.data.result.mail_courier;
        }
      });
    },
    mail_change(value) {
      if (value) {
        this.$set(this.mail_courier, "title", value.title);
        this.$set(this.mail_courier, "title_en", value.title_en);
        this.edit_form.mail_courier = value.title;
        this.edit_form.mail_courier_en = value.title_en;
      }
    },
    // 地址
    handleChange(value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.edit_form.province = value[i];
          if (i == 1) this.edit_form.city = value[i];
          if (i == 2) this.edit_form.area = value[i];
          if (i == 3) this.edit_form.town = value[i];
        }
      }
    },
    // 审核
    getIskeck(val, row) {
      var params = {};
      params.id = row.id;
      params.show = val;
      this.$api.getUser.edit_market_lists(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          this.getNewsAll(this.searchAll);
        } else {
          this.getNewsAll(this.searchAll);
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    //排序
    sorta(a, b) {
      return b - a;
    },
    sortNew(index, row) {
      var params = {};
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getShops.integral_cate_sort(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          this.getNewsAll(this.searchAll);
        } else {
          this.getNewsAll(this.searchAll);
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    //新增和编辑
    add_cate(val) {
      if (val) {
        this.edit_form = JSON.parse(JSON.stringify(val));
        this.mail_courier = {
          title: val.mail_courier || this.company[0].title,
          title_en: val.mail_courier_en || this.company[0].title_en,
        };
        var mail_courier = this.edit_form.mail_courier;
        var mail_courier_en = this.edit_form.mail_courier_en;
        if (
          val.mail_courier == "" ||
          val.mail_courier == null ||
          val.mail_courier == undefined
        ) {
          this.edit_form.mail_courier = mail_courier;
          this.edit_form.mail_courier_en = mail_courier_en;
        }
      } else {
        this.edit_form = {
          mail_courier: undefined,
          mail_courier_en: "",
        };
      }
      this.dialogaddVisible = true;
    },
    subInfo() {
      if (this.edit_form.id) {
        this.$api.getUser.edit_kd_lists(this.edit_form).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess("修改成功");
            this.dialogaddVisible = false;
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
            this.getNewsAll(this.searchAll);
          }
        });
      } else {
        this.edit_form.id = this.$route.query.id;
        this.$api.getUser.saveadd_kd_lists(this.edit_form).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess("添加成功");
            this.dialogaddVisible = false;
            this.getNewsAll(this.searchAll);
          } else {
            this.$fnc.alertError(res.data.result);
            this.getNewsAll(this.searchAll);
          }
        });
      }
    },

    getNewsAll(data) {
      this.loading = true;
      var params = {};
      data = data || {};
      params = data;
      params.id = this.$route.query.id;
      this.$api.getUser.get_kd_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
          this.loading = false;
        } else {
          this.$fnc.alertError(res.data.result);
          this.loading = false;
        }
      });
    },
    getSearch(obj) {
      this.searchAll = obj;
      this.getNewsAll(obj);
    },
    // 初始页currentPage、初始每页数据数pagesize和数据data
    handleSizeChange(size) {
      //每页下拉显示数据
      var params = this.searchAll;
      params.page = "1";
      params.page_size = size;
      this.getNewsAll(params);
      this.pageSize = size;
    },
    deleteNew(id) {
      //删除
      this.$swal({
        title: "您确定要删除这些信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.$api.getUser.del_kd_lists({ id: id }).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll(this.searchAll);
            } else {
              this.$swal("删除失败！", res.data.result, "error");
              this.getNewsAll(this.searchAll);
            }
          });
        }
      });
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      var params = this.searchAll;
      params.page = val;
      params.page_size = this.pageSize;
      this.getNewsAll(params);
    },
    handleSelectionChange(val) {
      //多选框赋值
      this.multipleSelection = val;
    },
    delSelection() {
      //删除
      this.$swal({
        title: "您确定要删除所选信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          var str = "";
          for (var i in this.multipleSelection) {
            str += this.multipleSelection[i].id + "@";
          }
          str = str.slice(0, -1);
          var data = { id_str: str };
          this.$api.getUser.del_kd_lists(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了所选信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", "出错啦！", "success");
            }
          });
        }
      });
    },
  },
};
</script>
<style scoped>
.vide0-con {
  background-color: transparent !important;
  border: none;
  box-shadow: none;
  width: 16rem;
}
.vide0-con .el-dialog__header {
  display: none;
}
.mail_box {
  width: 100%;
  height: 600px;
  overflow-y: scroll;
}
</style>
