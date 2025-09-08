<template>
  <div class="layout_index">
    <div style="width: 100%; background: #fff">
      <el-col :span="24" class="content_title clearfix">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
        <el-col :span="12" class="tr">
          <p style="margin-right: 40px">
            <span class="edit-box-btn" @click="saveLayout">
              <i class="el-icon-edit"></i>
              <span>保存</span>
            </span>
          </p>
        </el-col>
      </el-col>
    </div>

    <div class="layout_box">
      <div class="layout_left">
        <layoutLeft @scroolTopOrBottom="scroolTopOrBottom" />
      </div>
      <div class="layout_center">
        <layoutCenter ref="layoutCenter" />
      </div>
      <div class="layout_right">
        <layoutRight @getAction="getAction" />
      </div>
    </div>
    <preview
      :show="dia_show"
      :info="sel_item"
      @closedia="dia_show = false"
    ></preview>
  </div>
</template>

<script>
//center 展示用的，文件名称就是组件的iden
//right 编辑用的，文件名称就是组件的iden
//item 公用组件
import preview from "@/components/page/index/index-list/index-list-item/preview.vue";
import HeadTitle from "@/components/currency/HeadTitle.vue";
import layoutCenter from "@/components/layout/layout_center";
import layoutLeft from "@/components/layout/layout_left";
import layoutRight from "@/components/layout/layout_right";
import html2canvas from "html2canvas";
import { Loading } from "element-ui";
import { mapState } from "vuex";
export default {
  data() {
    return {
      urlHeader: "",
      sel_item: {},
      dia_show: false,
    };
  },
  created() {
    // this.$store.dispatch("getPlugin");
    this.$store.dispatch("layout/getModule", { id: this.$route.query.id });
    // this.$store.commit("layout/setActive", { iden: "setting", base: 1 });
    this.getUrlHeader();
  },
  components: {
    HeadTitle,
    layoutCenter,
    layoutLeft,
    layoutRight,
    preview,
  },
  computed: {
    ...mapState({
      pageObj: (state) => state.layout.moduleData,
    }),
  },
  methods: {
    getAction(i) {
      if (this.$refs.layoutCenter.$refs[i]) {
        this.$refs.layoutCenter.$refs[i][0].getAction();
      }
    },
    getUrlHeader() {
      this.$api.getSettings
        .findConfig({ iden: "wx_mobile_web" })
        .then((res) => {
          if (res.data.code == 200 && res.data.status == 1) {
            this.urlHeader = res.data.result;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
    },
    scroolTopOrBottom() {
      this.$refs.layoutCenter.scroolTopOrBottom();
    },
    saveLayout() {
      let loadingInstance = Loading.service({
        fullscreen: true,
        text: "提交中，请稍候",
        background: "rgba(0, 0, 0, 0.8)",
      });
      var layoutCenter = this.$refs.layoutCenter.$refs.htmlCanvas;
      var img;
      this.$nextTick(() => {
        this.$store.commit("layout/setActive", { iden: "", base: 1 });
        setTimeout(() => {
          html2canvas(layoutCenter, {
            useCORS: true,
            logging: true,
            allowTaint: false,
            height: 667,
            width: 375,
          }).then((canvas) => {
            // 转成图片，生成图片地址
            img = canvas.toDataURL("image/png");
            console.log(img);
            this.$fnc.imgUploadBase64(img, (pic) => {
              //处理数据
              var params = {};
              try {
                params = JSON.parse(
                  JSON.stringify(this.$store.state.layout.moduleData)
                );
                params.parameter = JSON.stringify(params.parameter || []);
                delete params.created_time;
                delete params.update_time;
              } catch (error) {}

              var infoList = JSON.parse(
                JSON.stringify(this.$store.state.layout.infoList)
              );
              var newInfo = [];
              var obj = {};
              //广告排序  -- 过滤空值
              infoList.forEach((item, i) => {
                if (item.iden != "") {
                  obj = item;
                  obj.sort = i + 1;
                  obj.parameter = JSON.stringify(item.parameter || []);
                  obj.style = JSON.stringify(item.style || []);
                  // vaule
                  let valueOld = JSON.parse(JSON.stringify(item.value));
                  if (valueOld) {
                    for (let v1 in valueOld) {
                      for (let v2 in valueOld[v1]) {
                        //去除为空的style的值
                        if (
                          valueOld[v1][v2] == "" &&
                          v2 != "t" &&
                          v2 != "d" &&
                          v2 != "s" &&
                          v2 != "isl" &&
                          v2 != "iss" &&
                          v2 != "isc" &&
                          v2 != "v" &&
                          v2 != "w" &&
                          v2 != "h" &&
                          v2 != "c"
                        ) {
                          delete valueOld[v1][v2];
                        }
                      }
                    }
                  }
                  obj.value = JSON.stringify(valueOld);
                  delete obj.created_time;
                  delete obj.update_time;
                  delete obj.index;
                  newInfo.push(obj);
                }
              });

              params.info = JSON.stringify(newInfo);
              console.log(newInfo);

              params.id = this.$route.query.id;
              params.piclink = pic;
              this.$api.getLayout.layout_saveedit(params).then((res) => {
                if (res.data.code == 200) {
                  loadingInstance.close();
                  this.$message({
                    message: "提交成功",
                    type: "success",
                  });
                  this.sel_item.iframeurl =
                    this.urlHeader +
                    "/pages/layout/index/index?iden=" +
                    this.$store.state.layout.moduleData.iden +
                    (this.$store.state.layout.moduleData.url
                      ? "&" + this.$store.state.layout.moduleData.url
                      : "");
                  this.sel_item.title =
                    this.$store.state.layout.moduleData.title;
                  this.dia_show = true;
                  this.$store.dispatch("layout/getModule", {
                    id: this.$route.query.id,
                  });
                } else {
                  loadingInstance.close();
                  this.$fnc.alertError(res.data.result);
                }
              });
            });
          });
        }, 500);
      });
    },
  },
};
</script>

<style lang="less">
.layout_index {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  overflow: hidden;

  .layout_box {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    overflow: hidden;
  }

  .layout_left {
    flex: 1;
    min-width: 360px;
    max-width: 360px;
    height: 100%;
    overflow: auto;
    background: #fff;
    box-shadow: 2px 0px 24px #e3e3e3;
  }

  .layout_center {
    flex: 1;
    min-width: 580px;
    height: 100%;
    overflow: auto;

    &::-webkit-scrollbar {
      width: 0;
    }
  }
  .layout_right {
    flex: 1;
    min-width: 580px;
    max-width: 580px;
    height: 100%;
    overflow: auto;
    background: #fff;
    border: 1px solid #e9edef;
    text-align: left;
  }
}
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
::-webkit-scrollbar-thumb {
  width: 6px;
  background: #d9e0ee;
  border-radius: 4px;
}
::-webkit-scrollbar-track {
  background-color: #fbfcff;
}
</style>