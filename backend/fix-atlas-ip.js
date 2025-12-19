import https from 'https'

const getCurrentIP = () => {
  return new Promise((resolve, reject) => {
    https.get('https://api.ipify.org?format=json', (res) => {
      let data = ''
      res.on('data', chunk => data += chunk)
      res.on('end', () => {
        try {
          const ip = JSON.parse(data).ip
          resolve(ip)
        } catch (e) {
          reject(e)
        }
      })
    }).on('error', reject)
  })
}

const main = async () => {
  try {
    const ip = await getCurrentIP()
    console.log(`🌐 Your current IP: ${ip}`)
    console.log('\n🔧 Atlas IP Whitelist Fix:')
    console.log('1. Go to: https://cloud.mongodb.com')
    console.log('2. Click "Network Access"')
    console.log(`3. Add IP: ${ip}/32`)
    console.log('4. Or add: 0.0.0.0/0 (all IPs)')
    console.log('5. Wait 2-3 minutes')
    console.log('\n✅ Then restart the server!')
  } catch (error) {
    console.error('❌ Error getting IP:', error.message)
    console.log('\n🔧 Manual fix:')
    console.log('1. Go to: https://cloud.mongodb.com')
    console.log('2. Network Access → Add IP → 0.0.0.0/0')
  }
}

main()