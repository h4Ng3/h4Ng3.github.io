# h4Ng3的网安笔记

基于 **Hexo + Butterfly + GitHub Pages** 的静态博客。

## 本地预览

```powershell
cd D:\Blog\h4ng3-blog
npm run server
```

浏览器打开：

```text
http://localhost:4000
```

## 写文章

```powershell
npx hexo new "文章标题"
```

文章在：

```text
source/_posts/
```

## 构建

```powershell
npm run clean
npm run build
```

生成的静态文件在 `public\`。

## 部署到 GitHub Pages

先确认 GitHub 仓库已经创建：

```text
https://github.com/Hange233jyh/Hange233jyh.github.io
```

然后：

```powershell
npm run clean
npm run build
npx hexo deploy
```

`hexo-deployer-git` 会把 `public\` 推到 `gh-pages` 分支。

GitHub 仓库设置：

```text
Settings → Pages → Build and deployment
Source: Deploy from a branch
Branch: gh-pages
Folder: / (root)
```

访问：

```text
https://Hange233jyh.github.io
```

## 页面

- `/`：博客首页（最新文章）
- `/archives/`：归档
- `/tags/`：标签
- `/categories/`：分类
- `/about/`：关于
- `/resume/`：个人简历 / 音游角落（独立页面）
- `/rhythm/`：音游 SIDE B（独立页面，亮色；歌单、壁纸、手元）

## 目录说明

```text
_config.yml              站点配置
_config.butterfly.yml    主题配置
source/_posts/           文章
source/about/            关于页
source/img/              头像、banner、favicon
themes/butterfly/        主题
public/                  构建产物（不提交）
```

## 注意

- `node_modules/`、`public/`、`.deploy_git/` 不提交；
- 不要提交密码、token、密钥；
- 文章发布前检查是否包含隐私/内部资料。
