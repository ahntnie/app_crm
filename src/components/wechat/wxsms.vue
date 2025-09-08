<template>
  <div class="clearfix">
    <tableComponents :pagination="{ currentPage, pageSize, total: list.all_num }" :isHaveExport="false"
      :isHavePagination="false" :isHaveAdd="false" :isShow="false" :isShowBottom="false">
      <template v-slot:table>
        <el-row>
          <el-col :span="24">
            <ul class="navs">
              <li @click="getTemplateItem(item, i)" v-for="(item, i) in templateList" :key="i"
                :class="{ active: templateIndex == i }">
                {{ item.title }}
              </li>
            </ul>
            <div class="sups_tub clearfix mgt15" style="margin-top: 15px; position: inherit;">
              <div class="tabcontent">
                <div class="tabitem" v-for="(item, i) in templateItemList" :key="i">
                  <a href :class="{ template_item_active: templateItemIndex == i }" @click.prevent="getSmsInfo(item, i)"
                    class="f_l">{{ item.title }}</a>
                </div>
              </div>
            </div>
            <h1 class="sup-right-title tl">消息编辑</h1>
            <div id="diy-phone-boxx">
              <div class="f_l floatBox-width mgt40" style="
                  position: relative;
                  padding-right: 54px;
              
                ">
                <el-form :rules="formYZ" ref="form" class="tl form_mar" label-width="100px" :model="form">
                  <el-form-item class="info_label from_label" style="margin-bottom: 20px !important; width: 100%"
                    label="站内信消息">
                    <el-input type="textarea" style="flex: 0 0 55%;" :rows="6" clearable placeholder="请输入"
                      v-model="form.content" autocomplete="off"></el-input>
                    <!-- <editor class="editor_wx" :config="config" v-model="form.content"
                      upload-url="/api/common/upload/index/" fileName="file" /> -->
                    <ul class="message-addon">
                      <li>点击插入：</li>
                      <li class="j-msgAddon-txt" v-for="(item, i) in form.op" @click="addContent(item)" :key="i">
                        {{ item }}
                      </li>
                    </ul>
                  </el-form-item>

                  <el-form-item label="微信消息" style="margin-bottom: 15px !important">
                    <el-input size="small" maxlength="20" v-model="form.bottom">
                      <span slot="append">消息最多20个字符</span>
                    </el-input>
                  </el-form-item>
                  <!-- <el-form-item class="hongxing"
                            label="微信发送">
                            <switchc :value="form.wx_show"
                                text="开启|关闭"
                                @change="getIskeckWx"></switchc>
                        </el-form-item>
                        <el-form-item class="hongxing"
                            label="APP发送">
                            <switchc :value="form.app_show"
                                @change="getIskeckApp"
                                text="开启|关闭"></switchc>
                        </el-form-item> -->
                  <!-- <el-form-item class="hongxing"
                            label="站内信发送">
                            <switchc :value="form.web_show"
                                @change="getIskeckWeb"
                                text="开启|关闭"></switchc>
                        </el-form-item> -->
                  <!-- <el-form-item class="hongxing" label="短信发送">
              <switchc :value="form.tel_show" @change="getIskeckTel" text="开启|关闭"></switchc>
            </el-form-item>-->
                  <el-form-item align="center" style="margin-top: 65px;">
                    <el-button :loading="$store.state.isLoading" type="primary"
                      style="background-color: #025DF4;width: 268px;height: 50px;" @keydown.13="editSave"
                      @click="editSave">确认</el-button>
                  </el-form-item>
                </el-form>
              </div>
              <div id="diy-phone" class="mgt50" style="margin-left: 54px">
                <div class="diy-phone-header">
                  <div class="diy-phone-title2">微信消息通知预览</div>
                </div>
                <div class="diy-phone-contain" id="j-materialPrev">
                  <dl class="materialPrePanel mgt20 tl">

                    <dt v-if="form.content">
                      <div class="single-summary pd10" style="font-weight: bold;color: #333;margin-bottom: 10px;">{{
                        templateItemList[templateItemIndex].title }}</div>
                      <div class="single-summary pd10" style="font-size: 12px;" v-html="form.content"></div>
                    </dt>
                  </dl>
                  <dl class="materialPrePanel mgt20 bgcfff border" v-if="form.types == 2">
                    <dt class="mb10 mt10" v-if="zhuTitle">
                      <a href="awdfr" target="_blank">
                        <div class="cover-wrap">
                          <img :src="$fnc.getImgUrl(zhuTitle.piclink)" class="img-cover" />
                        </div>
                        <h2 class="w262">{{ zhuTitle.title }}</h2>
                      </a>
                    </dt>
                    <dd class="newWidth" v-show="fuTitle" :key="i" v-for="(item, i) in fuTitle">
                      <a class="border-top_1 p" href target="_blank">
                        <h3>{{ item.title }}</h3>
                        <div class="pic">
                          <img :src="$fnc.getImgUrl(item.piclink)" class="img-cover" />
                        </div>
                      </a>
                    </dd>
                  </dl>
                  <img v-if="form.types == 3 && imgUrl" :src="imgUrl" alt />
                </div>
                <i class="diy-phone-footer"></i>
              </div>
            </div>
          </el-col>
        </el-row>
      </template>
    </tableComponents>
    <!-- <el-col :span="22" class="men_add">
      <el-card shadow="always" >
        <el-button
          :loading="$store.state.isLoading"
          @click="editSave"
          type="primary"
          style="background-color: #025DF4;width: 268px;height: 50px;"
          @keydown.13="editSave"
          >保存</el-button
        >
      </el-card>
    </el-col> -->
  </div>
