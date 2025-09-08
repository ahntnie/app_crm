<template>
    <el-row>
        <el-form :model="productSearchObj"
            label-width="120px"
            class="search_prod">
            <el-form-item label="商品名称">
                <el-col :span="5">
                    <el-col :span="24"
                        class="search_input_width">
                        <el-input size="small"
                            clearable
                            v-model="productSearchObj.title"
                            placeholder="商品名称"></el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">产品价格&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="5">
                    <el-col :span="11"
                        style="width:72px">
                        <el-input size="small"
                            clearable
                            v-model.number="productSearchObj.price_begin">
                        </el-input>
                    </el-col>
                    <el-col :span="2"
                        class="tc"
                        style="width:26px">-</el-col>
                    <el-col :span="11"
                        style="width:72px">
                        <el-input size="small"
                            clearable
                            v-model.number="productSearchObj.price_end">
                        </el-input>
                    </el-col>
                </el-col>
                <el-col class="tr col_label"
                    :span="3">成本价格&nbsp;&nbsp;&nbsp;</el-col>
                <el-col :span="5">
                    <el-col :span="11"
                        style="width:72px">
                        <el-input size="small"
                            clearable
                            v-model.number="productSearchObj.cost_price_begin">
                        </el-input>
                    </el-col>
                    <el-col :span="2"
                        class="tc"
                        style="width:26px">-</el-col>
                    <el-col :span="11"
                        style="width:72px">
                        <el-input size="small"
                            clearable
                            v-model.number="productSearchObj.cost_price_end">
                        </el-input>
                    </el-col>
                </el-col>
            </el-form-item>

            <el-form-item>
                <el-row class="tl">
                    <el-col :span="24">
                        <el-button :loading='$store.state.isLoading'
                            size="small"
                            type="primary"
                            @click="onSubmit">查询</el-button>
                        <el-button :loading='$store.state.isLoading'
                            size="small"
                            type="primary"
                            @click="delSubmit">一键清除</el-button>
                    </el-col>
                </el-row>
            </el-form-item>
        </el-form>
        <el-row class="search_prod"
            style="padding-top:0">
            <div class="sups_tub clearfix ">
                <!-- <div class="tabs j-tab clearfix mgt10 mgb20 tl user_tables">
                    <a @click="getInfo('1')"
                        class=" tabs_a f_l"
                        :class="{template_active:acIndex=='1'}">
                        出售中
                    </a>
                    <a @click="getInfo('2')"
                        class=" tabs_a f_l "
                        :class="{template_active:acIndex=='2'}">
                        已售罄库存为
                    </a>
                    <a @click="getInfo('3')"
                        class=" tabs_a f_l "
                        :class="{template_active:acIndex=='3'}">
                        仓库中
                    </a>
                    <a @click="getInfo('4')"
                        class=" tabs_a f_l "
                        :class="{template_active:acIndex=='4'}"
                        v-if="!is_supplier">
                        待审核
                    </a>
                </div> -->
            </div>
        </el-row>
    </el-row>
</template>
<script>
export default {
  name: "productSearch",
  data() {
    return {
      productSearchObj: {
        title: "",
        price_begin: "",
        price_end: "",
        cost_price_begin: "",
        cost_price_end: "",
        types: 9
      },
      optionProps: {
        value: "id",
        label: "title",
        children: "z"
      },
      data: [],
      op: [],
      acIndex: "1",
      checked: false,
      is_supplier: true
    };
  },
  methods: {
    delSubmit() {
      this.productSearchObj = {
        title: "",
        price_begin: "",
        price_end: "",
        cost_price_begin: "",
        cost_price_end: "",
        types: 9
      };
      this.$emit("sendSearch", this.productSearchObj);
    },
    onSubmit() {
      this.$emit("sendSearch", this.productSearchObj);
    },
    getInfo(iddex) {
      var obj = {};
      if (iddex == "1") {
        obj.show = "1";
        obj.stock = "";
      } else if (iddex == "2") {
        obj.stock = 0;
        obj.show = "";
      } else if (iddex == "3") {
        obj.show = "0";
        obj.stock = "";
      } else {
        obj.is_check = "0";
      }
      if (this.$route.path.indexOf("suppliershops") >= 0) {
        obj.is_supplier = 1;
      }
      this.$emit("sendItem", obj);
      this.acIndex = iddex;
    }
  },
  created() {
    if (this.$route.path.indexOf("suppliershops") >= 0) {
      this.productSearchObj.is_supplier = 1;
      this.productSearchObj.sid_cn = this.$route.query.nickname || "";
      this.is_supplier = false;
    }
    if (this.$route.query.show && this.$route.query.show == 1) {
      this.acIndex = 1;
    }
    if (this.$route.query.stock) {
      this.acIndex = 2;
    }
    if (this.$route.query.show && this.$route.query.show == 0) {
      this.acIndex = 3;
    }
  },
  watch: {
    op(val) {
      this.productSearchObj.cate_id = val[val.length - 1];
    }
  }
};
</script>
