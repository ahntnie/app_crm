<template>
    <div>

        <el-dialog :close-on-click-modal="false"
            :title="nowTypes == 'add' ? '添加促销' : nowTypes == 'move' ? '移动促销' : nowTypes == 'edit' ? '编辑促销' : ''"
            class="tl size_13" width="800px" :visible.sync="dialogFormVisible" top="10vh">
            <el-form :model="activityForm" ref="form" label-width="160px">
                <el-form-item label="活动场景：" v-if="nowTypes == 'add' || nowTypes == 'move'">
                    <el-col :span="20">
                        <el-select v-model="activityForm.types" filterable @change="typesChange">
                            <el-option v-for="(label, value) in activityOption" :key="value" :label="label"
                                :value="value"></el-option>
                        </el-select>
                    </el-col>
                </el-form-item>
                <template v-if="activityForm.types == 2">
                    <!-- 积分兑换 -->
                    <el-form-item label="所属分类：">
                        <el-col :span="20">
                            <el-select v-model="activityForm.integral_cate" filterable>
                                <el-option v-for="(item, i) in integralCate" :key="i" :label="item.title"
                                    :value="item.id"></el-option>
                            </el-select>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="消耗积分：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入消耗积分"
                                v-model="activityForm.score_rob" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                </template>
                <template v-else-if="activityForm.types == 3">
                    <!-- 好友砍价 -->
                    <el-form-item label="砍价次数：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入砍价次数"
                                v-model="activityForm.bargain_number" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="单次最低砍价价格：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入最低砍价价格"
                                v-model="activityForm.bargain_begin" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="单次最高砍价价格：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入单次最高砍价价格"
                                v-model="activityForm.bargain_end" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="最多累计砍价金额：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入最多累计砍价金额"
                                v-model="activityForm.bargain_price" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="时间期限（小时）：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入砍价时间期限"
                                v-model="activityForm.bargain_time" autocomplete="off">
                                <span slot="append">小时</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                </template>
                <template v-else-if="activityForm.types == 4">
                    <!-- 拼团购物 -->
                    <el-form-item label="拼团人数：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入拼团人数"
                                v-model="activityForm.group_people" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="拼团折扣：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入拼团折扣"
                                v-model="activityForm.group_discount" autocomplete="off">
                                <span slot="append">折</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="拼团时间：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入拼团时间"
                                v-model="activityForm.group_time" autocomplete="off">
                                <span slot="append">小时</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="团长免单：">
                        <el-col :span="20">
                            <el-radio-group v-model="activityForm.group_face">
                                <el-radio :label="0">否</el-radio>
                                <el-radio :label="1">是</el-radio>
                            </el-radio-group>
                        </el-col>
                    </el-form-item>
                </template>
                <template v-else-if="activityForm.types == 6">
                    <!-- 好友砍价 -->
                    <el-form-item label="定金：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入定金"
                                v-model="activityForm.down_pay" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="发货期：">
                        <el-col :span="20">
                            <el-date-picker v-model="activityForm.delivery_date" type="datetime" style="width:100%"
                                placeholder="请选择发货期" value-format="timestamp">
                            </el-date-picker>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="预售阶梯：">
                        <el-col :span="24" style="margin-bottom:15px" v-for="(item, i) in activityForm.ladder" :key="i">
                            <el-col :span="10">
                                <el-input type="number" :rows="6" clearable placeholder="请输入" v-model="item.ladder_num"
                                    autocomplete="off">
                                    <span slot="prepend">单数</span>
                                </el-input>
                            </el-col>
                            <el-col :span="9" :offset="1">
                                <el-input type="number" :rows="6" clearable placeholder="请输入"
                                    v-model="item.ladder_money" autocomplete="off" @blur="presaleMoneyBlur(item, i)">
                                    <span slot="prepend">预售价</span>
                                </el-input>
                            </el-col>
                            <el-button @click="presaleMoneyDelete(i)" style="margin-left:15px"
                                type="danger">删除</el-button>
                        </el-col>

                        <el-col :span="20">
                            <el-button :loading="$store.state.isLoading"
                                @click="activityForm.ladder.push({ ladder_num: '', ladder_money: '', })" type="primary"
                                style="width: 100%;">添加阶梯</el-button>
                        </el-col>
                    </el-form-item>
                </template>
                <template v-else-if="activityForm.types == 7">
                    <!-- 限时特惠 -->
                    <el-form-item label="特惠时区：">
                        <el-col :span="20">
                            <el-select v-model="activityForm.time_id" filterable>
                                <el-option v-for="(item, i) in limitCate" :key="i" :label="item.title"
                                    :value="item.id"></el-option>
                            </el-select>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="商品折扣：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入商品折扣"
                                v-model="activityForm.discount_rob" autocomplete="off">
                                <span slot="append">折</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="商品数量：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入活动商品数量"
                                v-model="activityForm.discount_limit" autocomplete="off">
                            </el-input>
                        </el-col>
                    </el-form-item>
                </template>
                <template v-else-if="activityForm.types == 8">
                    <!-- 公排权值 -->
                    <el-form-item label="公排权值：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入赠送的公排权值"
                                v-model="activityForm.platoon" autocomplete="off">
                            </el-input>
                        </el-col>
                    </el-form-item>
                </template>
                <template v-else-if="activityForm.types == 10 || activityForm.types == 11">
                    <!-- 线下核销 -->
                    <el-form-item label="核销次数：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入核销次数"
                                v-model="activityForm.write_number" autocomplete="off">
                                <span slot="append">次</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="奖励金额：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入每次核销奖励核销人金额"
                                v-model="activityForm.write_reward" autocomplete="off">
                                <span slot="append">元</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                </template>

                <template v-else-if="activityForm.types == 18">
                    <!-- 竞拍商城 -->
                    <el-form-item label="竞拍方式：">
                        <el-col :span="20">
                            <el-radio-group v-model="activityForm.auction_types">
                                <el-radio :label="0">提价拍</el-radio>
                                <el-radio :label="1">降价拍</el-radio>
                            </el-radio-group>
                            <div style="color: red;"> Tip:提价拍：起拍价需小于流拍价 | 降价拍：起拍价需大于流拍价</div>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="加减幅度价格：">
                        <el-col :span="9">
                            <el-input type="number" :rows="6" clearable placeholder="最低加减幅度"
                                v-model="activityForm.auction_amplitude" autocomplete="off">
                                <span slot="append">元</span>
                            </el-input>
                        </el-col>
                        <el-col :span="2">
                            <div style="width: 100%;text-align: center;">至</div>
                        </el-col>
                        <el-col :span="9">
                            <el-input type="number" :rows="6" clearable placeholder="最高加减幅度"
                                v-model="activityForm.auction_amplitude_max" autocomplete="off">
                                <span slot="append">元</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="起拍价：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入起拍价"
                                v-model="activityForm.starting_price" autocomplete="off">
                                <span slot="append">元</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="流拍价：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入流拍价"
                                v-model="activityForm.auction_price" autocomplete="off">
                                <span slot="append">元</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="保证金：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入保证金"
                                v-model="activityForm.auction_margin" autocomplete="off">
                                <span slot="append">元</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="开始时间：">
                        <el-col :span="20">
                            <el-date-picker v-model="activityForm.auction_open_time" type="datetime" style="width:100%"
                                placeholder="请选择开始时间" value-format="timestamp">
                            </el-date-picker>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="结束时间：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入结束时间"
                                v-model="activityForm.auction_end_time" autocomplete="off">
                                <span slot="append">分钟</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                    <el-form-item label="下一轮开始时间：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入下一轮开始时间"
                                v-model="activityForm.auction_next_time" autocomplete="off">
                                <span slot="append">分钟</span>
                            </el-input>
                        </el-col>
                    </el-form-item>
                </template>

                <template v-else-if="activityForm.types == 19">
                    <!-- 拼购商品 -->
                    <el-form-item label="拼购分类：">
                        <el-col :span="20">
                            <el-select v-model="activityForm.gbc_id" filterable>
                                <el-option v-for="(item, i) in groupbuyCate" :key="i" :label="item.title"
                                    :value="item.id"></el-option>
                            </el-select>
                        </el-col>
                    </el-form-item>

                </template>
                <template v-else-if="activityForm.types == 24">
                    <!-- 零元购 -->
                    <el-form-item label="邮费：">
                        <el-col :span="20">
                            <el-input type="number" :rows="6" clearable placeholder="请输入零元购邮费"
                                v-model="activityForm.zeromail" autocomplete="off"></el-input>
                        </el-col>
                    </el-form-item>
                </template>

                <el-form-item>
                    <el-button :loading="$store.state.isLoading" type="primary" @click="saveActivity">保 存</el-button>
                </el-form-item>
            </el-form>
        </el-dialog>

    </div>
