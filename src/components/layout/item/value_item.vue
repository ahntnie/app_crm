<template>
  <div>
    <div v-if="item.r" class="value_item_remark">提示：{{ item.r }}</div>

    <!-- 开关 -->
    <el-row v-if="item.iss == 1" class="mar_bottom_15">
      <span style="font-size: 12px; color: #999; padding-right: 5px">
        不显示
      </span>
      <el-switch
        :value="item.w"
        @change="updateInput($event, 'w')"
        active-color="#409EFF"
        inactive-color="#DCDFE6"
        active-text=""
        inactive-text=""
        active-value="1"
        inactive-value="0"
      >
      </el-switch>
      <span style="font-size: 12px; color: #999; padding-left: 5px">
        显示
      </span>
    </el-row>

    <!-- 文本框 -->
    <el-row v-if="item.c == 1" class="mar_bottom_15">
      <el-input clearable :value="item.v" @input="updateInput" size="small">
        <template slot="prepend">自定义内容</template>
      </el-input>
    </el-row>

    <el-row v-else-if="item.c == '0'" class="mar_bottom_15">
      <el-input clearable :value="item.v" @input="updateInput" size="small">
        <template slot="prepend">参数</template>
      </el-input>
    </el-row>

    <!-- 图片 -->
    <el-row v-else-if="item.c == 2" class="mar_bottom_15">
      <uploadpic
        :piclink="item.v || ''"
        width="100"
        height="100"
        iconSize="40px"
        :is_more="false"
        :is_tip="false"
        @send_pic="updateInput($event)"
      >
      </uploadpic>
    </el-row>

    <!-- 图标 -->
    <el-row v-else-if="item.c == 3" class="mar_bottom_15">
      <div class="value_item_icon" @click="openBox">
        <u-icon :name="item.v" v-if="item.v" />
        <i class="el-icon-plus" style="font-size: 24px; color: #999" v-else></i>
        <i
          @click.stop="updateInput('')"
          v-show="item.v"
          class="el-icon-delete delBtn"
          style="
            position: absolute;
            right: 5px;
            top: 5px;
            z-index: 100;
            transform: scale(1.2);
          "
        ></i>
      </div>
    </el-row>

    <!-- 搜索 -->
    <el-row v-else-if="item.c == 4" class="mar_bottom_15">
      <el-input
        clearable
        :value="item.v"
        @input="updateInput"
        class="mar_bottom_15"
        size="small"
      >
        <template slot="prepend">默认文字</template>
      </el-input>
      <el-input
        clearable
        size="small"
        :value="item.h"
        @input="updateInput($event, 'h')"
      >
        <template slot="prepend">参数</template>
      </el-input>
    </el-row>

    <!-- 多张图片 -->
    <el-row v-else-if="item.c == 5" class="mar_bottom_15">
      <div class="multiple-images" v-for="(val, i) in item.v" :key="i">
        <div class="multiple-images-move">
          <el-tooltip
            class="item"
            effect="dark"
            :content="i == 0 ? '已经是第一个' : '上移'"
            placement="top-start"
          >
            <i
              class="el-icon-top"
              @click="changeSort(i, 'up')"
              :class="{ notTurnUp: i == 0 }"
            ></i>
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            :content="i == item.v.length - 1 ? '已经是最后一个' : '下移'"
            placement="top-start"
          >
            <i
              class="el-icon-bottom"
              @click="changeSort(i, 'down')"
              :class="{ notTurnUp: i == item.v.length - 1 }"
            ></i>
          </el-tooltip>
        </div>
        <div class="multiple-images-move-pic">
          <uploadpic
            :piclink="val.p"
            width="74"
            height="74"
            iconSize="24px"
            :is_more="false"
            :is_tip="false"
            @send_pic="updatePic($event, i)"
          >
          </uploadpic>
        </div>
        <div class="multiple-images-move-link">
          <el-input
            clearable
            :value="val.t"
            @input="updateLink($event, i, 't')"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">标题</template>
          </el-input>
          <el-input
            clearable
            :value="val.l"
            size="small"
            @input="updateLink($event, i, 'l')"
          >
            <template slot="prepend">链接</template>
            <template slot="append">
              <LinkMenu
                :index="i"
                @sendRow="getSendRow"
                style="position: absolute; z-index: 1; opacity: 0"
              ></LinkMenu>
              <div>选择</div>
            </template>
          </el-input>
        </div>
        <i
          class="el-icon-error del-advertiseme"
          @click="delInfoVaule(i)"
          title="删除"
        ></i>
      </div>
      <el-button
        style="width: 100%; margin-top: 10px"
        :loading="$store.state.isLoading"
        type="primary"
        plain
        @click="addInfoValue()"
      >
        添加图片
      </el-button>
    </el-row>

    <!-- 多选框【l/v】 -->
    <el-row v-else-if="item.c == 6" class="mar_bottom_15">
      <el-input
        clearable
        size="small"
        :value="item.h"
        class="mar_bottom_15"
        @input="updateInput($event, 'h')"
      >
        <template slot="prepend">参数</template>
      </el-input>

      <div class="multiple-images" v-for="(val, i) in item.v" :key="i">
        <div class="multiple-images-move">
          <el-tooltip
            class="item"
            effect="dark"
            :content="i == 0 ? '已经是第一个' : '上移'"
            placement="top-start"
          >
            <i
              class="el-icon-top"
              @click="changeSort(i, 'up')"
              :class="{ notTurnUp: i == 0 }"
            ></i>
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            :content="i == item.v.length - 1 ? '已经是最后一个' : '下移'"
            placement="top-start"
          >
            <i
              class="el-icon-bottom"
              @click="changeSort(i, 'down')"
              :class="{ notTurnUp: i == item.v.length - 1 }"
            ></i>
          </el-tooltip>
        </div>
        <div class="multiple-images-move-link">
          <el-input
            clearable
            :value="val.l"
            @input="updateLink($event, i, 'l')"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">标题</template>
          </el-input>
          <el-input
            clearable
            :value="val.v"
            @input="updateLink($event, i, 'v')"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">值</template>
          </el-input>
        </div>
        <i
          class="el-icon-error del-advertiseme"
          @click="delInfoVaule(i)"
          title="删除"
        ></i>
      </div>

      <el-button
        style="width: 100%; margin-top: 10px"
        :loading="$store.state.isLoading"
        type="primary"
        plain
        @click="addInfoValue({ l: '', v: '' })"
      >
        添加选项
      </el-button>
    </el-row>

    <!-- 表单 -->
    <el-row v-else-if="item.c == 7" class="mar_bottom_15">
      <div class="multiple-images" v-for="(val, i) in item.v" :key="i">
        <div class="multiple-images-move">
          <el-tooltip
            class="item"
            effect="dark"
            :content="i == 0 ? '已经是第一个' : '上移'"
            placement="top-start"
          >
            <i
              class="el-icon-top"
              @click="changeSort(i, 'up')"
              :class="{ notTurnUp: i == 0 }"
            ></i>
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            :content="i == item.v.length - 1 ? '已经是最后一个' : '下移'"
            placement="top-start"
          >
            <i
              class="el-icon-bottom"
              @click="changeSort(i, 'down')"
              :class="{ notTurnUp: i == item.v.length - 1 }"
            ></i>
          </el-tooltip>
        </div>
        <div class="multiple-images-move-link">
          <el-col :span="24" class="mar_bottom_8">
            <el-radio-group
              :value="val.s"
              size="mini"
              @input="updateLink($event, i, 's')"
            >
              <el-radio-button label="">不必填</el-radio-button>
              <el-radio-button label="1">必填</el-radio-button>
            </el-radio-group>
          </el-col>
          <el-input
            clearable
            :value="val.t"
            @input="updateLink($event, i, 't')"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">标题</template>
          </el-input>
          <el-input
            clearable
            :value="val.v"
            @input="updateLink($event, i, 'v')"
            class="mar_bottom_8"
            placeholder="例：title"
            size="small"
          >
            <template slot="prepend">值</template>
          </el-input>
          <el-col :span="24" class="mar_bottom_8">
            <el-select
              :value="val.c"
              filterable
              placeholder="类型"
              size="small"
              clearable
              @change="updateLink($event, i, 'c')"
            >
              <el-option
                v-for="item in formTypes"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-col>
          <el-col :span="24" v-if="val.c == 2 || val.c == 3 || val.c == 4">
            <el-input
              clearable
              type="textarea"
              :value="val.d"
              @input="updateLink($event, i, 'd')"
              placeholder="多个选项用@分割"
              class="mar_bottom_8"
              size="small"
            >
            </el-input>
          </el-col>
          <el-col :span="24" v-else-if="val.c == 7" class="mar_bottom_8">
            <el-radio-group
              :value="val.d"
              size="mini"
              @input="updateLink($event, i, 'd')"
            >
              <el-radio-button label="">省市区</el-radio-button>
              <el-radio-button label="2">省市</el-radio-button>
              <el-radio-button label="1">省</el-radio-button>
            </el-radio-group>
          </el-col>

          <el-col
            :span="24"
            v-if="val.c == 8 || val.c == 10 || val.c == 12"
            class="mar_bottom_8"
          >
            <el-radio-group
              :value="val.m"
              size="mini"
              @input="updateLink($event, i, 'm')"
            >
              <el-radio-button label="">不默认</el-radio-button>
              <el-radio-button label="1">填表当天</el-radio-button>
            </el-radio-group>
          </el-col>
          <el-col :span="24" v-else-if="val.c == 7" class="mar_bottom_8">
            <el-radio-group
              :value="val.m"
              size="mini"
              @input="updateLink($event, i, 'm')"
            >
              <el-radio-button label="">不默认</el-radio-button>
              <el-radio-button label="1">定位获取</el-radio-button>
            </el-radio-group>
          </el-col>
          <el-input
            v-else-if="val.c < 5"
            clearable
            :value="val.m"
            @input="updateLink($event, i, 'm')"
            placeholder="选填"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">默认值</template>
          </el-input>
          <el-input
            clearable
            :value="val.r"
            @input="updateLink($event, i, 'r')"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">说明</template>
          </el-input>
          <el-input
            clearable
            :value="val.p"
            @input="updateLink($event, i, 'p')"
            class="mar_bottom_8"
            size="small"
            v-if="val.c != 2 && val.c != 3 && val.c != 5 && val.c != 6"
          >
            <template slot="prepend">提示语</template>
          </el-input>
          <el-input
            clearable
            :value="val.y"
            @input="updateLink($event, i, 'y')"
            placeholder="选题；例如：/^1[3456789]\d{9}$/"
            class="mar_bottom_8"
            size="small"
          >
            <template slot="prepend">验证</template>
          </el-input>
        </div>
        <i
          class="el-icon-error del-advertiseme"
          @click="delInfoVaule(i)"
          title="删除"
        ></i>
      </div>
      <el-button
        style="width: 100%; margin-top: 10px"
        :loading="$store.state.isLoading"
        type="primary"
        plain
        @click="
          addInfoValue({
            t: '', //标题
            c: '', //类型
            v: '', //值
            m: '', //默认值
            s: '', //是否必填
            r: '', //说明
            p: '', //提示语
            y: '', //正则验证，/^1[3456789]\d{9}$/
            d: '', //选项值
          })
        "
      >
        添加
      </el-button>
    </el-row>

    <el-row v-if="item.isl == 1" class="mar_bottom_15">
      <el-input
        clearable
        :value="item.l"
        @input="updateInput($event, 'l')"
        size="small"
      >
        <template slot="prepend">跳转链接</template>
        <template slot="append">
          <LinkMenu
            :index="0"
            @sendRow="getSendInfoUrl"
            style="position: absolute; z-index: 1; opacity: 0"
          ></LinkMenu>
          <div>选择</div>
        </template>
      </el-input>
    </el-row>

    <el-row v-if="item.isc == 1" class="mar_bottom_15">
      <el-input
        clearable
        :value="item.b"
        @input="updateInput($event, 'b')"
        placeholder="需要关联组件的标识"
        size="small"
      >
        <template slot="prepend">关联组件</template>
      </el-input>
    </el-row>

    <!-- 样式列表 -->
    <div v-for="(sty, s) in item.s" :key="s">
      <el-row class="mar_bottom_8" v-if="sty == 'color'">
        <el-col :span="18">
          <el-input
            clearable
            @input="updateInput($event, 'color')"
            :value="item.color"
            size="small"
          >
            <template slot="prepend">颜色</template>
          </el-input>
        </el-col>
        <el-col :span="4" :offset="1">
          <el-color-picker
            size="small"
            @change="updateInput($event, 'color')"
            @active-change="updateInput($event, 'color')"
            :value="item.color"
          ></el-color-picker>
        </el-col>
      </el-row>
      <el-row class="mar_bottom_15" v-else-if="sty == 'fontSize'">
        <el-col :span="12">
          <el-input
            clearable
            @input="updateInput($event, 'fontSize')"
            :value="item.fontSize"
            size="small"
          >
            <template slot="prepend">字体大小</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :max="50"
            :value="Number(item.fontSize || 0)"
            @input="updateInput($event, 'fontSize')"
          ></el-slider>
        </el-col>
      </el-row>
      <el-row class="mar_bottom_8" v-else-if="sty == 'background'">
        <el-col :span="18">
          <el-input
            clearable
            @input="updateInput($event, 'background')"
            :value="item.background"
            size="small"
          >
            <template slot="prepend">背景颜色</template>
          </el-input>
        </el-col>
        <el-col :span="4" :offset="1">
          <el-color-picker
            size="small"
            @change="updateInput($event, 'background')"
            @active-change="updateInput($event, 'background')"
            :value="item.background"
          ></el-color-picker>
        </el-col>
      </el-row>
      <el-row class="mar_bottom_8" v-else-if="sty == 'borderColor'">
        <el-col :span="18">
          <el-input
            clearable
            @input="updateInput($event, 'borderColor')"
            :value="item.borderColor"
            size="small"
          >
            <template slot="prepend">边框颜色</template>
          </el-input>
        </el-col>
        <el-col :span="4" :offset="1">
          <el-color-picker
            size="small"
            @change="updateInput($event, 'borderColor')"
            @active-change="updateInput($event, 'borderColor')"
            :value="item.borderColor"
          ></el-color-picker>
        </el-col>
      </el-row>
      <el-row class="mar_bottom_15" v-else-if="sty == 'borderSize'">
        <el-col :span="12">
          <el-input
            clearable
            @input="updateInput($event, 'borderSize')"
            :value="item.borderSize"
            size="small"
          >
            <template slot="prepend">边框大小</template>
            <template slot="append"> px </template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.borderSize || 0)"
            @input="updateInput($event, 'borderSize')"
            :max="10"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'width'">
        <el-col :span="12">
          <el-input
            clearable
            :value="item.width"
            @input="updateInput($event, 'width')"
            size="small"
          >
            <template slot="prepend">宽度</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.width || 0)"
            :max="375"
            @input="updateInput($event, 'width')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'height'">
        <el-col :span="12">
          <el-input
            clearable
            :value="item.height"
            @input="updateInput($event, 'height')"
            size="small"
          >
            <template slot="prepend">高度</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.height || 0)"
            :max="600"
            @input="updateInput($event, 'height')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'borderRadius'">
        <el-col :span="12">
          <el-input
            clearable
            :value="item.borderRadius"
            @input="updateInput($event, 'borderRadius')"
            size="small"
          >
            <template slot="prepend">圆角</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.borderRadius || 0)"
            @input="updateInput($event, 'borderRadius')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'marginTop'">
        <el-col :span="12">
          <el-input
            clearable
            :value="item.marginTop"
            @input="updateInput($event, 'marginTop')"
            size="small"
          >
            <template slot="prepend">上间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.marginTop || 0)"
            @input="updateInput($event, 'marginTop')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'marginBottom'">
        <el-col :span="12">
          <el-input
            clearable
            :value="item.marginBottom"
            @input="updateInput($event, 'marginBottom')"
            size="small"
          >
            <template slot="prepend">下间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.marginBottom || 0)"
            @input="updateInput($event, 'marginBottom')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'marginLeft'">
        <el-col :span="12">
          <el-input
            clearable
            :value="item.marginLeft"
            @input="updateInput($event, 'marginLeft')"
            size="small"
          >
            <template slot="prepend">左间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.marginLeft || 0)"
            @input="updateInput($event, 'marginLeft')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'marginRight'">
        <el-col :span="12">
          <el-input
            clearable
            :value="Number(item.marginRight || 0)"
            @input="updateInput($event, 'marginRight')"
            size="small"
          >
            <template slot="prepend">右间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.marginRight || 0)"
            @input="updateInput($event, 'marginRight')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'paddingTop'">
        <el-col :span="12">
          <el-input
            clearable
            :value="Number(item.paddingTop || 0)"
            @input="updateInput($event, 'paddingTop')"
            size="small"
          >
            <template slot="prepend">上内间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.paddingTop || 0)"
            @input="updateInput($event, 'paddingTop')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'paddingBottom'">
        <el-col :span="12">
          <el-input
            clearable
            :value="Number(item.paddingBottom || 0)"
            @input="updateInput($event, 'paddingBottom')"
            size="small"
          >
            <template slot="prepend">下内间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.paddingBottom || 0)"
            @input="updateInput($event, 'paddingBottom')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'paddingLeft'">
        <el-col :span="12">
          <el-input
            clearable
            :value="Number(item.paddingLeft || 0)"
            @input="updateInput($event, 'paddingLeft')"
            size="small"
          >
            <template slot="prepend">左内间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.paddingLeft || 0)"
            @input="updateInput($event, 'paddingLeft')"
          ></el-slider>
        </el-col>
      </el-row>

      <el-row class="mar_bottom_15" v-else-if="sty == 'paddingRight'">
        <el-col :span="12">
          <el-input
            clearable
            :value="Number(item.paddingRight || 0)"
            @input="updateInput($event, 'paddingRight')"
            size="small"
          >
            <template slot="prepend">右内间距</template>
            <template slot="append">px</template>
          </el-input>
        </el-col>
        <el-col :span="10" :offset="1">
          <el-slider
            input-size="mini"
            :value="Number(item.paddingRight || 0)"
            @input="updateInput($event, 'paddingRight')"
          ></el-slider>
        </el-col>
      </el-row>
    </div>

    <iconsBox ref="iconsBox" @select="updateInput" />
  </div>
