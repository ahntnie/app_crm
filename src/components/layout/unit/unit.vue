<template>
  <div>
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      @handleCurrentChange="handleCurrentChange"
      @handleSizeChange="handleSizeChange"
      @sendUserSearch="getSearch"
      :searchData="userSearchData"
      :isHaveExport="false"
      @toAdd="editBtn()"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list.data"
          v-loading="loading"
          header-row-class-name="head_color"
          stripe
          tooltip-effect="dark"
          style="width: 99.9%"
          @selection-change="handleSelectionChange"
        >
          <el-table-column label="前端技术" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.name }}
            </template>
          </el-table-column>

          <el-table-column label="组件标题" min-width="150">
            <template slot-scope="scope">
              {{ scope.row.title }}
            </template>
          </el-table-column>

          <el-table-column label="组件分类" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.cid_cn }}
            </template>
          </el-table-column>

          <el-table-column label="组件标识" min-width="100">
            <template slot-scope="scope">
              {{ scope.row.iden }}
            </template>
          </el-table-column>

          <el-table-column label="组件截图" min-width="150">
            <template slot-scope="scope">
              <el-image
                style="width: 100px; height: 100px"
                fit="cover"
                :src="$fnc.getImgUrl(scope.row.piclink)"
                :preview-src-list="[scope.row.piclink]"
              >
              </el-image>
            </template>
          </el-table-column>

          <el-table-column label="添加时间" min-width="120">
            <template slot-scope="scope">
              {{ scope.row.created_time | getTimeFormat }}
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="100">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editBtn(scope.row)"
              >
                编辑
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNew(scope.row.id)"
                type="danger"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template v-slot:footerLeft>
        <el-button
          :loading="$store.state.isLoading"
          size="small"
          type="primary"
          @click="deleteLises"
        >
          删除
        </el-button>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      :title="editInfo.id ? '编辑' : '添加'"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="1200px"
    >
      <el-form label-width="120px">
        <div class="basic_title">基础设置</div>
        <el-form-item label="组件分类：">
          <el-col :span="18">
            <el-select size="small" v-model="editInfo.cid" placeholder="请选择">
              <el-option
                :label="item.title"
                :value="item.id"
                v-for="(item, i) in $store.state.unitCate"
                :key="i"
              >
              </el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="组件标题：">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="请输入"
              v-model="editInfo.title"
            >
            </el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="组件标识：">
          <el-col :span="18">
            <el-input
              type="text"
              clearable
              size="small"
              placeholder="字母、数字和短横线"
              :disabled="editInfo.id > 0"
              v-model="editInfo.iden"
            >
            </el-input>
          </el-col>
          <el-col :span="18" style="line-height: 1.6">
            PS：只允许字母、数字和短横线，例iden-1。不要用item，会报错。
            如有其他特殊处理组件，请及时更新说明。
            <br />
            弹窗请包含 popup ，挂件请包含 pendant ；该2个类型已做特殊处理。
          </el-col>
        </el-form-item>
        <el-form-item label="前端技术：">
          <el-col :span="18">
            <el-select
              size="small"
              v-model="editInfo.name"
              placeholder="请选择"
            >
              <el-option label="波波" value="波波"> </el-option>
              <el-option label="小卓" value="小卓"> </el-option>
              <el-option label="小刘" value="小刘"> </el-option>
              <el-option label="小林" value="小林"> </el-option>
              <el-option label="小马" value="小马"> </el-option>
              <el-option label="思鹏" value="思鹏"> </el-option>
              <el-option label="泽锋" value="泽锋"> </el-option>
            </el-select>
          </el-col>
        </el-form-item>

        <el-form-item label="组件截图：">
          <el-col :span="18">
            <el-input
              type="text"
              size="small"
              clearable
              placeholder="聚焦此处ctrl+v 可快速上传剪贴板上的图片"
              @focus="inputFocus()"
              @blur="inputBlur()"
              style="margin-bottom: 10px"
            ></el-input>
          </el-col>
          <el-col :span="18">
            <el-input
              v-model="editInfo.piclink"
              type="text"
              size="small"
              clearable
              placeholder="可直接复制图片链接填入此处"
              style="margin-bottom: 10px"
            ></el-input>
          </el-col>
          <el-col :span="20">
            <uploadpic
              :piclink="editInfo.piclink"
              :width="375"
              :height="'auto'"
              :is_more="false"
              :is_tip="false"
              @send_pic="onSuccess"
            >
            </uploadpic>
          </el-col>
        </el-form-item>

        <el-form-item label="组件背景：">
          <el-col :span="20">
            <el-radio-group v-model="editInfo.background" size="small">
              <el-radio-button label="1">固定</el-radio-button>
              <el-radio-button label="2">可设置颜色</el-radio-button>
              <el-radio-button label="3">可设置图片</el-radio-button>
              <el-radio-button label="4">可设置颜色和图片</el-radio-button>
            </el-radio-group>
          </el-col>
        </el-form-item>

        <el-form-item label="是否请求接口">
          <el-col :span="12">
            <el-switch
              v-model="editInfo.is_post"
              active-color="#409EFF"
              inactive-color="#DCDFE6"
              active-text=""
              inactive-text=""
              active-value="1"
              inactive-value="0"
            ></el-switch>
          </el-col>
        </el-form-item>

        <el-form-item label="默认设置：" v-if="editInfo.default">
          <el-col :span="10">
            <el-col :span="18">
              <el-input
                clearable
                size="small"
                v-model="editInfo.default.bg"
                placeholder="不填则为transparent"
              >
                <template slot="prepend">默认背景色</template>
              </el-input>
            </el-col>
            <el-col :span="4" :offset="1">
              <el-color-picker
                size="small"
                v-model="editInfo.default.bg"
                show-alpha
              ></el-color-picker>
            </el-col>
          </el-col>

          <el-col :span="24">
            <el-col :span="7">
              <el-input clearable size="small" v-model="editInfo.default.mt">
                <template slot="prepend">默认上间距</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input
                clearable
                size="small"
                v-model="editInfo.default.mtMax"
                placeholder="设置0，则不显示"
              >
                <template slot="prepend">最大值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input clearable size="small" v-model="editInfo.default.mtMin">
                <template slot="prepend">最小值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
          </el-col>

          <el-col :span="24">
            <el-col :span="7">
              <el-input clearable size="small" v-model="editInfo.default.mb">
                <template slot="prepend">默认下间距</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input
                clearable
                size="small"
                v-model="editInfo.default.mbMax"
                placeholder="设置0，则不显示"
              >
                <template slot="prepend">最大值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input clearable size="small" v-model="editInfo.default.mbMin">
                <template slot="prepend">最小值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
          </el-col>

          <el-col :span="24">
            <el-col :span="7">
              <el-input clearable size="small" v-model="editInfo.default.mlr">
                <template slot="prepend">默认左右间距</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input
                clearable
                size="small"
                v-model="editInfo.default.mlrMax"
                placeholder="设置0，则不显示"
              >
                <template slot="prepend">最大值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input
                clearable
                size="small"
                v-model="editInfo.default.mlrMin"
              >
                <template slot="prepend">最小值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
          </el-col>

          <el-col :span="24">
            <el-col :span="7">
              <el-input clearable size="small" v-model="editInfo.default.br">
                <template slot="prepend">默认圆角</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input
                clearable
                size="small"
                v-model="editInfo.default.brMax"
                placeholder="设置0，则不显示"
              >
                <template slot="prepend">最大值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
            <el-col :span="7" :offset="1">
              <el-input clearable size="small" v-model="editInfo.default.brMin">
                <template slot="prepend">最小值</template>
                <template slot="append">px</template>
              </el-input>
            </el-col>
          </el-col>
        </el-form-item>

        <div class="basic_title">参数设置</div>
        <el-form-item label="" label-width="0">
          <el-row :gutter="20">
            <el-col :span="4" style="min-height: 275px">
              <el-col
                style="text-align: right; cursor: move"
                v-for="(item, i) in editInfo.val"
                :key="i"
              >
                <el-tag
                  :type="index == i ? '' : 'info'"
                  closable
                  @click="index = i"
                  @close="delVal(i)"
                >
                  参数{{ i + 1 }}-{{ item.title || "暂无" }}
                </el-tag>
              </el-col>
              <el-col style="text-align: right">
                <el-tag type="info" @click="addVal()">新建参数</el-tag>
              </el-col>
            </el-col>

            <el-col :span="20">
              <el-row
                :gutter="20"
                v-for="(item, i) in editInfo.val"
                :key="i"
                v-show="index === i"
              >
                <el-form label-width="100px">
                  <el-form-item label="参数名称" required>
                    <el-col :span="16">
                      <el-input
                        type="text"
                        clearable
                        size="small"
                        v-model="item.title"
                      >
                      </el-input>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="参数标识" required>
                    <el-col :span="16">
                      <el-input
                        type="text"
                        clearable
                        size="small"
                        placeholder="英文数字下划线"
                        v-model="item.iden"
                      >
                      </el-input>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="参数类型" required>
                    <el-col :span="24">
                      <el-radio-group v-model="item.types" size="small">
                        <el-radio-button
                          :label="item.value"
                          v-for="item in optionsVal"
                          :key="item.value"
                        >
                          {{ item.label }}
                        </el-radio-button>
                      </el-radio-group>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="参数样式">
                    <el-col :span="24">
                      <el-button
                        :loading="$store.state.isLoading"
                        size="mini"
                        type="primary"
                        plain
                        @click="item.style = []"
                      >
                        清空
                      </el-button>
                    </el-col>
                    <el-col :span="24">
                      <el-checkbox-group v-model="item.style" size="small">
                        <el-checkbox-button
                          :label="item.value"
                          v-for="item in styleVal"
                          :key="item.value"
                        >
                          {{ item.label }}
                        </el-checkbox-button>
                      </el-checkbox-group>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="设置显示开关">
                    <el-col :span="12">
                      <el-switch
                        v-model="item.is_show"
                        active-color="#409EFF"
                        inactive-color="#DCDFE6"
                        active-text=""
                        inactive-text=""
                        active-value="1"
                        inactive-value="0"
                      ></el-switch>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="设置链接">
                    <el-col :span="12">
                      <el-switch
                        v-model="item.is_link"
                        active-color="#409EFF"
                        inactive-color="#DCDFE6"
                        active-text=""
                        inactive-text=""
                        active-value="1"
                        inactive-value="0"
                      ></el-switch>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="设置关联组件">
                    <el-col :span="12">
                      <el-switch
                        v-model="item.contact"
                        active-color="#409EFF"
                        inactive-color="#DCDFE6"
                        active-text=""
                        inactive-text=""
                        active-value="1"
                        inactive-value="0"
                      ></el-switch>
                    </el-col>
                  </el-form-item>

                  <el-form-item label="备注">
                    <el-col :span="16">
                      <el-input
                        type="text"
                        clearable
                        size="small"
                        v-model="item.remark"
                      >
                      </el-input>
                    </el-col>
                  </el-form-item>
                </el-form>
              </el-row>
            </el-col>
          </el-row>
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
  </div>
