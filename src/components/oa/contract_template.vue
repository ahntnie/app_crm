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
        >
          <el-table-column label="合同名称" min-width="100">
            <template slot-scope="scope">{{ scope.row.name }}</template>
          </el-table-column>

          <el-table-column label="合同标题" min-width="100">
            <template slot-scope="scope">{{ scope.row.title }}</template>
          </el-table-column>

          <el-table-column label="公司信息" min-width="200">
            <template slot-scope="scope">
              <p><b>公司名称：</b>{{ scope.row.company_name }}</p>
              <p><b>公司地址：</b>{{ scope.row.company_address }}</p>
              <p><b>公司电话：</b>{{ scope.row.company_tel }}</p>
            </template>
          </el-table-column>

          <el-table-column label="公司LOGO" min-width="120">
            <template slot-scope="scope">
              <el-image
                style="width: 100px; height: 100px"
                :src="scope.row.logo"
                :preview-src-list="[scope.row.logo]"
              >
              </el-image>
            </template>
          </el-table-column>

          <el-table-column label="公司公章" min-width="120">
            <template slot-scope="scope">
              <el-image
                style="width: 100px; height: 100px"
                :src="scope.row.official_seal"
                :preview-src-list="[scope.row.official_seal]"
              >
              </el-image>
            </template>
          </el-table-column>

          <el-table-column label="收款信息" min-width="160">
            <template slot-scope="scope">
              <div
                v-if="
                  scope.row.collection_cn && scope.row.collection_cn.length > 0
                "
              >
                <p v-for="(item, i) in scope.row.collection_cn" :key="i">
                  {{ item.title }}
                </p>
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="140" align="center">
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
                type="success"
                @click="textBtn(scope.row)"
              >
                正文
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                type="warning"
                @click="yulanBtn(scope.row)"
              >
                预览
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="customBtn(scope.row)"
              >
                自定义字段
              </el-button>
              <el-button
                :loading="$store.state.isLoading"
                size="mini"
                @click="deleteNews(scope.row.id)"
                type="danger"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="修改"
      :modal-append-to-body="false"
      :visible.sync="show_edit"
      class="tl size_13"
      width="800px"
    >
      <el-form label-width="120px">
        <el-form-item label="合同名称：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.name"
              size="small"
              placeholder="用于内部识别，不对外展示"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="合同标题：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.title"
              size="small"
              placeholder="合同标题，对外展示"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="公司名称：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.company_name"
              size="small"
              placeholder="请输入公司名称"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="公司地址：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.company_address"
              size="small"
              placeholder="请输入公司地址"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="公司电话：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.company_tel"
              size="small"
              placeholder="请输入公司电话"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="公司LOGO：">
          <el-col :span="18">
            <el-input v-model="editInfo.logo" size="small" clearable></el-input>
            <compressimgUpload
              :onSuccess="onSuccess_logo"
              :pic="editInfo.logo"
              :isOneImg="true"
              :isCropper="false"
              :files="[]"
            ></compressimgUpload>
          </el-col>
        </el-form-item>

        <el-form-item label="公司公章：">
          <el-col :span="18">
            <el-input
              v-model="editInfo.official_seal"
              size="small"
              clearable
            ></el-input>
            <compressimgUpload
              :onSuccess="onSuccess_official_seal"
              :pic="editInfo.official_seal"
              :isOneImg="true"
              :isCropper="false"
              :files="[]"
            ></compressimgUpload>
          </el-col>
        </el-form-item>

        <el-form-item label="收款信息：">
          <el-col :span="18">
            <el-select
              v-model="editInfo.collection"
              placeholder="选填"
              size="small"
              clearable
              multiple
            >
              <el-option
                v-for="item in collection"
                :key="item.id"
                :label="item.title"
                :value="item.id"
              >
              </el-option>
            </el-select>
          </el-col>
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

    <el-dialog
      :close-on-click-modal="false"
      title="正文"
      class="tl size_13"
      width="800px"
      :visible.sync="show_text"
      top="5vh"
    >
      <el-form>
        <el-form-item>
          <el-radio-group
            v-model="textInfo.page"
            size="small"
            @change="changeText($event, item)"
            v-for="(item, i) in textList"
            :key="i"
          >
            <el-radio-button :label="item.page">
              第{{ item.page }}页
            </el-radio-button>
          </el-radio-group>
        </el-form-item>

        <el-form-item>
          <div class="black">
            <div class="ueditor" style="min-height: 680px">
              <ue
                v-model="textInfo.content"
                v-loading="ue_loading"
                v-if="!ue_loading"
                :value="textInfo.content"
                upload-url="/api/common/upload/index/"
                fileName="file"
              />
            </div>
          </div>
        </el-form-item>

        <div class="tc" v-if="textList.length > 0">
          <el-button size="medium" type="primary" @click="subTextBtn">
            保存当前页
          </el-button>
          <el-button
            size="medium"
            type="danger"
            @click="delTextBtn"
            v-if="textList.length > 1"
          >
            删除当前页
          </el-button>
          <el-button size="medium" type="success" @click="addTextBtn">
            添加下一页
          </el-button>
          <el-button size="medium" type="warning" @click="show_yulan = true">
            预览效果
          </el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="预览"
      class="tl size_13"
      width="820px"
      :visible.sync="show_yulan"
      top="5vh"
    >
      <yulan :textList="textList" :textId="textId" />
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="自定义字段"
      class="tl size_13"
      width="900px"
      :visible.sync="show_custom"
    >
      <contractcustom :contractInfo="editInfo" v-if="show_custom" />
    </el-dialog>
  </div>
</template>

