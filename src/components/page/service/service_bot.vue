<template>
    <div>
        <tableComponents :pagination="{ currentPage, pageSize, total: dataList.all_num }"
            @handleCurrentChange="handleCurrentChange" @handleSizeChange="handleSizeChange"
            @sendUserSearch="receiveSearch" :searchData="searchDataInfo" :isHaveExport="false" @toAdd="openAdd">

            <template v-slot:table>
                <el-table ref="multipleTable" :data="dataList.data" stripe v-loading="tableLoading"
                    header-row-class-name="head_color" tooltip-effect="dark" style="width: 99.8%"
                    @selection-change="handleSelectionChange">
                    <el-table-column type="selection" class="tc" width="35"></el-table-column>
                    <el-table-column label="关键词" min-width="120">
                        <template slot-scope="scope">
                            {{ scope.row.keyword }}
                        </template>
                    </el-table-column>
                    <el-table-column label="回复内容" min-width="250">
                        <template slot-scope="scope">
                            {{ scope.row.content }}
                        </template>
                    </el-table-column>

                    <el-table-column label="是否模糊搜索" min-width="80" align="center">
                        <template slot-scope="scope">
                            <el-tag type="success" v-if="scope.row.is_like == 1">是</el-tag>
                            <el-tag type="danger" v-else>否</el-tag>
                        </template>
                    </el-table-column>
                    <!-- <el-table-column prop="picture" header-align="center" align="center" min-width="160" label="图片">
                        <template slot-scope="scope">
                            <el-popover placement="right" title trigger="hover">
                                <img :src="scope.row.avatar" style="width: 500px" />
                                <img slot="reference" :src="scope.row.avatar" :alt="scope.row.avatar"
                                    style="width: 100px" />
                            </el-popover>
                        </template>
                    </el-table-column> -->
                    <!-- <el-table-column label="激活" min-width="65">
                        <template slot-scope="scope">
                            <el-switch class="zdySwith" :width="82" v-model="scope.row.show" active-color="#1aad19"
                                inactive-color="#ffffff" active-text="on" inactive-text="off" active-value="1"
                                @change="switchEdit($event, scope.row)" inactive-value="0"></el-switch>
                        </template>
                    </el-table-column> -->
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
                                <el-button :loading="$store.state.isLoading" size="mini" @click="openEdit(scope.row)"
                                    type="primary">编辑</el-button>
                                <el-button :loading="$store.state.isLoading" size="mini" type="danger"
                                    @click="openDelete(scope.row.id)">删除</el-button>
                            </el-row>
                        </template>
                    </el-table-column>
                </el-table>
            </template>
            <template v-slot:footerLeft>
                <el-button :loading="$store.state.isLoading" size="mini"
                    :disabled="multipleSelection && multipleSelection.length > 0 ? false : true" @click="moreDelete"
                    type="primary">批量删除</el-button>
            </template>
        </tableComponents>

        <el-dialog :close-on-click-modal="false" :title="isEdit ? '编辑' : '添加'" class="tl size_13" width="800px"
            :visible.sync="dialogFormVisible">
            <el-form :model="editForm" ref="form" label-width="120px">

                <el-form-item label="关键词：">
                    <el-col :span="20">
                        <el-input type="textarea" :rows="3" clearable placeholder="请输入" v-model="editForm.keyword"
                            autocomplete="off"></el-input>
                    </el-col>
                </el-form-item>
                <el-form-item label="回复内容：">
                    <el-col :span="20">
                        <el-input type="textarea" :rows="6" clearable placeholder="请输入" v-model="editForm.content"
                            autocomplete="off"></el-input>
                    </el-col>
                </el-form-item>

                <el-form-item label="是否模糊搜索：">
                    <el-col :span="20">
                        <el-radio-group v-model="editForm.is_like">
                            <el-radio label="1" style="margin-right:20px">是</el-radio>
                            <el-radio label="0" style="margin-right:20px">否</el-radio>
                        </el-radio-group>
                    </el-col>
                </el-form-item>
               
                <el-form-item>
                    <el-button :loading="$store.state.isLoading" type="primary" @click="saveEdit">保 存</el-button>
                </el-form-item>
            </el-form>
        </el-dialog>
        <!-- <keep-alive>
        <component :is="'xzuser'" :show="selectVisible" :isAll="false" showType="list" @sendShop="selectInfo" @isshow="selectShow"></component>
      </keep-alive> -->
    </div>
