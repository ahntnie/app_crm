<template>
  <div>
    <el-form-item label="背景设置" v-if="item.d == 'bg' && item.c > 1">
      <el-col :span="24" v-if="item.c == 2">
        <el-col :span="2">
          <el-color-picker
            @input="updateInput"
            :value="item.v"
            show-alpha
          ></el-color-picker>
        </el-col>
        <el-col :span="20" :offset="1">
          <el-input @input="updateInput" clearable :value="item.v">
            <template slot="append">
              <div @click="updateInput(item.m)">重置</div>
            </template>
          </el-input>
        </el-col>
      </el-col>
      <el-col :span="24" v-else-if="item.c == 3">
        <uploadpic
          :piclink="item.v || ''"
          width="80"
          height="80"
          iconSize="40px"
          :real_width="'750px'"
          :real_height="'不限制'"
          :is_more="false"
          @send_pic="updateInput($event)"
        >
        </uploadpic>
      </el-col>
      <el-col :span="24" v-if="item.c == 4">
        <el-col :span="24">
          <el-col :span="2">
            <el-color-picker
              @input="updateInput"
              :value="item.v"
              show-alpha
            ></el-color-picker>
          </el-col>
          <el-col :span="20" :offset="1">
            <el-input @input="updateInput" clearable :value="item.v">
              <template slot="append">
                <div @click="updateInput(item.m)">重置</div>
              </template>
            </el-input>
          </el-col>
        </el-col>

        <el-col :span="24">
          <uploadpic
            :piclink="item.v1 || ''"
            width="80"
            height="80"
            iconSize="40px"
            :real_width="'750px'"
            :real_height="'不限制'"
            :is_more="false"
            @send_pic="updateInput($event, 'v1')"
          >
          </uploadpic>
        </el-col>
      </el-col>
    </el-form-item>

    <el-form-item label="上间距" v-else-if="item.d == 'mt'">
      <el-col :span="14" :offset="1">
        <el-slider
          input-size="mini"
          :value="item.v"
          :max="item.b"
          :min="item.s"
          @input="updateInput"
        ></el-slider>
      </el-col>
      <el-col :span="7" :offset="1">
        <el-input clearable :value="item.v" @input="updateInput">
          <template slot="append">px</template>
        </el-input>
      </el-col>
    </el-form-item>

    <el-form-item label="下间距" v-else-if="item.d == 'mb'">
      <el-col :span="14" :offset="1">
        <el-slider
          input-size="mini"
          :value="item.v"
          :max="item.b"
          :min="item.s"
          @input="updateInput"
        ></el-slider>
      </el-col>
      <el-col :span="7" :offset="1">
        <el-input clearable :value="item.v" @input="updateInput">
          <template slot="append">px</template>
        </el-input>
      </el-col>
    </el-form-item>

    <el-form-item label="左右间距" v-else-if="item.d == 'mlr'">
      <el-col :span="14" :offset="1">
        <el-slider
          input-size="mini"
          :value="item.v"
          :max="item.b"
          :min="item.s"
          @input="updateInput"
        ></el-slider>
      </el-col>
      <el-col :span="7" :offset="1">
        <el-input clearable :value="item.v" @input="updateInput">
          <template slot="append">px</template>
        </el-input>
      </el-col>
    </el-form-item>

    <el-form-item label="圆角" v-else-if="item.d == 'br'">
      <el-col :span="14" :offset="1">
        <el-slider
          input-size="mini"
          :value="item.v"
          :max="item.b"
          :min="item.s"
          @input="updateInput"
        ></el-slider>
      </el-col>
      <el-col :span="7" :offset="1">
        <el-input clearable :value="item.v" @input="updateInput">
          <template slot="append">px</template>
        </el-input>
      </el-col>
    </el-form-item>
  </div>
</template>

<script>
import uploadpic from "@/components/page/pic/up_pic";
export default {
  data() {
    return {
      value: "",
    };
  },
  components: { uploadpic },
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
    updateInput(e, field = "v") {
      let obj = {};
      obj.index = this.index;
      obj.val = e;
      obj.name = "style";
      obj.field = field;
      this.$emit("input", obj);
    },
  },
};
</script>

<style>
</style>