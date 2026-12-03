import recommended from '@beyonk/eslint-config/recommended'
import svelte from '@beyonk/eslint-config/svelte'
import svelteConfig from './svelte.config.js'

export default [
  { ignores: [ 'package/' ] },
  ...recommended,
  ...svelte(svelteConfig),
  {
    files: [ 'src/lib/map/Marker.svelte' ],
    rules: { 'svelte/no-dom-manipulating': 'off' }
  }
]
