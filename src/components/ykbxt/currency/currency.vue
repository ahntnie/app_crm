<template>
  <div>
    <tableComponents
      :isShow="false"
      :isHaveAdd="false"
      :isHaveExport="false"
      :isHavePagination="false"
    >
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          header-row-class-name="head_color"
          :data="list"
          v-loading="loading"
          stripe
          tooltip-effect="dark"
          style="width: 99.9%"
        >
          <el-table-column sortable label="排序" width="80">
            <template slot-scope="scope">
              <el-input
                @change="getSort($event,scope.row)"
                v-model.number="scope.row.sort"
                autocomplete="off"
                size="small"
              ></el-input>
            </template>
          </el-table-column>

          <el-table-column label="图标" min-width="80">
            <template slot-scope="scope">
              <div class="img_bor">
                <img :src="$fnc.getImgUrl(scope.row.piclink)" />
              </div>
            </template>
          </el-table-column>

          <el-table-column label="币种" min-width="100">
            <template slot-scope="scope">
              <p>币种：{{ scope.row.title }}</p>
              <p>副标题：{{ scope.row.desc }}</p>
              <p>英文标识：{{ scope.row.iden }}</p>
            </template>
          </el-table-column>

          <el-table-column label="价格" min-width="140">
            <template slot-scope="scope">
              <p>人民币价格：{{ scope.row.price_cny }}</p>
              <p>美元价格：{{ scope.row.price_usdt }}</p>
            </template>
          </el-table-column>

          <el-table-column label="概况" min-width="140">
            <template slot-scope="scope">
              <p>名称：{{ scope.row.name }}</p>
              <p>发行时间：{{ scope.row.publish }}</p>
              <p>全网市值：{{ scope.row.market }}</p>
              <p>全网24小时成交：{{ scope.row.deal }}</p>
              <p>流通数量：{{ scope.row.circulation }}</p>
              <p>发行总量：{{ scope.row.issuance }}</p>
              <p>24小时换手：{{ scope.row.change }}</p>
            </template>
          </el-table-column>

          <el-table-column label="是否开启" min-width="100">
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.show"
                active-color="#1aad19"
                inactive-color="#ffffff"
                active-text="已开启"
                inactive-text="已关闭"
                active-value="1"
                @change="getIsShow($event,scope.row)"
                inactive-value="0"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="C2C交易" min-width="100">
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_c2c_open"
                active-color="#1aad19"
                inactive-color="#ffffff"
                active-text="开启"
                inactive-text="关闭"
                active-value="1"
                inactive-value="0"
                @change="getC2cOpen($event,scope.row)"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="杠杆交易" min-width="100">
            <template slot-scope="scope">
              <el-switch
                class="zdySwith"
                :width="82"
                v-model="scope.row.is_lever"
                active-color="#1aad19"
                inactive-color="#ffffff"
                active-text="开启"
                inactive-text="关闭"
                active-value="1"
                inactive-value="0"
                @change="getLever($event,scope.row)"
              ></el-switch>
            </template>
          </el-table-column>

          <el-table-column label="操作" min-width="160">
            <template slot-scope="scope">
              <el-button
                :loading="$store.state.isLoading"
                type="primary"
                size="mini"
                @click="editCurrency(scope.row.id)"
              >编辑</el-button>
              <br />
              <el-button
                v-if="scope.row.is_c2c_open==1"
                :loading="$store.state.isLoading"
                type="success"
                size="mini"
                @click="editC2c(scope.row)"
              >C2C交易设置</el-button>
              <el-button
                v-if="scope.row.is_lever==1"
                :loading="$store.state.isLoading"
                type="warning"
                size="mini"
                @click="editLever(scope.row)"
              >杠杆交易设置</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <el-dialog
      :close-on-click-modal="false"
      title="C2C交易设置"
      :modal-append-to-body="false"
      :visible.sync="showC2c"
      class="tl size_13"
      width="800px"
    >
      <el-form label-width="140px">
        <el-form-item label="最低发布数量">
          <el-col :span="12">
            <el-input placeholder="最低发布数量" v-model="c2cInfo.c2c_lowest" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="最高发布数量">
          <el-col :span="12">
            <el-input placeholder="最高发布数量" v-model="c2cInfo.c2c_highest" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="每日最高购买总量">
          <el-col :span="12">
            <el-input placeholder="每日最高购买总量" v-model="c2cInfo.coin_limit_buy" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="每日最高出售总量">
          <el-col :span="12">
            <el-input placeholder="每日最高出售总量" v-model="c2cInfo.coin_limit_sell" clearable></el-input>
          </el-col>
        </el-form-item>
        
        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            size="medium"
            type="primary"
            @click.prevent="subC2c"
          >确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>

    <el-dialog
      :close-on-click-modal="false"
      title="杠杆交易设置"
      :modal-append-to-body="false"
      :visible.sync="showLever"
      class="tl size_13"
      width="800px"
    >
      <el-form label-width="140px">
        <el-form-item label="杠杆倍数">
          <el-col :span="12">
            <el-input placeholder="杠杆倍数" v-model="leverInfo.lever" clearable></el-input>
          </el-col>
        </el-form-item>
        <el-form-item label="杠杆手续费千分比">
          <el-col :span="12">
            <el-input placeholder="杠杆手续费千分比" v-model="leverInfo.lever_fee" clearable>
              <template slot="append">‰</template>
            </el-input>
          </el-col>
        </el-form-item>
        
        <el-form-item>
          <el-button
            :loading="$store.state.isLoading"
            size="medium"
            type="primary"
            @click.prevent="subLever"
          >确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      list: [],
      c2cInfo: {},
      showC2c: false,
      showLever: false,
      leverInfo: {},
    };
  },
  methods: {
    subLever() {
      this.$api.getCoin
        .get_coin_currency_editsave(this.leverInfo)
        .then((res) => {
          if (res.data.code == 200) {
            this.$fnc.alertSuccess({ text: "修改成功" });
            this.getNewsAll();
            this.showLever = false;
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result);
          }
        });
    },
    editLever(val) {
      this.leverInfo = {
        id: val.id,
        lever: val.lever,
        lever_fee: this.$fnc.toFixedZ(val.lever_fee),
      };
      this.showLever = true;
    },
    getLever(val, row) {
      var params = {};
      params.id = row.id;
      params.is_lever = val;
      this.$api.getCoin.get_coin_currency_editsave(params).then((res) => {
        if (res.data.code == 200) {
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    subC2c() {
      this.$api.getCoin.get_coin_currency_editsave(this.c2cInfo).then((res) => {
        if (res.data.code == 200) {
          this.$fnc.alertSuccess({ text: "修改成功" });
          this.getNewsAll();
          this.showC2c = false;
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    editC2c(val) {
      this.c2cInfo = {
        id: val.id,
        c2c_lowest: this.$fnc.toFixedZ(val.c2c_lowest),
        c2c_highest: this.$fnc.toFixedZ(val.c2c_highest),
        coin_limit_buy: this.$fnc.toFixedZ(val.coin_limit_buy),
        coin_limit_sell: this.$fnc.toFixedZ(val.coin_limit_sell),
      };
      this.showC2c = true;
    },
    editCurrency(id) {
      this.$router.push("/index/ykbxt/currency_edit?id=" + id);
    },
    getSort(e, row) {
      var params = {};
      params.id = row.id;
      params.sort = e;
      var that = this;
      this.$api.getCoin.changeTransationSort(params).then((res) => {
        if (res.data.code == 200) {
          this.getNewsAll();
        }
      });
    },
    getC2cOpen(val, row) {
      var params = {};
      params.id = row.id;
      params.is_c2c_open = val;
      this.$api.getCoin.get_coin_currency_editsave(params).then((res) => {
        if (res.data.code == 200) {
          this.getNewsAll();
        } else {
          this.$fnc.alertError(res.data.code_desc, res.data.result);
        }
      });
    },
    getIsShow(val, row) {
      var params = {};
      params.id = row.id;
      params.show = val;
      var that = this;
      this.$api.getCoin.changeShow(params).then((res) => {
        if (res.data.code == 200) {
        } else {
          this.getNewsAll();
        }
      });
    },
    getNewsAll() {
      this.loading = true;
      var data = { cate_id: "" };
      this.$api.getCoin.getCoinListDetails(data).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    },
  },
  created() {
    this.getNewsAll();
  },
  computed: {},
  mounted() {},
  watch: {},
};
</script>