</template>

<script>
import uploadpic from "@/components/page/pic/up_pic";
import iconsBox from "@/components/layout/item/icons_box";
import LinkMenu from "@/components/currency/Link_menu.vue";
export default {
  data() {
    return {
      formTypes: [
        { label: "单行文本", value: 0 },
        { label: "多行文本", value: 1 },
        { label: "单选框", value: 2 },
        { label: "多选框", value: 3 },
        { label: "下拉框", value: 4 },
        { label: "单图", value: 5 },
        { label: "多图", value: 6 },
        { label: "地区", value: 7 },
        { label: "日期", value: 8 },
        { label: "日期范围", value: 9 },
        { label: "时间", value: 10 },
        { label: "时间范围", value: 11 },
        { label: "日期时间", value: 12 },
        { label: "日期时间范围", value: 13 },
      ],
    };
  },
  components: { uploadpic, iconsBox, LinkMenu },
  props: {
    item: {
      type: Object,
      default: () => {},
    },
    index: {
      type: [String, Number],
      default: -1,
    },
  },
  methods: {
    getSendInfoUrl(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      this.updateInput(result.links || "", "l");
    },
    getSendRow(row) {
      this.$store.dispatch("getShopsAll", { page: 1, page_size: 10 });
      var result = this.$fnc.getSendRow(row);
      let newArr = JSON.parse(JSON.stringify(this.item.v));
      newArr[row.index].l = result.links || "";
      this.updateInput(newArr);
    },
    changeSort(i, status) {
      var index2 = "";
      if (status == "up") {
        if (i == 0) {
          return;
        }
        index2 = i - 1;
      } else {
        if (i == this.item.v.length - 1) {
          return;
        }
        index2 = i + 1;
      }
      let newArr = JSON.parse(JSON.stringify(this.item.v));
      newArr[i] = newArr.splice(index2, 1, newArr[i])[0];
      this.updateInput(newArr);
    },
    updateLink(e, i, s = "l") {
      let newArr = JSON.parse(JSON.stringify(this.item.v));
      newArr[i][s] = e;
      if (s == "c" && newArr[i].d) {
        newArr[i].d = "";
      }
      if (s == "c" && newArr[i].m) {
        newArr[i].m = "";
      }
      this.updateInput(newArr);
    },
    updatePic(pic, i) {
      let newArr = JSON.parse(JSON.stringify(this.item.v));
      newArr[i].p = pic;
      this.updateInput(newArr);
    },
    delInfoVaule(i) {
      let newArr = JSON.parse(JSON.stringify(this.item.v));
      newArr.splice(i, 1);
      this.updateInput(newArr);
    },
    addInfoValue(obj = { p: "", l: "" }) {
      let newArr = JSON.parse(JSON.stringify(this.item.v));
      newArr.push(obj); //p图片 l链接
      this.updateInput(newArr);
    },
    openBox() {
      this.$refs.iconsBox.open();
    },
    updateInput(e, field = "v") {
      let obj = {};
      obj.index = this.index;
      obj.val = e;
      obj.name = "value";
      obj.field = field;
      this.$emit("input", obj);
    },
  },
};
</script>

