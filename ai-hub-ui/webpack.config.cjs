const fs = require('fs');
const path = require('path');
const webpack = require('webpack');
const dotenv = require('dotenv');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');
const HtmlWebpackPlugin = require('html-webpack-plugin');

/* ------------------------------------------------------------------------------------------
 * Paths (this folder lives inside the deepcraft-ai-hub repo, so ".." is the repo root)
 * ---------------------------------------------------------------------------------------- */
const REPO_ROOT = path.resolve(__dirname, '..');
// Catalog that drives the page. Override with:  set DATA_FILE=master_prod.json  (PowerShell: $env:DATA_FILE=...)
const DATA_FILE = path.resolve(REPO_ROOT, process.env.DATA_FILE || 'master_dev.json');
const IMAGES_DIR = path.resolve(REPO_ROOT, 'images');
const DEFAULT_IMAGES_DIR = path.resolve(REPO_ROOT, 'ai-hub-default-images');
// Build output = what gets pushed and served by GitHub Pages (Settings > Pages > Branch: main, folder: /docs)
const OUTPUT_DIR = path.resolve(REPO_ROOT, 'docs');

if (!fs.existsSync(DATA_FILE)) {
  throw new Error(`Data file not found: ${DATA_FILE}`);
}

/* ------------------------------------------------------------------------------------------
 * Only publish the images that the catalog actually references (keeps the push small).
 * ---------------------------------------------------------------------------------------- */
const catalog = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
const referencedImages = new Set();
for (const entry of Object.values(catalog)) {
  for (const key of ['thumbnail_image_id', 'main_image_id', 'brand_image_id']) {
    if (entry && typeof entry[key] === 'string' && entry[key].trim()) {
      referencedImages.add(entry[key].trim());
    }
  }
}
const onlyReferencedImages = (resourcePath) => referencedImages.has(path.basename(resourcePath));

/* ------------------------------------------------------------------------------------------
 * Build-time variable used by the footer (OneTrust cookie banner). Optional.
 * ---------------------------------------------------------------------------------------- */
const envFile = path.resolve(__dirname, '.env');
const envVars = fs.existsSync(envFile) ? dotenv.parse(fs.readFileSync(envFile)) : {};
const oneTrustId = process.env.VITE_ONETRUST_DOMAIN_ID || envVars.VITE_ONETRUST_DOMAIN_ID || '';

module.exports = {
  name: 'deepcraft_ai_hub_ui',
  entry: './src/client.tsx',
  mode: 'production',
  target: 'web',
  devtool: false,
  output: {
    path: OUTPUT_DIR,
    filename: 'static/js/[name].[contenthash].js',
    // "auto" = every asset is located relative to where the page is served from, so the same
    // build works under https://<owner>.github.io/<repo>/ and under a custom domain.
    publicPath: 'auto',
    // Wipe old build files on every build, but never remove a custom-domain CNAME file.
    clean: { keep: /(^|[\\/])CNAME$/ },
  },
  resolve: { extensions: ['.ts', '.tsx', '.js'] },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: ['babel-loader', 'ts-loader'],
        exclude: /node_modules/,
      },
      {
        test: /\.(css|s[ac]ss)$/i,
        use: [MiniCssExtractPlugin.loader, 'css-loader'],
      },
      {
        test: /\.(png|jpg|gif|webp|svg|json)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'static/media/[name].[hash][ext]',
        },
      },
    ],
  },
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          compress: {
            dead_code: true,
            drop_console: true,
          },
          mangle: true,
          format: {
            comments: false,
          },
        },
        extractComments: false,
      }),
    ],
    splitChunks: {
      chunks: 'all',
    },
  },
  performance: { hints: false },
  plugins: [
    new webpack.DefinePlugin({
      'process.env.VITE_ONETRUST_DOMAIN_ID': JSON.stringify(oneTrustId),
    }),
    new MiniCssExtractPlugin({
      filename: 'static/css/[name].[contenthash].css',
    }),
    new HtmlWebpackPlugin({
      template: path.resolve(__dirname, 'index.html'),
      inject: 'body',
      scriptLoading: 'defer',
    }),
    new CopyWebpackPlugin({
      patterns: [
        // .nojekyll (tells GitHub Pages not to run Jekyll) and anything else placed in /public
        { from: path.resolve(__dirname, 'public'), to: '.', globOptions: { dot: true } },
        { from: path.resolve(__dirname, 'src/assets/favicon.ico'), to: 'static/media/favicon.ico' },
        // The catalog is published as /master.json, which is what the app fetches.
        { from: DATA_FILE, to: 'master.json' },
        // Images: repo "images" first; "ai-hub-default-images" only fills gaps (no override),
        // same as the AWS pipeline's `cp -rn`.
        { from: IMAGES_DIR, to: 'images', filter: onlyReferencedImages, noErrorOnMissing: true },
        {
          from: DEFAULT_IMAGES_DIR,
          to: 'images',
          filter: onlyReferencedImages,
          noErrorOnMissing: true,
          force: false,
        },
      ],
    }),
  ],
};
