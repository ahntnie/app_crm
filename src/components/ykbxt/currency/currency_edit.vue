<template>
  <div v-loading="loading">
    <el-row class="content-head" style="width:100%">
      <el-col :span="24" class="content_title">
        <el-col :span="12">
          <HeadTitle></HeadTitle>
        </el-col>
      </el-col>
    </el-row>
    <el-row class="content_edit pd_10_20" style="margin:20px">
      <el-form label-width="120px">
        <el-form-item label="币种名称">
          <el-col :span="8">
            <el-input size="small" placeholder="币种名称" v-model="editInfo.title" clearable></el-input>
          </el-col>
        </el-form-item>
        
        <el-form-item label="副标题">
          <el-col :span="8">
            <el-input size="small" placeholder="币种名称" v-model="editInfo.desc" clearable></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="图标">
          <el-col :span="8" class="tl">
            <el-input size="small" v-model="editInfo.piclink" autocomplete="off"></el-input>
            <uploadpic
              :piclink="editInfo.piclink"
              :width="100"
              :height="100"
              :real_width="50"
              :real_height="50"
              :is_more="false"
              @send_pic="onSuccess"
            ></uploadpic>
          </el-col>
        </el-form-item>

        <el-form-item label="名称">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的名称"
              v-model="editInfo.name"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="发行时间">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的发行时间"
              v-model="editInfo.publish"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="全网市值">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的全网市值"
              v-model="editInfo.market"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="全网24小时成交">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的全网24小时成交"
              v-model="editInfo.deal"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="流通数量">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的流通数量"
              v-model="editInfo.circulation"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="发行总量">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的发行总量"
              v-model="editInfo.issuance"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="24小时换手">
          <el-col :span="8">
            <el-input
              size="small"
              placeholder="概况-发行数据中的24小时换手"
              v-model="editInfo.change"
              clearable
            ></el-input>
          </el-col>
        </el-form-item>

        <el-form-item label="技术模型">
          <el-col :span="20">
            <ue
              v-model="editInfo.technical"
              :value="editInfo.technical"
              upload-url="/api/common/upload/index/"
              fileName="file"
            />
          </el-col>
        </el-form-item>
        <el-form-item label="经济模型">
          <el-col :span="20">
            <ue
              v-model="editInfo.economic"
              :value="editInfo.economic"
              upload-url="/api/common/upload/index/"
              fileName="file"
            />
          </el-col>
        </el-form-item>
        <el-form-item label="团队">
          <el-col :span="20">
            <ue
              v-model="editInfo.team"
              :value="editInfo.team"
              upload-url="/api/common/upload/index/"
              fileName="file"
            />
          </el-col>
        </el-form-item>
        <el-form-item label="项目简介">
          <el-col :span="20">
            <ue
              v-model="editInfo.project"
              :value="editInfo.project"
              upload-url="/api/common/upload/index/"
              fileName="file"
            />
          </el-col>
        </el-form-item>
        <el-form-item label="相关链接">
          <el-col :span="20">
            <ue
              v-model="editInfo.related"
              :value="editInfo.related"
              upload-url="/api/common/upload/index/"
              fileName="file"
            />
          </el-col>
        </el-form-item>
      </el-form>
    </el-row>

    <div class="footBtn">
      <el-button :loading="$store.state.isLoading" type="primary" @click="subForm">保存</el-button>
    </div>
  </div>
</template>
<script>
import HeadTitle from "@/components/currency/HeadTitle.vue";
import uploadpic from "@/components/page/pic/up_pic";
import ue from "@/components/currency/Ue/ue.vue";
export default {
  data() {
    return {
      loading: false,
      editInfo: {},
    };
  },
  created() {
    this.loading = true;
    this.getCoinCurrencyEdit();
  },
  components: {
    HeadTitle,
    uploadpic,
    ue,
  },
  mounted() {},
  methods: {
    subForm() {
      this.$api.getCoin
        .get_coin_currency_editsave(this.editInfo)
        .then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "修改成功" });
            this.$router.go(-1);
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
    },
    onSuccess(pic) {
      this.editInfo.piclink = pic;
    },
    getCoinCurrencyEdit() {
      this.$api.getCoin
        .get_coin_currency_edit({ id: this.$route.query.id })
        .then((res) => {
          if (res.data.code == 200) {
            this.editInfo = res.data.result;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
          this.loading = false;
        });
    },
  },
  watch: {},
};
</script>

<style lang="less" scoped>
.footBtn {
  line-height: 70px;
  width: 100%;
  background: #ffffff;
  text-align: center;
  position: fixed;
  bottom: 0;
  z-index: 11 !important;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
</style>