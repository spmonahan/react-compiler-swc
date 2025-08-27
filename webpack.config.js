const path = require('path');

module.exports = {
  mode: 'development',
  entry: './src/App.tsx',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'App.bundle.js',
  },
  module: {
    rules: [
        {
            test: /\.tsx?$/,
            exclude: /(node_modules)/,
            use: {
                loader: require.resolve("swc-loader"),
                options: {
                    jsc: {
                        experimental: {
                            plugins: [
                                ['@swc/react-compiler', { target: '18' }]
                            ]
                        }
                    }
                }
            },
        },
    ],
  },
};