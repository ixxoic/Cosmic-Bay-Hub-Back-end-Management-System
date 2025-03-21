import { defineStore } from 'pinia'
import type { SubsetData } from '../utils/interface'

export const useSubsetStore = defineStore('subset', {
  state: () => {
    return {
      count: 0,
      data: [] as SubsetData[]
    }
  }
})