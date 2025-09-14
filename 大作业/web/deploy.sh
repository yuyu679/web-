#!/usr/bin/env bash
# deploy.sh - 本地将当前目录推送到 gh-pages 分支的示例脚本
# 使用前，请先在本地执行 git init 并关联远程仓库（origin）
set -e
BUILD_DIR=./
BRANCH=gh-pages
git checkout --orphan $BRANCH
git --work-tree $BUILD_DIR add --all
git --work-tree $BUILD_DIR commit -m "Deploy to gh-pages"
git push origin $BRANCH --force
git checkout -f main
echo "已推送到 gh-pages 分支（强制覆盖）。请在 GitHub 仓库设置中启用 Pages 指向 gh-pages 分支。"
