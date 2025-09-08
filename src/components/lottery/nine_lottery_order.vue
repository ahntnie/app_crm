<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize: pagesize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch" :searchData="userSearchData" :isHaveExport="false" :isHaveAdd="false" @toAdd="add_cate">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" v-loading="loading" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" row-key="id" @selection-change="handleSelectionChange">
          <el-table-column label="用户头像" align="center" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <img :src="$fnc.getImgUrl(scope.row.avatar)" style="width: 80px; height: 80px; border-radius: 50%" alt />
              </div>
            </template>
          </el-table-column>
          <el-table-column label="用户信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>用户昵称：</span>
                  <span>{{scope.row.nickname || '----'}}</span>
                </div>
                <div>
                  <span>会员账号：</span>
                  <span>{{scope.row.username ||'---'}}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="用户信息" min-width="160">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>订单号：</span>
                  <span>{{scope.row.oid || '----'}}</span>
                </div>
                <div v-if="scope.row.order_id">
                  <span>中奖订单号：</span>
                  <span>{{scope.row.order_id ||'---'}}</span>
                </div>
                <div v-if="scope.row.pid > 0">
                  <span>产品ID：</span>
                  <span>{{scope.row.pid ||'---'}}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="picture" header-align="center" align="center" width="140px" label="封面图">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.piclink" style="width: 500px" />
                <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="奖品类型" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div" v-if="scope.row.status == 1">
                <el-tag size="small" v-if="scope.row.types == 0" effect="dark">
                  资金
                </el-tag>
                <el-tag type="success" size="small" v-else-if="scope.row.types == 1" effect="dark">
                  红包优惠券
                </el-tag>
                <el-tag type="danger" size="small" v-else-if="scope.row.types == 2" effect="dark">
                  产品
                </el-tag>

              </div>
            </template>
          </el-table-column>
          <el-table-column label="奖品信息" min-width="220">
            <template slot-scope="scope">

              <div class="tab_div">
                <div v-if="scope.row.title">
                  <span>奖品标题：</span>
                  <span>{{ scope.row.title }}</span>
                </div>
                <div v-if="scope.row.money">
                  <span>奖品金额：</span>
                  <span>{{ Number(scope.row.money) }}</span>
                </div>
                <div v-if="scope.row.weight">
                  <span>总权重：</span>
                  <span>{{ scope.row.weight }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="中奖状态" min-width="120">
            <template slot-scope="scope">
              <div class="user_table">
                <el-tag type="warning" v-if="scope.row.status == 0" effect="dark">未中奖</el-tag>
                <el-tag type="success" v-if="scope.row.status == 1" effect="dark">已中奖</el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="140">
            <template slot-scope="scope">
              <div class="tab_div">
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

        </el-table>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="edit_form.id ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogaddVisible" :destroy-on-close="true">
      <el-form :model="edit_form" ref="form" class="tl size_13" :label-width="formLabelWidth">
        <el-form-item label="标题：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="副标题：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.title_sub" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="视频任务类型：">
          <el-col :span="24">
            <el-radio v-model="edit_form.types" label="0">自己视频任务</el-radio>
            <el-radio v-model="edit_form.types" label="1">第三方视频任务</el-radio>
          </el-col>
        </el-form-item>

        <el-form-item label="视频：" prop="uid" v-if="edit_form.types == 0">
          <el-col :span="12">
            <el-input placeholder="请选择视频" v-model="edit_form.video" :disabled="true" clearable></el-input>
          </el-col>
          <el-col :span="8" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="uploadVideo(edit_form.id, edit_form.video)">选择视频</el-button>
            <el-button :loading="$store.state.isLoading" size="medium" type="danger" @click="playVideo(edit_form)">查看视频</el-button>
          </el-col>
        </el-form-item>
        <el-form-item label="封面图" prop="piclink">
          <el-col :span="12">
            <el-input v-model="edit_form.piclink" disabled></el-input>
            <uploadpic :piclink="edit_form.piclink" :width="300" :height="175" :real_width="140" :real_height="90" :is_more="false" @send_pic="onSuccess"></uploadpic>
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="subInfo()">确认</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog :close-on-click-modal="false" title="上传视频" :append-to-body="true" :visible.sync="dialogvideoVisible">
      <uploadvideo @send_url="rev_send_url" :pro_src="edit_form.video"></uploadvideo>
    </el-dialog>

    <el-dialog width="600" append-to-body custom-class="vide0-con" :visible.sync="showVideo" @close="close_video_now">
      <video id="video" autoplay="autoplay" :src="$fnc.getImgVideo(itemForm.video)" width="600" height="400" controls="controls">
        您的浏览器不支持视频播放
      </video>
    </el-dialog>
  </div>
</template>
<script>
import uploadvideo from "@/components/currency/uploadvideo";
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { nineLotteryOrderSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "cate",
  data() {
    return {
      dialogvideoVisible: false,
      showVideo: false,
      itemForm: {},
      loading: false,
      currentPage: 1, //初始页
      pagesize: 10, //    每页的数据
      formLabelWidth: "120px",
      searchAll: {},
      userSearchData: nineLotteryOrderSearchData,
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
    uploadpic,
    cityCascader,
    uploadvideo,
  },
  created() {
    this.getNewsAll(this.searchAll);
  },
  methods: {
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
      this.$api.getLottery.saveedit_nine_lottery_order(params).then((res) => {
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
      this.$api.getLottery.saveedit_nine_lottery_order(params).then((res) => {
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
        // this.edit_form.money  = this.$fnc.toFixedZ(this.edit_form.money )
        // this.edit_form.times = this.$fnc.vuetime(this.edit_form.times)
      } else {
        this.edit_form = {};
        this.JWD = "";
        this.plad = "";
      }
      this.dialogaddVisible = true;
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
          .saveedit_nine_lottery_order(this.edit_form)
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
          .saveadd_nine_lottery_order(this.edit_form)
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
      this.$api.getLottery.get_nine_lottery_order(params).then((res) => {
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
            .del_nine_lottery_order({ id: id })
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
          this.$api.getLottery.del_nine_lottery_order(data).then((res) => {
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
    add_floor(val, str) {
      if (str == "edit") {
        this.title = val.title;
        this.editId = val.id;
      } else {
        this.title = "";
        this.editId = "";
      }
      this.parent_id = val.id;
      this.dialogaddVisibleFloor = true;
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
</style>
