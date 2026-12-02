import starlight from '@astrojs/starlight'
import vue from '@astrojs/vue'
import nightwireStarlight from '@nightwire/starlight'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // The deployment URL enables the sitemap and canonical links; set SITE_URL in the deploy environment.
  site: process.env.SITE_URL,
  integrations: [
    starlight({
      title: 'Nightwire',
      description: 'Nightwire foundations, components, and setup guides.',
      plugins: [nightwireStarlight()],
      customCss: ['./src/styles/examples.css'],
      sidebar: [
        { label: 'Getting started', slug: 'getting-started' },
        {
          label: 'Foundations',
          items: [
            'foundations/flavors',
            'foundations/palette',
            'foundations/color-roles',
            'foundations/typography',
            'foundations/spacing',
            'foundations/motion-and-motifs',
          ],
        },
        {
          label: 'CSS components',
          items: [
            'css-components/actions-and-forms',
            'css-components/navigation-layout-and-content',
            'css-components/overlays-feedback-and-data',
          ],
        },
        { label: 'Tailwind', slug: 'tailwind' },
        { label: 'Vue', items: ['vue/setup', 'vue/components'] },
        { label: 'Astro', slug: 'astro' },
        { label: 'Starlight', slug: 'starlight' },
      ],
    }),
    vue(),
  ],
  vite: { plugins: [tailwindcss()] },
})