</template>

<script>
export default {
    data() {
        return {
            // { "2": "积分兑换", "3": "好友砍价", "4": "拼团购物", "6": "预售模块", "7": "限时特惠", "8": "公排", 
            // "11": "线下核销", "14": "预约到店","18": "竞拍商城", "19": "拼购商品",
            //  "21": "酒店预订", "33": "京东商品", "34": "聚合供应链", "39": "预约上门", "43": "抖店订单", "77": "二手交易" }
            groupbuyCate: [],    //拼购分类
            limitCate: [],   //限时特惠时区
            integralCate: [],    //积分分类
            activityOption: [],
            activityForm: {

            },
            dialogFormVisible: false,
            nowTypes: "",
            nowId: "",
            resolvePromise: null,
        }
    },
    components: {

    },
    mounted() {
        // this.open(1, 'add')
    },
    methods: {
        presaleMoneyDelete(index) {
            if (this.activityForm.ladder && this.activityForm.ladder.length > 1) {
                this.activityForm.ladder.splice(index, 1)
            } else {
                this.$message.warning("至少保留一个阶梯")
            }
        },
        presaleMoneyBlur(info, index) {
            if (Number(info.ladder_money) <= this.activityForm.down_pay) {
                this.$message.warning("预售价不能小于定金");
                this.activityForm.ladder[index].ladder_money = this.activityForm.down_pay;
            }
        },
        saveActivity() {
            let params = JSON.parse(JSON.stringify(this.activityForm));
            if (!params.types) {
                this.$message.warning("请选择活动场景")
                return
            }
            if (params.types == 2) {

            } else if (params.types == 3) {
                //好友砍价
            } else if (params.types == 4) {

                //拼团购物
            } else if (params.types == 6) {
                //预售模块
                params.delivery_date = params.delivery_date && params.delivery_date != 0 ? parseInt(params.delivery_date / 1000) : "";
                params.ladder = JSON.stringify(params.ladder);
            } else if (params.types == 7) {
                //限时特惠

            } else if (params.types == 8) {
                //公排权值

            } else if (params.types == 10 || params.types == 11) {
                // 线下核销
            } else if (params.types == 18) {
                // 竞拍商城
                params.auction_open_time = params.auction_open_time && params.auction_open_time != 0 ? parseInt(params.auction_open_time / 1000) : "";
            }


            if (this.nowTypes == 'edit') {
                //编辑促销
                let className = "";
                let apiName = "";
                if (params.types == 2) {
                    //积分兑换
                    className = "getShops";
                    apiName = "edit_integralshop"
                } else if (params.types == 3) {
                    //好友砍价
                    className = "getShops";
                    apiName = "edit_cut"
                } else if (params.types == 4) {
                    //拼团购物
                    className = "getShops";
                    apiName = "editGroup"
                } else if (params.types == 6) {
                    //预售模块
                    className = "getShops";
                    apiName = "edit_presale"
                } else if (params.types == 7) {
                    //限时特惠
                    className = "getShops";
                    apiName = "edit_limitshop"
                } else if (params.types == 8) {
                    //公排权值
                    className = "getShops";
                    apiName = "edit_platoon"
                } else if (params.types == 10 || params.types == 11) {
                    //线下核销
                    className = "getShops";
                    apiName = "edit_write"
                } else if (params.types == 18) {
                    //竞拍商城
                    className = "getShops";
                    apiName = "edit_eventauction"
                } else if (params.types == 19) {
                    //拼购商品
                    className = "getGroupbuy";
                    apiName = "editGroupBbuy"
                } else if (params.types == 24) {
                    //零元购
                    className = "getShops";
                    apiName = "edit_zero"
                }
                params.id = this.nowId
                this.$api[className][apiName](params).then(res => {
                    if (res.data.code == 200) {
                        this.$message.success("编辑成功")
                        this.dialogFormVisible = false;
                        if (this.resolvePromise) {
                            this.resolvePromise();
                        }
                    } else {
                        this.$message.error(res.data.result);
                    }
                })
            } else {

                if (this.nowTypes == 'move') {
                    params.is_mobile = 1;
                }
                params.id = this.nowId;
                this.$api.getShops.add_event(params).then((res) => {
                    if (res.data.code == 200) {
                        this.$message.success("添加成功");
                        this.$router.push({
                            path: "/index/shop/event",
                            query: { action: params.types },
                        });
                        this.dialogFormVisible = false;
                        if (this.resolvePromise) {
                            this.resolvePromise();
                        }
                    } else {
                        this.$message.error(res.data.result);
                    }
                });
            }

        },
        typesChange(value) {
            let info = {
                types: value
            }
            if (value == 2) {
                //积分兑换
                this.$api.getShops.integral_cate_lists_all({}).then((res) => {
                    if (res.data.code == 200) {
                        this.integralCate = res.data.result;
                    } else {
                        this.$message.error(res.data.result);
                    }
                });
            } else if (value == 3) {
                //好友砍价
            } else if (value == 4) {
                //拼团购物
                info.group_face = 0
            } else if (value == 6) {
                //预售模块
                info.ladder = [
                    {
                        ladder_num: "",
                        ladder_money: "",
                    }
                ]
            } else if (value == 7) {
                //限时特惠
                this.$api.getShops.get_limittime({}).then((res) => {
                    if (res.data.code == 200) {
                        this.limitCate = res.data.result.map((item, i) => {
                            return { id: item.id, title: `${this.$fnc.timeFormat(item.begin_time, "yyyy-mm-dd hh:MM")} 至 ${this.$fnc.timeFormat(item.end_time, "yyyy-mm-dd hh:MM")}` }
                        })
                    } else {
                        this.$message.error(res.data.result);
                    }
                });
            } else if (value == 8) {
                // 公排权值
            } else if (value == 10 || value == 11) {
                // 线下核销
            } else if (value == 18) {
                // 竞拍商城 
                info.auction_types = 0
            } else if (value == 19) {
                // 拼购商品
                this.$api.getGroupbuy.getGroupbuyCateAll({}).then((res) => {
                    if (res.data.code == 200) {
                        this.groupbuyCate = res.data.result;
                    } else {
                        this.$message.error(res.data.result);
                    }
                });
            }

            this.activityForm = info
        },
        edit(info, types) {
            return new Promise((resolve) => {
                let openDialog = (form) => {
                    this.activityForm = form;
                    this.dialogFormVisible = true;
                    this.resolvePromise = resolve;
                }
                this.nowTypes = types;
                this.nowId = info.id;

                let form = {
                    types: info.types,
                }
                if (info.types == 2) {
                    //积分兑换
                    this.$api.getShops.integral_cate_lists_all({}).then((res) => {
                        if (res.data.code == 200) {
                            this.integralCate = res.data.result;
                            form.integral_cate = info.integral_cate;
                            form.score_rob = info.score_rob > 0 ? Number(info.score_rob) : "";
                            openDialog(form)
                        } else {
                            this.$message.error(res.data.result);
                        }
                    });

                } else if (info.types == 3) {
                    //好友砍价
                    form.bargain_number = info.bargain_number > 0 ? Number(info.bargain_number) : "";
                    form.bargain_begin = info.bargain_begin > 0 ? Number(info.bargain_begin) : "";
                    form.bargain_end = info.bargain_end > 0 ? Number(info.bargain_end) : "";
                    form.bargain_price = info.bargain_price > 0 ? Number(info.bargain_price) : "";
                    form.bargain_time = info.bargain_time > 0 ? Number(info.bargain_time) : "";
                    openDialog(form)
                } else if (info.types == 4) {
                    //拼团购物
                    form.group_people = info.group_people > 0 ? Number(info.group_people) : "";
                    form.group_discount = info.group_discount > 0 ? Number(info.group_discount) : "";
                    form.group_time = info.group_time > 0 ? Number(info.group_time) : "";
                    form.group_face = info.group_face >= 0 ? Number(info.group_face) : "";
                    openDialog(form)
                } else if (info.types == 6) {
                    //预售模块
                    form.down_pay = info.down_pay > 0 ? Number(info.down_pay) : "";
                    form.delivery_date = info.delivery_date > 0 ? info.delivery_date * 1000 : "";
                    form.ladder = info.ladder ? JSON.parse(info.ladder) : [];
                    openDialog(form)
                } else if (info.types == 7) {
                    //限时特惠
                    this.$api.getShops.get_limittime({}).then((res) => {
                        if (res.data.code == 200) {
                            this.limitCate = res.data.result.map((item, i) => {
                                return { id: item.id, title: `${this.$fnc.timeFormat(item.begin_time, "yyyy-mm-dd hh:MM")} 至 ${this.$fnc.timeFormat(item.end_time, "yyyy-mm-dd hh:MM")}` }
                            })
                            form.time_id = info.time_id;
                            form.discount_rob = info.discount_rob > 0 ? Number(info.discount_rob) : "";
                            form.discount_limit = info.discount_limit > 0 ? Number(info.discount_limit) : "";
                            openDialog(form)

                        } else {
                            this.$message.error(res.data.result);
                        }
                    });
                } else if (info.types == 8) {
                    //公排权值
                    form.platoon = info.platoon > 0 ? Number(info.platoon) : "";
                    openDialog(form)
                } else if (info.types == 10 || info.types == 11) {
                    //线下核销
                    form.write_number = info.write_number > 0 ? Number(info.write_number) : "";
                    form.write_reward = info.write_reward > 0 ? Number(info.write_reward) : "";
                    openDialog(form)
                } else if (info.types == 18) {
                    //竞拍商城
                    form.auction_types = info.auction_types >= 0 ? Number(info.auction_types) : "";
                    form.auction_amplitude = info.auction_amplitude > 0 ? Number(info.auction_amplitude) : "";
                    form.auction_amplitude_max = info.auction_amplitude_max > 0 ? Number(info.auction_amplitude_max) : "";
                    form.starting_price = info.starting_price > 0 ? Number(info.starting_price) : "";
                    form.auction_price = info.auction_price > 0 ? Number(info.auction_price) : "";
                    form.auction_margin = info.auction_margin > 0 ? Number(info.auction_margin) : "";
                    form.auction_open_time = info.auction_open_time > 0 ? info.auction_open_time * 1000 : "";
                    form.auction_end_time = info.auction_end_time > 0 ? Number(info.auction_end_time) : "";
                    form.auction_next_time = info.auction_next_time > 0 ? Number(info.auction_next_time) : "";
                    openDialog(form)
                } else if (info.types == 19) {
                    // 拼购商品
                    this.$api.getGroupbuy.getGroupbuyCateAll({}).then((res) => {
                        if (res.data.code == 200) {
                            this.groupbuyCate = res.data.result;
                            form.gbc_id = info.gbc_id;
                            openDialog(form)

                        } else {
                            this.$message.error(res.data.result);
                        }
                    });
                } else if (info.types == 24) {
                    // 零元购
                    form.zeromail = info.zeromail >= 0 ? Number(info.zeromail) : "";
                    openDialog(form)
                }


            });
        },
        open(id, types) {
            return new Promise((resolve) => {
                this.$api.getShops.get_activitylist({}).then((res) => {
                    if (res.data.code == 200) {
                        this.activityOption = res.data.result;
                        this.nowTypes = types;
                        this.nowId = id;
                        this.activityForm = {};
                        this.dialogFormVisible = true;
                        this.resolvePromise = resolve;
                    } else {
                        this.$message.error(res.data.result);
                    }
                });
            });



        }
    },
}

</script>
<style scoped lang='less'></style>