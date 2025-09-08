<template>
  <div v-if="partListCon">
    <el-form ref="form" :model="partListCon" label-width="100px" size="small">
      <el-form-item label="显示模块">
        <el-switch
          class="zdySwith"
          :width="82"
          :value="partListCon.show"
          active-color="#13ce66"
          @change="updateInput($event, 'show')"
          inactive-color="#ffffff"
          active-text="显示"
          inactive-text="隐藏"
          active-value="1"
          inactive-value="0"
        ></el-switch>
      </el-form-item>

      <el-form-item label="标题">
        <!-- <el-input
          @input="updateInput($event, 'title')"
          :value="partListCon.title"
          placeholder="请输入标题"
        >
        </el-input> -->
        <ue
          v-model="partListCon.text"
          :value="partListCon.text"
          @input="updateInput($event, 'text')"
          style="width: 100%"
          upload-url="/api/common/upload/index/"
          fileName="file"
        />
      </el-form-item>
      <el-form-item label="链接到">
        <el-col :span="16">
          <el-input
            :value="partListCon.links"
            @input="updateInput($event, 'links')"
            class="mar-input"
          ></el-input>
          <el-input
            :value="partListCon.other"
            @input="updateInput($event, 'other')"
          ></el-input>
        </el-col>
        <el-col :span="6" class="mar_lf_15">
          <LinkMenu @sendRow="getSendRow($event)" :index="0"></LinkMenu>
        </el-col>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
import uploadpic from "@/components/page/pic/up_pic";
import LinkMenu from "@/components/currency/Link_menu.vue";
import { mapState, mapGetters } from "vuex";
import ue from "@/components/currency/Ue/ue.vue";
export default {
  data() {
    return {};
  },
  computed: {
    ...mapGetters(["partListConConss"]),
    ...mapState({
      active: (state) => state.modulePage.active,
      activeBnnerIndex: (state) => state.modulePage.bannerNowIndex,
      allbanner: (state) => state.modulePage.allbanner,
    }),
    partListCon() {
      if (this.activeBnnerIndex >= 0) {
        return this.allbanner[this.activeBnnerIndex];
      } else {
        return {};
      }
    },
  },
  components: {
    uploadpic,
    LinkMenu,
    ue,
  },
  created() {},
  mounted() {},
  methods: {
    del_banneritem(i) {
      this.$store.commit("del_sonbanner_item", {
        key: this.activeBnnerIndex,
        index: i,
      });
    },
    set_banneritem_val(pic, i, name) {
      this.$store.commit("set_sonbanner_item", {
        key: this.activeBnnerIndex,
        name: name,
        index: i,
        val: pic,
      });
    },
    addpart() {
      this.$store.commit("addbanner_sondata", this.activeBnnerIndex);
    },
    toCheckArrIndex(i, status) {
      //排序

      var index2 = "";
      if (status == "up") {
        index2 = i - 1;
      } else {
        index2 = i + 1;
      }

      this.$store.commit("sortbanner_son", {
        key: this.activeBnnerIndex,
        index1: i,
        index2: index2,
        status: status,
      });
    },
    updateInput(val, name) {
      this.$store.commit("set_sonbanner_name", {
        key: this.activeBnnerIndex,
        name: name,
        val: val,
      });
    },

    addAdvertisement() {
      this.$store.commit("addAdvertisement");
    },
    onChangeBanner(e, obj) {
      this.$store.commit("onChangeBanner", { value: e, key: obj.type });
    },

    getSendRow(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      var obj = {};
      obj.key = this.activeBnnerIndex;
      console.log(result);
      if (result.title != "自定义链接") {
        this.$store.commit("set_sonbanner_name", {
          key: this.activeBnnerIndex,
          name: "other",
          val: result.desc,
        });
        this.$store.commit("set_sonbanner_name", {
          key: this.activeBnnerIndex,
          name: "links",
          val: result.links,
        });
      } else {
        this.$store.commit("set_sonbanner_name", {
          key: this.activeBnnerIndex,
          name: "other",
          val: "自定义链接",
        });
        this.$store.commit("set_sonbanner_name", {
          key: this.activeBnnerIndex,
          name: "links",
          val: " ",
        });
      }
    },
  },
  watch: {},
};
</script>

<style scoped lang="less"></style>
