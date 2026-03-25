# EOI Query App

🇦🇺 澳洲技术移民EOI邀请数据查询工具

## 功能特性

- 🔍 按职业名称或ANZSCO代码查询EOI数据
- 🏷️ 筛选 189 / 190 / 491 签证类型
- 📊 显示获邀分数、邀请数、邀请日期
- 📈 统计视图（各签证类别最低/最高分数、总邀请数）
- ⭐ 收藏功能

## 在线预览

### 方法一：GitHub Pages

```bash
# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

### 方法二：Vercel（推荐）

1. Fork 此仓库
2. 登录 [Vercel](https://vercel.com)
3. Import 项目
4. Deploy

### 方法三：Netlify

1. Fork 此仓库
2. 登录 [Netlify](https://www.netlify.com)
3. Import 项目
4. Deploy

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

## 数据说明

当前使用的是基于历史公开数据的模拟数据。数据来源：

- [SkillSelect EOI System](https://api.dynamic.reports.employment.gov.au/anonap/extensions/hSKLS02_SkillSelect_EOI_Data/hSKLS02_SkillSelect_EOI_Data.html)

如需接入真实数据，可考虑：

1. 定期抓取官网数据
2. 使用第三方数据服务
3. 手动更新 `src/eoiData.ts` 中的数据

## 技术栈

- React + TypeScript
- Vite
- Lucide React (图标)
- date-fns (日期处理)

## License

MIT
