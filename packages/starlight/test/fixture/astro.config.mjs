import starlight from '@astrojs/starlight'
import nyxwire from '@nyxwire/starlight'
import { defineConfig } from 'astro/config'

export default defineConfig({
  integrations: [
    starlight({
      title: 'Nyxwire fixture',
      plugins: [nyxwire({ defaultFlavor: 'twilight', accent: 'ice' })],
      sidebar: [
        { label: 'Guide', link: '/guide/' },
        { label: 'Index', link: '/' },
      ],
    }),
  ],
})
