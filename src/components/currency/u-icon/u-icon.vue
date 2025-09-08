<template>
  <div>
    <i
      class="uni-icon"
      :style="{ fontSize: size + 'px', lineHeight: size + 'px', color: color }"
    >
      {{ icon() }}
    </i>
  </div>
</template>

<script>
import icons from "./icons";
export default {
  props: {
    name: String,
    size: {
      type: [String, Number],
      default: "26",
    },
    color: {
      type: String,
      default: "#000",
    },
  },
  methods: {
    icon() {
      return icons["uicon-" + this.name] || this.name;
    },
  },
};
</script>

<style lang="less">
@font-face {
  font-family: "uicon-iconfont";
  src: url("https://at.alicdn.com/t/font_2225171_8kdcwk4po24.ttf")
    format("truetype");
}

.uni-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: uicon-iconfont;
  top: 0;
  font-style: normal;
  // font-size: 26px;
  // line-height: 26px;
  // color: #000;
}
</style>