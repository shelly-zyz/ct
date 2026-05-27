# 油浸式 CT 智能运维平台

面向油浸式电流互感器（CT）运维场景的可交互网页演示系统。平台将站点总览、设备状态、故障录波、状态推演、检修决策和知识问答组织在同一个驾驶舱中，并通过 3D 模型与多物理场仿真风格面板呈现设备风险变化。

> 当前版本为产品演示前端。页面中的监测值、告警、诊断结论、预测结果与 AI 答复均为模拟数据，不应直接用于实际设备处置。

## 功能概览

- **总览驾驶舱**：展示站点分布、接入设备、告警数量、高风险设备与最新故障事件。
- **设备信息**：按设备联动展示健康状态、关键测量指标、处置建议和交互式 3D 设备模型。
- **信号分析**：呈现故障录波事件、特征量、异常波形区间和标准波形对比说明。
- **状态推演**：提供热点位置、寿命预测、案例匹配与 COMSOL 风格热-电-流耦合模拟面板。
- **运维决策**：汇总风险评分、故障路径、检修策略、多设备对比和报告摘要。
- **知识库与 AI 助手**：展示标准/案例文档，并根据当前业务页面提供上下文问答演示。

## 技术栈

- [Next.js 15](https://nextjs.org/) App Router
- [React 19](https://react.dev/) 与 TypeScript
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Three.js](https://threejs.org/)、React Three Fiber 与 Drei，用于 3D 模型展示
- `pnpm` 锁定依赖版本

## 页面路由

| 路径 | 内容 |
| --- | --- |
| `/` | 产品入口页 |
| `/dashboard` | 站点与风险总览驾驶舱 |
| `/dashboard/devices` | 设备信息、监测指标与 3D 模型 |
| `/dashboard/signals` | 故障录波与信号分析 |
| `/dashboard/inference` | 状态推演与仿真结果 |
| `/dashboard/decision` | 风险评级与检修决策 |
| `/dashboard/knowledge` | 知识库与案例文档 |

## 本地运行

### 环境要求

- Node.js 20 或更高版本
- pnpm 9 或更高版本

### 安装与启动

```bash
pnpm install
pnpm dev
```

Windows PowerShell 中若执行策略阻止 `pnpm.ps1`，可使用：

```powershell
pnpm.cmd install
pnpm.cmd dev
```

启动后打开 [http://localhost:3000](http://localhost:3000)，或直接访问 [http://localhost:3000/dashboard](http://localhost:3000/dashboard) 进入驾驶舱。

### 构建生产版本

```bash
pnpm build
pnpm start
```

## 环境变量

主要演示页面的数据位于 `app/lib/ct-data.ts` 与 `app/lib/pinn-data.ts`，无需数据库即可浏览。

项目保留了 Next.js Dashboard 示例中的数据库接口路由；仅当需要调用 `/seed` 或 `/query` 时，才需要基于 `.env.example` 创建 `.env.local` 并配置 PostgreSQL 与认证相关变量：

```bash
POSTGRES_URL=
POSTGRES_PRISMA_URL=
POSTGRES_URL_NON_POOLING=
POSTGRES_USER=
POSTGRES_HOST=
POSTGRES_PASSWORD=
POSTGRES_DATABASE=
AUTH_SECRET=
AUTH_URL=http://localhost:3000/api/auth
```

不要将包含真实密钥的 `.env.local` 提交到仓库。

## 项目结构

```text
app/
  dashboard/                 # 六个业务演示页面与共享布局
  lib/                       # 设备、事件、推演与问答演示数据
  ui/                        # 导航、3D 查看器、仿真和 AI 助手组件
public/
  models/                    # 设备展示所需的 FBX 模型与贴图
scripts/
  clean-next.cjs             # 本地开发/构建前的 Next.js 缓存清理脚本
```

## 部署

这是标准 Next.js 应用，可部署到 Vercel 或支持 Node.js 的托管环境。使用 Vercel 时，将项目导入后保留默认构建命令 `pnpm build`；若启用可选数据库接口，请在部署平台中配置与 `.env.example` 对应的环境变量。

## 数据与资源说明

- 演示数据仅用于展示交互流程、可视化效果和产品信息架构。
- `public/models` 中的模型与贴图随前端静态资源加载，用于设备三维展示。
- 将模型或文档用于正式交付前，请确认相应资源的授权和发布范围。
