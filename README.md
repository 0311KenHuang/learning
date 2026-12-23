# 研迹 · 考研学习手账

面向考研学习记录和 0854 电子信息择校的静态网站。由原版研迹网站源码迁移而来，保持原有页面与功能，并新增 JSON 备份导入。

## 功能

- 数学、英语、专业课（默认自动控制原理）的学习记录、编辑删除、每日目标及进度、历史筛选。
- 0854 择校库，包含原版 8 所院校、10 个专业条目，支持搜索、公共课组合和专业课筛选、收藏、查看招生原文。
- JSON 备份导出和导入。导入会替换当前数据，操作前请先导出已有记录。

## 项目结构

- `docs/index.html`：页面和 CSS
- `docs/app.js`：学习记录、择校库和备份逻辑
- `docs/hill.svg`：原版首页插画
- `vercel.json`：Vercel 静态部署配置
- `tests/smoke.cjs`：Node.js 无依赖逻辑测试

## 本地运行

在项目目录执行（需要 Python 3）：

```bash
python3 -m http.server 8080 --directory docs
```

浏览器打开 http://localhost:8080/。无需 npm install，无需数据库或 API 密钥。

如果已安装 Node.js，可运行：

```bash
node --check docs/app.js
node tests/smoke.cjs
```

## 上传到 GitHub

目标仓库：[0311KenHuang/learning](https://github.com/0311KenHuang/learning)。

建议保持仓库为 Private。以下步骤适用于本地已经配置 SSH 且有仓库写权限的情况。

1. 在解压目录之外执行 `git clone git@github.com:0311KenHuang/learning.git learning-repo`。
2. 将此项目中的 `docs/`、`tests/`、`README.md`、`vercel.json`、`.gitignore` 合并到克隆后的 learning-repo 目录。如果文件同名，先查看差异并保留现有项目内容。
3. 在 learning-repo 目录执行下面命令。分支默认使用远端默认分支，如需审查可先创建新分支。

```bash
git status
git add docs tests README.md vercel.json .gitignore
git diff --cached
git commit -m "Add Yanji exam study tracker"
git push
```

不要提交学习备份、凭据或个人数据。不要 force push。

## Vercel 部署（推荐）

1. 登录 https://vercel.com/new，连接 GitHub 并授权访问目标仓库。
2. 导入 learning 仓库，项目根目录使用仓库根目录。
3. Framework Preset 使用 Other。不执行安装和构建命令，Output Directory 为 docs（已写入 vercel.json）。
4. 点击 Deploy，等待部署成功后使用生成的访问地址。后续向部署分支推送更新即可触发部署。

文档：https://vercel.com/docs/builds/configure-a-build

## GitHub Pages（可选）

1. 打开仓库 Settings > Pages。
2. 在 Build and deployment 中选择 Deploy from a branch。
3. 选择部署分支（例如 main）与 /docs 目录，Save。
4. 等待 Pages 部署完成，用设置页提供的网址访问。

GitHub Free 的私有仓库通常不能启用 Pages；不要为了使用 Pages 而擅自把私有仓库改成公开。详细资格参见官方说明。

文档：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 数据及隐私

网站无后端，记录、目标和收藏通过浏览器 localStorage 存储。不同域名、浏览器和设备的数据相互独立；如果能打开旧站点，可先导出备份，再在新站点导入。浏览器清除站点数据可能删除记录，请定期备份。备份 JSON 包含私人学习记录，只应保存在自己的设备或私密存储中。

部署的静态页面可以被知道网址的人访问，私有源码仓库不能自动限制网站访问。网页内个人记录不会随源码或部署上传，但同一浏览器配置中访问该网站的人可能读取本机记录。需要跨设备同步、登录权限或私人托管访问限制时，应另行配置认证和数据库。

院校数据为原站点整理的 2026、2027 年公开招生目录样本，未重新核验全部条目，也不实时更新。拟招人数不等于最终录取人数；正式报考务必核对目标年份官方招生目录。
