const { merge } = require('webpack-merge')
const commonConfiguration = require('./webpack.common.js')
const os = require('os')
const portFinderSync = require('portfinder-sync')

const infoColor = (_message) =>
{
    return `\u001b[1m\u001b[34m${_message}\u001b[39m\u001b[22m`
}

module.exports = merge(
    commonConfiguration,
    {
        mode: 'development',
        devServer:
        {
            host: '0.0.0.0',
            port: portFinderSync.getPort(8080),
            static: { directory: './dist', watch: true },
            open: true,
            allowedHosts: 'all',
            client: { overlay: true },
            onListening: function(devServer)
            {
                const port = devServer.server.address().port
                const localIp = Object.values(os.networkInterfaces()).flat()
                    .find((i) => i.family === 'IPv4' && !i.internal).address
                const domain1 = `http://${localIp}:${port}`
                const domain2 = `http://localhost:${port}`

                console.log(`Project running at:\n  - ${infoColor(domain1)}\n  - ${infoColor(domain2)}`)
            }
        }
    }
)
