<template>
  <div>
    <div class="layout_right_title">
      <i class="el-icon-s-tools"></i>
      <span>编辑【{{nowIndex}}-{{ partListCon.iden }}】</span>
      <div>
        <el-switch
          class="zdySwith"
          :width="82"
          :value="partListCon.show"
          active-color="#55a6fd"
          @change="setInfoList($event, 'show')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </div>
    </div>
    <el-form ref="form" :model="partListCon" label-width="110px" size="small">
      <el-collapse :value="activeNames">
        <el-collapse-item
          title="请求设置"
          name="iden"
          v-if="partListCon.action != '-1'"
        >
          <el-form-item label="请求参数">
            <el-row
              style="
                font-size: 12px;
                color: #727272;
                line-height: 1.6;
                margin-top: 7px;
              "
            >
              固定参数【例：isOrder=1&isPay=2】。Get参数【例：tshare】。页面参数返回【例：sid】
            </el-row>
            <el-button
              :loading="$store.state.isLoading"
              size="mini"
              type="primary"
              plain
              @click="addInfoParameter()"
            >
              添加
            </el-button>
            <el-row v-for="(par, p) in partListCon.parameter" :key="p">
              <el-col :span="24"> 参数 {{ p + 1 }}： </el-col>
              <el-col :span="24">
                <el-col :span="20">
                  <el-radio-group
                    @input="setInfoParameter($event, 't', p)"
                    :value="par.t"
                    size="mini"
                  >
                    <el-radio-button label="0">固定参数</el-radio-button>
                    <el-radio-button label="1">Get参数</el-radio-button>
                    <el-radio-button label="2">页面参数返回</el-radio-button>
                  </el-radio-group>
                </el-col>

                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    size="mini"
                    type="danger"
                    plain
                    @click="delInfoParameter(p)"
                  >
                    删除
                  </el-button>
                </el-col>
              </el-col>
              <el-col :span="24" style="margin: 10px 0">
                <el-input
                  @input="setInfoParameter($event, 'v', p)"
                  :value="par.v"
                >
                </el-input>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item label="请求接口">
            <el-row
              style="
                font-size: 12px;
                color: #727272;
                line-height: 1.6;
                margin-top: 7px;
              "
            >
              例：/mobile/product/lists。填写完毕后，请点击‘请求’按钮获取接口数据
            </el-row>
            <el-input
              type="textarea"
              @input="setInfoList($event, 'action')"
              :value="partListCon.action"
            >
            </el-input>
            <el-button
              :loading="$store.state.isLoading"
              size="mini"
              type="primary"
              plain
              style="margin-top: 6px"
              @click="getAction()"
            >
              请求
            </el-button>
          </el-form-item>
        </el-collapse-item>

        <el-collapse-item
          title="样式设置"
          name="style"
          v-if="
            (partListCon.style && partListCon.style.length > 1) ||
            (partListCon.style[0] && partListCon.style[0].c > 1)
          "
        >
          <styleItem
            :item="item"
            :index="i"
            @input="updateInput"
            v-for="(item, i) in partListCon.style"
            :key="i"
          />
        </el-collapse-item>
      </el-collapse>

      <div style="padding-top: 20px">
        <el-row>
          <el-col :span="6">
            <el-tabs tab-position="left" :value="index" @tab-click="tabClick">
              <el-tab-pane
                :label="item.t"
                v-for="(item, i) in partListCon.value"
                :key="i"
                :name="i + ''"
              >
              </el-tab-pane>
            </el-tabs>
          </el-col>

          <el-col :span="18">
            <valueItem
              v-if="partListCon.value[index]"
              :item="partListCon.value[index]"
              :index="index"
              @input="updateInput"
            />
          </el-col>
        </el-row>
      </div>
    </el-form>
  </div>
</template>

<script>
import { mapState } from "vuex";
import uploadpic from "@/components/page/pic/up_pic";
import styleItem from "@/components/layout/item/style_item";
import valueItem from "@/components/layout/item/value_item";
export default {
  data() {
    return {
      activeNames: ["value"], //, "style"
      index: "0",
    };
  },
  components: {
    uploadpic,
    styleItem,
    valueItem,
  },
  computed: {
    ...mapState({
      active: (state) => state.layout.active,
      nowIndex: (state) => state.layout.nowIndex,
      infoList: (state) => state.layout.infoList,
    }),
    partListCon() {
      if (this.nowIndex >= 0) {
        return this.infoList[this.nowIndex];
      } else {
        return {};
      }
    },
  },
  watch: {
    partListCon() {
      this.index = "0";
    },
  },
  methods: {
    getAction() {
      this.$emit("getAction", "layout" + this.nowIndex);
    },
    tabClick(i) {
      this.index = i.name + "";
    },
    delInfoParameter(index) {
      this.$store.commit("layout/delInfoItem", {
        key: this.nowIndex, //组件位置
        name: "parameter", //修改位置
        index: index, //删除位置
      });
    },
    setInfoParameter(e, field, index) {
      this.$store.commit("layout/setInfoItem", {
        key: this.nowIndex, //组件位置
        index: index, //当前修改位置
        name: "parameter", //修改位置
        field: field, //修改字段
        val: e, //值
      });
    },
    addInfoParameter() {
      this.$store.commit("layout/addInfoItem", {
        key: this.nowIndex, //组件位置
        name: "parameter", //修改位置
        date: {
          v: "",
          t: "0", //get 0 固定 1 返回参数 2
        },
      });
    },
    updateInput(obj) {
      this.$store.commit("layout/setInfoItem", {
        key: this.nowIndex, //组件位置
        index: obj.index, //当前修改位置
        name: obj.name, //修改位置
        field: obj.field, //修改字段
        val: obj.val, //值
      });
    },
    setInfoList(e, name) {
      this.$store.commit("layout/setInfoList", {
        key: this.nowIndex, //组件位置
        name: name, //修改位置
        val: e, //值
      });
    },
  },
};
</script>

<style lang="less" scoped>
/deep/.el-tabs__item {
  min-width: 110px;
  padding: 0 14px;
}
</style>