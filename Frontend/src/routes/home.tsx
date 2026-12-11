import { businessJsonLd, pageMeta } from '@/lib/seo'
import { HomePage } from '@/pages/HomePage'

export const meta = () => pageMeta('home', [businessJsonLd()])

export default HomePage
