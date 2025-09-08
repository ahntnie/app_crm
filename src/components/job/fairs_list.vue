<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:searchBottom>
        <el-form class="search_prod search_prod1" label-width="94px">
          <el-form-item label="招聘会类别">
            <el-row class="tl mar_bottom_15">
              <el-radio-group v-model="cate_id" size="small" class="tl money-group" @change="checkChange">
                <el-radio-button label="">全部</el-radio-button>
                <el-radio-button v-for="(item, i) in fairsCateList" :label="item.id" :key="i">{{ item.title }}</el-radio-button>
              </el-radio-group>
            </el-row>
          </el-form-item>
        </el-form>
      </template>
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%">

          <el-table-column prop="picture" min-width="160" label="图片">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.piclink" style="width: 500px" />
                <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 100px" />
              </el-popover>

            </template>
          </el-table-column>
          <el-table-column label="招聘会信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>标题：</span>
                  <span>{{ scope.row.title || "----" }}</span>
                </div>
                <div>
                  <span>分类：</span>
                  <span>{{ scope.row.cate_cn || "----" }}</span>
                </div>
                <div>
                  <span>主办方：</span>
                  <span>{{ scope.row.organizer || "---" }}</span>
                </div>
                <div>
                  <span>开始时间：</span>
                  <span>{{ scope.row.start_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>结束时间：</span>
                  <span>{{ scope.row.end_time | getTimeFormat }}</span>
                </div>

              </div>
            </template>
          </el-table-column>
          <el-table-column label="招聘会信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>地区：</span>
                  <span>{{ `${scope.row.province || ''}${scope.row.city || ''}${scope.row.area || ''}${scope.row.town || ''}` || "----" }}</span>
                </div>
                <div>
                  <span>地址：</span>
                  <span>{{ scope.row.add || "---" }}</span>
                </div>
                <div>
                  <span>经纬度：</span>
                  <span> {{ scope.row.latitude + "," + scope.row.longitude }}</span>
                </div>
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
          <el-table-column label="招聘会信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">

                <div>
                  <span>线下报名企业：</span>
                  <span>{{ scope.row.xxbmqy || "----" }}</span>
                </div>
                <div>
                  <span>企业数量：</span>
                  <span>{{ scope.row.number_qy || "----" }}</span>
                </div>
                <div>
                  <span>职位数量：</span>
                  <span>{{ scope.row.number_zw || "----" }}</span>
                </div>
                <div>
                  <span>岗位数量：</span>
                  <span>{{ scope.row.number_gw || "---" }}</span>
                </div>
                <div>
                  <span>参会人员：</span>
                  <span>{{ scope.row.number_user || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="是否推荐" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.is_top" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank">
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" @click="showEntryDetail(scope.row)" type="primary">查看报名列表</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <!-- <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a> -->
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" custom-class="fairs_edit_dialog"   :fullscreen="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="1200px" :visible.sync="dialogFormVisible" :append-to-body	="false">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="标题：" prop="title">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.title" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="图片" prop="piclink">
          <el-col :span="12">
            <el-input v-model="edit_data.piclink" disabled></el-input>
            <uploadpic :piclink="edit_data.piclink" :width="130" :height="172" :real_width="130" :real_height="172" :is_more="false" @send_pic="onSuccess"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="主办方：" prop="organizer">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.organizer" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="分类：" prop="cate_id">
          <el-col :span="16">
            <el-select v-model="edit_data.cate_id" placeholder="请选择" style="width: 100%">
              <el-option v-for="(item,i) in fairsCateList" :key="i" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="线上企业数量：" prop="number_qy">
          <el-col :span="16">
            <el-input placeholder v-Int v-model="edit_data.number_qy" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="线下报名企业：" prop="xxbmqy">
          <el-col :span="16">
            <el-input placeholder v-Int v-model="edit_data.xxbmqy" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="可投职位数量：" prop="number_zw">
          <el-col :span="16">
            <el-input placeholder v-Int v-model="edit_data.number_zw" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="可投岗位数量：" prop="number_gw">
          <el-col :span="16">
            <el-input placeholder v-Int v-model="edit_data.number_gw" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="参会人员：" prop="number_user">
          <el-col :span="16">
            <el-input placeholder v-Int v-model="edit_data.number_user" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="活动时间段：">
          <el-col :span="16">
            <el-date-picker style="width: 100%" v-model="createTime" type="datetimerange" align="right" unlink-panels value-format="timestamp" range-separator="-" clearable start-placeholder="开始时间" end-placeholder="结束时间">
            </el-date-picker>
          </el-col>
        </el-form-item>

        <el-form-item label="所在地区：">
          <el-col :span="16">
            <city-cascader size="large" :placeholder="`${edit_data.province || ''}${edit_data.city || ''}${edit_data.area || ''}${edit_data.town || ''}`" :level="3" @change="handleChange" />
          </el-col>
        </el-form-item>
        <el-form-item label="所在地址：" prop="add">
          <el-col :span="16">
            <el-input placeholder v-model="edit_data.add" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="经纬度：">
          <el-col :span="16">
            <el-input placeholder="请输入" v-model="czJWD" clearable>
              <template slot="append">
                <a target="_blank" :href="'https://lbs.qq.com/tool/getpoint/index.html'">
                  <el-button :loading="$store.state.isLoading" size="mini">查看经纬度</el-button>
                </a>
              </template>
            </el-input>
          </el-col>
        </el-form-item>

        <el-col :span="24" class="content_edit pd_20" style="padding-top:20px;">
          <div id="diy-phone" style="margin-top:0">
            <div class="diy-phone-header">
              <i class="diy-phone-receiver"></i>
              <div class="diy-phone-title j-pagetitle"></div>
            </div>
            <div class="diy-phone-contain" id="j-materialPrev">
              <div class="materialPrePanel mgt20">
                <p>详情：</p>
                <div>
                  <!-- <dt> -->
                  <div class="single-summary" v-html="edit_data.info"></div>

                </div>
              </div>
            </div>
            <i class="diy-phone-footer"></i>
          </div>
          <div class="relative f_l floatBox-width" style="margin-left: 25px;position: relative;width:60%">

            <div class="black" style="display:flex;">
              <div class="ueditor">
                <ue v-model="edit_data.info" v-loading="ueLoading" v-if="dialogFormVisible" :value="edit_data.info" style="width:375px" upload-url="/api/common/upload/index/" fileName="file" />
                <div class="blank"></div>
              </div>

            </div>

          </div>

        </el-col>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <dialogFairsEntry ref="dialogFairsEntry" :HeadShow="false"></dialogFairsEntry>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
import ue from "@/components/currency/Ue/ue.vue";
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { fairsListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import dialogFairsEntry from "@/components/job/components/dialog_fairs_entry";
export default {
  data() {
    return {
      czJWD: "",
      createTime: [],
      ueLoading: true,
      fairsCateList: [],
      cate_id: "",

      searchDataInfo: fairsListSearchData,
      current: "",
      shows: false,
      isEdit: false,
      dialogFormVisible: false,
      edit_data: {
        piclink: "",
      },
      tableLoading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      searchAll: {},
      multipleSelection: [],
    };
  },
  components: {
    uploadpic,
    ue,
    cityCascader,
    dialogFairsEntry,
  },
  methods: {
    showEntryDetail(item) {
      this.$refs.dialogFairsEntry.init(item.id);
    },
    handleChange(value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.edit_data.province = value[i];
          if (i == 1) this.edit_data.city = value[i];
          if (i == 2) this.edit_data.area = value[i];
          if (i == 3) this.edit_data.town = value[i];
        }
      }
    },
    checkChange(val) {
      this.currentPage = 1;
      this.getNewsAll();
    },
    getShow(val) {
      this.shows = val;
    },
    getSend(info) {
      this.edit_data.username = info.username;
      this.edit_data.uid = info.id;
    },
    xzshop() {
      this.shows = true;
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
            this.$api.getJob.del_fairs_list({ id_str: str }).then((res) => {
              if (res.data.code == 200) {
                this.$swal("删除成功！", res.data.result, "success");
                this.getNewsAll();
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
          this.$api.getJob.del_fairs_list({ id: id }).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", res.data.result, "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },

    openAdd() {
      this.edit_data = {
        piclink: "",
      };
      this.isEdit = false;
      this.czJWD = "";
      this.createTime = [];
      this.ueLoading = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;
      this.edit_data = JSON.parse(JSON.stringify(item));
      this.czJWD = this.edit_data.latitude + "," + this.edit_data.longitude;

      this.createTime = [
        this.edit_data.start_time * 1000,
        this.edit_data.end_time * 1000,
      ];
      this.dialogFormVisible = true;
      this.ueLoading = false;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.is_top = val;
      this.$api.getJob.edit_fairs_list(params).then((res) => {
        if (res.data.code != 200) {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
    },

    sorta(a, b) {
      return b - a;
    },
    sortNew(index, item) {
      var params = item;
      params.sort = item.sort;
      this.$api.getJob.edit_fairs_list(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$swal("编辑失败！", res.data.result, "error");
          this.getNewsAll();
        }
      });
    },
    saveEdit(item) {
      var params = {};
      params = JSON.parse(JSON.stringify(item));
      if (this.czJWD) {
        var jwd_ar = this.czJWD.split(",");
        params.longitude = jwd_ar[1]; //经度
        params.latitude = jwd_ar[0]; //纬度
      }
      if (this.isEdit == false) {
        this.$api.getJob.add_fairs_list(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.currentPage = 1;
            this.getNewsAll();
            this.$swal("添加成功！", res.data.result, "success");
          } else {
            this.$swal("添加失败！", res.data.result, "error");
          }
        });
      } else {
        this.$api.getJob.edit_fairs_list(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.getNewsAll();
            this.$swal("编辑成功！", res.data.result, "success");
          } else {
            this.$swal("编辑失败！", res.data.result, "error");
          }
        });
      }
    },
    getNewsAll() {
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
      obj.cate_id = this.cate_id;
      this.$api.getJob.get_fairs_list(obj).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        setTimeout(() => {
          this.tableLoading = false;
        }, 200);
      });
    },
    handleSizeChange(val) {
      this.currentPage = 1;
      this.pageSize = val;
      this.getNewsAll();
    },
    handleCurrentChange(val) {
      this.currentPage = val;
      this.getNewsAll();
    },
  },
  created() {
    if (this.$route.query) {
      this.queryObj = this.$route.query;
      if (this.$route.query.page) {
        this.currentPage = this.$route.query.page;
        delete this.queryObj.page;
      }
      if (this.$route.query.cate_id) {
        this.cate_id = this.$route.query.cate_id;
        delete this.queryObj.cate_id;
      }
    }
    this.$api.getJob.get_fairs_cate({ page_size: 999 }).then((res) => {
      if (res.data.code == 200) {
        this.fairsCateList = res.data.result.data;
      }
    });
    this.getNewsAll();
  },
  computed: {},
  watch: {
    createTime(val) {
      if (val != null) {
        this.edit_data.start_time = this.$fnc.phptime(val[0]);
        this.edit_data.end_time = this.$fnc.phptime(val[1]);
      } else {
        this.edit_data.start_time = "";
        this.edit_data.end_time = "";
      }
    },
  },
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
.fairs_edit_dialog{
z-index: 1 !important;
}
</style>
