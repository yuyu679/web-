#!/usr/bin/env bash
# fetch_images.sh - 示例脚本，自动从 Unsplash 下载若干示例图片（需要你检查并替换为具体图片直链）
#
# 推荐图片来源（可手动挑选图片并复制 'Download photo' 的链接）：
# - Bali: https://unsplash.com/s/photos/bali
# - Kyoto: https://unsplash.com/s/photos/kyoto
# - Iceland (aurora): https://unsplash.com/s/photos/iceland-aurora
# - Paris: https://unsplash.com/s/photos/paris
# - Maldives: https://unsplash.com/s/photos/maldives
# - Patagonia: https://unsplash.com/s/photos/patagonia
#
# 说明：Unsplash 页面提供的图片在页面上有“Download photo”按钮，右键复制图片地址（或点击后复制链接），再填入下面的 curl 命令中。
#
mkdir -p images
# 以下为示例命令（请替换 URL 为你在 Unsplash 上选中图片后的直接下载链接）
# curl -L "REPLACE_WITH_BALI_IMAGE_URL" -o images/bali.jpg
# curl -L "REPLACE_WITH_KYOTO_IMAGE_URL" -o images/kyoto.jpg
# curl -L "REPLACE_WITH_ICELAND_IMAGE_URL" -o images/iceland.jpg
# curl -L "REPLACE_WITH_PARIS_IMAGE_URL" -o images/paris.jpg
# curl -L "REPLACE_WITH_MALDIVES_IMAGE_URL" -o images/maldives.jpg
# curl -L "REPLACE_WITH_PATAGONIA_IMAGE_URL" -o images/patagonia.jpg
#
echo "请根据注释替换上面命令中的 URL，然后在本地运行此脚本以下载真实图片。"
