<template>
  <div>
    <uploadpic :show="up_show" :is_more="true" @send_pic="get_pic"></uploadpic>
  </div>
</template>
<script>
import uploadpic from "@/components/page/pic/up_pic";
export default {
  name: "component_name",
  data() {
    return {
      up_show: false
    };
  },
  props: {
    piclink: {
      type: String
    },
    width: {
      type: [String, Number]
    },
    height: {
      type: [String, Number]
    }
  },
  components: {
    uploadpic
  },
  methods: {
    get_pic(pic) {
      this.up_show = false;
    }
  }
};
</script>
<style  scoped>
</style>
