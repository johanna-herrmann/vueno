import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const builtDir = path.join(projectDir, 'dist')
const staticDirDev = path.resolve(projectDir, '../backend/static')
const staticDirBuild = path.resolve(projectDir, '../backend/dist/static')
const domainInput = process.argv[2]

if (!domainInput) {
  throw new Error('Missing public domain. Build with: npm run build <domain>')
}

const domainUrl = new URL(domainInput.includes('://') ? domainInput : `https://${domainInput}`)
if (domainUrl.protocol !== 'https:' || !domainUrl.hostname || domainUrl.pathname !== '/' || domainUrl.search || domainUrl.hash || domainUrl.username || domainUrl.password) {
  throw new Error('Domain must be a hostname without a path, query, or fragment.')
}

const origin = domainUrl.origin
for (const fileName of ['index.html', 'invitation.html']) {
  const filePath = path.join(builtDir, fileName)
  let html = await readFile(filePath, 'utf8')
  let matches = 0
  html = html.replace(/(<meta\b(?=[^>]*\bproperty=["']og:image(?::secure_url)?["'])[^>]*?\bcontent=["'])([^"']+)(["'][^>]*>)/gi,
    (_match, prefix, currentUrl, suffix) => {
      matches++
      const relativeUrl = new URL(currentUrl, 'https://vueno.invalid')
      const relativePart = `${relativeUrl.pathname}${relativeUrl.search}${relativeUrl.hash}`
      return `${prefix}${origin}${relativePart}${suffix}`
    })
  if (!matches) throw new Error(`No Open Graph image metadata found in ${fileName}.`)
  await writeFile(filePath, html, 'utf8')
}

await rm(staticDirDev, { recursive: true, force: true })
await rm(staticDirBuild, { recursive: true, force: true })
await mkdir(staticDirDev, { recursive: true })
await mkdir(staticDirBuild, { recursive: true })
await cp(builtDir, staticDirDev, { recursive: true })
await cp(builtDir, staticDirBuild, { recursive: true })
console.log(`Copied frontend build to ${staticDirDev}`)
console.log(`Copied frontend build to ${staticDirBuild}`)
