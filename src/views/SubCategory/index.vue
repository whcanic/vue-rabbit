<script setup>
import { getCategoryFilterAPI, getSubCategoryAPI } from '@/apis/category';
import { onMounted, ref, onBeforeUnmount } from 'vue';
import { useRoute } from 'vue-router';
import GoodsItem from '../Home/components/GoodsItem.vue';

// 获取面包屑导航数据
const categoryData = ref({});
const route = useRoute();
const getcategoryData = async () => {
  const res = await getCategoryFilterAPI(route.params.id);
  categoryData.value = res.result;
};
onMounted(() => getcategoryData());

// 获取商品列表数据
const goodList = ref([]);
const loading = ref(false);  // 添加加载状态
const reqData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime',
});

// 请求商品列表
const getGoodList = async () => {
  if (loading.value) return;  // 防止重复请求
  loading.value = true;

  try {
    const res = await getSubCategoryAPI(reqData.value);
    if (res && res.result && res.result.items) {
      goodList.value.push(...res.result.items);  // 将新商品添加到现有列表
      reqData.value.page += 1;  // 增加页码
    }
  } catch (error) {
    console.error("加载商品列表失败:", error);
  } finally {
    loading.value = false;
  }
};

// 处理滚动事件，检测是否已滚动到底部
const handleScroll = () => {
  const scrollPosition = window.scrollY + window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;

  // 当滚动到页面底部时加载更多
  if (scrollPosition >= documentHeight - 900 && !loading.value) {
    getGoodList();
  }
};

// 在组件挂载时初始化加载商品列表
onMounted(() => {
  getGoodList();
  window.addEventListener('scroll', handleScroll);  // 监听全局滚动事件
});

// 清理事件监听器
onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);  // 组件卸载时移除事件监听
});

// Tab切换回调
const tabChange = () => {
  console.log('tab切换了', reqData.value.sortField);
  reqData.value.page = 1;  // 重置页码为1
  goodList.value = [];  // 清空当前商品列表
  getGoodList();  // 重新加载商品列表
};
</script>

<template>
  <div class="container">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: `/category/${categoryData.parentId}` }">{{ categoryData.parentName
        }}</el-breadcrumb-item>
        <el-breadcrumb-item>{{ categoryData.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="sub-container">
      <el-tabs v-model="reqData.sortField" @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>

      <!-- 商品列表-->
      <div class="body">
        <GoodsItem v-for="goods in goodList" :goods="goods" :key="goods.id" />
        <div v-if="loading" class="loading-indicator">加载中...</div>
      </div>
    </div>
  </div>
</template>



<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>