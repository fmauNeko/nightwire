import starlight from '@astrojs/starlight'
import vue from '@astrojs/vue'
import nyxwireStarlight from '@nyxwire/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // The public URL, for the sitemap and canonical links; SITE_URL builds the docs for another host.
  site: process.env.SITE_URL || 'https://nyxwire.dissidence.ovh',
  integrations: [
    starlight({
      title: 'Nyxwire',
      description:
        'An indigo neon design system: palette, CSS components, Tailwind theme, Vue components, and Astro and Starlight themes.',
      logo: { dark: './src/assets/logo.svg', light: './src/assets/logo-light.svg' },
      favicon: '/favicon.svg',
      // src/content/docs/404.md is the 404 page. The docs route renders it to 404.html; Starlight's
      // own 404 route would render the same entry a second time and trigger a route conflict.
      disable404Route: true,
      // Code themes are configured in ec.config.mjs (see the note there).
      plugins: [nyxwireStarlight({ expressiveCode: false })],
      customCss: ['./src/styles/global.css'],
      // Each group lists its directory; pages order themselves with `sidebar.order` in their frontmatter.
      sidebar: [
        { label: 'Start here', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Foundations', items: [{ autogenerate: { directory: 'foundations' } }] },
        { label: 'CSS components', items: [{ autogenerate: { directory: 'css-components' } }] },
        { label: 'Tailwind', items: [{ autogenerate: { directory: 'tailwind' } }] },
        { label: 'Vue', items: [{ autogenerate: { directory: 'vue' } }] },
        { label: 'Astro', items: [{ autogenerate: { directory: 'astro' } }] },
        { label: 'Starlight', items: [{ autogenerate: { directory: 'starlight' } }] },
      ],
    }),
    vue(),
  ],
  vite: { plugins: [tailwindcss()] },
})
