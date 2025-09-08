<template>
  <el-form :model="data" :rules="dataYZ" ref="data" label-width="180px">
    <div class="bold mar_bottom_20 size_18">店铺信息</div>
    <el-row>
      <el-form-item label="店铺名称" prop="shop_title">
        <el-col :span="16">
          <el-input v-model="data.shop_title" clearable></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="店铺电话" prop="shop_tel">
        <el-col :span="16">
          <el-input v-model="data.shop_tel" clearable></el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="店铺LOGO" prop="shop_logo">
        <el-col :span="16">
          <el-input v-model="data.shop_logo" placeholder="请上传logo图" clearable disabled></el-input>
          <uploadpic :piclink="data.shop_logo" :width="150" :height="150" :real_width="50" :real_height="50"
            :is_more="false" @send_pic="onSuccess">
          </uploadpic>
        </el-col>
      </el-form-item>
      <el-form-item label="商家介绍" prop="shop_recommend">
        <el-col :span="16">
          <el-input type="textarea" rows="8" v-model="data.shop_recommend" clearable></el-input>
        </el-col>
      </el-form-item>

      <el-form-item label="经营范围" prop="shop_cate">
        <el-col :span="16">
          <el-select v-model="shop_cate" placeholder="请选择" multiple>
            <el-option :label="item.title" :value="item.id" v-for="item in cateOptions" :key="item.id"></el-option>
          </el-select>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：店铺自行选择展示，暂无其他实际作用。
        </el-col>
      </el-form-item>
      <el-form-item label="允许经营范围" prop="shop_cate">
        <el-col :span="16">
          <el-select v-model="checkList" placeholder="未选择表示允许经营所有系统分类" multiple>
            <el-option :label="check.title" :value="check.id" v-for="check in allow_option" :key="check.id"></el-option>
          </el-select>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：管理员设置店铺可以经营的分类，如添加商品选择分类，商城根据分类展示商家等；未选择则无限制。
        </el-col>
      </el-form-item>
      <el-form-item label="商品排列类型" prop="shop_chain_style">
        <el-col :span="16">
          <el-radio-group v-model="data.shop_chain_style">
            <el-radio label="0">一行两列</el-radio>
            <el-radio label="1">一行一列</el-radio>
          </el-radio-group>
        </el-col>
      </el-form-item>
    </el-row>
    <div class="bold mar_bottom_15 size_18">店铺地址</div>
    <el-row>
      <el-form-item label="所在省市区" prop="shop_province">
        <el-col :span="16">
          <city-cascader :level="3" size="large" :placeholder="selectedOptions.join('-')" @change="handleChange" />
        </el-col>
      </el-form-item>
      <el-form-item label="详细地址" prop="shop_address">
        <el-col :span="16">
          <el-input v-model="data.shop_address" clearable>
            <el-button slot="append" @click="
              $fnc.copyVal(
                `${data.shop_province || ''}${data.shop_city || ''}${data.shop_area || ''
                }${data.shop_town || ''}${data.shop_address || ''}`
              )
              ">
              复制
            </el-button>
          </el-input>
        </el-col>
      </el-form-item>

      <el-form-item label="经纬度" prop="shop_province">
        <el-col :span="16">
          <el-input placeholder v-model="JWD" clearable>
            <a slot="append" target="_blank" :href="'https://lbs.qq.com/tool/getpoint/index.html'">
              <el-button :loading="$store.state.isLoading" size="mini">
                查看经纬度
              </el-button>
            </a>
          </el-input>
        </el-col>
        <el-col :span="4">
          <el-button  size="medium" type="primary" style="margin-left: 10px;"
            @click="openLngSelectGuide">设置教程</el-button>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px;cursor: pointer">
          PS：需要使用地图和显示距离，请点击"查看经纬度"填写具体经纬度
        </el-col>
      </el-form-item>
    </el-row>

    <div class="bold mar_bottom_15 size_18">店铺设置</div>
    <el-row>
      <el-form-item label="营业状态" prop="shop_chain_status">
        <el-col :span="24">
          <el-radio-group v-model="data.shop_chain_status" style="width: 100%">
            <el-radio label="0">未营业</el-radio>
            <el-radio label="1">营业中[可自提和外送]</el-radio>
            <el-radio label="2">营业中[仅自提]</el-radio>
            <el-radio label="3">营业中[仅外送]</el-radio>
          </el-radio-group>
        </el-col>
      </el-form-item>
      <el-form-item label="营业时间" prop="shop_business_hours">
        <el-col :span="16">
          <el-col :span="11">
            <el-time-select style="width: 100%" placeholder="起始时间" v-model="business_hours[0]" :picker-options="{
              start: '00:00',
              step: '00:05',
              end: '23:55',
            }">
            </el-time-select>
          </el-col>
          <el-col :span="2" class="tc"> -</el-col>
          <el-col :span="11">
            <el-time-select style="width: 100%" placeholder="结束时间" v-model="business_hours[1]" :picker-options="{
              start: '00:00',
              step: '00:05',
              end: '23:55',
            }">
            </el-time-select>
          </el-col>
        </el-col>
      </el-form-item>
      <el-form-item label="起送金额" prop="shop_minimum_money">
        <el-col :span="16">
          <el-input v-model="data.shop_minimum_money" clearable>
            <span slot="suffix">元</span>
          </el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="平台服务费" prop="shop_fee">
        <el-col :span="16">
          <el-input v-model="data.shop_fee" clearable>
            <span slot="suffix">‰</span>
          </el-input>
        </el-col>
      </el-form-item>
      <el-form-item label="推荐奖励" prop="shop_referrer">
        <el-col :span="16">
          <el-input v-model="data.shop_referrer" clearable>
            <span slot="suffix">‰</span>
          </el-input>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：店铺直推上级可获得的奖励
        </el-col>
      </el-form-item>
    </el-row>

    <div class="bold mar_bottom_15 size_18" v-if="is_supplier_pay == 1">
      线下支付设置
    </div>
    <el-row v-if="is_supplier_pay == 1">
      <el-form-item :label="`线下支付送${integral}`" prop="xxzfintegral">
        <el-col :span="16">
          <el-input v-model="data.xxzfintegral" clearable>
            <span slot="suffix">‰</span>
          </el-input>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：赠送支付金额一定比例的{{ integral }}
        </el-col>
      </el-form-item>
      <el-form-item label="线下支付分佣" prop="xxzffxyjb">
        <el-col :span="16">
          <el-input v-model="data.xxzffxyjb" clearable>
            <span slot="suffix">‰</span>
          </el-input>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：供货款 = 支付金额 - 支付金额 X 分佣比例
        </el-col>
      </el-form-item>

      <el-form-item :label="`线下支付${integral}抵用`" prop="show_credits">
        <el-col :span="16">
          <el-input v-model="data.show_credits" clearable>
            <span slot="suffix">‰</span>
          </el-input>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：设置后，线下支付可按支付金额的一定比例，使用{{ integral }}进行抵扣
        </el-col>
      </el-form-item>
      <el-form-item label="是否允许使用红包优惠券" prop="is_show_coupons">
        <el-col :span="16">
          <el-switch class="zdySwith" :width="82" v-model="data.is_show_coupons" active-color="#1aad19"
            inactive-color="#ffffff" active-text="是" inactive-text="否" active-value="1" inactive-value="0"></el-switch>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：开启则线下支付可以使用红包优惠券抵扣
        </el-col>
      </el-form-item>
    </el-row>

    <div class="bold mar_bottom_15 size_18" v-if="ifOpenqsps && isCheckSupplier">
      配送设置
    </div>
    <el-row v-if="ifOpenqsps && isCheckSupplier">
      <el-form-item label="是否开启配送" prop="shop_is_rider">
        <el-col :span="24">
          <el-radio-group v-model="data.shop_is_rider">
            <el-radio label="0">关闭</el-radio>
            <el-radio label="1">骑手配送 【平台/第三方骑手配送】</el-radio>
            <el-radio label="2">商家配送 【商家自行配送】</el-radio>
          </el-radio-group>
        </el-col>
      </el-form-item>
      <el-form-item label="配送范围" prop="shop_delivery_fee" v-if="data.shop_is_rider > 0">
        <el-col :span="16">
          <el-input v-model="data.shop_delivery_fee" clearable>
            <span slot="suffix">公里</span>
          </el-input>
          <el-col :span="24" style="line-height: 1.6; padding-top: 5px">
            PS：用户距离在配送范围内才能下单购买，不填，则不限制距离
          </el-col>
        </el-col>
      </el-form-item>
      <el-form-item label="区域设置" prop="shop_delivery_fee" v-if="data.shop_is_rider > 0">
        <el-col :span="16">
          <el-select v-model="data.rider_map_id">
            <el-option label="无" :value="0"></el-option>
            <el-option :label="check.title" :value="check.id" v-for="check in rider_map" :key="check.id"></el-option>
          </el-select>
        </el-col>
        <el-col :span="16" style="line-height: 1.6; padding-top: 5px">
          PS：选择所属区域，分配对应区域内的骑手配送
        </el-col>
      </el-form-item>
    </el-row>

    <div class="bold mar_bottom_15 size_18" v-if="!isCheckSupplier">
      审核信息
    </div>
    <el-row v-if="!isCheckSupplier">
      <el-form-item label="审核状态" prop="is_check">
        <el-col :span="16">
          <el-radio-group v-model="data.is_check">
            <el-radio label="0">未审核</el-radio>
            <el-radio label="1">已审核</el-radio>
            <el-radio label="2">驳回</el-radio>
          </el-radio-group>
        </el-col>
      </el-form-item>
    </el-row>

    <el-row>
      <el-form-item label="备注/不通过原因" prop="shop_remark">
        <el-col :span="16">
          <el-input v-model="data.shop_remark" clearable></el-input>
        </el-col>
      </el-form-item>
    </el-row>

    <div class="mar_bottom_15">
      <span class="sizeColor size_13 sp_style"></span>
      <el-button :loading="$store.state.isLoading" size="medium" type="primary" @click="subDate('data')">确定</el-button>
    </div>

    <lngSelectGuide ref="lngSelectGuide"></lngSelectGuide>
  </el-form>