</template>

<script>
import axios from "axios";
import uploadpic from "@/components/page/pic/up_pic";
import { unitSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: unitSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {},
      show_edit: false,
      multipleSelection: [],
      index: -1,
      optionsVal: [
        { label: "接口参数", value: 0 },
        { label: "文本框", value: 1 },
        { label: "上传图片【单张】", value: 2 },
        { label: "上传图片【多张】", value: 5 },
        { label: "icon图标", value: 3 },
        { label: "搜索框", value: 4 },
        { label: "选项框【多个】", value: 6 },
        { label: "表单", value: 7 },
      ],
      styleVal: [
        { label: "字体大小", value: "fontSize" },
        { label: "颜色", value: "color" },
        { label: "背景颜色", value: "background" },
        { label: "边框颜色", value: "borderColor" },
        { label: "边框大小", value: "borderSize" },
        { label: "上间距", value: "marginTop" },
        { label: "下间距", value: "marginBottom" },
        { label: "左间距", value: "marginLeft" },
        { label: "右间距", value: "marginRight" },
        { label: "圆角", value: "borderRadius" },
        { label: "宽度", value: "width" },
        { label: "高度", value: "height" },
        { label: "上内间距", value: "paddingTop" },
        { label: "下内间距", value: "paddingBottom" },
        { label: "左内间距", value: "paddingLeft" },
        { label: "右内间距", value: "paddingRight" },
      ],
    };
  },
  components: { uploadpic },
  created() {
    this.getNewsAll();
    this.$api.getLayout.unit_cate_lists({}).then((res) => {
      if (res.data.code == 200) {
        this.$store.commit("setUnitCate", res.data.result);
      }
    });
  },
  methods: {
    onSuccess(pic) {
      this.editInfo.piclink = pic;
    },
    inputBlur() {
      document.removeEventListener("paste", this.handleImage);
    },
    inputFocus() {
      document.addEventListener("paste", this.handleImage);
    },
    handleImage() {
      const items = (event.clipboardData || event.originalEvent.clipboardData)
        .items;
      let image = null;
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          image = items[i].getAsFile();
          break;
        }
      }
      if (image) {
        var fd = new FormData();
        fd.append("file", image, "file_" + Date.parse(new Date()) + ".jpg");
        axios.post("/api/common/upload/index/", fd).then((res) => {
          if (res.data.code == 200) {
            this.editInfo.piclink = res.data.result;
            this.$message.success("粘贴成功");
          } else if (res.data.code == 400) {
            this.$message.error(res.data.result);
          }
        });
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    deleteLises() {
      //批量删除
      var str = "";
      if (this.multipleSelection.length <= 0) {
        this.$message.error("请选择您要删除的数据");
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
            var data = { id_str: str };
            this.$api.getLayout.unit_del(data).then((res) => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({ text: "操作成功" });
                this.getNewsAll("", this.pageSize);
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          }
        });
      }
    },
    deleteNew(id) {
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
          var data = { id_str: id };
          this.$api.getLayout.unit_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$fnc.alertSuccess({ text: "操作成功" });
              this.getNewsAll(this.searchAll);
            } else {
              this.$fnc.alertError(res.data.code_desc, res.data.result);
            }
          });
        }
      });
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      params.val = JSON.stringify(params.val);
      params.default = JSON.stringify(params.default);
      if (params.id) {
        this.$api.getLayout.unit_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getLayout.unit_saveadd(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      }
    },
    addVal() {
      this.editInfo.val.push({
        title: "",
        iden: "",
        types: "",
        remark: "",
        is_link: "0",
        is_show: "0",
        contact: "0",
        style: [],
      });
      this.index = this.editInfo.val.length - 1;
    },
    delVal(i) {
      this.editInfo.val.splice(i, 1);
      this.index = this.editInfo.val.length - 1;
    },
    editBtn(item) {
      this.index = 0;
      if (item) {
        let val = [];
        if (item.val && item.val != "") {
          val = JSON.parse(item.val);
        }

        this.editInfo = {
          id: item.id,
          title: item.title,
          name: item.name,
          cid: item.cid,
          iden: item.iden,
          piclink: item.piclink,
          background: item.background,
          is_post: item.is_post,
          val: val || [],
          default:
            item.default != ""
              ? JSON.parse(item.default)
              : {
                  bg: "",
                  mt: 10,
                  mtMax: 100,
                  mtMin: -100,
                  mb: 0,
                  mbMax: 100,
                  mbMin: 0,
                  mlr: 12,
                  mlrMax: 100,
                  mlrMin: 0,
                  br: 0,
                  brMax: 100,
                  brMin: 0,
                },
        };
      } else {
        this.editInfo = {
          name: "",
          title: "",
          cid: "",
          iden: "",
          piclink: "",
          background: "1",
          is_post: "0",
          val: [],
          default: {
            bg: "",
            mt: 10,
            mtMax: 100,
            mtMin: -100,
            mb: 0,
            mbMax: 100,
            mbMin: 0,
            mlr: 12,
            mlrMax: 100,
            mlrMin: 0,
            br: 0,
            brMax: 100,
            brMin: 0,
          },
        };
      }
      this.show_edit = true;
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
      this.$api.getLayout.unit_lists(params).then((res) => {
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
.basic_title {
  height: 47px;
  background: #f4f8ff;
  padding: 11px 20px;
  border-radius: 0px 0px 0px 0px;
  margin-bottom: 10px;
  font-family: PingFang SC, PingFang SC;
  font-weight: bold;
  font-size: 18px;
  color: #333333;
  display: flex;
  align-items: center;
}
</style>