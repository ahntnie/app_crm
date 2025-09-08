<template>
  <div>
    <div
      class="layout_right_title"
      style="margin-bottom: 20px; border-bottom: 1px solid #ebeef5"
    >
      <i class="el-icon-s-tools"></i>
      <span>编辑</span>
    </div>
    <el-form ref="form" :model="pageObj" label-width="110px" size="small">
      <el-form-item label="列表标题" required>
        <el-input
          @input="updateInput($event, 'title')"
          :value="pageObj.title"
          placeholder="请输入列表标题"
        >
        </el-input>
      </el-form-item>
      <el-form-item label="是否需要登录">
        <el-switch
          class="zdySwith"
          :width="82"
          :value="pageObj.is_login"
          active-color="#55a6fd"
          @change="updateInput($event, 'is_login')"
          inactive-color="#ffffff"
          active-text="是"
          inactive-text="否"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item>

      <!-- <el-form-item label="是否显示底部">
        <el-switch
          class="zdySwith"
          :width="82"
          :value="pageObj.is_bottom"
          active-color="#55a6fd"
          @change="updateInput($event, 'is_bottom')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item> -->

      <el-collapse v-model="activeNames">
        <el-collapse-item title="内容样式" name="1">
          <el-form-item label="背景底色">
            <el-col :span="2">
              <el-color-picker
                @change="updateInput($event, 'background_colors')"
                :value="pageObj.background_colors"
              ></el-color-picker>
            </el-col>
            <el-col :span="20" :offset="1">
              <el-input
                @input="updateInput($event, 'background_colors')"
                :value="pageObj.background_colors"
              >
                <template slot="append">
                  <div @click="updateInput('#f3f3f3', 'background_colors')">
                    重置
                  </div>
                </template>
              </el-input>
            </el-col>
          </el-form-item>

          <el-form-item label="背景底图">
            <uploadpic
              :piclink="pageObj.background_pic || ''"
              width="80"
              height="80"
              iconSize="40px"
              :real_width="'750px'"
              :real_height="'不限制'"
              :is_more="false"
              @send_pic="loadSuccess($event, 'background_pic')"
            >
            </uploadpic>
          </el-form-item>
        </el-collapse-item>
        <el-collapse-item title="请求内容" name="2">
          <el-form-item label="Get参数">
            <el-input
              @input="updateInput($event, 'url')"
              :value="pageObj.url"
              placeholder="例：id=1&sid=1；用于预览页面"
            >
            </el-input>
          </el-form-item>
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
              @click="addParameter()"
            >
              添加
            </el-button>
            <el-row v-for="(par, p) in pageObj.parameter" :key="p">
              <el-col :span="24"> 参数 {{ p + 1 }}： </el-col>
              <el-col :span="24">
                <el-col :span="20">
                  <el-radio-group
                    @input="updateParameter($event, 't', p)"
                    :value="par.t"
                    size="mini"
                  >
                    <el-radio-button label="0">固定参数</el-radio-button>
                    <el-radio-button label="1">Get参数</el-radio-button>
                  </el-radio-group>
                </el-col>

                <el-col :span="4">
                  <el-button
                    :loading="$store.state.isLoading"
                    size="mini"
                    type="danger"
                    plain
                    @click="delParameter(p)"
                  >
                    删除
                  </el-button>
                </el-col>
              </el-col>
              <el-col :span="24" style="margin: 10px 0">
                <el-input
                  @input="updateParameter($event, 'v', p)"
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
              @input="updateInput($event, 'action')"
              :value="pageObj.action"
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
        <el-collapse-item title="分享内容 [小程序端]" name="3">
          <el-form-item label="分享图片">
            <uploadpic
              :piclink="pageObj.share_piclink || ''"
              width="80"
              height="80"
              iconSize="40px"
              :real_width="'500px'"
              :real_height="'400px 不超过200KB'"
              :is_more="false"
              @send_pic="loadSuccess($event, 'share_piclink')"
            >
            </uploadpic>
          </el-form-item>

          <el-form-item label="页面分享描述">
            <el-input
              @input="updateInput($event, 'share_title')"
              :value="pageObj.title"
              placeholder="不单独设置页面分享图片、描述时使用商城分享设置的分享描述"
            >
            </el-input>
          </el-form-item>
        </el-collapse-item>
      </el-collapse>
    </el-form>
  </div>
</template>

<script>
import { mapState } from "vuex";
import uploadpic from "@/components/page/pic/up_pic";
export default {
  data() {
    return {
      activeNames: ["1", "2", "3"],
    };
  },
  components: {
    uploadpic,
  },
  computed: {
    ...mapState({
      pageObj: (state) => state.layout.moduleData,
    }),
  },
  methods: {
    getAction() {
      this.$store.dispatch("layout/getActionInfo", this.pageObj);
    },
    updateParameter(e, name, index) {
      this.$store.commit("layout/updateParameter", {
        val: e,
        name: name,
        index: index,
      });
    },
    delParameter(index) {
      this.$store.commit("layout/delParameter", index);
    },
    addParameter() {
      this.$store.commit("layout/addParameter", {
        v: "",
        t: "0", //get 0 固定 1 返回参数 2
      });
    },
    updateInput(e, type) {
      this.$store.commit("layout/setBaseEdit", { label: type, val: e });
    },
    loadSuccess(pic, label) {
      this.$store.commit("layout/setBaseEdit", { label: label, val: pic });
    },
  },
};
</script>

<style lang="less" scoped>
</style>