<template>
    <el-dialog :close-on-click-modal="false"  title="选择商品" :modal-append-to-body="false"
        :visible.sync="visible" class="tl size_13 select_dialog" width="1200px">
        <el-form :inline="true">
            <!-- <el-form-item>
                <el-select v-model="searchForm.cid" filterable size="small">
                    <el-option v-for="(item, i) in $store.state.supplierCate" :key="i" :label="item.title"
                        :value="item.id"></el-option>
                </el-select>
            </el-form-item> -->
            <el-form-item>
                <el-input v-model="searchForm.title" placeholder="商品名称" size="small" clearable></el-input>
            </el-form-item>
            <el-form-item>
                <el-button :loading="$store.state.isLoading" size="small" type="primary"
                    @click="submitsearchForm">查询</el-button>
                <el-button :loading="$store.state.isLoading" size="small" type="primary"
                    @click="clearsearchForm">一键清除</el-button>
            </el-form-item>
        </el-form>
        <el-table stripe :data="dataList.data" style="width: 100%" v-loading="loading">


            <el-table-column label="商品信息" min-width="220">
                <template slot-scope="scope">
                    <div style="display: flex;justify-content: flex-start;align-items: center;">
                        <el-image style="width:50px; height: 50px;margin-right: 20px;" fit="cover"
                            :src="$fnc.getImgUrl(scope.row.piclink)"
                            :preview-src-list="[$fnc.getImgUrl(scope.row.piclink)]">
                        </el-image>
                        <div class="tab_div">
                            <div>
                                <span>商品名称：</span>
                                <span>{{ scope.row.title || "---" }}</span>
                            </div>
                            <div>
                                <span>商品价格：</span>
                                <span>{{ scope.row.price || "---" }}</span>
                            </div>
                        </div>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label="商品信息" min-width="220">
                <template slot-scope="scope">
                    <div class="tab_div">
                        <div>
                            <span>分类名称：</span>
                            <span>{{ scope.row.cate_title || "---" }}</span>
                        </div>
                        <div>
                            <span>库存：</span>
                            <span>{{ scope.row.stock || "---" }}</span>
                        </div>
                    </div>
                </template>
            </el-table-column>


            <el-table-column label="操作" min-width="80">
                <template slot-scope="scope">
                    <el-row class="myblank">
                        <el-button :loading="$store.state.isLoading" size="mini" @click="selectRow(scope.row)"
                            type="primary">选择</el-button>
                    </el-row>
                </template>
            </el-table-column>
        </el-table>
        <el-row>
            <el-col :span="24" class="table_bottom">
                <el-col :span="24" class="tr">
                    <el-pagination @size-change="handleSizeChange" @current-change="handleCurrentChange"
                        :current-page.sync="currentPage" :page-sizes="[5, 10, 15, 20]" :page-size="pageSize"
                        layout="total, sizes, prev, pager, next, jumper" :total="dataList.all_num">
                    </el-pagination>
                </el-col>
            </el-col>
        </el-row>
    </el-dialog>
</template>

<script>
export default {
    props: {},
    data() {
        return {
            loading:false,
            resolvePromise: null,
            visible: false,
            searchForm: {},
            dataList: [],
            currentPage: 1,
            pageSize: 10,
        };
    },
    created() {
        // 调用方式
        // this.$refs.selectProduct.open().then(selectedProduct => {
        //     console.log('选中的商品:', selectedProduct);
        // });
    },
    methods: {
        handleSizeChange(val) {
            this.pageSize = val;
            this.getDataList();
        },
        handleCurrentChange(val) {
            this.currentPage = val;
            this.getDataList();
        },
        open() {
            return new Promise((resolve) => {
                this.currentPage = 1;
                this.searchForm = {};
                this.getDataList();
                this.resolvePromise = resolve;
            });
        },
        selectRow(row) {
            this.visible = false;
            if (this.resolvePromise) {
                this.resolvePromise(row);
            }
        },
        getDataList() {
            this.loading = true;
            var param = {
                page: this.currentPage,
                page_size: this.pageSize
            }
            param = Object.assign(param, this.searchForm);
            this.$api.getShops.getShopsList(param).then((res) => {
                if (res.data.code == 200) {
                    this.dataList = res.data.result;
                }else{
                    this.$message.error(res.data.result)
                }
                this.loading = false;
                this.visible = true;
            });
            this.loading = false;
        },
        submitsearchForm() {
            this.currentPage = 1;
            this.getDataList();
        },
        clearsearchForm() {
            this.currentPage = 1;
            this.searchForm = {};
            this.getDataList();
        },

    },
};
</script>

<style lang="less" scoped>
.select_dialog {
    /deep/.el-dialog__body {
        padding: 15px 20px;
    }
}
</style>