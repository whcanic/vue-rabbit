//封装购物车模块

import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useCartStore = defineStore('cart', () => {
  //1.定义state--cartlist
  const cartlist = ref([])
  //2.定义action addcart
  const addCart = (goods) => {
    //添加购物车操作
    //已添加过count+1 没有加过直接push
    //思路：通过匹配传达过来的skuId能不能在cartlist中找到
    const item = cartlist.value.find((item) => goods.skuId === item.skuId)
    if (item) {
      //找到了
      item.count++
    } else {
      cartlist.value.push(goods)
    }
  }

  //删除购物车
  const delCart = (skuId) => {
    //思路：1.找到要删除的下标值 - splice
    // 2.使用数组的过滤方法--filter
    const idx = cartlist.value.findIndex((item) => skuId === item.skuId)
    cartlist.value.splice(idx, 1)
  }

  //单选功能
  const singleCheck = (skuId, selected) => {
    //通过skuid找到要修改的，然后把selected修改为传来的selected
    const item = cartlist.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }

  //计算属性
  //1.总额的数量 所有项的count之和
  const allCount = computed(() => cartlist.value.reduce((a, c) => a + c.count, 0))
  //2.总价 所有项的count*price和
  const allPrice = computed(() => cartlist.value.reduce((a, c) => a + c.count * c.price, 0))

  return {
    cartlist,
    addCart,
    delCart,
    allCount,
    allPrice,
    singleCheck,
  }

}, {
  persist: true,
})