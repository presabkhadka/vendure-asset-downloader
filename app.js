const fs = require('node:fs')
const path = require('node:path')

const assetSource = []
const baseUrl = ''

async function assetDownloader() {
  await Promise.all(
    assetSource.map(async (url) => {
      await fetch(url).then(res => {
        const assetName = res.url.split(baseUrl)[1]
        fs.promises.mkdir('./assets/', { recursive: true })
        const filename = path.join('./assets/', assetName)
        console.log(`Downloading ${assetName}`)
        fs.promises.writeFile(filename, res.body)
      })
    })
  )
}

assetDownloader()
