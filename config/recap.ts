/**
 * 花絮照片清單與畫面需要的純推導函式（這裡不放任何 Nuxt composable）。
 *
 * 照片檔放 public/recap/，每張都要填原圖的 width／height（燈箱靠它顯示完整照片）
 * 與 ratio（照片牆格子的比例，量自設計稿），兩者缺一都會跳版。
 *
 * id 就是網址（/recap/[id]），同時進 prerender 與 sitemap，
 * 上線後改 id 等於換網址，不要再動；新增照片往陣列後面接，順序即畫面順序。
 */

export interface RecapPhoto {
  /** 網址片段（/recap/[id]）；只用小寫英數與 - */
  id: string
  /** public/ 底下的路徑 */
  src: string
  /** 原圖尺寸；燈箱用它等比縮放，顯示的是完整照片 */
  width: number
  height: number
  /** 照片牆格子的比例（寬 / 高），量自設計稿；照片用 object-cover 裁進格子 */
  ratio: number
  /** 照片說明，同時當 alt 與燈箱的無障礙標題 */
  alt: string
}

/** Load more 指向站外的完整相簿；照片牆本身不分頁，照片一次全出 */
export const RECAP_MORE_URL = 'https://gallery.vue.tw/'

/**
 * sitemap 的 lastmod 由人工維護：檔案 mtime 在 CI 上是 clone 時間，不能代表內容更新日。
 * 換過照片就改這個日期。
 */
export const recapLastmod = '2026-12-21'

