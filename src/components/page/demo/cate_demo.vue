<template>
  <div class="table_con">
    <el-row>
      <tableComponents :isShow="false" @toAdd="openAdd" :isHaveExport="false" :isHavePagination="false"
        :isShowBottom="false">
        <template v-slot:table>
          <el-table :data="dataList" v-loading="loading" style="width: 100%;margin-bottom: 20px;" border row-key="id">
            <el-table-column label="分类名称" min-width="180">
              <template slot-scope="scope">
                <div class="tree_yiji">
                  {{ scope.row.title }}
                  <div class="three_title">{{ scope.row.three }}级栏目(下属分类{{ scope.row.length }}个)</div>
                </div>
              </template>
            </el-table-column>

            <el-table-column label="排序" align="center" width="100">
              <template slot-scope="scope">
                <div>
                  <el-input @change="changeEdit(scope.row, $event, 'sort')" v-model.number="scope.row.sort"
                    autocomplete="off" size="small"></el-input>
                </div>
              </template>
            </el-table-column>

            <!-- <el-table-column label="图片" min-width="100" align="center">
              <template slot-scope="scope">
                <div class="img_bor">
                  <img :src="$fnc.getImgUrl(scope.row.piclink)" alt />
                </div>
              </template>
            </el-table-column> -->
            <!-- <el-table-column label="分类信息" min-width="120">
              <template slot-scope="scope">
                <div class="tab_div">
                  <div>
                    <span>价格：</span>
                    <span>{{ scope.row.price > 0 ? Number(scope.row.price) : '---'}}</span>
                  </div>
                </div>
              </template>
            </el-table-column> -->
            <el-table-column label="是否显示" min-width="80" align="center">
              <template slot-scope="scope">
                <el-switch class="zdySwith" :width="80" v-model="scope.row.show" active-color="#13ce66"
                  inactive-color="#999999" active-text="显示" inactive-text="不显示" active-value="1"
                  @change="changeEdit(scope.row, $event, 'show')" inactive-value="0"></el-switch>
              </template>
            </el-table-column>

            <el-table-column label="创建时间" min-width="100" align="center">
              <template slot-scope="scope">{{ scope.row.created_time | getTimeFormat }}</template>
            </el-table-column>

            <el-table-column label="操作" min-width="160" align="center">
              <template slot-scope="scope">
                <el-row class="myblank">
                  <div style="padding-left:20px">
                    <el-button :loading="$store.state.isLoading" type="primary" size="mini"
                      @click="openEdit(scope.row)">编辑</el-button>
                    <el-button :loading="$store.state.isLoading" size="mini" @click="openDelete(scope.row.id)"
                      type="danger">删除</el-button>
                  </div>
                </el-row>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </tableComponents>
    </el-row>
    <el-dialog :close-on-click-modal="false" :title="editForm.id ? '编辑' : '添加'" :modal-append-to-body="false"
      :visible.sync="editVisiable" class="tl size_13" width="800px">
      <el-form :model="editForm" class="mar_top" label-width="120px">
        <el-form-item label="标题：">
          <el-col :span="20">
            <el-input v-model="editForm.title" clearable></el-input>
          </el-col>
        </el-form-item>
        <!-- <el-form-item label="描述">
          <el-col :span="12">
            <el-input v-model="editForm.description" clearable></el-input>
          </el-col>
        </el-form-item> -->
        <el-form-item label="上级栏目：">
          <el-col :span="20" class="tl">
            <el-cascader :options="optionList" :props="optionProps" :show-all-levels="false" v-model="editForm.cate_arr"
              change-on-select style="width:100%" placeholder="请选择栏目添加" @change="handleItemChange"></el-cascader>
          </el-col>
        </el-form-item>
        <!-- <el-form-item label="价格：">
          <el-col :span="12">
            <el-input v-model="editForm.price" type="number" clearable></el-input>
          </el-col>
        </el-form-item> -->
        <el-form-item>
          <el-button :loading="$store.state.isLoading" type="primary" @click="submitForm">保 存</el-button>
        </el-form-item>
        
      </el-form>
    </el-dialog>

  </div>
