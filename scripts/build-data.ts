import fs from 'fs/promises'
import path from 'path'
import { loadEnvWithLocalFallback } from './build-env'
import { getBuildDatabase } from './notion-client'

loadEnvWithLocalFallback()

const DATA_DIR = path.join(process.cwd(), 'data')

export interface PostData {
  id: string
  title: string
  slug: string
  description: string
  publishedAt: string
  tags: string[]
  featured?: boolean
  series?: string
  seriesOrder?: number
  category?: string
  coverImage?: string
}

export interface BlogData {
  posts: PostData[]
  lastUpdated: string
}

async function ensureDataDir() {
  try {
    await fs.access(DATA_DIR)
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true })
  }
}

async function collectAllPostsData(): Promise<PostData[]> {
  console.log('🔍 Collecting posts data from Notion...')

  const database = await getBuildDatabase()
  const posts: PostData[] = []

  for (const post of database.results) {
    try {
      const typedPost = post as any
      const text = (parts?: { plain_text: string }[]) => parts?.map(part => part.plain_text).join('').trim()
      const title = text(typedPost.properties.title.title) || 'Untitled'
      const slug = typedPost.properties.slug.rich_text[0]?.plain_text || typedPost.id
      const description = text(typedPost.properties.description?.rich_text) || ''
      const publishedAt = typedPost.properties.publishAt?.date?.start || new Date().toISOString()
      const tags = typedPost.properties.tags?.multi_select?.map((tag: any) => tag.name) || []

      const coverUrl = typedPost.cover?.type === 'external'
        ? typedPost.cover.external?.url
        : typedPost.cover?.file?.url

      posts.push({
        id: typedPost.id,
        title,
        slug,
        description,
        publishedAt,
        tags,
        featured: typedPost.properties.featured?.checkbox,
        series: typedPost.properties.series?.select?.name,
        seriesOrder: typedPost.properties.seriesOrder?.number ?? undefined,
        category: typedPost.properties.category?.select?.name,
        coverImage: coverUrl || undefined,
      })

      console.log(`✓ Processed: ${title}`)
    } catch (error) {
      console.error(`Error processing post:`, error)
    }
  }

  return posts.sort((a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

async function generateBlogData() {
  console.log('📝 Generating blog data...')

  await ensureDataDir()

  const posts = await collectAllPostsData()
  const blogData: BlogData = {
    posts,
    lastUpdated: new Date().toISOString(),
  }

  await fs.writeFile(
    path.join(DATA_DIR, 'blog.json'),
    JSON.stringify(blogData, null, 2),
    'utf-8'
  )

  for (const post of posts) {
    const postFilePath = path.join(DATA_DIR, `post-${post.slug}.json`)
    await fs.writeFile(
      postFilePath,
      JSON.stringify(post, null, 2),
      'utf-8'
    )
  }

  console.log(`✅ Generated data for ${posts.length} posts`)
  console.log(`📁 Data saved to: ${DATA_DIR}`)
}

export async function buildData() {
  try {
    await generateBlogData()
    console.log('🎉 Data build completed successfully!')
  } catch (error) {
    console.error('❌ Data build failed:', error)
    throw error
  }
}

buildData().catch(() => {
  process.exitCode = 1
})
