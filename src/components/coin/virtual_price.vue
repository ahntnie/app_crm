<template>
  <div class>
    <tableComponents :isHaveAdd="false" :isShow='false' :isHaveExport="false" :isHavePagination="false">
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
          <el-table-column prop="sort" sortable label="排序" width="80">
            <template slot-scope="scope">
              <el-input
                @change="getSort($event,scope.row)"
                v-model.number="scope.row.sort"
                autocomplete="off"
                size="small"
              ></el-input>
            </template>
          </el-table-column>

          <el-table-column label="币种" min-width="50">
            <template slot-scope="scope">{{ scope.row.title }}</template>
          </el-table-column>

          <el-table-column label="人民币价格" min-width="100">
            <template slot-scope="scope">{{ scope.row.price_cny }}</template>
          </el-table-column>

          <el-table-column label="美元价格" min-width="100">
            <template slot-scope="scope">{{ scope.row.price_usdt }}</template>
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
        </el-table>
      </template>
    </tableComponents>
  </div>
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      show: false,
      myshow: false,
      updatelock: false,
      mytitle: "",
      list: [],
      adminId: "",
      dialogFormVisible: false,

      uddateIndex: "",
      options: [
        {
          value: "",
          label: ""
        }
      ],
      value: "",
      data: {
        zt_num: "",
        team_award: ""
      },
      dataYZ: {
        zt_num: [
          { required: true, message: "请输入直推人数", trigger: "blur" }
        ],
        team_award: [
          { required: true, message: "请输入奖励金额千分比", trigger: "blur" }
        ]
      }
    };
  },

  methods: {
    getSort(e, row) {
      var params = {};
      params.id = row.id;
      params.sort = e;
      var that = this;
      this.$api.getCoin.changeTransationSort(params).then(res => {
        if (res.data.code == 200) {
          this.getNewsAll();
        }
      });
    },

    getIsShow(val, row) {
      var params = {};
      params.id = row.id;
      params.show = val;
      var that = this;
      this.$api.getCoin.changeShow(params).then(res => {
        if (res.data.code == 200) {
        } else {
          this.getNewsAll();
        }
      });
    },
    getNewsAll() {
      this.loading = true;
      var data = { cate_id: "" };
      this.$api.getCoin.getCoinListDetails(data).then(res => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        this.loading = false;
      });
    }
  },
  created() {
    this.getNewsAll();
  },
  computed: {},
  mounted() {},
  watch: {}
};
</script>