</template>
<script>
import uploadpic from "@/components/page/pic/up_pic";
export default {
  data() {
    return {
      dataList: [],
      op: [],
      optionList: [],
      optionProps: {
        value: "id",
        label: "title",
        children: "z", //注意这边修改 子集 参数名！！！
      },
      editForm: {},
      editVisiable: false,
      loading: false,

      timeOut: false,
      params: {
        page: 1,
        id: 0,
        types: 0,
      },
    };
  },
  components: {
    uploadpic,
  },
  watch: {},
  computed: {},
  created() {
    this.getDataList();
  },
  methods: {
    onSuccess(pic) {
      this.editForm.piclink = pic;
    },
    handleItemChange(val) {
      this.editForm.parent_id = val[val.length - 1];
    },
    submitForm() {
      var params = {};
      params = JSON.parse(JSON.stringify(this.editForm));
      delete params.cate_arr;
      if (this.editForm.id) {
        this.$api.getDz.edit_cate_demo(params).then((res) => {
          if (res.data.code == 200) {
            this.editVisiable = false;
            this.currentPage = 1;
            this.getDataList();
            this.$message.success("编辑成功")
          } else {
            this.$message.error(res.data.result || "编辑失败");
          }
        });
      } else {
        this.$api.getDz.add_cate_demo(params).then((res) => {
          if (res.data.code == 200) {
            this.editVisiable = false;
            this.currentPage = 1;
            this.getDataList();
            this.$message.success("添加成功")
          } else {
            this.$message.error(res.data.result || "添加失败");
          }
        });
      }
    },
    sortNew(row) {
      delete row[this.optionProps.children];
      this.moviesCateEdit(row);
    },
    changeEdit(info, value, type) {
      var params = JSON.parse(JSON.stringify(info));
      delete params[this.optionProps.children];
      params[type] = value;
      this.$api.getDz.edit_cate_demo(params).then((res) => {
        if (res.data.code == 200) {
          this.$message.success("编辑成功");
        } else {
          this.$message.error(res.data.result || "编辑失败");
          this.getDataList();
        }
      });
    },
    openAdd() {
      this.editForm = {
        parent_id: "0",
        title: "",
        piclink: "",
        cate_arr: [],
      };
      this.editVisiable = true;
    },
    findNodePathById(id, treeArray) {
      let path = [];
      let findNodeRecursive = (node, id, currentPath) => {
        if (node.id === id) {
          currentPath.push(node.id);
          path = currentPath;
          return;
        }
        if (node[this.optionProps.children] && node[this.optionProps.children].length > 0) {
          currentPath.push(node.id);
          for (const child of node[this.optionProps.children]) {
            findNodeRecursive(child, id, [...currentPath]);
          }
        }
      }
      for (const node of treeArray) {
        findNodeRecursive(node, id, []);
      }

      return path;
    },
    openEdit(row) {
      let info = JSON.parse(JSON.stringify(row));
      info.cate_arr = this.findNodePathById(row.id, this.dataList);
      info.cate_arr.splice(-1);
      this.editForm = info;
      this.editVisiable = true;
    },
    openDelete(id) {
      this.$confirm('此操作将永久删除该信息, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        var data = { id: id };
        this.$api.getDz.del_cate_demo(data).then((res) => {
          if (res.data.code == 200) {
            this.$swal("删除成功！", "您已经删除了这条信息。", "success");
            this.getDataList();
          } else {
            this.$swal("删除失败！", res.data.result, "error");
          }
        });
      });
    },
    getDataList() {
      this.loading = true;
      var params = {};
      params.parent_id = 0;
      this.$api.getDz.get_cate_demo(params).then((res) => {
        if (res.data.code == 200) {
          let arr = res.data.result || [];
          this.optionList = JSON.parse(JSON.stringify(arr));
          this.dataList = this.processTreeData(arr);
        } else {
          this.$message.error(res.data.result);
        }
        console.log(this.dataList);
        this.loading = false;
      });
    },
    processTreeData(items, level = 1, parentPath = []) {
      return items.map(item => {
        // 基础属性处理
        const processedItem = {
          ...item,
          title: item.title,
          length: item[this.optionProps.children] && item[this.optionProps.children].length > 0 ? item[this.optionProps.children].length : 0,
          three: this.getLevelText(level),
          index: level - 1
        };

        // 处理父级路径
        const currentPath = [...parentPath, item.parent_id].filter(Boolean);
        if (currentPath.length) {
          currentPath.forEach((pid, index) => {
            processedItem[`cate${index + 1}`] = pid;
          });
        }

        // 递归处理子级
        if (item[this.optionProps.children] && item[this.optionProps.children].length) {
          processedItem.children = this.processTreeData(
            item[this.optionProps.children],
            level + 1,
            currentPath
          );
        }

        return processedItem;
      });
    },
    getLevelText(level) {
      const levelTexts = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
      return level <= levelTexts.length ? levelTexts[level - 1] : `${level}级`;
    }
  },
};
</script>
<style scope>
.progress_div {
  width: 100%;
  text-align: center;
}
</style>
