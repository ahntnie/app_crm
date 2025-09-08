<template>
    <el-alert style="background:#d9edf7;color:#31708f;border:1px solid #bce8f1"
        :title="title"
        type="info">
    </el-alert>
</template>
<script>
export default {
  data() {
    return {
      title: `提示：以下设置项，编辑完成后会自动保存`
    };
  }
};
</script>
