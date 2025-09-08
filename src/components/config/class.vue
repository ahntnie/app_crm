<template>
  <div class="">
    <tableComponents
      :pagination="{ currentPage, pageSize, total: list.all_num }"
      :isHaveExport="false"
      :isHavePagination="false"
      :isHaveAdd="false"
      :isShow="false"
      :isShowBottom="false"
    >
      <template v-slot:headRight>
        <div class="fx head-right-icon" @click="setClass" @keydown.13="setClass">
          <p><i class="el-icon-edit"></i>&nbsp;&nbsp;保存</p>
        </div>
      </template>
      <template v-slot:table>
        <el-row class="content-right">
          <div>
            <div class="panel-single panel-single-light">
              <div class="formitems box">
                <label class="fi-name">展示方式：</label>
                <div class="form-controls list_class">
                  <a
                    href="javascript:;"
                    @click.prevent="togg_class('1')"
                    :class="{checked: classImg=='1'}"
                    class="list_class_bg j-list_class_bg"
                  >
                    <i class="fa fa-th-large"></i>
                    <span>图标橱窗展示(二级)</span>
                  </a>
                  <a
                    href="javascript:;"
                    @click.prevent="togg_class('2')"
                    :class="{checked: classImg=='2'}"
                    class="list_class_bg j-list_class_bg"
                  >
                    <i class="fa fa-th-large"></i>
                    <span>图标橱窗展示(二级)</span>
                  </a>
                  <a
                    href="javascript:;"
                    @click.prevent="togg_class('3')"
                    :class="{checked: classImg=='3'}"
                    class="list_class_bg j-list_class_bg"
                  >
                    <i class="fa fa-cube gicon gicon-style6"></i>
                    <span>图标橱窗展示(三级)</span>
                  </a>
                  <a
                    href="javascript:;"
                    @click.prevent="togg_class('4')"
                    :class="{checked: classImg=='4'}"
                    class="list_class_bg j-list_class_bg"
                  >
                    <i class="fa fa-font gicon gicon-style2 white"></i>
                    <span>文字列表展示(三级)</span>
                  </a>
                  <a
                    href="javascript:;"
                    @click.prevent="togg_class('5')"
                    :class="{checked: classImg=='5'}"
                    class="list_class_bg j-list_class_bg"
                  >
                    <i class="fa fa-font gicon gicon-style2 white"></i>
                    <span>图文展示（三级）</span>
                  </a>
                  <a
                    href="javascript:;"
                    @click.prevent="togg_class('6')"
                    :class="{checked: classImg=='6'}"
                    class="list_class_bg j-list_class_bg"
                  >
                    <i class="fa fa-cube gicon gicon-style6"></i>
                    <span>分类商品展示</span>
                  </a>
                </div>
                <div class="preview_area">
                  <img
                    v-if="classImg!=''"
                    :src="require('../../../src/assets/img/config/def_'+classImg+'.jpg')"
                  />
                </div>
              </div>
            </div>
          </div>
        </el-row>
      </template>
    </tableComponents>
  </div>
</template>
<script>
export default {
  data() {
    return {
      currentPage: 1,
      pageSize: 10,
      list: [],

      showAlert: true,
      classImg: "",
    };
  },
  methods: {
    getClassList() {
      var data = { iden: "shop_class" };
      this.$api.getSettings.findConfig(data).then(res => {
        if (res.data.code == 200 && res.data.status == 1) {
          this.classImg = res.data.result || "";
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    togg_class(str) {
      this.classImg = str;
    },
    setClass() {
      var params = {};
      params.iden = "shop_class";
      params.value = this.classImg;
      this.$api.getSettings.updateSetting(params).then(res => {
        if (res.status == 200 && res.statusText == "OK") {
          this.$message.success("修改成功！");
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    }
  },
  mounted() {
    this.getClassList();
  }
};
</script>
<style scoped>
/deep/.table-content {
  padding: 0 0 !important;
}
/deep/.content-right{
  padding: 0 !important;
}
/deep/.box{
  border: none;
}
/deep/.formitems{
  margin-left: 10px !important;
}
</style>
