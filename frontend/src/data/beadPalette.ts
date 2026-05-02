import type { BeadColor } from '../types'

export const BEAD_PALETTE: BeadColor[] = [
  { id: 'black', name: '黑色', hex: '#000000', r: 0, g: 0, b: 0 },
  { id: 'white', name: '白色', hex: '#FFFFFF', r: 255, g: 255, b: 255 },
  { id: 'red', name: '红色', hex: '#FF0000', r: 255, g: 0, b: 0 },
  { id: 'dark-red', name: '深红', hex: '#C80000', r: 200, g: 0, b: 0 },
  { id: 'cherry', name: '樱桃红', hex: '#E8112D', r: 232, g: 17, b: 45 },
  { id: 'orange', name: '橙色', hex: '#FF8C00', r: 255, g: 140, b: 0 },
  { id: 'light-orange', name: '浅橙', hex: '#FFB347', r: 255, g: 179, b: 71 },
  { id: 'yellow', name: '黄色', hex: '#FFD700', r: 255, g: 215, b: 0 },
  { id: 'light-yellow', name: '浅黄', hex: '#FFFF66', r: 255, g: 255, b: 102 },
  { id: 'lime', name: '柠檬绿', hex: '#AAFF00', r: 170, g: 255, b: 0 },
  { id: 'green', name: '绿色', hex: '#00CC00', r: 0, g: 204, b: 0 },
  { id: 'dark-green', name: '深绿', hex: '#006600', r: 0, g: 102, b: 0 },
  { id: 'forest', name: '森林绿', hex: '#228B22', r: 34, g: 139, b: 34 },
  { id: 'teal', name: '青色', hex: '#008080', r: 0, g: 128, b: 128 },
  { id: 'cyan', name: '天蓝', hex: '#00FFFF', r: 0, g: 255, b: 255 },
  { id: 'light-blue', name: '浅蓝', hex: '#87CEEB', r: 135, g: 206, b: 235 },
  { id: 'blue', name: '蓝色', hex: '#0000FF', r: 0, g: 0, b: 255 },
  { id: 'royal-blue', name: '宝蓝', hex: '#4169E1', r: 65, g: 105, b: 225 },
  { id: 'dark-blue', name: '深蓝', hex: '#00008B', r: 0, g: 0, b: 139 },
  { id: 'navy', name: '海军蓝', hex: '#000080', r: 0, g: 0, b: 128 },
  { id: 'purple', name: '紫色', hex: '#800080', r: 128, g: 0, b: 128 },
  { id: 'violet', name: '紫罗兰', hex: '#8B00FF', r: 139, g: 0, b: 255 },
  { id: 'lavender', name: '薰衣草', hex: '#E6E6FA', r: 230, g: 230, b: 250 },
  { id: 'pink', name: '粉色', hex: '#FF69B4', r: 255, g: 105, b: 180 },
  { id: 'hot-pink', name: '亮粉', hex: '#FF1493', r: 255, g: 20, b: 147 },
  { id: 'light-pink', name: '浅粉', hex: '#FFB6C1', r: 255, g: 182, b: 193 },
  { id: 'peach', name: '蜜桃色', hex: '#FFDAB9', r: 255, g: 218, b: 185 },
  { id: 'brown', name: '棕色', hex: '#8B4513', r: 139, g: 69, b: 19 },
  { id: 'light-brown', name: '浅棕', hex: '#CD853F', r: 205, g: 133, b: 63 },
  { id: 'tan', name: '驼色', hex: '#D2B48C', r: 210, g: 180, b: 140 },
  { id: 'gray', name: '灰色', hex: '#808080', r: 128, g: 128, b: 128 },
  { id: 'dark-gray', name: '深灰', hex: '#404040', r: 64, g: 64, b: 64 },
  { id: 'light-gray', name: '浅灰', hex: '#C0C0C0', r: 192, g: 192, b: 192 },
  { id: 'cream', name: '奶油色', hex: '#FFFDD0', r: 255, g: 253, b: 208 },
  { id: 'coral', name: '珊瑚色', hex: '#FF7F50', r: 255, g: 127, b: 80 },
  { id: 'salmon', name: '三文鱼', hex: '#FA8072', r: 250, g: 128, b: 114 },
  { id: 'mint', name: '薄荷绿', hex: '#98FF98', r: 152, g: 255, b: 152 },
  { id: 'magenta', name: '品红', hex: '#FF00FF', r: 255, g: 0, b: 255 },
  { id: 'gold', name: '金色', hex: '#FFD700', r: 255, g: 215, b: 0 },
  { id: 'silver', name: '银色', hex: '#C0C0C0', r: 192, g: 192, b: 192 },
]

/**
 * 搜索和过滤拼豆颜色
 */
export function searchBeadColors(query: string): BeadColor[] {
  const q = query.toLowerCase().trim()
  if (!q) return BEAD_PALETTE
  return BEAD_PALETTE.filter(
    (c) => c.name.includes(q) || c.hex.toLowerCase().includes(q) || c.id.includes(q)
  )
}
