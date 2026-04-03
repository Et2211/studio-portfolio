/**
 * Carousel Migration Script
 *
 * Changes:
 * 1. RAC "Stack carousel" — switches all items from image assets to simple-icons icon slugs
 * 2. Forth "Key Projects" carousel — replaces project items with tech stack icon items
 * 3. BAE "Key Projects" carousel — replaces project items with tech stack icon items
 *
 * Usage:
 *   SANITY_WRITE_TOKEN=<your-token> node scripts/migrate-carousels.mjs
 *
 * Get a token at: https://www.sanity.io/manage/project/sjte2cbd/api
 * Token needs "Editor" permissions (write access).
 *
 * Dry-run mode (no writes):
 *   DRY_RUN=true node scripts/migrate-carousels.mjs
 */

import { createClient } from '@sanity/client'

const DRY_RUN = process.env.DRY_RUN === 'true'

const client = createClient({
  projectId: 'sjte2cbd',
  dataset: 'production',
  apiVersion: '2023-01-01',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
})

// --------------------------------------------------------------------------
// Helpers
// --------------------------------------------------------------------------

let keyCounter = 0
function newKey() {
  return `mig${Date.now()}${(++keyCounter).toString().padStart(4, '0')}`
}

/** Build a portable-text block containing a single line of plain text */
function textBlock(text) {
  return {
    _type: 'block',
    _key: newKey(),
    style: 'normal',
    children: [{ _type: 'span', _key: newKey(), text, marks: [] }],
    markDefs: [],
  }
}

/** Build an imageWithDescription item using an icon slug only */
function iconItem(label, iconSlug) {
  return {
    _type: 'imageWithDescription',
    _key: newKey(),
    icon: iconSlug,
    description: [textBlock(label)],
  }
}

async function commit(docId, patch) {
  console.log(`\nPatching ${docId}…`)
  if (DRY_RUN) {
    console.log('  [DRY RUN] patch:', JSON.stringify(patch, null, 2))
    return
  }
  const result = await client.patch(docId, patch).commit()
  console.log('  Done:', result._id, `rev ${result._rev}`)
}

// --------------------------------------------------------------------------
// RAC — switch all carousel items to use icon slugs, remove image assets
// --------------------------------------------------------------------------

/**
 * Icon slugs for each RAC carousel item _key.
 * k9s has no simple-icons entry — the image field is kept as a fallback.
 */
const RAC_ICON_MAP = {
  ed9f49ec8518: 'typescript',       // TypeScript
  '8caed92930c3': 'nextjs',         // Next.js
  '5fdaa4db0efd': 'react',          // React
  '47e408f555a5': 'nodedotjs',      // Node.js
  ff296500d3df: 'azuredevops',      // Azure DevOps
  '93f82b551841': 'kubernetes',     // Kubernetes
  // 1e803eb5ef3e: k9s — no simple-icons slug, image kept
  ca81dbe39968: 'grafana',          // Grafana
  '6e3ee8dc3c2a': 'microsoftazure', // Azure Application Insights
  '5214839bcf56': 'contentstack',   // ContentStack CMS
  ea175f8e849d: 'csharp',           // C#
}

/** Keys whose image should be cleared (all except k9s) */
const RAC_UNSET_IMAGE_KEYS = Object.keys(RAC_ICON_MAP)

async function migrateRac() {
  console.log('\n=== RAC ===')

  const doc = await client.fetch(
    `*[_id == "7c9497ca-475e-48f1-8cc6-d958de5e3f2d"][0]`,
  )

  if (!doc) throw new Error('RAC document not found')

  // pageComponents[1] is the carousel dynamicComponent
  const carousel = doc.pageComponents[1].component[0]
  const updatedItems = carousel.items.map((item) => {
    const iconSlug = RAC_ICON_MAP[item._key]
    const updated = { ...item }

    if (iconSlug) {
      updated.icon = iconSlug
      delete updated.image // remove uploaded asset
    }
    // k9s (_key 1e803eb5ef3e) keeps its image, no icon added

    return updated
  })

  await commit(doc._id, {
    set: { 'pageComponents[1].component[0].items': updatedItems },
  })
}

// --------------------------------------------------------------------------
// Forth — replace project carousel with tech stack icons
// --------------------------------------------------------------------------

/**
 * Tech derived from system architecture nodes:
 *   React/TypeScript app → PHP Slim API → SQL DB / Stripe / Klarna / AWS
 *
 * Adjust this list before running if needed.
 */
const FORTH_TECH_STACK = [
  iconItem('React', 'react'),
  iconItem('TypeScript', 'typescript'),
  iconItem('PHP', 'php'),
  iconItem('SQL', 'postgresql'),
  iconItem('Stripe', 'stripe'),
  iconItem('Klarna', 'klarna'),
  iconItem('AWS', 'amazonaws'),
]

async function migrateForth() {
  console.log('\n=== Forth ===')

  const doc = await client.fetch(`*[_id == "page-career-forth"][0]`)
  if (!doc) throw new Error('Forth document not found')

  // pageComponents[1] is the Key Projects carousel dynamicComponent
  await commit(doc._id, {
    set: {
      'pageComponents[1].component[0].items': FORTH_TECH_STACK,
      // Match RAC carousel settings
      'pageComponents[1].component[0].autoplay': true,
      'pageComponents[1].component[0].interval': 1000,
    },
    unset: [],
  })
}

// --------------------------------------------------------------------------
// BAE — replace project carousel with tech stack icons
// --------------------------------------------------------------------------

/**
 * Tech derived from system architecture nodes:
 *   Operational Data Sources → Node.js Services → React Dashboard → Chart.js
 *
 * Adjust this list before running if needed.
 */
const BAE_TECH_STACK = [
  iconItem('Node.js', 'nodedotjs'),
  iconItem('JavaScript', 'javascript'),
  iconItem('React', 'react'),
  iconItem('Chart.js', 'chartdotjs'),
]

async function migrateBae() {
  console.log('\n=== BAE Systems ===')

  const doc = await client.fetch(`*[_id == "page-career-bae-systems"][0]`)
  if (!doc) throw new Error('BAE document not found')

  // pageComponents[1] is the Key Projects carousel dynamicComponent
  await commit(doc._id, {
    set: {
      'pageComponents[1].component[0].items': BAE_TECH_STACK,
      'pageComponents[1].component[0].autoplay': true,
      'pageComponents[1].component[0].interval': 1000,
    },
  })
}

// --------------------------------------------------------------------------
// Main
// --------------------------------------------------------------------------

async function main() {
  if (DRY_RUN) console.log('=== DRY RUN — no writes will be made ===')
  if (!process.env.SANITY_WRITE_TOKEN && !DRY_RUN) {
    console.error('Error: SANITY_WRITE_TOKEN environment variable is required')
    process.exit(1)
  }

  await migrateRac()
  await migrateForth()
  await migrateBae()

  console.log('\nAll done.')
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