</template>
<script>
// import xzuser from "@/components/currency/xz_user.vue";
import uploadpic from "@/components/page/pic/up_pic";
import { robotSearchData } from "@/assets/js/searchData/searchData"; //引入搜索的数据
export default {
    data() {
        return {
            queryObj: {},
            searchDataInfo: robotSearchData,
            selectVisible: false,
            isEdit: false,
            dialogFormVisible: false,
            editForm: {
                piclink: "",
            },
            tableLoading: false,
            dataList: [],
            pageSize: 10,
            currentPage: 1,
            searchAll: {},
            multipleSelection: [],
        };
    },
    components: {
        // xzuser,
        uploadpic,
    },
    methods: {
        selectShow(val) {
            this.selectVisible = val;
        },
        selectInfo(info) {
            this.editForm.username = info.username;
            this.editForm.uid = info.id;
        },
        selectOpen() {
            this.selectVisible = true;
        },

        handleSelectionChange(val) {
            this.multipleSelection = val;
        },
        moreDelete() {
            //批量删除
            var str = "";
            if (this.multipleSelection.length <= 0) {
                this.$message.error("未选择批量删除");
            } else {
                for (var i in this.multipleSelection) {
                    str += this.multipleSelection[i].id + "@";
                }
                str = str.slice(0, -1);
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
                        this.$api.getim.del_robotlist({ id_str: str }).then((res) => {
                            if (res.data.code == 200) {
                                this.$message.success("删除成功！");
                                this.getDataList();
                            } else {
                                this.$swal("删除失败！", res.data.result, "error");
                            }
                        });
                    }
                });
            }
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
                    this.$api.getim.del_robotlist({ id_str: id }).then((res) => {
                        if (res.data.code == 200) {
                            this.$message.success("删除成功！");
                            this.getDataList();
                        } else {
                            this.$swal("删除失败！", res.data.result, "error");
                        }
                    });
                }
            });
        },
        openEdit(item) {
            this.isEdit = true;
            let info = JSON.parse(JSON.stringify(item));
            this.editForm = info;
            this.dialogFormVisible = true;
        },
        openAdd() {
            this.editForm = {
                is_like: "1"
            };
            this.isEdit = false;
            this.dialogFormVisible = true;
        },
        piclinkSuccess(pic) {
            this.editForm.piclink = pic;
        },

        receiveSearch(obj) {
            this.currentPage = 1;
            this.searchAll = obj;
            this.getDataList();
        },
        switchEdit(val, item) {
            var params = item;
            params.show = val;
            this.$api.getim.edit_robotlist(params).then((res) => {
                if (res.data.code != 200) {
                    this.$swal("编辑失败！", res.data.result, "error");
                    this.getDataList();
                }
            });
        },

        sorta(a, b) {
            return b - a;
        },
        sortEdit(index, item) {
            var params = item;
            params.sort = item.sort;
            this.$api.getim.edit_robotlist(params).then((res) => {
                if (res.data.code == 200) {
                    return;
                } else {
                    this.$swal("编辑失败！", res.data.result, "error");
                    this.getDataList();
                }
            });
        },
        saveEdit() {
            var params = {};
            params = JSON.parse(JSON.stringify(this.editForm));
            if (this.isEdit == false) {
                this.$api.getim.add_robotlist(params).then((res) => {
                    if (res.data.code == 200) {
                        this.dialogFormVisible = false;
                        this.currentPage = 1;
                        this.getDataList();

                        this.$message.success("添加成功！");
                    } else {
                        this.$swal("添加失败！", res.data.result, "error");
                    }
                });
            } else {
                this.$api.getim.edit_robotlist(params).then((res) => {
                    if (res.data.code == 200) {
                        this.dialogFormVisible = false;
                        this.getDataList();
                        this.$message.success("编辑成功！");
                    } else {
                        this.$swal("编辑失败！", res.data.result, "error");
                    }
                });
            }
        },
        getDataList() {
            this.tableLoading = true;
            var params = {};
            params = JSON.parse(JSON.stringify(this.searchAll));
            params.page = this.currentPage || 1;
            params.page_size = this.pageSize || "";
            for (var i in params) {
                if (!params[i]) {
                    params[i] = "";
                }
            }
            var query = JSON.parse(JSON.stringify(this.queryObj || {}));
            var obj = Object.assign(query, params);
            this.$api.getim.get_robotlist(obj).then((res) => {
                if (res.data.code == 200) {
                    this.dataList = res.data.result;
                } else {
                    this.$message.error(res.data.result);
                }
                setTimeout(() => {
                    this.tableLoading = false;
                }, 200);
            });
        },
        handleSizeChange(val) {
            this.currentPage = 1;
            this.pageSize = val;
            this.getDataList();
        },
        handleCurrentChange(val) {
            this.currentPage = val;
            this.getDataList();
        },
    },
    created() {
        if (this.$route.query) {
            this.queryObj = this.$route.query;
            if (this.$route.query.page) {
                this.currentPage = Number(this.$route.query.page);
                delete this.queryObj.page;
            }
        }
        this.getDataList();
    },
    computed: {},
};
</script>

<style lang="less" scoped>
.myblank button {
    margin: 5px 5px 0 0;
}
</style>