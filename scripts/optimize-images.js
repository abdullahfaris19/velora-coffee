import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const inputFolder = 'src/assets/images'
const outputFolder = 'src/assets/optimized'

await fs.mkdir(outputFolder, {
  recursive: true,
})

const images = [
  {
    name: 'coffee-cup.webp',
    width: 1000,
    quality: 82,
  },
  {
    name: 'coffee-bean.webp',
    width: 160,
    quality: 80,
  },
  {
    name: 'caramel-latte.webp',
    width: 600,
    quality: 80,
  },
  {
    name: 'iced-mocha.webp',
    width: 600,
    quality: 80,
  },
  {
    name: 'barista.webp',
    width: 1000,
    quality: 80,
  },
]

for (const image of images) {

  const inputPath = path.join(
    inputFolder,
    image.name
  )

  const outputPath = path.join(
    outputFolder,
    image.name
  )

  const original = await fs.stat(inputPath)

  const result = await sharp(inputPath)
    .resize({
      width: image.width,
      withoutEnlargement: true,
    })
    .webp({
      quality: image.quality,
      effort: 6,
    })
    .toFile(outputPath)

  const before = (original.size / 1024).toFixed(2)
  const after = (result.size / 1024).toFixed(2)

  const saving = (
    (1 - result.size / original.size) * 100
  ).toFixed(1)

  console.log(
    `${image.name}: ${before} KB → ${after} KB (${saving}% saved)`
  )

}

console.log('All images optimized successfully!')