import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

const config = defineConfig(({ command }) => {
  // The Netlify plugin's dev half unconditionally starts Netlify Dev on
  // `vite dev`: it reads the linked site in .netlify/state.json, calls the
  // Netlify API, and spawns a Deno edge-functions server. That makes plain
  // local dev require Netlify login/network (and a compatible Deno).
  // Its build half is what deployment needs, so only load the plugin for
  // builds -- plus on explicit opt-in (`NETLIFY_EMULATION=1 bun dev`) when
  // you actually want local Netlify emulation (functions/blobs/edge).
  const emulateNetlifyInDev = process.env.NETLIFY_EMULATION === '1'

  return {
    resolve: { tsconfigPaths: true },
    plugins: [
      devtools(),
      tailwindcss(),
      tanstackStart(),
      viteReact(),
      ...(command === 'build' || emulateNetlifyInDev ? netlify() : []),
    ],
  }
})

export default config
