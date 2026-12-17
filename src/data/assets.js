// Dynamically resolve all local media directly from existing workspace folders via Vite glob imports
import cityscapeBg from '../assets/neon-cityscape.jpg'

const portraitModules = import.meta.glob('/my_image/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const musicModules = import.meta.glob('/background_music/*.{mpeg,mp3,wav,ogg,m4a}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const projectModules = import.meta.glob('/projects/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const competitionModules = import.meta.glob(
  '/competitions_and_leadership/**/*.{png,jpg,jpeg,webp}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
)

const certificationModules = import.meta.glob('/certifications/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const resumeModules = import.meta.glob('/resume/*.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})

function groupImagesBySubfolder(modules, rootPrefix) {
  const grouped = {}

  for (const [fullPath, url] of Object.entries(modules)) {
    const relative = fullPath.replace(rootPrefix, '')
    const parts = relative.split('/')
    if (parts.length < 2) continue
    const folder = parts[0]
    const fileName = parts[parts.length - 1]
    if (!grouped[folder]) grouped[folder] = []
    grouped[folder].push({ fileName, url, isCover: /^cover\./i.test(fileName) })
  }

  for (const folder of Object.keys(grouped)) {
    grouped[folder].sort((a, b) => {
      if (a.isCover && !b.isCover) return -1
      if (!a.isCover && b.isCover) return 1
      return a.fileName.localeCompare(b.fileName, undefined, { numeric: true })
    })
  }

  return grouped
}

const mynaPortraitEntry = Object.entries(portraitModules).find(([path]) =>
  /\/myna\.[^/]+$/i.test(path),
)

export const portraitUrl = mynaPortraitEntry
  ? mynaPortraitEntry[1]
  : Object.values(portraitModules)[0] || ''
export const cityscapeUrl = cityscapeBg
export const backgroundMusicUrl = Object.values(musicModules)[0] || ''
export const resumePdfUrl = Object.values(resumeModules)[0] || '/Shakeeban_Resume.pdf'

export const projectImagesByFolder = groupImagesBySubfolder(projectModules, '/projects/')
export const competitionImagesByFolder = groupImagesBySubfolder(
  competitionModules,
  '/competitions_and_leadership/',
)

export const certificationAssets = Object.entries(certificationModules)
  .map(([fullPath, url]) => {
    const fileName = fullPath.split('/').pop() || ''
    return { fileName, url }
  })
  .sort((a, b) => a.fileName.localeCompare(b.fileName, undefined, { numeric: true }))
