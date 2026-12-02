import starlight from '@astrojs/starlight'
import nightwire from '@nightwire/starlight'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Nightwire fixture',
      plugins: [nightwire({ defaultFlavor: 'twilight', accent: 'ice' })],
      sidebar: [
        { label: 'Guide', link: '/guide/' },
        { label: 'Index', link: '/' },
      ],
    }),
  ],
})
