/**
 * Adds three project preview components to the homepage for comparison:
 *   1. featuredProjects  — standard grid cards
 *   2. projectSpotlight  — large single card with prev/next nav
 *   3. projectBento      — featured large + smaller tiles
 *
 * Projects included: Portfolio Site, Meal Planner, PhotoMapper
 *
 * Usage:
 *   SANITY_WRITE_TOKEN=<token> node scripts/add-homepage-project-previews.mjs
 *
 * Dry run (no writes):
 *   DRY_RUN=true node scripts/add-homepage-project-previews.mjs
 */

import { createClient } from '@sanity/client'

const DRY_RUN = process.env.DRY_RUN === 'true'
const HOMEPAGE_ID = '38cd5c66-d832-4525-be19-10c32b54e249'

const client = createClient({
  projectId: 'sjte2cbd',
  dataset: 'production',
  apiVersion: '2023-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
})

let keyCounter = 0
function key(prefix = 'k') {
  return `${prefix}${Date.now()}${(++keyCounter).toString().padStart(4, '0')}`
}

function textBlock(text) {
  return {
    _type: 'block',
    _key: key('b'),
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: key('s'), text, marks: [] }],
  }
}

function dynamicComponent(heading, component) {
  return {
    _type: 'dynamicComponent',
    _key: key('dc'),
    heading,
    component: [component],
  }
}

// --------------------------------------------------------------------------
// Project data
// --------------------------------------------------------------------------

const PROJECTS = [
  {
    _type: 'featuredProject',
    _key: key('proj'),
    title: 'Portfolio Site',
    tags: ['Next.js', 'TypeScript', 'React', 'Sanity CMS', 'Vercel', 'ISR'],
    description: [
      textBlock(
        'A CMS-driven portfolio built on a single Next.js catch-all route. Every page and component is authored in Sanity Studio — no hardcoded layouts, no per-page routing logic. Adding a new page is a new CMS document.',
      ),
    ],
    liveUrl: '/projects/portfolio',
  },
  {
    _type: 'featuredProject',
    _key: key('proj'),
    title: 'Meal Planner',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Google Gemini', 'AI', 'Cheerio'],
    description: [
      textBlock(
        'A recipe collection app with AI-powered scraping. Paste any recipe URL or Instagram/Facebook Reel to auto-extract ingredients, then select multiple recipes to generate a merged, unit-normalised shopping list.',
      ),
    ],
    liveUrl: 'https://meal-planner-five-liart.vercel.app/',
    githubUrl: '/projects/meal-planner',
  },
  {
    _type: 'featuredProject',
    _key: key('proj'),
    title: 'PhotoMapper',
    tags: ['Next.js', 'TypeScript', 'MapLibre GL', 'Supabase', 'Redux Toolkit', 'EXIF'],
    description: [
      textBlock(
        'A geolocation photo-sharing app. Upload a photo and GPS coordinates are extracted from EXIF metadata and pinned to an interactive MapLibre GL map. Browse photos on the map or in a scrollable feed.',
      ),
    ],
    liveUrl: 'https://photomapper.vercel.app/',
    githubUrl: '/projects/photo-mapper',
  },
]

// --------------------------------------------------------------------------
// The three preview components
// --------------------------------------------------------------------------

const featuredProjectsBlock = dynamicComponent('Projects — Grid', {
  _type: 'featuredProjects',
  _key: key('fp'),
  heading: 'Projects',
  projects: PROJECTS,
})

const projectSpotlightBlock = dynamicComponent('Projects — Spotlight', {
  _type: 'projectSpotlight',
  _key: key('ps'),
  heading: 'Projects',
  projects: PROJECTS,
})

const projectBentoBlock = dynamicComponent('Projects — Bento', {
  _type: 'projectBento',
  _key: key('pb'),
  heading: 'Projects',
  projects: PROJECTS,
})

// --------------------------------------------------------------------------
// Main
// --------------------------------------------------------------------------

async function main() {
  if (DRY_RUN) {
    console.log('=== DRY RUN — no writes will be made ===')
    console.log('\nWould append these 3 dynamicComponents to the homepage:')
    console.log(JSON.stringify([featuredProjectsBlock, projectSpotlightBlock, projectBentoBlock], null, 2))
    return
  }

  if (!process.env.SANITY_WRITE_TOKEN) {
    console.error('Error: SANITY_WRITE_TOKEN environment variable is required')
    process.exit(1)
  }

  console.log('Appending project preview components to homepage…')

  const result = await client
    .patch(HOMEPAGE_ID)
    .insert('after', 'pageComponents[-1]', [
      featuredProjectsBlock,
      projectSpotlightBlock,
      projectBentoBlock,
    ])
    .commit()

  console.log('Done:', result._id, `rev ${result._rev}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