</template>

<script>
import compressimgUpload from "@/components/currency/compressimgUpload.vue";
import cityCascader from "@/components/currency/cityCascader/cityCascader";
import uploadpic from "@/components/page/pic/up_pic";
import { mapState } from "vuex";
import lngSelectGuide from "@/components/currency/lng_select_guide.vue";
export default {
  components: {
    compressimgUpload,
    cityCascader,
    uploadpic,
    lngSelectGuide,
  },
  props: {
    is_apply: {},
    row: {
      type: Object,
      default: {},
    },
    isCheckSupplier: {
      type: Boolean,
      default: true,
    },
  },
  computed: {
    ...mapState({
      puhlig: (state) => state.plugin,
    }),
    ifOpenqsps() {
      if (
        typeof this.puhlig.qsps != undefined &&
        this.puhlig.qsps &&
        this.puhlig.qsps.is_open == "1"
      ) {
        return true;
      } else {
        return false;
      }
    },
  },
  created() {
    this.data = {};
    this.data = this.row;
    this.data.shop_minimum_money = this.$fnc.toFixedZ(this.data.shop_minimum_money)
    if (this.data.shop_allow_cate != undefined && this.data.shop_allow_cate) {
      this.checkList = this.data.shop_allow_cate.split("@");
    } else {
      this.checkList = [];
    }
    if (this.row.shop_latitude && this.row.shop_longitude) {
      this.JWD = this.row.shop_latitude + "," + this.row.shop_longitude;
    }

    this.selectedOptions = [
      this.row.shop_province,
      this.row.shop_city,
      this.row.shop_area,
      this.row.shop_town,
    ];
    if (this.row.shop_cate) {
      this.shop_cate = this.row.shop_cate.split("@");
    }

    if (this.row.shop_business_hours) {
      this.business_hours = this.row.shop_business_hours.split("-");
    } else {
      this.business_hours = [];
    }
    this.$api.getShops.getProductCateTreeList({}).then((res) => {
      if (res.data.code == 200) {
        this.cateOptions = res.data.result;
      }
    });
    this.$api.getShops
      .get_lists_son({
        parent_id: 0,
      })
      .then((res) => {
        if (res.data.code == 200) {
          this.allow_option = res.data.result;
        }
      });
    this.reward_option = this.$store.state.rewardOption;
    this.reward_option.forEach((item, k) => {
      if (item.value == "amount") {
        this.amount = item.label;
      }
      if (item.value == "integral") {
        this.integral = item.label;
      }
    });
    if (this.ifOpenqsps) {
      this.$api.getRider.get_rider_map({}).then((res) => {
        if (res.data.code == 200) {
          this.rider_map = res.data.result;
        }
      });
    }
    this.$api.getSettings
      .findConfig({ iden: "is_supplier_pay" })
      .then((res) => {
        if (res.data.code == 200) {
          this.is_supplier_pay = res.data.result;
        }
      });
  },
  data() {
    return {
      integral: "",
      amount: "",
      checkList: [],
      allow_option: [],
      JWD: "",
      cateOptions: [],
      shop_cate: [],
      options: this.$addressJson,
      selectedOptions: [], //["福建省", "福州市", "台江区"]
      optionProps: {
        value: "y",
        label: "t",
        children: "z",
      },
      data: {
        shop_title: "", //店铺名称
        shop_logo: "", //店铺logo
        shop_tel: "", //店铺电话
        shop_province: "", //省
        shop_city: "", //市
        shop_area: "", //区
        shop_town: "", //区
        shop_address: "", //地址
        shop_cate: "", //经营分类
        shop_longitude: "", //经度
        shop_latitude: "", //纬度
        shop_fee: "", //平台服务费千分币,
        shop_minimum_money: "",//起送金额
        shop_referrer: "",
        xxzfintegral: 0,
        xxzffxyjb: 0,
        shop_is_rider: "0",
        is_show_coupons: "1", //是否允许使用红包优惠券
        is_voice: "0",
        show_credits: "", //允许积分抵用千分比
        shop_business_hours: "",
        shop_delivery_fee: "",
      },
      dataYZ: {
        shop_title: [
          {
            required: true,
            message: "请输入店铺名称",
            trigger: "blur",
          },
          // {
          //   min: 2,
          //   max: 10,
          //   message: "长度在 2 到 10 个字符",
          //   trigger: "blur"
          // }
        ],
      },
      fileList: [],
      business_hours: [],
      rider_map: [],
      is_supplier_pay: 1,
    };
  },
  methods: {
    openLngSelectGuide() {
      this.$refs.lngSelectGuide.open();
    },
    onSuccess(pic) {
      this.$set(this.data, "shop_logo", pic);
    },
    handleChange(value) {
      if (value) {
        for (var i = 0; i < value.length; i++) {
          if (i == 0) this.data.shop_province = value[i];
          if (i == 1) this.data.shop_city = value[i];
          if (i == 2) this.data.shop_area = value[i];
          if (i == 3) this.data.shop_town = value[i];
        }
      }
    },

    subDate(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          if (this.data.shop_province == "") {
            this.$fnc.alertError("请选择区域地址");
            return false;
          }

          var JWD = this.JWD;
          var jwd_ar = JWD.split(",");
          this.data.shop_longitude = jwd_ar[1]; //经度
          this.data.shop_latitude = jwd_ar[0]; //纬度
          var params = {};
          params = this.data;
          params.shop_cate = this.shop_cate.join("@");
          params.shop_allow_cate = "";
          params.shop_allow_cate = this.checkList.join("@");

          params.shop_business_hours = this.business_hours.join("-");

          if (this.isCheckSupplier) {
            params.id = params.uid;
            this.$api.getUser.saveeditSupplier(params).then((res) => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({
                  text: res.data.code_desc,
                });
                this.$emit("openThis");
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          } else {
            this.$api.getSupplier.getCheckSupplier(params).then((res) => {
              if (res.data.code == 200) {
                this.$fnc.alertSuccess({
                  text: res.data.code_desc,
                });
                this.$emit("openThis");
              } else {
                this.$fnc.alertError(res.data.code_desc, res.data.result);
              }
            });
          }
        }
      });
    },
  },
};
</script>
