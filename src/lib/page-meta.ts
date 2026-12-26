import ogImage from '@/assets/og-asb.png.asset.json'
/** Share image must be an absolute URL, so it is anchored to the published address. */
export const shareImage = `https://expressive-case-creator.lovable.app${ogImage.url}`
export function pageMeta(title: string, description: string, type: 'website' | 'article' | 'profile' = 'website') {
  const full = `${title} — Akshay S Bharadwaj`
  return { meta: [{ title: full }, { name: 'description', content: description }, { property: 'og:title', content: full }, { property: 'og:description', content: description }, { property: 'og:type', content: type }, { property: 'og:image', content: shareImage }, { property: 'og:image:width', content: '1200' }, { property: 'og:image:height', content: '630' }, { property: 'og:image:alt', content: 'Akshay S Bharadwaj — AI & ML Engineering Student, Machine Learning Developer' }, { name: 'twitter:card', content: 'summary_large_image' }, { name: 'twitter:title', content: full }, { name: 'twitter:description', content: description }, { name: 'twitter:image', content: shareImage }] }
}
