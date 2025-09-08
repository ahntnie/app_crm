<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize: pagesize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="getSearch" :searchData="userSearchData" :isHaveExport="false" :isHavePagination="false" @toAdd="add_cate">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list" v-loading="loading" stripe header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" row-key="id" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="picture" header-align="center" align="center" width="140px" label="封面图">
            <template slot-scope="scope">
              <el-popover placement="right" title trigger="hover">
                <img :src="scope.row.piclink" style="width: 500px" />
                <img slot="reference" :src="scope.row.piclink" :alt="scope.row.piclink" style="width: 100px" />
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column label="奖品" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div v-if="scope.row.types == 2">
                  <span>产品ID：</span>
                  <span>{{ scope.row.pid }}</span>
                  <!-- <el-tag size="small" style="color:#fff" type="primary" effect="dark">ID:{{ scope.row.pid }}</el-tag> -->
                </div>
                <div v-if="scope.row.types == 0">
                  <span>资金：</span>
                  <span>{{ scope.row.money | keepTwoNum }} {{ scope.row.account_cn || scope.row.account }}</span>
                  <!-- <el-tag size="small" style="color:#fff" type="primary" effect="dark">ID:{{ scope.row.pid }}</el-tag> -->
                </div>
                <div>
                  <span>奖品类型：</span>
                  <el-tag size="small" style="color:#fff" v-if="scope.row.types == 0" effect="dark">
                    资金
                  </el-tag>
                  <el-tag type="success" style="color:#fff" size="small" v-else-if="scope.row.types == 1" effect="dark">
                    红包优惠券
                  </el-tag>
                  <el-tag type="danger" style="color:#fff" size="small" v-else-if="scope.row.types == 2" effect="dark">
                    产品
                  </el-tag>
                </div>

              </div>
            </template>
          </el-table-column>
          <!-- <el-table-column label="产品ID" min-width="80">
            <template slot-scope="scope">
              <el-tag type="primary" effect="dark">ID:{{ scope.row.pid }}</el-tag>
            </template>
          </el-table-column> -->

          <el-table-column label="标题" min-width="220">
            <template slot-scope="scope">

              <div class="tab_div">
                <div>
                  <span>奖品标题：</span>
                  <span>{{ scope.row.title }}</span>
                </div>
                <div>
                  <span>总权重：</span>
                  <span>{{ scope.row.weight }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="时间信息" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>添加时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>更新时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="150">
            <template slot-scope="scope">
              <el-button :loading="$store.state.isLoading" size="mini" type="primary" @click="add_cate(scope.row)">编辑</el-button>
              <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="deleteNew(scope.row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="delSelection()">删除</a>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="edit_form.id ? '编辑' : '添加'" class="tl size_13" width="800px" :visible.sync="dialogaddVisible" :destroy-on-close="true">
      <el-form :model="edit_form" ref="form" class="tl size_13" :label-width="formLabelWidth">
        <el-form-item label="标题：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="图片" prop="piclink">
          <el-col :span="12">
            <el-input v-model="edit_form.piclink" disabled></el-input>
            <uploadpic :piclink="edit_form.piclink" :width="300" :height="175" :real_width="140" :real_height="90" :is_more="false" @send_pic="onSuccess"></uploadpic>
          </el-col>
        </el-form-item>
        <el-form-item label="奖品类型：">
          <el-col :span="18">
            <el-radio-group v-model="edit_form.types">
              <el-radio label="0">资金</el-radio>
              <el-radio label="1">红包优惠券</el-radio>
              <el-radio label="2">产品</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item v-if="edit_form.types == 0" label="资金账户:" prop="team_account">
          <el-col :span="12">
            <el-select v-model="edit_form.account" placeholder="请选择" style="width: 100%">
              <el-option v-for="y in $store.state.rewardOption" :key="y.value" :label="y.label" :value="y.value"></el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="金额：" v-if="edit_form.types == 0">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.money" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="发放红包" prop="cdn_pid" v-if="edit_form.types == 1">
          <el-col :span="12">
            <div>
              <el-input size="medium" :disabled="true" clearable v-model="packetTitle"></el-input>
            </div>
          </el-col>
          <el-col :span="5" :offset="1">
            <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="xzshop('xzPacket')">选择红包</el-button>
          </el-col>
        </el-form-item>

        <el-form-item v-if="edit_form.types == 2" label="指定商品ID" prop="pid">
          <el-col :span="14">
            <div v-if="edit_form.pid != ''" style="display: flex; flex-wrap: wrap">
              <div v-for="(item, i) in edit_form.pid.split(',')" :key="i">
                <el-tag type="success" style="margin-right: 10px" closable @close="handleClose(item, i)">{{ "id：" + item
                }}</el-tag>
              </div>
            </div>
            <el-button :loading="$store.state.isLoading" size="small" type="primary" @click="xzshop('xzShop')">选择商品</el-button>
          </el-col>
        </el-form-item>

        <el-form-item label="中奖权重：">
          <el-col :span="12">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="edit_form.weight" autocomplete="off"></el-input>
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

    <keep-alive>
      <component :is="current" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow">
      </component>
    </keep-alive>
  </div>
</template>
<script>
import xzPacket from "@/components/currency/xz_packet.vue";
import xzShop from "@/components/currency/xz_shop.vue";
import uploadvideo from "@/components/currency/uploadvideo";
import uploadpic from "@/components/page/pic/up_pic";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import { nineLotteryRewardSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  name: "cate",
  data() {
    return {
      shows: true,
      current: "",
      dialogvideoVisible: false,
      showVideo: false,
      itemForm: {},
      loading: false,
      currentPage: 1, //初始页
      pagesize: 10, //    每页的数据
      formLabelWidth: "120px",
      searchAll: {},
      userSearchData: nineLotteryRewardSearchData,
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
        pid: "",
      },
      dialogaddVisible: false,
      title: "",
      dialogaddVisibleFloor: false,
      parent_id: "",
      packetTitle: "",
    };
  },
  components: {
    uploadpic,
    cityCascader,
    uploadvideo,
    xzShop,
    xzPacket,
  },
  created() {
    
    this.$store.dispatch("getRewardOption")
    this.getNewsAll(this.searchAll);
  },
  methods: {
   
    handleClose(item, i) {
      // var data = this.edit_form.pid.split(",");
      // data.splice(i, 1);
      // this.edit_form.pid = data.join(",");

      this.edit_form.pid = "";
    },
    xzshop(str) {
      if (str == "xzShop") {
        if (
          this.$store.state.shopSlist == "" ||
          this.$store.state.shopSlist.page != 1
        ) {
          this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
        }
      }
      this.current = str;
      this.shows = true;
    },
    getShow(val) {
      this.shows = val;
    },
    getSend(row) {
      console.log(row);
      if (this.current == "xzPacket") {
        this.edit_form.rid = row.id;
        this.packetTitle = row.title;
      } else if (this.current == "xzShop") {
        this.edit_form.pid = row.id;
      }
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
      this.$api.getLottery.saveedit_nine_lottery_reward(params).then((res) => {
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
      this.$api.getLottery.saveedit_nine_lottery_reward(params).then((res) => {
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
        // this.edit_form.times = this.$fnc.vuetime(this.edit_form.times)
      } else {
        this.edit_form = { pid: "" };
      }
      this.dialogaddVisible = true;
    },
    subInfo() {
      if (this.edit_form.id) {
        var params = {};
        params = this.edit_form;
        params.id = this.edit_form.id;
        params.pid = this.edit_form.pid;
        params.weight = this.edit_form.weight;

        this.$api.getLottery
          .saveedit_nine_lottery_reward(params)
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
        if (this.$route.query.id) {
          this.edit_form.id = this.$route.query.id;
        }
        this.$api.getLottery
          .saveadd_nine_lottery_reward(this.edit_form)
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
      if (this.$route.query.id) {
        params.id = this.$route.query.id;
      }
      this.$api.getLottery.get_nine_lottery_reward(params).then((res) => {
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
            .del_nine_lottery_reward({ id_str: id })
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
          var data = { id_str: str };
          this.$api.getLottery.del_nine_lottery_reward(data).then((res) => {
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