</template>

<style lang="less" scoped>
#diy-phone {
  width: auto;
}

#diy-phone-boxx {
  display: flex;

  .from_label_l {
    width: 70%;
  }

  .floatBox-width {
    flex: 0 0 65%;
  }
}

/deep/.table-content {
  padding: 20px 20px;
}

.navs {
  height: 50px;
  display: flex;
  align-items: center;
}

.navs li {
  flex: 1;
  padding: 0px 10px 0 30px;
  line-height: 50px;
  background: #f3f3f3;
  display: inline-block;
  color: #333;
  position: relative;
  margin-right: 10px;
  font-size: 16px;
}

.navs li:after {
  content: "";
  display: block;
  border-top: 25px solid #f3f3f3;
  border-bottom: 25px solid #f3f3f3;
  border-left: 25px solid #fff;
  position: absolute;
  right: -25px;
  top: 0;
}

.navs li:after {
  content: "";
  display: block;
  border-top: 25px solid transparent;
  border-bottom: 25px solid transparent;
  border-left: 25px solid #f3f3f3;
  position: absolute;
  right: -25px;
  top: 0;
  z-index: 1;
}

.navs li:before {
  content: "";
  display: block;
  border-top: 25px solid #f3f3f3;
  border-bottom: 25px solid #f3f3f3;
  border-left: 25px solid #fff;
  position: absolute;
  left: 0px;
  top: 0;
}

.navs li:first-child {
  border-radius: 4px 0 0 4px;
  padding-left: 25px;
}

.navs li:last-child,
.cssNavEnd {
  border-radius: 0px 4px 4px 0px;
  padding-right: 25px;
}

.navs li:first-child:before {
  display: none;
}

.navs li:last-child:after,
.cssNavEnd:after {
  display: none;
}

.navs li.active {
  background-color: #025df4;
  color: #fff;
}

.navs li.active:after {
  border-left-color: #025df4;
  color: #fff;
}

.navs li.active:before {
  border-top: 25px solid #025df4;
  border-bottom: 25px solid #025df4;
  border-left: 25px solid #fff;
  color: #fff;
}

/deep/.tabitem a {
  background: #f5f6f8;
  min-height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8c8c8c;
}

/deep/.template_item_active {
  background: #e6f2ff !important;
  color: #2488ff !important;
}

/deep/.sup-right-title {
  position: relative;
  padding-left: 10px;
}

/deep/.sup-right-title::after {
  content: "";
  position: absolute;
  left: 0%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 3px;
  height: 14px;
  background: #0042f2;
}

/deep/.editor_wx {
  height: 300px;
}

/deep/.editor_wx .ql-editor {
  height: 251px;
}

/deep/.editor_wx .ql-snow {
  border: none;
  background: #f7f7f7;
}

/deep/.editor_wx #toolbar {
  border: none;
  height: 30px;
  background: transparent;
  padding: 0 5px;
  background: #f7f7f7;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
}

/deep/.editor_wx .ql-formats {
  background: #f7f7f7;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
}

.message-addon {
  position: absolute;
  right: 0;
  top: 0;
  display: flex;
  align-items: center;

  li {
    color: #025df4;
    position: relative;
  }

  .j-msgAddon-txt {
    padding-right: 20px;
  }

  .j-msgAddon-txt::after {
    position: absolute;
    content: " ";
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    width: 2px;
    height: 12px;
    background: #8c8c8c;
  }

  .j-msgAddon-txt:last-child:after {
    background: transparent;
  }

  li:first-child {
    color: #f56c6c;
  }
}

.form_mar {
  /deep/.el-form-item__content .el-input-group {
    vertical-align: middle;
  }

  /deep/.el-input__inner {
    background: #f7f7f7;
    border: none;
    height: 51px;
  }

  /deep/.el-input-group__append {
    border: none;
    color: #025df4;
  }
}

