<template>
  <div>
    <tableComponents
      :isShow="false"
      :isHavePagination="false"
      :isHaveExport="false"
      @toAdd="openAdd"
    >
      <template v-slot:headRight>
        <div>
          <div class="fx head-right-icon" @click="toControl()">
            <p><i class="el-icon-s-help"></i>&nbsp;&nbsp;调度中心</p>
          </div>
        </div>
      </template>
      <template v-slot:table>
        <el-table
          ref="multipleTable"
          :data="list"
          stripe
          v-loading="tableLoading"
          header-row-class-name="head_color"
          tooltip-effect="dark"
          style="width: 99.8%"
        >
          <el-table-column label="标题" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                {{ scope.row.title }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="经纬度" min-width="120">
            <template slot-scope="scope">
              <div class="tab_div">
                {{ scope.row.latitude + "," + scope.row.longitude }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="时间信息" min-width="220">
            <template slot-scope="scope">
              <div class="tab_div">
                <div>
                  <span>添加时间：</span>
                  <span>{{ scope.row.created_time | getTimeFormat }}</span>
                </div>
                <div>
                  <span>修改时间：</span>
                  <span>{{ scope.row.update_time | getTimeFormat }}</span>
                </div>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="120">
            <template slot-scope="scope">
              <el-row class="myblank"> 
                <el-button
                  :loading="$store.state.isLoading"
                  size="mini"
                  @click="openEdit(scope.row)"
                  type="primary"
                  >编辑</el-button
                >
                <el-button
                  :loading="$store.state.isLoading"
                  type="primary"
                  size="mini"
                  @click="toControl(scope.row.id)"
                >
                  调度中心</el-button
                >
                <el-button
                  :loading="$store.state.isLoading"
                  size="mini"
                  type="danger"
                  @click="openDelete(scope.row.id)"
                  >删除</el-button
                >
              </el-row>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </tableComponents>

    <areaSelect ref="areaSelect" @refresh="getNewsAll()"></areaSelect>
  </div>
</template>
<script>
import areaSelect from "@/components/rider/area_select";
export default {
  data() {
    return {
      tableLoading: false,
      list: [],
    };
  },
  components: { areaSelect },
  methods: {
    toControl(id) {
      var url = "";
      if (id) {
        url = "/index/mail/extract_control?id=" + id;
      } else {
        url = "/index/mail/extract_control";
      }
      this.$store.commit("addbreadcrumbs", {
        title: "调度中心",
        url: url,
      });
      this.$router.push(url);
    },
    openDelete(id) {
      //删除
      this.$swal({
        title: "您确定要删除这些信息吗",
        text: "删除后将无法恢复，请谨慎操作！",
        type: "warning",
        showCancelButton: true,
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "是的，我要删除",
        cancelButtonText: "容我三思",
      }).then((willDelete) => {
        if (willDelete.value) {
          this.$api.getRider.del_rider_map({ id: id }).then((res) => {
            if (res.data.code == 200) {
              this.$swal("删除成功！", res.data.result, "success");
              this.getNewsAll();
            } else {
              this.$swal("删除失败！", res.data.result, "error");
            }
          });
        }
      });
    },
    openAdd() {
      this.$refs.areaSelect.get_detail();
    },
    openEdit(item) {
      this.$refs.areaSelect.get_detail(item);
    },
    getNewsAll() {
      this.tableLoading = true;
      var params = {};
      this.$api.getRider.get_rider_map(params).then((res) => {
        if (res.data.code == 200) {
          this.list = res.data.result;
        }
        setTimeout(() => {
          this.tableLoading = false;
        }, 200);
      });
    },
  },
  created() {
    this.getNewsAll();
  },
  computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
  margin: 5px 5px 0 0;
}
</style>
