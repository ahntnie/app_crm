<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: dataList.all_num }" :isHaveAdd="false" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="true" exportUrl="/api/admin/recharge_code/export" @toAdd="openAdd">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="使用状态">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="isCheck" size="small" class="tl money-group" @change="checkChange">
                <el-radio-button v-for="(item, i) in checkOption" :label="item.iden" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table ref="multipleTable" :data="dataList.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">
          <!-- @selection-change="handleSelectionChange" -->
          <!-- <el-table-column type="selection" class="tc" width="35"></el-table-column> -->

          <el-table-column label="用户信息" min-width="180">
            <template slot-scope="scope">
              <div style="display: flex; justify-content: flex-start; align-items: center;">
                <div class="img_bor_tx" style="margin-right:10px">
                  <img :src="$fnc.getImgUrl(scope.row.avatar)" alt />
                </div>
                <div class="tab_div">
                  <div>
                    <span>用户昵称：</span>
                    <span>{{ scope.row.nickname || "----" }}</span>
                  </div>
                  <div>
                    <span>会员账号：</span>
                    <span>{{ scope.row.username || "---" }}</span>
                  </div>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="礼品卡" min-width="120">
            <template slot-scope="scope">
              <el-image style="width: 100px; height: auto" :src="scope.row.piclink" :preview-src-list="[scope.row.piclink]">
              </el-image>
            </template>
          </el-table-column>
          <el-table-column label="礼品卡" min-width="150">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>礼品卡标题：</span>
                  <span>{{ scope.row.title }}</span>
                </div>
                <div>
                  <span>面值：</span>
                  <span>{{ Number(scope.row.money) }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="订单信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>购买订单号：</span>
                  <span>{{ scope.row.ly_oid }}</span>
                </div>
                <div>
                  <span>卡号：</span>
                  <span>{{scope.row.oid}}</span>
                </div>
              </div>
            </template>
          </el-table-column>


          <el-table-column label="使用状态" min-width="80">
            <template slot-scope="scope">
              <el-tag v-if="scope.row.status == 1" type="success" effect="dark">已使用</el-tag>
              <el-tag v-else type="warning" effect="dark">未使用</el-tag>
            </template>
          </el-table-column>
          <!-- <el-table-column label="激活" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="switchEdit($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column> -->
          <el-table-column label="时间信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>添加时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div v-if="scope.row.exchange_time > 0">
                  <span>使用时间：</span>
                  <span>{{ scope.row.exchange_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <!-- <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openCheck(scope.row)" type="primary">审核</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column> -->
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <!-- <el-button :loading="$store.state.isLoading" size="mini" :disabled="multipleSelection && multipleSelection.length > 0 ? false : true" @click="moreDelete" type="primary">批量删除</el-button> -->
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogFormVisible">
      <el-form :model="editForm" ref="form" label-width="120px">
        <el-form-item label="选择用户：">
          <el-col :span="15">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="editForm.username" autocomplete="off"></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button :loading="$store.state.isLoading" type="primary" @click="selectOpen('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="评论内容：">
          <el-col :span="20">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="editForm.content" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <!-- <el-form-item label="选择器：">
          <el-col :span="20">
            <el-select v-model="editForm.cid" filterable>
              <el-option v-for="(item,i) in $store.state.supplierCate" :key="i" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </el-col>
        </el-form-item> -->
        <!-- <el-form-item label="单选：">
          <el-col :span="20">
            <el-radio-group v-model="editForm.types">
              <el-radio :label="item.id" v-for="(item,i) in $store.state.supplierCate" :key="i" style="margin-right:20px">{{item.title}}</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item> -->
        <el-form-item label="图片" prop="piclink">
          <el-col :span="20">
            <el-input v-model="editForm.piclink" disabled></el-input>
            <uploadpic :piclink="editForm.piclink" :width="300" :height="175" :real_width="140" :real_height="90" :is_more="false" @send_pic="piclinkSuccess"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" title="审核" class="tl size_13" width="800px" :visible.sync="checkVisible">
      <el-form :model="checkForm" ref="form" label-width="120px">
        <el-form-item label="审核：">
          <el-col :span="20">
            <el-radio-group v-model="checkForm.is_check">
              <el-radio label="0">未审核</el-radio>
              <el-radio label="1">已审核</el-radio>
              <el-radio label="2">驳回</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="备注：">
          <el-col :span="20">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="checkForm.remark" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveCheck">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="selectVisible" :isAll="false" showType="list" @sendShop="selectInfo" @isshow="selectShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { giftRecordSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      checkForm: {},
      checkVisible: false,
      isCheck: "",
      checkOption: [
        { iden: "", title: "全部" },
        { iden: 0, title: "未使用" },
        { iden: 1, title: "已使用" },
      ],

      queryObj: {},
      searchDataInfo: giftRecordSearchData,
      selectVisible: false,
      isEdit: false,
      dialogFormVisible: false,
      editForm: {
        piclink: "",
      },
      tableLoading: false,
      dataList: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      multipleSelection: [],
    };
  },
  components: {
    // xzuser,
    uploadpic,
  },
  methods: {
    checkChange(val) {
      this.currentPage = 1;
      this.getDataList();
    },
    selectShow(val) {
      this.selectVisible = val;
    },
    selectInfo(info) {
      this.editForm.username = info.username;
      this.editForm.uid = info.id;
    },
    selectOpen() {
      this.selectVisible = true;
    },

    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    moreDelete() {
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
          cancelButtonText: "容我三思",
        }).then((willDelete) => {
          if (willDelete.value) {
            this.$api.getShops.delGiftRecord({ id_str: str }).then((res) => {
              if (res.data.code == 200) {
                this.$message.success("删除成功！");
                this.getDataList();
              } else {
                this.$swal("删除失败！", res.data.result, "error");
              }
            });
          }
        });
      }
    },
    openDelete(id) {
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
          this.$api.getShops.delGiftRecord({ id_str: id }).then((res) => {
            if (res.data.code == 200) {
              this.$message.success("删除成功！");
              this.getDataList();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    saveCheck() {
      var params = {};
      params = JSON.parse(JSON.stringify(this.checkForm));
      this.$api.getShops.editGiftRecord(params).then((res) => {
        if (res.data.code == 200) {
          this.checkVisible = false;
          this.getDataList();
          this.$message.success("审核成功！");
        } else {
          this.$swal("审核失败！", res.data.result, "error");
        }
      });
    },
    openCheck(item) {
      this.checkForm = JSON.parse(JSON.stringify(item));
      this.checkVisible = true;
    },
    openAdd() {
      this.editForm = {};
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    openEdit(item) {
      this.isEdit = true;
      let info = JSON.parse(JSON.stringify(item));
      this.editForm = info;
      this.dialogFormVisible = true;
    },
    piclinkSuccess(pic) {
      this.editForm.piclink = pic;
    },

    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getDataList();
    },
    switchEdit(val, item) {
      var params = item;
      params.show = val;
      this.$api.getShops.editGiftRecord(params).then((res) => {
        if (res.data.code != 200) {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getDataList();
        }
      });
    },

    sorta(a, b) {
      return b - a;
    },
    sortEdit(index, item) {
      var params = item;
      params.sort = item.sort;
      this.$api.getShops.editGiftRecord(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getDataList();
        }
      });
    },
    saveEdit() {
      var params = {};
      params = JSON.parse(JSON.stringify(this.editForm));
      if (this.isEdit == false) {
        this.$api.getShops.addGiftRecord(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.currentPage = 1;
            this.getDataList();

            this.$message.success("添加成功！");
          } else {
            this.$swal("添加失败！", res.data.result, "error");
          }
        });
      } else {
        this.$api.getShops.editGiftRecord(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.getDataList();
            this.$message.success("编辑成功！");
          } else {
            this.$swal("编辑失败！", res.data.result, "error");
          }
        });
      }
    },
    getDataList() {
      this.tableLoading = true;
      var params = {};
      params = JSON.parse(JSON.stringify(this.searchAll));
      params.page = this.currentPage || 1;
      params.page_size = this.pageSize || "";
      for (var i in params) {
        if (!params[i]) {
          params[i] = "";
        }
      }
      var query = JSON.parse(JSON.stringify(this.queryObj || {}));
      var obj = Object.assign(query, params);
      obj.is_check = this.isCheck;
      this.$api.getShops.getGiftRecord(obj).then((res) => {
        if (res.data.code == 200) {
          this.dataList = res.data.result;
        }else{
          this.$message.error(res.data.result)
        }
        setTimeout(() => {
          this.tableLoading = false;
        }, 200);
      });
    },
    handleSizeChange(val) {
      this.currentPage = 1;
      this.pageSize = val;
      this.getDataList();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getDataList();
    },
  },
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = Number(this.$route.query.page);
        delete this.queryObj.page;
      }
      if (this.$route.query.is_check) {
        this.isCheck = this.$route.query.is_check;
        delete this.queryObj.is_check;
      }
    }
    this.getDataList();
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
