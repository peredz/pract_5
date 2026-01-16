const HtmlWebpackPlugin = require("html-webpack-plugin");
const FileManagerPlugin = require("filemanager-webpack-plugin");
const path = require("path");
const fs = require("fs");

const pagesDir = path.join(__dirname, "src", "pages");
const pages = fs.readdirSync(pagesDir).filter(file => file.endsWith(".pug"));

module.exports = {
  output: {
    path: path.join(__dirname, "dist"),
    filename: "index.[contenthash].js",
    assetModuleFilename: "assets/[name].[contenthash][ext]", // Изменил это
  },
  entry: path.join(__dirname, "src", "index.js"),
  module: {
    rules: [
      {
        test: /\.pug$/,
        loader: "pug-loader",
        options: {
          root: path.resolve(__dirname, 'src') // Добавил это
        }
      },
      {
        test: /\.(png|jpg|jpeg|gif|jfif|webp)$/i,
        type: "asset/resource",
        generator: {
          filename: "images/[name].[contenthash][ext]" // Явное указание пути
        }
      },
      {
        test: /\.svg$/,
        type: "asset/resource",
        generator: {
          filename: "icons/[name].[contenthash][ext]",
        },
      },
      {
        test: /\.styl$/,
        use: [
          "style-loader",
          "css-loader",
          "stylus-loader"
        ],
      },
    ],
  },
  plugins: [
    ...pages.map(
        (page) =>
            new HtmlWebpackPlugin({
              template: path.join(pagesDir, page),
              filename: page.replace(".pug", ".html"),
            })
    ),
    new FileManagerPlugin({
      events: {
        onStart: {
          delete: ["dist"],
        },
        onEnd: {
          copy: [
            {
              source: path.join(__dirname, "src", "images"),
              destination: path.join(__dirname, "dist", "images"),
            },
          ],
        },
      },
    }),
  ],
  devServer: {
    watchFiles: path.join(__dirname, "src"),
    port: 9000,
  },
};