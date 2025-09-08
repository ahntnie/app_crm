<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receive_search" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">
      <template v-slot:table>
        <el-table ref="multipleTable" :data="list.data" stripe v-loading="tableLoading" header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%" @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80">
            <template slot-scope="scope">
              <el-input @change="sortNew(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off" size="mini"></el-input>
            </template>
          </el-table-column>

          <el-table-column label="素材信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>标题：</span>
                  <span>{{ scope.row.title || "----" }}</span>
                </div>
                <div>
                  <span>分类：</span>
                  <span>{{ scope.row.cate_cn || "---" }}</span>
                </div>
                <div>
                  <span>点赞数：</span>
                  <span>{{ scope.row.link || "----" }}</span>
                </div>
                <div>
                  <span>收藏数：</span>
                  <span>{{ scope.row.collect || "---" }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="类型" min-width="80">
            <template slot-scope="scope">
              <div class="user_table">
                <el-tag type="warning" v-if="scope.row.types == 0" effect="dark">图片</el-tag>
                <el-tag type="success" v-else-if="scope.row.types == 1" effect="dark">视频</el-tag>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="picture" min-width="230" label="图片/视频">
            <template slot-scope="scope">
              <div v-if="scope.row.types == 0">
                <div v-if="parsePiclink(scope.row.piclink) && parsePiclink(scope.row.piclink).length > 0">
                  <el-image style="width: 50px; height: 50px;margin:5px" fit="cover" :src="item" :preview-src-list="parsePiclink(scope.row.piclink)" v-for="(item,i) in parsePiclink(scope.row.piclink)" :key="i">
                  </el-image>
                </div>
                <div v-else>暂无图片</div>
              </div>
              <div v-else-if="scope.row.types == 1">
                <video :src="scope.row.video" :poster="scope.row.video + '?x-oss-process=video/snapshot,t_1000,f_jpg'" style="width: 200px;height:100px" controls v-if="scope.row.video"></video>
                <div v-else>暂无视频</div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="激活" min-width="125">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19" inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1" @change="handleSwitch($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="180">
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
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)" type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger" @click="openDelete(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <a class="aBtn aBtn_1 aBtn_lan2" @click="moreDelete">删除</a>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="900px" :visible.sync="dialogFormVisible">
      <el-form :model="edit_data" ref="form" label-width="120px">
        <el-form-item label="所属分类：" prop="cate_id">
          <el-col :span="8">
            <el-select v-model="edit_data.cate_id" placeholder="请选择所属分类" size="medium">
              <el-option v-for="(item,i) in cateList" :key="i" :label="item.title" :value="item.id"></el-option>
            </el-select>
          </el-col>
        </el-form-item>
        <el-form-item label="标题：">
          <el-col :span="20">
            <el-input type="textarea" :rows="3" clearable placeholder="请输入" v-model="edit_data.title" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="类型：">
          <el-col :span="20">
            <el-radio-group v-model="edit_data.types">
              <el-radio label="0">图片</el-radio>
              <el-radio label="1" v-if="$store.state.plugin.yspdb &&$store.state.plugin.yspdb.is_open == 1">视频</el-radio>
            </el-radio-group>
          </el-col>
        </el-form-item>
        <el-form-item label="配图：" prop="fileList" v-if="edit_data.types ==  0">
          <el-col :span="24" class="mar_bottom_20">
            <el-col :span="24">
              <uploadpic :file="fileList" :is_tip="false" :width="150" :height="150" :real_width="150" :real_height="150" :is_more="true" @send_pic="onSuccess1" @del_pic="del_pic1"></uploadpic>
            </el-col>
          </el-col>
        </el-form-item>
        <el-form-item label="视频：" prop="fileList" v-if="edit_data.types == 1">
          <el-col :span="24" class="mar_bottom_20">
            <el-col :span="16">
              <el-input type="text" disabled clearable placeholder="请输入" v-model="edit_data.video" autocomplete="off"></el-input>
            </el-col>
            <el-button type="success" :loading="$store.state.isLoading" @click="open_video(edit_data.video)">点击上传</el-button>

          </el-col>
        </el-form-item>

        <el-form-item label="点赞数：">
          <el-col :span="20">
            <el-input type="number" clearable placeholder="请输入" v-model="edit_data.link" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="收藏数：">
          <el-col :span="20">
            <el-input type="number" clearable placeholder="请输入" v-model="edit_data.collect" autocomplete="off"></el-input>
          </el-col>
        </el-form-item>
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit(edit_data)">保 存</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
    <el-dialog :close-on-click-modal="false" @close="close_video" title="上传视频" :append-to-body="true" :visible.sync="dialogVideoVisible">
      <uploadvideo @send_url="rev_send_url" :pro_src="edit_data.video" ref="video_plugin"></uploadvideo>
    </el-dialog>
    <!-- <keep-alive>
      <component :is="'xzuser'" :show="shows" :isAll="false" showType="list" @sendShop="getSend" @isshow="getShow"></component>
    </keep-alive> -->
  </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { materialListSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
import uploadvideo from "@/components/currency/uploadvideo";
export default {
  data() {
    return {
      dialogVideoVisible: false,
      cateList: [],
      fileList: [],
      queryObj: {},
      searchDataInfo: materialListSearchData,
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
    uploadvideo,
  },
  methods: {
    close_video() {
      this.dialogVideoVisible = false;
      this.$refs.video_plugin.close_video();
    },
    rev_send_url(obj) {
      this.dialogVideoVisible = false;
      this.edit_data.video = obj.video_url;
      this.edit_data.vid = obj.video_id;
    },
    open_video() {
      this.dialogVideoVisible = true;
    },
    parsePiclink(piclink) {
      if (piclink) {
        return JSON.parse(piclink);
      } else {
        return [];
      }
    },
    del_pic1(val) {
      this.fileList.splice(val, 1);
    },
    onSuccess1(shop_list) {
      this.fileList = this.fileList.concat(shop_list);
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
            this.$api.getMaterial
              .del_material_list({ id_str: str })
              .then((res) => {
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
          this.$api.getMaterial
            .del_material_list({ id_str: id })
            .then((res) => {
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
        types: "0",
      };
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    onSuccess(pic) {
      this.edit_data.piclink = pic;
    },
    openEdit(item) {
      this.isEdit = true;
      this.edit_data = JSON.parse(JSON.stringify(item));
      let arr = [];
      this.fileList = [];
      if (this.edit_data.piclink) {
        arr = JSON.parse(this.edit_data.piclink);
        arr.forEach((item, i) => {
          this.fileList.push({ piclink: item });
        });
      }
      this.dialogFormVisible = true;
    },
    receive_search(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getNewsAll();
    },
    handleSwitch(val, item) {
      var params = item;
      params.show = val;
      this.$api.getMaterial.edit_material_list(params).then((res) => {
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
      this.$api.getMaterial.edit_material_list(params).then((res) => {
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
      params = item;

      var arr = [];
      this.fileList.forEach((piclink) => {
        arr.push(piclink.piclink);
      });
      params.piclink = JSON.stringify(arr);
      if (this.isEdit == false) {
        this.$api.getMaterial.add_material_list(params).then((res) => {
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
        this.$api.getMaterial.edit_material_list(params).then((res) => {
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
      this.$api.getMaterial.get_material_list(obj).then((res) => {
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
    }
    this.getNewsAll();

    this.$api.getMaterial.get_material_cate({}).then((res) => {
      if (res.data.code == 200) {
        this.cateList = res.data.result;
        this.$store.commit("setMaterialCate", res.data.result);
      }
    });
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
