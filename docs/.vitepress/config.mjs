import { defineConfig } from 'vitepress'

const REPO = 'https://github.com/TwoPlayz/MCToolKit'
const DISCORD = 'https://discord.gg/wC6zC93fTS'

// GitHub Pages serves a project site under /<repo>/; the deploy workflow passes that in.
const base = `${(process.env.BASE_PATH || '').replace(/\/$/, '')}/`

export default defineConfig({
  base,
  title: 'MCToolKit',
  description: 'Convert, prune and edit Minecraft worlds across Java, Bedrock and Legacy Console editions, with notes on the file formats.',
  lang: 'en-US',
  cleanUrls: true,
  appearance: 'dark',
  head: [['link', { rel: 'icon', href: `${base}logo.ico` }]],
  themeConfig: {
    logo: '/logo.png',
    search: { provider: 'local' },
    outline: [2, 3],
    nav: [
      { text: 'Guide', link: '/guide/getting-started', activeMatch: '^/guide/' },
      { text: 'File formats', link: '/formats/', activeMatch: '^/formats/' },
      { text: 'Download', link: '/download' },
    ],
    socialLinks: [
      { icon: 'github', link: REPO },
      { icon: 'discord', link: DISCORD },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Start here',
          items: [
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'Download', link: '/download' },
            { text: 'Building from source', link: '/guide/building' },
          ],
        },
        {
          text: 'Tools',
          items: [
            { text: 'Converter', link: '/guide/converter' },
            { text: 'World Explorer', link: '/guide/world-explorer' },
            { text: 'Prune', link: '/guide/prune' },
            { text: 'NBT and GRF editors', link: '/guide/editors' },
          ],
        },
        {
          text: 'Automation',
          items: [
            { text: 'Command line', link: '/guide/command-line' },
            { text: 'Using it with an AI (MCP)', link: '/guide/ai' },
          ],
        },
        { text: 'About', items: [{ text: 'Credits and licence', link: '/guide/credits' }] },
      ],
      '/formats/': [
        { text: 'Overview', items: [{ text: 'About these notes', link: '/formats/' }, { text: 'Still unverified', link: '/formats/open-questions' }] },
        {
          text: 'Legacy Console: containers',
          collapsed: false,
          items: [
            { text: 'Save files per platform', link: '/formats/console/' },
            { text: 'The save archive', link: '/formats/console/archive' },
            { text: 'Region files', link: '/formats/console/regions' },
            { text: 'RLE and XMem LZX', link: '/formats/console/compression' },
            { text: 'PS3 save folder', link: '/formats/console/ps3' },
            { text: 'Xbox 360 package (STFS)', link: '/formats/console/stfs' },
          ],
        },
        {
          text: 'Legacy Console: world data',
          collapsed: false,
          items: [
            { text: 'NBT chunks', link: '/formats/console/chunks-nbt' },
            { text: 'Compressed chunks', link: '/formats/console/chunks-compressed' },
            { text: 'Version 12 chunks', link: '/formats/console/chunks-v12' },
            { text: 'Lighting, world size, attributes', link: '/formats/console/behaviour' },
            { text: 'Game files (.mcs, .arc, .pck, .grf, .loc, .fui)', link: '/formats/console/grf' },
          ],
        },
        {
          text: 'Bedrock',
          collapsed: false,
          items: [
            { text: 'LevelDB and keys', link: '/formats/bedrock/' },
            { text: 'Subchunks and 3D biomes', link: '/formats/bedrock/subchunks' },
          ],
        },
        { text: 'Research', collapsed: false, items: [{ text: 'How the mappings are made', link: '/formats/mappings' }] },
      ],
    },
    editLink: undefined,
    footer: {
      message: `MCToolKit is free software under LGPL-3.0-or-later. Not affiliated with Mojang, Microsoft or Discord. <a href="${base}terms">Terms</a> · <a href="${base}privacy">Privacy</a>`,
      copyright: 'Minecraft is a trademark of Mojang Synergies AB.',
    },
  },
})