<style lang="less" scoped>
.value_item_remark {
  font-size: 12px;
  color: #727272;
  line-height: 1.6;
  margin-top: 7px;
  margin-bottom: 5px;
}
.value_item_icon {
  width: 60px;
  height: 60px;
  position: relative;
  padding: 1px;
  border: 1px solid #ddd;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;

  .delBtn {
    display: none;
  }
}

.value_item_icon:hover {
  .delBtn {
    display: block;
  }
}
.multiple-images {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  cursor: pointer;
  background: #f8f9ff;
  border-radius: 8px;
  box-sizing: border-box;
  border: 1px solid #f4f4f4;
  margin-top: 10px;
  padding: 10px 10px;

  .multiple-images-move {
    display: flex;
    margin-right: 10px;

    i {
      font-size: 18px;

      &:nth-of-type(1) {
        margin-right: 5px;
      }
    }
  }

  .multiple-images-move-pic {
    margin-right: 10px;
  }

  .multiple-images-move-link {
    flex: 1;
  }
}

.notTurnUp {
  color: #ddd;
  cursor: not-allowed;
}

.del-advertiseme {
  position: absolute;
  right: 0;
  top: -8px;
  font-size: 17px;
  cursor: pointer;
  color: #999;
  display: none;
}

.multiple-images:hover .del-advertiseme {
  display: block;
}
</style>
