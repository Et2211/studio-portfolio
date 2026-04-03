/**
 * BAE Systems carousel migration — replaces key project items with tech stack icons
 *
 * Usage:
 *   SANITY_WRITE_TOKEN=<token> node scripts/migrate-bae-carousel.mjs
 *
 * Dry run (no writes):
 *   DRY_RUN=true node scripts/migrate-bae-carousel.mjs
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

let keyCounter = 0
function newKey() {
  return `mig${Date.now()}${(++keyCounter).toString().padStart(4, '0')}`
}

function textBlock(text) {
  return {
    _type: 'block',
    _key: newKey(),
    style: 'normal',
    children: [{ _type: 'span', _key: newKey(), text, marks: [] }],
    markDefs: [],
  }
}

function iconItem(label, iconSlug) {
  return {
    _type: 'imageWithDescription',
    _key: newKey(),
    icon: iconSlug,
    description: [textBlock(label)],
  }
}

// Tech derived from BAE system architecture nodes:
// Operational Data Sources → Node.js Services → React Dashboard → Chart.js
const BAE_TECH_STACK = [
  iconItem('Node.js', 'nodedotjs'),
  iconItem('JavaScript', 'javascript'),
  iconItem('React', 'react'),
  iconItem('Chart.js', 'chartdotjs'),
]

async function main() {
  if (DRY_RUN) console.log('=== DRY RUN — no writes will be made ===')
  if (!process.env.SANITY_WRITE_TOKEN && !DRY_RUN) {
    console.error('Error: SANITY_WRITE_TOKEN environment variable is required')
    process.exit(1)
  }

  const doc = await client.fetch(`*[_id == "page-career-bae-systems"][0]`)
  if (!doc) throw new Error('BAE document not found')

  const patch = {
    set: {
      'pageComponents[1].component[0].items': BAE_TECH_STACK,
      'pageComponents[1].component[0].autoplay': true,
      'pageComponents[1].component[0].interval': 1000,
    },
  }

  if (DRY_RUN) {
    console.log('Patch:', JSON.stringify(patch, null, 2))
    return
  }

  const result = await client.patch(doc._id, patch).commit()
  console.log('Done:', result._id, `rev ${result._rev}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
