<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize: pagesize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch" :searchData="userSearchData" :isHaveExport="false" @toAdd="add_cate">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" v-loading="loading" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" row-key="id" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80" width="80">
            <template slot-scope="scope">
              <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" size="small"></el-input>
            </template>
          </el-table-column>

          <el-table-column prop="picture" header-align="center" align="center" width="160px" label="封面图">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.piclink" style="width: 500px" />
                <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="抽奖信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>标题：</span>
                  <span>{{ scope.row.title || "----" }}</span>
                </div>
                <div>
                  <span>副标题：</span>
                  <span>{{ scope.row.title_sub || "---" }}</span>
                </div>
                <div>
                  <span>添加时间：</span>
                  <span>{{scope.row.created_time | getTimeFormat}}</span>
                </div>
                <div>
                  <span>更新时间：</span>
                  <span>{{scope.row.update_time | getTimeFormat}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="抽奖信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">

                <div>
                  <span>金额：</span>
                  <span>{{ scope.row.money | keepTwoNum }}</span>
                </div>
                <div>
                  <span>总权重：</span>
                  <span>{{ scope.row.weight | keepTwoNum }}</span>
                </div>
                <div>
                  <span>参与数量：</span>
                  <span>{{ scope.row.number | keepTwoNum }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="是否显示" min-width="100" show-overflow-tooltip>
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#13ce66" inactive-color="#ffffff" active-text="显示" inactive-text="不显示" active-value="1" @change="getIskeck($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="220">
            <template slot-scope="scope">
              <el-button :loading="$store.state.isLoading" size="mini" type="primary" @click="add_cate(scope.row)">编辑</el-button>
              <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="check_cate1(scope.row)">奖品设置</el-button>
              <el-button :loading="$store.state.isLoading" size="mini" type="warning" @click="check_cate2(scope.row)">用户抽奖记录</el-button>
              <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deleteNew(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" custom-class="lottery_list_edit_dialog" :title="edit_form.id ? '编辑' : '添加'" class="tl size_13" width="1200px" :visible.sync="dialogaddVisible" :destroy-on-close="true">
      <el-form :model="edit_form" ref="form" class="tl size_13" :label-width="formLabelWidth">
        <el-form-item label="标题：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="副标题：">
          <el-col :span="12">
            <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="edit_form.title_sub" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="封面图：" prop="piclink">
          <el-col :span="12">
            <el-input v-model="edit_form.piclink" disabled></el-input>
            <uploadpic :piclink="edit_form.piclink" :width="300" :height="175" :real_width="140" :real_height="90" :is_more="false" @send_pic="onSuccess"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="金额：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.money" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="总权重：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.weight" autocomplete="off"></el-input>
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
                  <div class="single-summary" v-html="edit_form.content"></div>

                </div>
              </div>
            </div>
            <i class="diy-phone-footer"></i>
          </div>
          <div class="relative f_l floatBox-width" style="margin-left: 25px;position: relative;width:60%">

            <div class="black" style="display:flex;">
              <div class="ueditor">
                <ue v-model="edit_form.content" v-loading="ueLoading" v-if="dialogaddVisible" :value="edit_form.content" style="width:375px" upload-url="/api/common/upload/index/" fileName="file" />
                <div class="blank"></div>
              </div>

            </div>

          </div>

        </el-col>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="subInfo()">确认</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
import ue from "@/components/currency/Ue/ue.vue";
import uploadvideo from "@/components/currency/uploadvideo";
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { NineLotteryListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "cate",
  data() {
    return {
      ueLoading: true,
      dialogvideoVisible: false,
      showVideo: false,
      itemForm: {},
      loading: false,
      currentPage: 1, //初始页
      pagesize: 10, //    每页的数据
      formLabelWidth: "120px",
      searchAll: {},
      userSearchData: NineLotteryListSearchData,
      editId: "", //判断是编辑还是新增
      multipleSelection: "", //多选删除
      effective_time: "", //时间
      JWD: "", //经纬度
      list: [],
      plad: "",
      selectedOptions: [],
      // 上面是必备的
      edit_form: {
        title: "",
      },
      dialogaddVisible: false,
      title: "",
      dialogaddVisibleFloor: false,
      parent_id: "",
    };
  },
  components: {
    ue,
    uploadpic,
    cityCascader,
    uploadvideo,
  },
  created() {
    this.getNewsAll(this.searchAll);
  },
  methods: {
    check_cate1(item) {
      //编辑
      this.$store.commit("setbreadcrumbs", []);
      this.$store.commit("addbreadcrumbs", {
        title: "奖品设置",
        url: "/index/lottery/nine_lottery_reward?id=" + item.id,
      });
      this.$router.push("/index/lottery/nine_lottery_reward?id=" + item.id);
    },
    check_cate2(item) {
      //编辑
      this.$store.commit("setbreadcrumbs", []);
      this.$store.commit("addbreadcrumbs", {
        title: "用户抽奖记录",
        url: "/index/lottery/nine_lottery_order?id=" + item.id,
      });
      this.$router.push("/index/lottery/nine_lottery_order?id=" + item.id);
    },
  
    uploadVideo(id, video) {
      this.dialogvideoVisible = true;
      this.edit_form.id = id;
      this.edit_form.video = video || "";
    },
    playVideo(item) {
      console.log(item);
      if (!item || item.video == "") {
        return;
      }
      this.itemForm = item;
      this.showVideo = true;
    },
    close_video_now() {
      document.getElementById("video").pause();
    },
    rev_send_url(val) {
      this.edit_form.video = val.video_url || "";
      // this.$set(this.edit_form,"piclink",val.video_pic)
      this.edit_form.vid = val.video_id || "";
      this.dialogvideoVisible = false;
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
      params = row;
      params.id = row.id;
      params.show = val;
      this.$api.getLottery.saveedit_nine_lottery_lists(params).then((res) => {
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
      params = row;
      params.id = row.id;
      params.sort = row.sort;
      this.$api.getLottery.saveedit_nine_lottery_lists(params).then((res) => {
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
        this.selectedOptions = [
          this.edit_form.province,
          this.edit_form.city,
          this.edit_form.area,
          this.edit_form.town,
        ];
        this.plad = this.selectedOptions.join("-");
        this.JWD = this.edit_form.latitude + "," + this.edit_form.longitude;
        this.edit_form.money = this.$fnc.toFixedZ(this.edit_form.money);
      } else {
        this.edit_form = {
          content:""
        };
        this.JWD = "";
        this.plad = "";
      }
      this.dialogaddVisible = true;
      this.ueLoading = false;
    },
    subInfo() {
      var JWD = this.JWD;
      var jwd_ar = JWD.split(",");
      this.edit_form.times = this.$fnc.phptime(this.edit_form.times);
      if (this.edit_form.types == 1) {
        this.edit_form.video = "";
        // this.edit_form.piclink = "";
      }
      if (this.edit_form.id) {
        this.$api.getLottery
          .saveedit_nine_lottery_lists(this.edit_form)
          .then((res) => {
            if (res.data.code == 200) {
              this.$fnc.alertSuccess("修改成功");
              this.dialogaddVisible = false;
              this.searchAll.page = this.currentPage;
              this.getNewsAll(this.searchAll);
            } else {
              this.$fnc.alertError(res.data.result);
              this.getNewsAll(this.searchAll);
            }
          });
      } else {
        this.edit_form.longitude = jwd_ar[1]; //经度
        this.edit_form.latitude = jwd_ar[0]; //纬度
        this.$api.getLottery
          .saveadd_nine_lottery_lists(this.edit_form)
          .then((res) => {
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
      data.page = data.page || 1;
      data.page_size = data.page_size || 10;
      params = data;
      this.$api.getLottery.get_nine_lottery_lists(params).then((res) => {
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
          this.$api.getLottery
            .del_nine_lottery_lists({ id: id })
            .then((res) => {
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
          var data = { id: str };
          this.$api.getLottery.del_nine_lottery_lists(data).then((res) => {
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
    onSuccess(pic) {
      // 图片
      this.$set(this.edit_form, "piclink", pic);
    },
  },
};
</script>
<style scoped>
.vide0-con {
  background-color: transparent !important;
  border: none;
  box-shadow: none;
  width: 600px;
}
.vide0-con .el-dialog__header {
  display: none;
}
.lottery_list_edit_dialog {
  z-index: 1 !important;
}
</style>