/deep/#diy-phone {
  border: none;
  background: #f7f7f7;
  width: 375px;
  padding: 0 40px;
  border-radius: 0;
  margin-bottom: 0;
  margin-top: -80px;
  position: relative;
}

#diy-phone::after {
  position: absolute;
  left: -54px;
  top: 0;
  height: 100%;
  width: 1px;
  content: "";
  background: #ebedf0;
}

.diy-phone-title2 {
  margin: 30px 0;
  font-size: 20px;
  font-weight: bold;
}

/deep/.materialPrePanel {
  width: 100%;
  padding: 15px 18px;
  background: #fff;
  border-radius: 10px 10px;
}

/deep/.diy-phone-contain {
  border: none;
  width: 100%;
}

/deep/.single-summary {
  border: none;
  padding: 0 0;
}

/deep/#diy-phone-boxx .floatBox-width {
  flex: 0 0 70%;
}
</style>

<script>
import switchc from "../currency/Swich";
// import editor from "@/components/currency/editor.vue";
export default {
  components: {
    // editor,
    switchc,
  },
  data() {
    return {
      currentPage: 1,
      list: [],
      pageSize: 10,
      labelPosition: "top",
      showTitle: true,
      form: {
        content: "",
        title: "",
        wx_show: "",
        app_show: "",
        web_show: "",
        tel_show: "",
        bottom: "",
        id: "",
      },
      formYZ: {},
      config1: {
        initialFrameWidth: 1200,
        initialFrameHeight: 115,
        wordCount: false,
        initialContent: "",
        enableAutoSave: false,
        toolbars: [["removeformat", "link", "unlink"]],
      },
      config: {
        qllink: true,
      },
      UEditorUrl: "",
      templateList: [],
      templateItemList: [],
      templateIndex: 0,
      templateItemIndex: "468413524531",
      insertList: ["{插入ID号}", "{插入昵称}", "{插入店铺}", "{插入会员个数}"],
      UEditorSuess: false,
    };
  },
  methods: {
    getTemplateList() {
      var data = {};
      this.$api.getWechat.getTemplateList(data).then((res) => {
        if (res.data.code == 200 && res.data.status == 1) {
          this.templateList = res.data.result;
          this.getTemplateItem(this.templateList[0]);
        }
      });
    },
    getTemplateItem(item, index) {
      this.form = {
        content: "",
        title: "",
        wx_show: "0",
        app_show: "0",
        web_show: "0",
        tel_show: "0",
        bottom: "",
        id: "",
      };
      index = index || 0;
      this.templateIndex = index;
      this.templateItemIndex = "468413524531";
      var params = { tid: item.id };
      this.$api.getWechat.getWxSms(params).then((res) => {
        if (
          res.data.code == 200 &&
          res.data.status == 1 &&
          res.data.result.length > 0
        ) {
          this.templateItemList = res.data.result;

          this.templateItemIndex = 0;
          this.form = res.data.result[0];
        }
      });
    },
    getSmsInfo(item, i) {
      this.templateItemIndex = i;
      if (item.content == "") {
        item.content = "";
      }
      if (item.bottom == "") {
        item.bottom = "";
      }
      if (item) {
        this.form = item;
      }
    },
    addContent(item) {
      var str = this.form.content;
      str = str.replace(/<p>|<\/p>/g, "");
      this.form.content = str + item;
    },
    editSave() {
      if (this.form.content == "") {
        this.$fnc.alertError("错误", "内容不能为空");
        return false;
      }
      var params = {};
      if (this.form.bottom == "") {
        this.form.bottom = "";
      }
      params.id = this.form.id || "";
      params.title = this.form.title || "";
      params.content = this.form.content || "";
      params.tid = this.form.tid || "";
      params.wx_show = this.form.wx_show || "";
      params.app_show = this.form.app_show || "";
      params.web_show = this.form.web_show || "";
      params.tel_show = this.form.tel_show || "";
      params.bottom = this.form.bottom || "";

      this.$api.getWechat.uadateWxSms(params).then((res) => {
        if (res.data.code == 200 && res.data.result) {
          this.$fnc.alertSuccess({ text: "保存成功" }); //成功弹出框
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
        }
      });
    },
    getIskeckWx(val) {
      this.form.wx_show = val;
    },
    getIskeckApp(val) {
      this.form.app_show = val;
    },
    getIskeckWeb(val) {
      this.form.web_show = val;
    },
    getIskeckTel(val) {
      this.form.tel_show = val;
    },

    getS(s) {
      this.UEditorSuess = s;
    },
  },
  created() {
    this.UEditorUrl = "";
    this.getTemplateList();
  },
  watch: {},
  mounted() { },
  computed: {},
};
</script>