<script>
import yulan from "@/components/oa/yulan.vue";
import contractcustom from "@/components/oa/contract_custom.vue";
import ue from "@/components/currency/Ue/ue.vue";
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import { contractTtemplateSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
  data() {
    return {
      userSearchData: contractTtemplateSearchData,
      searchAll: {},
      loading: false,
      list: [],
      pageSize: 10,
      currentPage: 1,
      editInfo: {
        logo: "",
        official_seal: "",
      },
      show_edit: false,
      collection: [],
      show_text: false,
      textList: [],
      textInfo: {},
      textId: {},
      show_yulan: false,
      ue_loading: false,
      show_custom: false,
    };
  },
  components: {
    compressimgUpload,
    ue,
    yulan,
    contractcustom,
  },
  created() {
    this.getNewsAll();
    this.collection_lists();
  },
  methods: {
    customBtn(item) {
      this.editInfo = JSON.parse(JSON.stringify(item));
      this.show_custom = true;
    },
    changeText(val, item) {
      console.log(val, item);
      this.ue_loading = true;
      this.textInfo = JSON.parse(JSON.stringify(item));
      setTimeout(() => {
        this.ue_loading = false;
      }, 200);
    },
    delTextBtn() {
      this.$swal({
        title: `您确定要删除第${this.textInfo.page}页吗`,
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.ue_loading = true;
          if (this.textInfo.id) {
            this.$api.getStation
              .contract_proper_del({ id: this.textInfo.id })
              .then((res) => {
                if (res.data.code == 200) {
                  this.$swal("删除成功！", "您已经删除了这条信息。", "success");
                  this.textBtn(this.textId);
                } else {
                  this.$swal("删除失败！", res.data.result, "error");
                }
              });
          } else {
            var index = this.textList.findIndex((item) => {
              return item.page == this.textInfo.page;
            });
            if (index != -1) {
              this.textList.splice(index, 1);
            }
            if (this.textList && this.textList.length > 0) {
              this.textInfo =
                JSON.parse(
                  JSON.stringify(this.textList[this.textList.length - 1])
                ) || {};
            } else {
              this.textInfo = {};
            }
          }
          setTimeout(() => {
            this.ue_loading = false;
          }, 200);
        }
      });
    },
    addTextBtn() {
      this.$swal({
        title: `请确认您已经保存当前内容`,
        text: "未保存当前页，数据将自动清空，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "已保存，添加下一页",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.ue_loading = true;
          try {
            var page = this.textList[this.textList.length - 1].page;
          } catch {
            var page = 0;
          }
          this.textList.push({
            content: "",
            page: Number(page) + 1,
          });
          this.textInfo = {
            content: "",
            page: Number(page) + 1,
          };
          setTimeout(() => {
            this.ue_loading = false;
          }, 200);
        }
      });
    },
    subTextBtn() {
      var params = JSON.parse(JSON.stringify(this.textInfo)) || {};
      params.cid = this.textId.id;
      if (params.id) {
        this.$api.getStation.contract_proper_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "保存成功" });
            this.textBtn(this.textId);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      } else {
        this.$api.getStation.contract_proper_saveadd(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "保存成功" });
            this.textBtn(this.textId);
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
      }
    },
    textBtn(val) {
      this.textId = val;
      this.$api.getStation
        .contract_proper_lists_all({ id: val.id })
        .then((res) => {
          if (res.data.code == 200) {
            this.textList = res.data.result || [];
            if (!this.textInfo.page) {
              if (this.textList && this.textList[0]) {
                this.textInfo = JSON.parse(JSON.stringify(this.textList[0]));
              } else {
                this.textList.push({
                  content: "",
                  page: "1",
                });
                this.textInfo = {
                  content: "",
                  page: "1",
                };
              }
            }
            this.show_text = true;
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
    },
    yulanBtn(val) {
      this.textId = val;
      this.$api.getStation
        .contract_proper_lists_all({ id: val.id })
        .then((res) => {
          if (res.data.code == 200) {
            this.textList = res.data.result || [];
            this.show_yulan = true;
          } else {
            this.$fnc.alertError(res.data.result);
          }
        });
    },

    onSuccess_official_seal(pic) {
      this.editInfo.official_seal = pic;
    },
    onSuccess_logo(pic) {
      this.editInfo.logo = pic;
    },
    addBtn() {
      var params = JSON.parse(JSON.stringify(this.editInfo));
      if (params.collection) {
        params.collection = JSON.stringify(params.collection);
      }
      if (params.collection_cn) {
        delete params.collection_cn;
      }
      if (params.id) {
        this.$api.getStation.contract_template_saveedit(params).then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "操作成功" });
            this.getNewsAll(this.searchAll);
            this.show_edit = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
      } else {
        this.$api.getStation.contract_template_saveadd(params).then((res) => {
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
    deleteNews(id) {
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
          var data = { id };
          this.$api.getStation.contract_template_del(data).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", "您已经删除了这条信息。", "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    editBtn(item) {
      if (item) {
        this.editInfo = JSON.parse(JSON.stringify(item));
        if (this.editInfo.collection) {
          this.editInfo.collection = JSON.parse(this.editInfo.collection);
        } else {
          this.editInfo.collection = "";
        }
      } else {
        this.editInfo = {
          logo: "",
          official_seal: "",
          collection: "",
        };
      }
      this.show_edit = true;
    },
    reload() {
      this.getNewsAll(this.searchAll);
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
      this.$api.getStation.contract_template_lists(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
    collection_lists() {
      this.$api.getStation.collection_lists_all({}).then((res) => {
        if (res.data.code == 200) {
          this.collection = res.data.result;
        }
      });
    },
  },
};
</script>

<style>
</style>