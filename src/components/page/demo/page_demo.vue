<template>
  <div>
    <tableComponents :pagination="{ currentPage, pageSize, total: dataList.all_num }"
      @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange" @sendUserSearch="receiveSearch"
      :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">

      <template v-slot:table>
        <el-table ref="multipleTable" :data="dataList.data" stripe v-loading="tableLoading"
          header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%"
          @selection-change="handleSelectionChange">
          <el-table-column type="selection" class="tc" width="35"></el-table-column>
          <el-table-column prop="sort" sortable :sort-method="sorta" label="排序" min-width="80">
            <template slot-scope="scope">
              <el-input @change="sortEdit(scope.$index, scope.row)" v-model.number="scope.row.sort" autocomplete="off"
                size="mini"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="类型" min-width="80" align="center">
            <template slot-scope="scope">
              <el-tag type="danger" v-if="scope.row.type == 1">类型1</el-tag>
              <el-tag type="success" v-else>类型2</el-tag>
            </template>
          </el-table-column>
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
          <el-table-column prop="picture" header-align="center" align="center" min-width="160" label="图片">
            <template slot-scope="scope">
              <el-image v-if="scope.row.avatar" style="width:100px; height: 100px;" fit="cover"
                :src="$fnc.getImgUrl(scope.row.avatar)" :preview-src-list="[$fnc.getImgUrl(scope.row.avatar)]">
              </el-image>
            </template>
          </el-table-column>
          <el-table-column label="激活" min-width="65">
            <template slot-scope="scope">
              <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19"
                inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1"
                @change="switchEdit($event, scope.row)" inactive-value="0"></el-switch>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="220">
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
                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)"
                  type="primary">编辑</el-button>
                <el-button :loading="$store.state.isLoading" size="mini" type="danger"
                  @click="openDelete(scope.row.id)">删除</el-button>
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <el-button :loading="$store.state.isLoading" size="mini"
          :disabled="multipleSelection && multipleSelection.length > 0 ? false : true" @click="moreDelete"
          type="primary">批量删除</el-button>
      </template>
    </tableComponents>

    <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px"
      :visible.sync="dialogFormVisible">
      <el-form :model="editForm" ref="form" label-width="120px">

        <el-form-item label="标题：">
          <el-col :span="20">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="editForm.title"
              autocomplete="off"></el-input>
          </el-col>
        </el-form-item>

        <!-- <el-form-item label="选择用户：">
          <el-col :span="15">
            <el-input type="text" :rows="6" clearable placeholder="请输入" v-model="editForm.username"
              autocomplete="off"></el-input>
          </el-col>
          <el-col :span="4" :offset="1">
            <el-button :loading="$store.state.isLoading" type="primary" @click="selectOpen('xzuser')">选择用户</el-button>
          </el-col>
        </el-form-item> -->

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
        <!-- <el-form-item label="图片" prop="piclink">
          <el-col :span="20">
            <el-input v-model="editForm.piclink" disabled></el-input>
            <uploadpic :piclink="editForm.piclink" :width="300" :height="175" :real_width="140" :real_height="90"
              :is_more="false" @send_pic="piclinkSuccess"></uploadpic>
          </el-col>
        </el-form-item> -->
        <!-- <el-form-item label="地址" prop="piclink">
          <el-col :span="20">
            <city-cascader v-if="dialogFormVisible" size="large"
                            :selected="editForm.province ? [editForm.province, editForm.city, editForm.area] : []"
                            :placeholder="`${editForm.province || ''}${editForm.city || ''}${editForm.area || ''}${editForm.town || ''}` || '请选择'"
                            :level="2" @change="locationChange" />
          </el-col>
        </el-form-item>  -->


        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit">保 存</el-button>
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
// import uploadpic from "@/components/page/pic/up_pic";
import { liveCommentSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      queryObj: {},
      searchDataInfo: liveCommentSearchData,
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
    // uploadpic,
  },
  methods: {
    locationChange(value) {
      this.editForm.province = "";
      this.editForm.city = "";
      this.editForm.area = "";
      this.editForm.town = "";
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.editForm.province = value[i];
          if (i == 1) this.editForm.city = value[i];
          if (i == 2) this.editForm.area = value[i];
          if (i == 3) this.editForm.town = value[i];
        }
      }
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
      if (this.multipleSelection.length <= 0) {
        this.$message.error("未选择批量删除");
      } else {
        const str = this.multipleSelection.map(item => item.id).join('@');
        this.$confirm('此操作将删除这些信息, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$api.getDz.del_page_demo({ id_str: str }).then((res) => {
            if (res.data.code == 200) {
              this.$message.success("删除成功！");
              this.getDataList();
            } else {
              this.$message.error(res.data.result || "删除失败");
            }
          });
        });
      }
    },
    openDelete(id) {
      this.$confirm('此操作将删除这条信息, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        //删除
        this.$api.getDz.del_page_demo({ id_str: id }).then((res) => {
          if (res.data.code == 200) {
            this.$message.success("删除成功！");
            this.getDataList();
          } else {
            this.$message.error(res.data.result || "删除失败");
          }
        });
      });
    },
    openEdit(item) {
      this.isEdit = true;
      let info = JSON.parse(JSON.stringify(item));
      this.editForm = info;
      this.dialogFormVisible = true;
    },
    openAdd() {
      this.editForm = {};
      this.isEdit = false;
      this.dialogFormVisible = true;
    },
    piclinkSuccess(pic) {
      this.editForm.piclink = pic;
    },

    receiveSearch(obj) {
      this.currentPage = 1;
      this.searchAll = obj;
      this.getDataList();
    },
    switchEdit(val, item) {
      var params = item;
      params.show = val;
      this.$api.getDz.edit_page_demo(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$message.error("编辑失败" || res.data.result)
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
      this.$api.getDz.edit_page_demo(params).then((res) => {
        if (res.data.code == 200) {
          return;
        } else {
          this.$message.error("编辑失败" || res.data.result)
          this.getDataList();
        }
      });
    },
    saveEdit() {
      var params = {};
      params = JSON.parse(JSON.stringify(this.editForm));
      if (this.isEdit == false) {
        this.$api.getDz.add_page_demo(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.currentPage = 1;
            this.getDataList();
            this.$message.success("添加成功！");
          } else {
            this.$message.error(res.data.result || "添加失败")
          }
        });
      } else {
        this.$api.getDz.edit_page_demo(params).then((res) => {
          if (res.data.code == 200) {
            this.dialogFormVisible = false;
            this.getDataList();
            this.$message.success("编辑成功！");
          } else {
            this.$message.error(res.data.result || "编辑失败")
          }
        });
      }
    },
    getDataList() {
      this.tableLoading = true;
      const params = {
        ...this.queryObj,
        ...this.searchAll,
        page: this.currentPage || 1,
        page_size: this.pageSize || '',
      };

      Object.keys(params).forEach(key => {
        params[key] = params[key] || '';      // 将空值转换为空字符串
      });
      this.$api.getDz.get_page_demo(params).then((res) => {
        if (res.data.code == 200) {
          this.dataList = res.data.result;
        } else {
          this.$message.error(res.data.result);
        }
        this.tableLoading = false;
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