export const recapPhotos: RecapPhoto[] = [
  { id: 'oct-evan-you-keynote', src: '/recap/oct-evan-you-keynote.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: 'Evan You 在開場主題演講分享 Vue 生態最新進展' },
  { id: 'oct-kuku-talk', src: '/recap/oct-kuku-talk.jpg', width: 3200, height: 2133, ratio: 3 / 4, alt: 'kuku 分享 Trust and Verify：用工程方法探索 Vue 更新的價值' },
  { id: 'oct-hunter-talk', src: '/recap/oct-hunter-talk.jpg', width: 3200, height: 2133, ratio: 1, alt: 'Hunter Liu 分享以 tsdown 重新打包 vue-final-modal' },
  { id: 'oct-kuro-talk', src: '/recap/oct-kuro-talk.jpg', width: 3200, height: 2133, ratio: 1200 / 1614, alt: 'Kuro Hsu 分享現在大家都用 AI 開發了，我們還需要學 Vue 嗎？' },
  { id: 'oct-serko-talk', src: '/recap/oct-serko-talk.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: 'SerKo 分享 Vue Language Tools 新手入門' },
  { id: 'oct-ray-talk', src: '/recap/oct-ray-talk.jpg', width: 3200, height: 2133, ratio: 1200 / 1170, alt: 'Ray 分享打造 AI 無法取代的我' },
  { id: 'oct-group-photo', src: '/recap/oct-group-photo.jpg', width: 3200, height: 2134, ratio: 4 / 3, alt: '活動尾聲全場與會者的大合照' },
  { id: 'oct-signature-wall-pose', src: '/recap/oct-signature-wall-pose.jpg', width: 3200, height: 2133, ratio: 1200 / 1453, alt: '與會者在簽名牆前合影' },
  { id: 'oct-audience-applause', src: '/recap/oct-audience-applause.jpg', width: 3200, height: 2133, ratio: 1, alt: '聽眾為講者鼓掌' },
  { id: 'oct-team-photo', src: '/recap/oct-team-photo.jpg', width: 3200, height: 2133, ratio: 1200 / 932, alt: '籌備團隊與志工在主視覺背板前的合照' },
  { id: 'oct-evan-you-slides', src: '/recap/oct-evan-you-slides.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: 'Evan You 講述 V 生態最新進展與 JS 工具鏈的未來' },
  { id: 'oct-serko-podium', src: '/recap/oct-serko-podium.jpg', width: 3200, height: 2133, ratio: 3 / 4, alt: 'SerKo 在講台上分享' },
  { id: 'oct-hunter-gesture', src: '/recap/oct-hunter-gesture.jpg', width: 3200, height: 2133, ratio: 1, alt: 'Hunter Liu 比著手勢說明打包流程' },
  { id: 'oct-kuku-podium', src: '/recap/oct-kuku-podium.jpg', width: 3200, height: 2133, ratio: 1200 / 1614, alt: 'kuku 在講台上分享' },
  { id: 'oct-kuro-slides', src: '/recap/oct-kuro-slides.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: 'Kuro Hsu 對著投影片談 AI 時代的開發者' },
  { id: 'oct-ray-podium', src: '/recap/oct-ray-podium.jpg', width: 3200, height: 2133, ratio: 1200 / 1170, alt: 'Ray 在講台上分享' },
  { id: 'oct-stage-group-photo', src: '/recap/oct-stage-group-photo.jpg', width: 3200, height: 2134, ratio: 4 / 3, alt: '閉幕時團隊在舞台上的合照' },
  { id: 'oct-sponsor-booth', src: '/recap/oct-sponsor-booth.jpg', width: 3200, height: 2133, ratio: 1200 / 1453, alt: '贊助商攤位的工作人員' },
  { id: 'oct-checkin-desk', src: '/recap/oct-checkin-desk.jpg', width: 3200, height: 2133, ratio: 1, alt: '報到桌前的工作人員與與會者' },
  { id: 'oct-opening-hall', src: '/recap/oct-opening-hall.jpg', width: 3200, height: 2133, ratio: 1200 / 932, alt: '開場前坐滿聽眾的演講廳' },
  { id: 'oct-lobby-checkin', src: '/recap/oct-lobby-checkin.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: '大廳報到區的人潮' },
  { id: 'oct-lucky-draw-prize', src: '/recap/oct-lucky-draw-prize.jpg', width: 3200, height: 2133, ratio: 3 / 4, alt: '抽獎得主上台領獎' },
  { id: 'oct-iplayground-booth', src: '/recap/oct-iplayground-booth.jpg', width: 3200, height: 2133, ratio: 1, alt: 'iPlayground 攤位的夥伴' },
  { id: 'oct-host-opening', src: '/recap/oct-host-opening.jpg', width: 3200, height: 2133, ratio: 1200 / 1614, alt: '主持人開場致詞' },
  { id: 'oct-tea-break', src: '/recap/oct-tea-break.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: '中場茶點時間' },
  { id: 'oct-audience-hands', src: '/recap/oct-audience-hands.jpg', width: 3200, height: 2133, ratio: 1200 / 1170, alt: '聽眾舉手回應講者的提問' },
  { id: 'oct-audience-wide', src: '/recap/oct-audience-wide.jpg', width: 3200, height: 2133, ratio: 4 / 3, alt: '從側邊看過去的聽眾席' },
  { id: 'oct-host-closing', src: '/recap/oct-host-closing.jpg', width: 3200, height: 2134, ratio: 1200 / 1453, alt: '主持人閉幕致詞' },
  { id: 'oct-tea-break-overhead', src: '/recap/oct-tea-break-overhead.jpg', width: 3200, height: 2133, ratio: 1, alt: '從二樓俯瞰茶點區' },
  { id: 'oct-signature-board', src: '/recap/oct-signature-board.jpg', width: 3200, height: 2133, ratio: 1200 / 932, alt: '寫滿講者與團隊簽名的主視覺簽名板' },
]

/**
 * 依高度分欄：每張都放進目前最矮的那一欄（multicol 只求塞得下，收尾會差一大截）。
 * 欄寬相等，相對高度用 1 / ratio 就夠，不必知道實際像素寬。
 */
export function distributeRecapPhotos(
  photos: RecapPhoto[],
  columnCount: number,
): RecapPhoto[][] {
  const columns: RecapPhoto[][] = Array.from({ length: columnCount }, () => [])
  const heights = Array.from({ length: columnCount }, () => 0)

  for (const photo of photos) {
    let shortest = 0

    for (let index = 1; index < columnCount; index++) {
      if (heights[index]! < heights[shortest]!)
        shortest = index
    }

    columns[shortest]!.push(photo)
    heights[shortest]! += 1 / photo.ratio
  }

  return columns
}

export function findRecapPhoto(id: string | undefined) {
  return id ? (recapPhotos.find(photo => photo.id === id) ?? null) : null
}

/** 燈箱左右切換用；找不到回 -1，呼叫端自行判斷 */
export function recapPhotoIndex(photo: RecapPhoto | null) {
  return photo ? recapPhotos.indexOf(photo) : -1
}

/** 左右循環，走到頭接回另一端，方向鍵不會有「按不動」的死角 */
export function adjacentRecapPhoto(photo: RecapPhoto | null, step: 1 | -1) {
  const index = recapPhotoIndex(photo)

  if (index < 0 || recapPhotos.length === 0)
    return null

  const next = (index + step + recapPhotos.length) % recapPhotos.length

  return recapPhotos[next] ?? null
}

/** 照片牆與燈箱的路徑，連結、導頁與彈窗式路由都讀這個 */
export const RECAP_BASE_PATH = '/recap'

/** 燈箱路由（/recap/[id]），prerender 與 sitemap 共用 */
export const recapPhotoRoutes: string[] = recapPhotos.map(
  photo => `/recap/${photo.id}`,
)

/** 併進 config/seo.config.ts 的 sitemap.urls（在 nuxt.config 組合） */
export const recapSitemapUrls = [
  { loc: '/recap', priority: 0.7 as const, lastmod: recapLastmod },
  ...recapPhotoRoutes.map(loc => ({
    loc,
    priority: 0.5 as const,
    lastmod: recapLastmod,
  })),
]
