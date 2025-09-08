<template>
  <div class="tl pd_20" v-loading="load">
    <div class="bor add_con_item bg_write mar_bottom_25">
      <h5>基本信息</h5>
      <el-form :label-position="labelPosition" label-width="90px" :model="formLabelAlign" ref="formLabelAlign">
        <el-form-item label="商品栏目">
          <el-col :span="14">
            <el-col :span="24" v-for="(domain, index) in formLabelAlign.domains" :key="index">
              <el-col :span="7" class="mr">
                <el-cascader :options="option" :props="optionProps" :show-all-levels="false" change-on-select
                  style="width:100%" v-model="domain.value" placeholder="请选择栏目" @change="changeCate"></el-cascader>
              </el-col>

              <el-col :span="1" v-if="index == 0">
                <el-button :loading="$store.state.isLoading" @click="addDomain" type="primary"
                  icon="el-icon-plus"></el-button>
              </el-col>
              <el-col :span="1" v-if="index > 0">
                <el-button :loading="$store.state.isLoading" @click.prevent="removeDomain(domain)" type="danger"
                  icon="el-icon-delete"></el-button>
              </el-col>
            </el-col>
          </el-col>
          <el-col class="lh size_12 sizeColor">
            <div>PS：选择商品相关分类，点击选择栏目左侧 "[+]" 可增加所属分类选择器，就是指一个产品可以放在多个分类下</div>
          </el-col>
        </el-form-item>
        <el-form-item label="商品名称">
          <el-col :span="10">
            <el-input v-model="shopInfo.title"></el-input>
          </el-col>
          <el-col class="tc" :span="2">商品副标题</el-col>
          <el-col :span="10">
            <el-input v-model="shopInfo.sub_title"></el-input>
          </el-col>
          <el-col class="lh size_12 sizeColor pd_top_10">
            <div>PS：商品名称就是商品的标题部分，建议商品关键词组合为佳，写长点！编号：是对应您的ERP系统的产品编号，将来可用于导入ERP库存</div>
          </el-col>
        </el-form-item>
        <!-- <el-form-item label="淘宝链接">
          <el-col :span="10">
            <el-input v-model="shopInfo.tb_link"></el-input>
          </el-col>
        </el-form-item>-->
        <el-form-item label="市场价格">
          <el-col :span="3">
            <el-input v-model="shopInfo.market_price">
              <template slot="append">元</template>
            </el-input>
          </el-col>
        </el-form-item>
      </el-form>
    </div>
    <div class="add_con_item bor bg_write mar_bottom_25 clearfix">
      <h5>图片上传</h5>
      <el-form :label-position="labelPosition" ref="uploadElement" label-width="120px" :model="shopInfo">
        <el-col :span="24" class="mar_bottom_20">
          <el-col :span="24" class="add_prod_img">
            <ul class="el-upload-list el-upload-list--picture-card">
              <li class="el-upload-list__item is-success zu" v-for="(item, index) in fileList"
                :class="{ zhuTu: zhuIndex === index }" :key="index + Math.random()">
                <img :src="$fnc.getImgUrl(item.url)" alt class="el-upload-list__item-thumbnail" />
                <a class="el-upload-list__item-name">
                  <i class="el-icon-document"></i>
                </a>
                <span class="el-upload-list__item-actions">
                  <span class="el-upload-list__item-preview">
                    <i @click="detailsImg(item)" class="el-icon-zoom-in"></i>
                  </span>
                  <span class="el-upload-list__item-delete">
                    <i @click="deleteImg(item, index)" class="el-icon-delete"></i>
                  </span>
                  <span class="el-upload-list__item-delete">
                    <i @click="setZhutu(item, index)" class="fmt">设置主图</i>
                  </span>
                </span>
                <p>主图</p>
                <el-progress v-if="item.imgPercent < 100" class="video_jindu_shop" type="circle"
                  :percentage="item.imgPercent"></el-progress>
              </li>
            </ul>
            <span>
              <el-upload ref="uploadxls" class="setZhutu" action="/api/common/upload/index/" list-type="picture-card"
                :on-progress="progessimg" :file-list="fileList" :show-file-list="false" :before-upload="beforeupload">
                <i class="el-icon-plus"></i>
              </el-upload>
              <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisible">
                <img width="100%" :src="$fnc.getImgUrl(dialogImageUrl)" alt />
              </el-dialog>
            </span>
          </el-col>
        </el-col>
      </el-form>
    </div>

    <div class="add_con_item bor bg_write mar_bottom_25 clearfix">
      <h5>基本信息</h5>
      <el-form :label-position="labelPosition" label-width="120px">
        <div v-if="showSku">
          <el-form-item label="成人价">
            <el-col :span="4">
              <el-input v-Int v-model="danSku.price"></el-input>
            </el-col>
            <el-col :span="1" class="danjia">元</el-col>
            <el-col class="tr col_label" :span="2">儿童价&nbsp;&nbsp;&nbsp;</el-col>
            <el-col :span="4">
              <el-input v-Int v-model="shopInfo.baby_price"></el-input>
            </el-col>
            <el-col :span="1" class="danjia">元</el-col>
          </el-form-item>

          <el-form-item label="成人成本">
            <el-col :span="4">
              <el-input v-Int v-model="danSku.cost_price"></el-input>
            </el-col>
            <el-col :span="1" class="danjia">元</el-col>
            <el-col class="tr col_label" :span="2">儿童成本&nbsp;&nbsp;&nbsp;</el-col>
            <el-col :span="4">
              <el-input v-Int v-model="shopInfo.baby_cost_price"></el-input>
            </el-col>
            <el-col :span="1" class="danjia">元</el-col>
          </el-form-item>
          <el-form-item label="商品PV值">
            <el-col :span="4">
              <el-input disabled :value="$fnc.toFixedZ(danSku.price - danSku.cost_price, 2)"></el-input>
            </el-col>
            <el-col :span="1" class="danjia">元</el-col>
            <el-col class="tr col_label" :span="2">库存&nbsp;&nbsp;&nbsp;</el-col>
            <el-col :span="4">
              <el-input v-Int v-model="danSku.stock"></el-input>
            </el-col>
            <el-col :span="1" class="danjia">件</el-col>
            <el-col class="tr col_label" :span="2">商品编码&nbsp;&nbsp;&nbsp;</el-col>
            <el-col :span="4">
              <el-input v-model="danSku.hid"></el-input>
            </el-col>
            <el-col :span="24">
              <div class="lh2 size_12 sizeColor">PS：商品sku，根据重量将自动计算运费</div>
            </el-col>
          </el-form-item>
          <el-form-item>
            <el-button :loading="$store.state.isLoading" type="primary" size="medium"
              @click="showRating = true">编辑会员等级价格</el-button>
            <el-button :loading="$store.state.isLoading" type="warning" size="medium"
              @click="showRating = false">收起价格编辑</el-button>
            <transition name="fade">
              <el-row class="pd_top_20" v-show="showRating">
                <el-col :span="24">
                  <el-table :show-header="false" :empty-text="' '" :data="rating" row-class-name="ruting_tab"
                    style="width: 100%">
                    <el-table-column prop="title" align="center" label="会员等级" width="180"></el-table-column>
                    <el-table-column width="180">
                      <template slot-scope="scope">
                        <el-col :span="20">
                          <el-input v-Int v-model="scope.row.price"></el-input>
                        </el-col>
                        <el-col :span="1" class="danjia">元</el-col>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-col>
              </el-row>
            </transition>
          </el-form-item>
        </div>
        <div v-else>
          <el-form-item label="商品规格" v-if="skuItemList" class="prod_shop_guige">
            <el-col :span="24" class="bor pd_10">
              <el-col :span="24" class="pd_top_10" v-for="(skuItem, index) in skuItemList" :key="index">
                <el-col :span="24" class="bor_p"></el-col>
                <span class="mar_bottom_15 tl">{{ skuItem.title }}</span>
                <!-- <el-checkbox-group v-model="checkedCities[index]" @change="handleCheckedCitiesChange($event,index,skuItem.title)" v-if="skuItem.z" class="mar_bottom_5" >
                                    <div  v-for="(city,i) in skuItem.z" :key="city.title+':'+skuItem.title" style="display:inline-block;margin:0 5px">
                                        <el-checkbox  :label="city.title"  :class="[i==0 ? 'checkFirst' : '']" >{{city.title}}</el-checkbox>

                                    </div>
                                    
                </el-checkbox-group>-->
                <shopsku v-if="skuItem.z" :list="skuItem.z" :showlist="checkedCities[index]" :index="index"
                  @setTotal="handleCheckedCitiesChange"></shopsku>
                <div v-else>未添加规格</div>
              </el-col>
            </el-col>
          </el-form-item>

          <el-form-item label="商品规格图片" class="prod_shop_guige" v-if="showImg">
            <el-row class="bor pd_10">
              <el-col :span="3" class v-for="(it, index) in skuImgListsYw" :key="index" v-show="it.parent_is_pic == 1"
                style="display:flex;    align-items: center;justify-content: center;">
                <!-- <el-col :span="12" class="tc" v-if='it.parent_is_pic==1'>{{it.title}}</el-col>  v-if="showImg"-->
                <el-col :span="12" class="tc" v-if="it.parent_is_pic == 1">
                  <compressimgUpload :skuId="it.id" :onSuccess="onSuccess" :isCropper="true" :pic="it.piclink"
                    :isOneImg="true" style="text-align: center !important;" :files="skufileList" class="produce-attr">
                  </compressimgUpload>
                  <p class="tc">{{ it.title }}</p>
                </el-col>
              </el-col>
            </el-row>
          </el-form-item>

          <el-form-item v-if="skuItemList" label="商品库存" class="prod_shop_guige">
            <el-row>
              <el-col :span="24" class="bor pd_10">
                <el-table ref="multipleTable" :data="shops" tooltip-effect="dark" header-row-class-name="head_color"
                  style="width: 99.9%;" class="parendd" @selection-change="handleSelectionChange">
                  <el-table-column type="selection" align="center" min-width="50"></el-table-column>

                  <el-table-column v-for="(skuItem, index) in (tableCol)" :key="index" :label="skuItem" align="center"
                    width="125">
                    <template slot-scope="scope">
                      <div>{{ scope.row[index] != 'undefined' ? scope.row[index] : '' }}</div>
                    </template>
                  </el-table-column>

                  <el-table-column label="销售价(元)" align="center" min-width="100">
                    <template slot-scope="scope">
                      <el-input v-Int v-model="scope.row.price"></el-input>
                    </template>
                  </el-table-column>

                  <el-table-column label="销售成本(元)" align="center" min-width="100">
                    <template slot-scope="scope">
                      <el-input v-Int v-model="scope.row.cost_price"></el-input>
                    </template>
                  </el-table-column>

                  <el-table-column label="库存(件)" align="center" min-width="100">
                    <template slot-scope="scope">
                      <el-input v-model="scope.row.stock"></el-input>
                    </template>
                  </el-table-column>

                  <el-table-column label="商品编码" align="center" min-width="100">
                    <template slot-scope="scope">
                      <el-input v-model="scope.row.hid"></el-input>
                    </template>
                  </el-table-column>
                  <el-table-column label="商品PV值" align="center" min-width="100">
                    <template slot-scope="scope">
                      <el-input disabled :value="$fnc.toFixedZ(scope.row.price - scope.row.cost_price, 2)"></el-input>
                    </template>
                  </el-table-column>

                  <el-table-column label="设置会员价" class-name="parend" align="center" min-width="100">
                    <template slot-scope="scope">
                      <el-button :loading="$store.state.isLoading" size="mini"
                        @click="getShopsRow(scope.$index, scope.row)">设置</el-button>
                      <el-dialog class="ss" @close="closeTab" :modal-append-to-body="false"
                        :visible.sync="dialogTableVisible"></el-dialog>

                      <div class="clearfix dioTab" v-if="tabIndex === scope.$index">
                        <div class="clearfix childTabs" v-for="(item, index) in scope.row.rating_json" :key="index">
                          <el-col :span="8">{{ item.title }}</el-col>
                          <el-col :span="13">
                            <el-input v-Int v-model="item.price"></el-input>
                          </el-col>
                          <el-col :span="1" class="danjia">元</el-col>
                        </div>
                      </div>
                    </template>
                  </el-table-column>
                </el-table>
                <el-col :span="24" class="table_bottom">
                  <el-button :loading="$store.state.isLoading" type="primary" @click="batchRating('rating')"
                    size="mini">批量设置会员价</el-button>
                  <el-button :loading="$store.state.isLoading" type="primary" @click="batchRating('price')"
                    size="mini">批量设置价格</el-button>
                  <el-button :loading="$store.state.isLoading" type="primary" @click="batchRating('cost_price')"
                    size="mini">批量设置成本价</el-button>
                  <el-button :loading="$store.state.isLoading" type="primary" @click="batchRating('stock')"
                    size="mini">批量设置成库存</el-button>
                </el-col>
              </el-col>
            </el-row>
          </el-form-item>
          <div class="tc" v-if="!skuItemList">未添加规格</div>
        </div>
      </el-form>
    </div>

    <div class="add_con_item bor bg_write mar_bottom_25 clearfix" style="overflow:hidden">
      <h5 style="display: inline ">基本信息</h5>
      <el-row type="flex" :gutter="15">
        <div :span="6" style="padding-right: 30px">
          <div id="diy-phone">
            <div class="diy-phone-header">
              <i class="diy-phone-receiver"></i>
              <div class="diy-phone-title j-pagetitle"></div>
            </div>
            <div class="diy-phone-contain" id="j-materialPrev">
              <dl class="mgt20">
                <dt>
                  <div class="single-summary shop-content-box" v-html="shopInfo.content"></div>
                </dt>
              </dl>
            </div>
            <i class="diy-phone-footer"></i>
          </div>
        </div>
        <div :span="12" style="margin-top: 40px">
          <ue v-model="shopInfo.content" v-loading="loadding1" v-if="!loadding1" :value="shopInfo.content"
            style="width: 375px" upload-url="/api/common/upload/index/" fileName="file" />
          <!-- <editor
            v-show="!shopdetail_type "
            class="editor"
            :config="config"
            v-model="shopInfo.content"
            upload-url="/api/common/upload/index/"
            fileName="file"
          />-->
        </div>
      </el-row>
    </div>

    <div class="add_con_item bor bg_write mar_bottom_25 clearfix">
      <h5>基本信息</h5>
      <el-form :label-position="labelPosition" label-width="120px">
        <el-form-item label="虚拟销量">
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.invent_sale"></el-input>
          </el-col>
          <el-col :span="1" class="danjia">件</el-col>
          <el-col class="tr col_label" :span="2">真实销量&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.real_sale"></el-input>
          </el-col>
          <el-col :span="1" class="danjia">件</el-col>
          <el-col class="tr col_label" :span="3">购物赠送积分&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.send_score"></el-input>
          </el-col>
          <el-col :span="2" class="danjia">积分</el-col>
          <el-col :span="24"></el-col>
        </el-form-item>
        <el-form-item label="限购">
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.day_limit_buy"></el-input>
          </el-col>
          <el-col :span="1" class="danjia">件</el-col>
          <el-col class="tr col_label" :span="2">限购天数&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.day_limit"></el-input>
          </el-col>
          <el-col :span="1" class="danjia">天</el-col>
          <el-col class="tr col_label" :span="3">总限购&nbsp;&nbsp;&nbsp;</el-col>
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.all_limit_buy"></el-input>
          </el-col>
          <el-col :span="1" class="danjia">件</el-col>

          <el-col :span="24">
            <el-col :span="7" class="lh2 size_12 sizeColor">PS：根据限购天数填写需要限购的件数</el-col>
            <el-col :span="6" class="lh2 size_12 sizeColor">PS：限购天数从当前时间往前推xx天</el-col>
          </el-col>
        </el-form-item>
        <el-form-item label="赠送权值">
          <el-col :span="4">
            <el-input v-Int v-model="shopInfo.made_01"></el-input>
          </el-col>
          <el-col :span="24">
            <div class="lh2 size_12 sizeColor">PS：商品sku，根据重量将自动计算运费</div>
          </el-col>
        </el-form-item>

        <el-row>
          <el-col :span="24" class="bg_f8 pd_10_20 mar_top_15 config">
            <el-col :span="12" class="product_men">
              <p class="size_13 sizeColor_333 bold">是否上架（开启则在前台展示，如果关闭则前台不展示）</p>
            </el-col>
            <el-col :span="12">
              <el-switch class="zdySwith" :width="82" v-model="shopInfo.show" active-color="#1aad19"
                inactive-color="#ffffff" active-text="已开启" inactive-text="已关闭" active-value="1"
                @change="getIskeck($event, 'show',)" inactive-value="0"></el-switch>
            </el-col>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24" class="bg_f8 pd_10_20 mar_top_15 config">
            <el-col :span="12" class="product_men">
              <p class="size_13 sizeColor_333 bold">是否允许使用红包券（开启则允许使用满减红包券或单品券抵扣，如果关闭则不允许使用）</p>
            </el-col>
            <el-col :span="12">
              <el-switch class="zdySwith" :width="82" v-model="shopInfo.is_coupon" active-color="#1aad19"
                inactive-color="#ffffff" active-text="已开启" inactive-text="已关闭" active-value="1"
                @change="getIskeck($event, 'is_coupon',)" inactive-value="0"></el-switch>
            </el-col>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="24" class="bg_f8 pd_10_20 mar_top_15 config">
            <el-col :span="12" class="product_men">
              <p class="size_13 sizeColor_333 bold">积分抵扣（允许最多使用多少积分抵扣多少元钱）</p>
            </el-col>
            <el-col :span="12">
              <el-col :span="4" class="f_r">
                <el-input v-Int v-model="shopInfo.integral_dk_per" suffix-icon="fa fa-rmb"
                  placeholder="请输入内容"></el-input>
              </el-col>
            </el-col>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24" class="bg_f8 pd_10_20 mar_top_15 config">
            <el-col :span="12" class="product_men">
              <p class="size_13 sizeColor_333 bold">是否置顶（开启则显示在列表页顶部，关闭则根据时间自然排序）</p>
            </el-col>
            <el-col :span="12">
              <el-switch class="zdySwith" :width="82" v-model="shopInfo.is_top" active-color="#1aad19"
                inactive-color="#ffffff" active-text="需要" inactive-text="不需要" active-value="1"
                @change="getIskeck($event, 'is_top',)" inactive-value="0"></el-switch>
            </el-col>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <div id="d1" class="d1">ss</div>
    <el-col :span="22" class="men_add tc">
      <el-card shadow="always">
        <el-button :loading="$store.state.isLoading" @click="addProductItem"
          @keydown.13="addProductItem">确认保存添加产品</el-button>
      </el-card>
    </el-col>
    <el-button :loading="$store.state.isLoading" @click="addProductItem">添加</el-button>

    <el-dialog :close-on-click-modal="false" :title="bothTitle" @close="closeTab" width="500px"
      :visible.sync="bothRating">
      <div v-if="showBoth == 'rating'">
        <el-table :show-header="false" :empty-text="' '" :data="rating" style="width: 100%">
          <el-table-column prop="title" align="center" label="会员等级" width="180"></el-table-column>
          <el-table-column width="180">
            <template slot-scope="scope">
              <el-col :span="12">
                <el-input v-Int v-model="scope.row.price"></el-input>
              </el-col>
              <el-col :span="2" class="danjia">元</el-col>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <el-row class v-else-if="showBoth == 'price'">
        <el-col :span="12">
          <el-input v-Int v-model="bothPrice"></el-input>
        </el-col>
        <el-col :span="2" class="danjia">元</el-col>
      </el-row>
      <el-row class v-else-if="showBoth == 'cost_price'">
        <el-col :span="12">
          <el-input v-Int v-model="bothCost_price"></el-input>
        </el-col>
        <el-col :span="2" class="danjia">元</el-col>
      </el-row>
      <el-row class v-else-if="showBoth == 'stock'">
        <el-col :span="12">
          <el-input v-Int v-model="bothStock"></el-input>
        </el-col>
        <el-col :span="2" class="danjia">件</el-col>
      </el-row>
      <el-row class>
        <el-col :span="24" class="tc mar_top_20">
          <el-button :loading="$store.state.isLoading" @click="bothAdd" @keydown.13="bothAdd">保存</el-button>
        </el-col>
      </el-row>
    </el-dialog>
    <!-- vueCropper 剪裁图片实现-->
    <el-dialog :close-on-click-modal="false" top="20px" title="图片剪裁" :visible.sync="dialogimg">
      <div class="cropper-content">
        <div class="cropper" style="text-align:center">
          <vueCropper ref="cropper" :img="crooption.img" :outputSize="crooption.size" :outputType="crooption.outputType"
            :info="true" :full="crooption.full" :canMove="crooption.canMove" :canMoveBox="crooption.canMoveBox"
            :original="crooption.original" :autoCrop="crooption.autoCrop" :fixed="crooption.fixed"
            :fixedNumber="crooption.fixedNumber" :centerBox="crooption.centerBox" :infoTrue="crooption.infoTrue"
            :fixedBox="crooption.fixedBox"></vueCropper>
        </div>
      </div>

      <div slot="footer" class="dialog-footer">
        <el-button :loading="$store.state.isLoading" @click="dialogimg = false">取 消</el-button>
        <el-button :loading="$store.state.isLoading" type="primary" @click="finish">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
// import ueditor from '@/components/ueditor/Ueditor.vue';
import ue from "@/components/currency/Ue/ue.vue";
import IsXuanZe from "@/components/currency/IsXuanze.vue";
import switchc from "@/components/currency/Swich.vue";
// import ImageCompressor from "image-compressor.js"; // 引入图片压缩
// import editor from "@/components/currency/editor.vue";
import { Loading } from "element-ui";
import axios from "axios";

import compressimgUpload from "@/components/currency/compressimgUpload.vue";

import shopsku from "./../shop/shopsku/shopsku";

export default {
  data() {
    return {
      loadding1: true,
      showImg: false,
      skufileList: [],
      shopdetail_type: false,
      dialogimg: false,
      labelPosition: "right",
      load: false,
      showBoth: "", //显示批量添加dio
      bothTitle: "", //批量添加title
      bothPrice: "", //批量价格
      bothCost_price: "", //批量成本价
      bothStock: "", //批量库存
      dialogVisible: false,
      bothRating: false,
      dialogImageUrl: "",
      show: "block",
      op: [],
      option: [],
      skuOption: [],
      skuItemIndex: 0,
      showRating: false,
      optionProps: {
        value: "id",
        label: "title",
        children: "z"
      },
      optionPropsku: {
        value: "id",
        label: "title"
      },
      title: "",
      skuList: [],
      showSku: true, //是否单SKU
      skuItemList: "",
      formLabelAlign: {
        domains: [{ value: [] }] //分类栏目
      },
      danSku: {
        price: "", //销售价格
        cost_price: "0", //销售成本
        stock: "999", //库存
        rating_json: [],
        iden: "",
        // pro_id:''
        hid: ""
      },
      radio: "KG",
      shopInfo: {
        price_readme: "",
        types: "0",
        tb_link: "", //淘宝链接
        title: "", //商品名称
        cate_id: "", //分类ID
        sku_id: "0", //sku
        sub_title: "",
        sku_json: "", //已选SKU串
        content: "", //内容
        piclink: "", //封面图
        img_json: "", //	上传的商品图片
        invent_sale: "", //	虚拟销量
        real_sale: "", //	真实销量
        send_score: "", //	购物赠送积分
        day_limit_buy: "", //	每天限购
        all_limit_buy: "", //	总限购
        weight: "", //	产品重量
        show: "1", //是否上架
        is_coupon: "0", //是否允许使用优惠券
        is_realname: "0", //是否需要实名购物
        integral_dk_per: "", //积分抵扣百分比
        is_top: "", //是否置顶
        discount_number: "", //折扣件数
        discount: "10", //折扣 默认10
        is_mail: "", //是否免邮
        weight_fix: "KG", //重量单位
        made_01: "", //赠送权值
        day_limit: ""
      },
      defaultInfo: {
        sku: "0"
      },
      fileList: [],
      checkAll: false,
      checkedCities: [],
      shops: [],
      multipleSelection: [],
      rating: [], //会员等级
      showZhuImg: "",
      ss: "",
      show: "",
      tabIndex: "",
      ratingTab: [],
      dialogTableVisible: false,
      dialogImageUrl: "",
      dialogVisible: false,
      zhuIndex: -1,
      imgPercent: "0%",
      videoFlag: false,
      cateOption: [],
      imgQuality: 0.1862,
      config: {
        qllink: false
      },
      cate_ar: [],
      crooption: {
        img: "", // 裁剪图片的地址
        info: true, // 裁剪框的大小信息
        outputSize: 1, // 裁剪生成图片的质量
        outputType: "png", // 裁剪生成图片的格式
        canScale: false, // 图片是否允许滚轮缩放
        autoCrop: true, // 是否默认生成截图框
        autoCropWidth: "", // 默认生成截图框宽度
        autoCropHeight: "", // 默认生成截图框高度
        fixed: true, // 是否开启截图框宽高固定比例
        fixedNumber: [4, 4],
        // 截图框的宽高比例
        full: true,
        original: false, // 上传图片按照原始比例渲染
        infoTrue: false, // true 为展示真实输出图片宽高 false 展示看到的截图框宽高
        centerBox: true
      },
      skuTableList: [],
      skuImgList: [],
      skuImgListsYw: [],
      tableCol: []
    };
  },
  methods: {
    setKuTab(arr) {
      console.log(arr);
      return arr.filter((item, i) => {
        return item.length > 0 && item[i] != "";
      });
    },

    onSuccess(pic, id) {
      for (var i in this.skuImgListsYw) {
        if (id == this.skuImgListsYw[i].id) {
          this.skuImgListsYw[i].piclink = pic;
          if (pic == '') {
            this.skuImgListsYw.splice(this.skuImgListsYw.findIndex(e => e.piclink === ''), 1)
          }
        }
      }
      console.log(this.skuImgListsYw, id);
    },
    change_shop_input() {
      this.shopdetail_type = !this.shopdetail_type;
    },
    beforeupload(file) {
      this.crooption.img = URL.createObjectURL(file);
      this.dialogimg = true;
      return false;
    },
    finish() {
      var that = this;
      this.$refs.cropper.getCropData(data => {
        this.dialogimg = false;
        // 先将显示图片地址清空，防止重复显示
        this.crooption.img = "";
        // var reader = new FileReader();
        //创建一个img对象
        var img = new Image();

        img.src = data;
        // base64地址图片加载完毕后执行
        img.onload = function () {
          // 缩放图片需要的canvas（也可以在DOM中直接定义canvas标签，这样就能把压缩完的图片不转base64也能直接显示出来）
          var canvas = document.createElement("canvas");
          var context = canvas.getContext("2d");
          // 图片原始尺寸
          var originWidth = this.width;
          var originHeight = this.height;
          // 最大尺寸限制，可通过设置宽高来实现图片压缩程度
          var maxWidth = 750,
            maxHeight = 750;
          // 目标尺寸
          var targetWidth = originWidth,
            targetHeight = originHeight;
          // 图片尺寸超过最大尺寸的限制
          if (originWidth > maxWidth || originHeight > maxHeight) {
            if (originWidth / originHeight > maxWidth / maxHeight) {
              // 更改宽度，按照宽度限定尺寸
              targetWidth = maxWidth;
              targetHeight = Math.round(
                maxWidth * (originHeight / originWidth)
              );
            } else {
              targetHeight = maxHeight;
              targetWidth = Math.round(
                maxHeight * (originWidth / originHeight)
              );
            }
          }
          //对图片进行缩放
          canvas.width = targetWidth;
          canvas.height = targetHeight;
          // 清除画布
          context.clearRect(0, 0, targetWidth, targetHeight);
          // 图片压缩
          context.drawImage(img, 0, 0, targetWidth, targetHeight);
          /*第一个参数是创建的img对象；第二三个参数是左上角坐标，后面两个是画布区域宽高*/
          //压缩后的base64文件
          var newUrl = canvas.toDataURL("image/jpeg", 0.92);
          let file = that.convertBase64UrlToBlob(newUrl);
          var fd = new FormData();
          fd.append("file", file, "file_" + Date.parse(new Date()) + ".jpg");
          fd.append("folder", "product");

          let config = {
            headers: { "Content-Type": "multipart/form-data" }
          };

          axios.post("/api/common/upload/index/", fd, config).then(res => {
            if (res.data) {
              that.fileList.push({ url: res.data.result });
              console.log("1", that.fileList);
            } else {
              this.$message.error("图片上传失败");
              // that.fileList = [] ;
              console.log("2", that.fileList);
            }
          });
        };
      });
    },
    convertBase64UrlToBlob(urlData) {
      let bytes = window.atob(urlData.split(",")[1]); //去掉url的头，并转换为byte
      //处理异常,将ascii码小于0的转换为大于0
      let ab = new ArrayBuffer(bytes.length);
      let ia = new Uint8Array(ab);
      for (var i = 0; i < bytes.length; i++) {
        ia[i] = bytes.charCodeAt(i);
      }
      return new Blob([ab], { type: "image/png" });
    },
    progessimg(event, file, fileList) {
      file.iszhutu = false;
      file.imgPercent = parseInt(event.percent);
      this.fileList = fileList;
    },
    getProductList() {
      var params = {};
      params.parent_id = "";
      this.$api.getTour.getProductCateTreeList(params).then(res => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.option = res.data.result;
        }
      });
    },
    getSkuList() {
      var params = {};
      params.parent_id = "0";
      this.$api.getShops.getSkuListTree(params).then(res => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.skuList = res.data.result;
          var op = {
            id: "0",
            title: "单SKU属性"
          };
          res.data.result.unshift(op);
          this.skuOption = res.data.result;

          if (this.$route.query.id) {
            this.getUpdataItem();
          }else{}
          this.loadding1 = false;

        }
      });
    },
    getRatingList() {
      var params = {};
      params.parent_id = "0";
      this.$api.getUser.getRatingList(params).then(res => {
        if (res.data.code == 200 && res.data.status == 1 && res.data.result) {
          this.rating = res.data.result;
        }
      });
    },
    addDomain() {
      this.formLabelAlign.domains.push({
        value: [],
        key: Date.now()
      });
    },
    removeDomain(item) {
      var index = this.formLabelAlign.domains.indexOf(item);
      if (index !== -1) {
        this.formLabelAlign.domains.splice(index, 1);
      }
    },
    deleteImg(item, index) {
      var _this = this;

      this.$confirm("确定删除吗, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          if (this.zhuIndex == index) {
            this.zhuIndex = -1;
          }
          const currRow = _this.fileList.splice(index, 1)[0];
          var id = item.id || "0";
          if (id == "0") {
            _this.$message.success("删除成功");
            // _this.fileList.splice(index, xIndex);
            console.log(_this.fileList);
            this.shopInfo.piclink = "";
          } else {
            var params = {};
            params.id = id;
            _this.$api.getShops.delImg(params).then(res => {
              if (res.data.code == 200 && res.data.result) {
                _this.$message.success("删除成功");
              } else {
                _this.fileList.splice(index, 1);
                _this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
              }
            });
          }
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    detailsImg(item) {
      this.dialogVisible = true;
      this.dialogImageUrl = item.url;
    },
    setZhutu(item, index) {
      this.zhuIndex = index;
      // item.iszhutu=true;

      for (var i in this.fileList) {
        if (index == i) {
          this.fileList[i].isZhu = true;
        } else {
          this.fileList[i].isZhu = false;
        }
      }
      console.log(this.fileList);

      // if (item.id == undefined && item.response == undefined) return false;
      // if (item.id == undefined) {
      //   this.shopInfo.piclink = item.response.result;
      // } else {
      //   this.shopInfo.piclink = item.url;
      // }
    },
    handleCheckedCitiesChange(value, index) {
      this.shops = [];
      this.tableCol = [];
      var arr1 = [];
      var params = [];
      if (value.length == 0 && this.skuItemList.length != this.skuTableList) {
        this.checkedCities[index] = [];
      } else {
        this.checkedCities[index] = value;
      }

      var arrr2 = [];
      arr1 = Object.values(this.checkedCities).reduce(
        //得到一个已选中的一维数组
        (a, b) => [...a, ...b],
        []
      ); //一位数组对象

      var checkObj = this.getCheck(arr1, this.skuItemList); //得到已经选择的对象
      this.skuImgListsYw = checkObj;
      var arr = [];
      for (var i in this.skuItemList) {
        var a = [];
        for (var k in checkObj) {
          if (this.skuItemList[i].id == checkObj[k].parent_id) {
            a.push(checkObj[k]);
          }
        }
        a.length > 0 ? arr.push(a) : "";
      }
      params = this.descartes(arr);
      var col = [];
      for (var p in params) {
        var arr5 = [];
        for (var q in params[p]) {
          col.push(params[p][q].parent_title);
        }
      }

      if (params.length > 0) {
        var x = [];
        for (var l in params) {
          var obj = {};
          obj.iden = "";
          for (var jk in params[l]) {
            obj[jk] = params[l][jk].title;

            obj.iden += "@" + params[l][jk].parent_id + ":" + params[l][jk].id;
          }

          obj.price = "";
          obj.cost_price = "";
          obj.stock = 999;
          obj.hid = "";
          obj.rating_json = [];
          obj.iden = obj.iden.slice(1);
          x.push(obj);
        }
        if (obj.rating_json) {
          for (var a in this.rating) {
            var p = {};
            p.title = this.rating[a].title;
            p.id = this.rating[a].id;
            p.price = "";
            obj.rating_json.push(p);
          }
        }
      }

      this.shops = x;

      this.tableCol = this.$fnc.uniq(col);
    },
    getCheck(arr, data, city = []) {
      if (typeof data === "object") {
        for (let i = 0; arr[i] !== undefined; i++) {
          for (let j = 0; data[j] !== undefined; j++) {
            if (arr[i] === data[j].id) {
              city.push(data[j]);
            }
          }
        }
        for (let i = 0; data[i] !== undefined; i++) {
          this.getCheck(arr, data[i].z, city);
        }
      }
      return city;
    },
    descartes(list) {
      //parent上一级索引;count指针计数
      var point = {};
      var result = [];
      var pIndex = null;
      var tempCount = 0;
      var temp = [];
      //根据参数列生成指针对象
      for (var index in list) {
        if (typeof list[index] == "object") {
          point[index] = { parent: pIndex, count: 0 };
          pIndex = index;
        }
      }
      //单维度数据结构直接返回
      if (pIndex == null) {
        return list;
      }
      //动态生成笛卡尔积
      while (true) {
        for (var index in list) {
          tempCount = point[index]["count"];
          temp.push(list[index][tempCount]);
        }
        //压入结果数组
        result.push(temp);
        temp = [];
        //检查指针最大值问题
        while (true) {
          if (point[index]["count"] + 1 >= list[index].length) {
            point[index]["count"] = 0;
            pIndex = point[index]["parent"];
            if (pIndex == null) {
              return result;
            }
            //赋值parent进行再次检查
            index = pIndex;
          } else {
            point[index]["count"]++;
            break;
          }
        }
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    getShopsRow(index, row) {
      this.tabIndex = index;
      this.dialogTableVisible = true;
    },
    closeTab() {
      this.tabIndex = -1;
      this.dialogTableVisible = false;
    },
    getIskeck(val, i) {
      if (i == "sho") {
        this.shopInfo.show = val;
        return;
      } else if (i == "is_coupon") {
        this.shopInfo.is_coupon = val;
        return;
      } else if (i == "is_realname") {
        this.shopInfo.is_realname = val;
        return;
      } else if (i == "is_top") {
        this.shopInfo.is_top = val;
        return;
      } else if (i == "is_mail") {
        this.shopInfo.is_mail = val;
        return;
      } else if (i == "is_virtual") {
        this.shopInfo.is_virtual = val;
        return;
      }
    },
    addProductItem() {
      this.shopdetail_type = 0;
      //   this.load = true;
      var params = {};
      params = this.shopInfo;
      var cate_Arr = this.formLabelAlign.domains;
      var cate_ar = [];
      for (var i in cate_Arr) {
        if (i == 0) {
          params.cate_id = cate_Arr[0].value[cate_Arr[0].value.length - 1];
        }
        if (i > 0) {
          cate_ar.push(cate_Arr[i].value[cate_Arr[i].value.length - 1]);
        }
      }
      params.cate_ar = cate_ar.join("@");
      delete this.shopInfo.cate_father;
      var imgArr = [];
      var imglist = JSON.parse(JSON.stringify(this.fileList));
      console.log(imglist);
      for (var i in imglist) {
        if (imglist[i].isZhu) {
          params.piclink = imglist[i].url;
          console.log(imglist[i]);
          if (imglist[i].id) {
            this.$api.getShops.delImg({ id: imglist[i].id }).then(res => {
              if (res.data.code == 200) {
              } else {
                this.$message.error("添加失败，图片错误");
                return false;
              }
            });
          }
          imglist.splice(i, 1);
        }
      }
      // for (var i in imglist) {
      //   var imgJson = {};
      //   if (imglist[i].response) {
      //     imgJson.piclink = imglist[i].response.result;
      //   } else {
      //     imgJson.piclink = imglist[i].url;
      //   }
      //   imgJson.id = imglist[i].id || 0;

      //   imgArr.push(imgJson);
      // }
      console.log(imglist);
      imglist.filter(item => {
        item.piclink = item.url;
      });
      params.img_json = JSON.stringify(imglist);
      if (this.showSku) {
        //单SKU
        console.log("sku");
        // this.danSku.meb=[];
        this.danSku.rating_json = [];
        var men = this.rating;
        for (var i in men) {
          var pa = {};
          pa.id = men[i].id;
          pa.title = men[i].title;
          pa.price = men[i].price || 0;
          // pa.iden=men[i].iden;

          this.danSku.rating_json.push(pa);
        }

        var a = [];
        a.push(this.danSku);
        params.sku_json = JSON.stringify(a);
      } else {
        var shop = this.shops;
        params.attr = JSON.stringify(this.skuImgListsYw).replace(/""/g, "");
        params.sku_json = JSON.stringify(shop);
      }

      if (params.id) {
        this.$api.getShops.updataShopsItem(params).then(res => {
          if (res.data.code == 200 && res.data.result) {
            this.$fnc.alertSuccess({
              text: "修改成功",
              url: this.$router.back(-1)
            });
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
          }
        });
      } else {
        params.types = 9;
        this.$api.getShops.addShopsItem(params).then(res => {
          if (res.data.code == 200 && res.data.result) {
            this.$fnc.alertSuccess({
              text: "添加成功",
              url: this.$router.back(-1)
            });
          } else {
            this.$fnc.alertError(res.data.code_desc, res.data.result); //失败弹出框
          }
        });
      }
      this.load = false;
    },
    getUpdataItem() {
      var id = this.$route.query.id;
      var params = { id: id };
      this.$api.getShops.selectShopsItem(params).then(res => {
        if (res.data.code == 200 && res.data.status == 1) {
          this.shopInfo = res.data.result;
          this.formLabelAlign.domains[0].value = res.data.result.cate_father;
          if (res.data.result.cate_ar !== "") {
            var cate_arr = JSON.parse(res.data.result.cate_ar);
            for (var i in cate_arr) {
              var obj = { value: [] };
              obj.value = cate_arr[i];
              this.formLabelAlign.domains.push(obj);
            }
          }
          var imgList = [];
          if (this.shopInfo.piclink != "") {
            res.data.result.img_json.unshift({
              piclink: this.shopInfo.piclink
            });
            this.zhuIndex = 0;
          }
          imgList = res.data.result.img_json;
          for (var i in imgList) {
            var imgObj = {};
            imgObj.id = imgList[i].id;
            imgObj.isZhu = true;
            imgObj.url = this.$fnc.getImgUrl(imgList[i].piclink);
            this.fileList.push(imgObj);
          }
          this.shops = this.shopInfo.sku_json;

          var attr = JSON.parse(this.shopInfo.attr);
          this.skuImgListsYw = attr || [];

          var skuId = this.shopInfo.sku_id;
          this.rating = [];
          if (skuId == "0") {
            this.danSku = this.shopInfo.sku_json[0];

            for (var i in this.danSku.rating_json) {
              this.rating.push(this.danSku.rating_json[i]);
            }
            this.danSku.iden = "";
            this.showSku = true;
          } else {
            for (var i in this.skuList) {
              if (skuId == this.skuList[i].id) {
                this.skuItemList = this.skuList[i].z;
              }
            }
            this.showSku = false;

            var arrObj = [];
            var col = [];
            for (var i in this.skuItemList) {
              var arr = [];
              for (var j in attr) {
                if (this.skuItemList[i].id == attr[j].parent_id) {
                  arr.push(attr[j].id);
                  col.push(attr[j].parent_title);
                }
              }
              arrObj[i] = arr;
            }
            this.tableCol = this.$fnc.uniq(col);
            this.$nextTick(() => {
              // this.skuTableList=list;
              this.checkedCities = arrObj;
              this.showSku = false;
            });

            // }
          }
          this.loadding1 = false;

        }
      });
    },
    batchRating(str) {
      this.showBoth = str;
      if (str == "rating") {
        this.bothTitle = "设置会员价";
      } else if (str == "price") {
        this.bothTitle = "设置销售价";
      } else if (str == "cost_price") {
        this.bothTitle = "设置成本价";
      } else if (str == "stock") {
        this.bothTitle = "设置库存";
      }
      if (this.multipleSelection.length == 0) {
        this.$message.error("未选择SKU");
        return false;
      }
      this.bothRating = true;
    },
    bothAdd() {
      console.log(this.multipleSelection);
      // var sezRating=this.multipleSelection;
      var str = this.showBoth;
      this.multipleSelection.forEach(el => {
        console.log(el);
        if (str == "rating") {
          el.rating_json.forEach((item, i) => {
            item.id = this.rating[i].id;
            item.price = this.rating[i].price;
            item.title = this.rating[i].title;
          });
        } else if (str == "price") {
          el.price = this.bothPrice;
        } else if (str == "cost_price") {
          el.cost_price = this.bothCost_price;
        } else if (str == "stock") {
          el.stock = this.bothStock;
        }
      });
      this.bothRating = false;
    },
    changeSku(id) {
      this.shopInfo.sku_id = id;
      this.skuImgListsYw = [];
      this.skuTableList = [];
      this.showImg = false;
      console.log(this.skuTableList);
      if (id <= "0") {
        this.showSku = true;

        this.checkedCities = [];
      } else {
        this.showSku = false;
        for (var i in this.skuList) {
          if (id == this.skuList[i].id) {
            this.skuItemList = this.skuList[i].z;
            // return false;
          }
        }
      }
      this.shops = [];
    },
    changeCate(e) {
      console.log(e);
    }
  },

  components: {
    ue,
    // editor,
    IsXuanZe,
    switchc,
    compressimgUpload,
    shopsku
  },
  beforeCreate() {
    this.load = true;
  },
  created() {
    this.getProductList(); //初始化活的商品分类数据
    this.getSkuList(); //初始化活的商品SKU数据
    this.getRatingList();
    this.$store.commit("setParentTtile", "旅游电商系统");
  },
  mounted() {
    console.log(this.skuList);

    // this.getUpdataItem();

    this.load = false;
  },
  watch: {
    skuImgListsYw(val) {
      var index = 0;
      for (var i in val) {
        if (val[i].parent_is_pic == 1) {
          this.showImg = true;
          break;
        } else {
          this.showImg = false;
        }
      }
    }
  }
};
</script>


<style lang="less" scoped>
.tag {
  width: 148px;
  color: #fff;
  margin-bottom: 1rem;
  background: #4ca9ff;
  text-align: center;
  border-radius: 3px;
}

.checkFirst {
  margin-left: 1.875rem;
}

.head_color {
  background: #333;
}

.fade-enter-active,
.fade-leave-active {
  transition: height 0.5s;
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active below version 2.1.8 */
  {
  height: 0;
}

.childTabs {
  display: flex;
  justify-content: flex-start;
  align-items: center;
}

// 截图
.cropper-content {
  .cropper {
    width: auto;
    height: 800px;
  }
}

.materialPrePanel {
  max-height: 468px;
  overflow: auto;
  width: 320px;
}
</style>
