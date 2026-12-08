# ONES / PingCode / Jira 对标分析（国内选型口径）

> **选型与体验默认以国内版为准**：ONES → [ones.cn](https://ones.cn/project/#/workspace/team/KCeqc86j/manhour)
pingcode → [pingcode.cn](https://fpyt20261111071257417.pingcode.com/ship/products)


体验demo
https://ones.cn/project/#/workspace/team/KCeqc86j/manhour
admin#2026Ab!

> Jira 仅作 **行业语义参照**（Issue/Sprint/工作流），不是本项目采购主选项。  
> TeamChron：**壳学国内 ONES**；**工时闭环与获客学国内 PingCode**；语义简化对齐 Jira。  
> 价格以国内官网公开信息为准，商务报价会浮动。  
> 详细对标见本文件；与开源基线对照见 `docs/GitHub成熟方案对比分析.md`。

---

## 〇、国内版使用约定

| 产品 | 国内主入口 | 注意 |
|------|------------|------|
| **ONES 国内** | https://ones.cn/ · 定价 https://ones.cn/pricing | 人民币套餐；试用/预约演示走国内站 |
| **PingCode 国内** | https://pingcode.com/zh/ · 定价 https://pingcode.com/pricing | 若进了英文 UI（`*.pingcode.com` 里全是 Ship/Flow），在头像 → 设置 → **语言改简体中文**；官网用 `/zh` |
| **Jira** | 国际 Cloud 试用即可 | 不作为国内采购主路径；学语义与 Tempo 工时插件形态 |
| 文档里的 USD / ones.com 国际许可 | 仅作对照附录 | **选型决策看人民币国内价** |

---

## 一、官网与定位（国内选型）

| 项 | ONES（国内） | PingCode（国内） | Jira（参照，非主选） |
|----|--------------|------------------|----------------------|
| 官网 | [ones.cn](https://ones.cn/) | [pingcode.com/zh](https://pingcode.com/zh/) | [atlassian.com/jira](https://www.atlassian.com/software/jira) |
| 定价 | [ones.cn/pricing](https://ones.cn/pricing) | [pingcode.com/pricing](https://pingcode.com/pricing) | 国际 USD 席位价（另计插件） |
| 定位 | 企业级研发管理；治理、可定制、中大型 | 开箱产研一体；国产 Jira 替代叙事强 | 全球 Issue 跟踪标杆 |
| 国内客户场景 | 金融/制造/软硬件、国央企、私有化与流程 | 互联网/科技产研、钉钉飞书企微、信创私有化 | 已深绑生态或出海团队 |
| 与 TeamChron | **UI/IA 主对标** | **能力与商业化辅对标** | **语义母本**（工时靠插件） |
| 国内公开价 | 免费版；标准约 **¥985/人/年**；专业约 **¥1720/人/年**；企业询价 | ≤**25 人免费**；模块约 **¥99–499/人/年**；私有化询价 | Free≤10；付费约 $8–15/人/月 + Confluence/Tempo 等 |

**选型关系**：国内主看 **ONES vs PingCode**；Jira 用来理解「行业怎么叫 Issue/Sprint」，以及为什么国产要打「替代 + 工时原生 + 本地办公集成」。

---

## 二、技术栈对照

| 层 | ONES（国内部署公开口径） | PingCode（官方技术分享） | Jira（参照） | TeamChron |
|----|--------------------------|--------------------------|--------------|-----------|
| 前端 | 业内常见 **Vue**（ones-web） | **Angular** + 微前端 | React / ADS | **Vue 3 + Element Plus** |
| 后端 | 业内常见 **Go**（ones-api） | **Node.js + TypeScript** | 历史 Java；Cloud 多租户 | **Java + Spring Boot** |
| 数据 | MySQL + Redis + TiKV + ClickHouse | MongoDB + Redis | 云托管 / DC 集群 | MySQL |
| 部署（国内） | 公有云 + 私有化（Docker/集群/隔离网） | 公有云 / 私有云 / 本地 | Cloud 为主；DC 贵 | Docker Compose 起步 |
| 工时 | **产品内**日历/报表 | **绑需求/任务/缺陷** | 弱，靠 **Tempo** 等 | **主线自研** |
| 国内集成 | 有 | **钉钉 / 飞书 / 企微** 深 | 弱 | 二期再做 |

保持 Java + Vue3 即可；不跟对方换栈。

---

## 三、国内在线体验入口

| 产品 | 入口 | 说明 |
|------|------|------|
| **ONES 国内** | [ones.cn](https://ones.cn/) · [定价/试用](https://ones.cn/pricing) · [Project](https://ones.cn/products/project) | 免费试用 / 预约演示；电话 **400-188-1518** |
| **PingCode 国内** | [pingcode.com/zh](https://pingcode.com/zh/) · [注册](https://www.pingcode.com/signup) · [定价](https://pingcode.com/pricing) | 优先中文站；界面若英文则改语言；≤25 人可免费长期用；电话 **400-800-1024** |
| **PingCode** | [客户端](https://pingcode.com/client) | 移动填报对照 |
| **Jira**（参照） | [Free 试用](https://www.atlassian.com/software/jira/free) | 只看 Issue/Sprint/看板语义 |
| **Tempo**（参照） | [tempo.io](https://www.tempo.io/) | 周工时表/审批形态；非国内采购主路径 |

### 建议体验顺序（国内优先）

1. **ONES 国内试用**：模块 Tab、工作项、工时日历/报表、甘特 → 对齐 TeamChron 壳  
2. **PingCode 国内（中文）**：Scrum 模板、工时绑任务、报表、Flow/自动化 → 对齐闭环；侧栏 Project / 负荷，不必停在空 Agents  
3. **Jira Free**（可选）：对齐 Issue 术语  
4. Tempo（可选）：周表交互灵感  

### 体验记录清单

| 观察点 | ONES 国内 | PingCode 国内 | Jira（参照） |
|--------|-----------|---------------|--------------|
| 项目壳 / 模块切换 | ✅ 主样本 | 对照 | 弱 |
| 工作项 / Issue | ✅ | ✅ | ✅ 母本 |
| 工时原生 | ✅ | ✅ | 弱 |
| 周表 / 审批感 | ✅ | ✅ | Tempo |
| 钉钉飞书企微 | 有 | ✅ 重点看 | 弱 |
| 人民币套餐与免费层 | ✅ | ✅ 25 人免费 | — |

---

## 四、产品矩阵（国内能力 vs Jira 生态）

| 能力域 | ONES 国内 | PingCode 国内 | Jira 生态（参照） | TeamChron |
|--------|-----------|---------------|-------------------|-----------|
| 项目 / 工作项 | Project | 项目管理 | Jira Software | 必做 |
| 知识库 | Wiki | 知识管理 | Confluence | 后置 |
| 测试 | Testcase | Testhub | 插件 | 缺陷轻量 → 二期 |
| **工时** | 内置 | 内置绑工作项 | Tempo 等插件 | **P0** |
| 自动化 / AI | 助手等 | **Flow**（Agents/工作流） | Automation | P1 催填即可 |
| 效能 | Performance | 效能管理 | Analytics 等 | 先工时透视 |
| 目录 / SSO | 企业账号 | 目录服务 | Guard 等 | P2 |

---

## 五、盈利模式（国内口径）

| 维度 | ONES 国内 | PingCode 国内 | Jira（参照） |
|------|-----------|---------------|--------------|
| 模式 | 订阅 × 席位；套餐捆绑 | 年订 × 席位；**按模块**；私有化可订/买断 | Cloud 席位 + 插件另付 |
| 获客 | 试用 + 有限免费版 | **≤25 人公有云终身免费** | Free ≤10 |
| 公开价锚点 | ¥985 / ¥1720 人年档 | ¥99–499 人年/模块 | USD + 插件总账 |
| 增值 | AI 点数、企业服务、私有化 | 多模块、私有化溢价、客户成功 | Marketplace、Confluence、Guard |
| 对 TeamChron | 学套餐订阅纪律 | **学免费层 + 模块加购** | 工时做成「产品内高级能力」而非插件思维 |

国内商业化优先抄 PingCode：**人数帽免费 → 席位年费 → 报表/SSO/私有化加购**。

---

## 六、优缺点（国内选型视角）

### ONES 国内

| 优点 | 缺点 |
|------|------|
| 组件化壳与 TeamChron 同构，交互母版 | 配置重，中小团队上手成本高 |
| 工时/治理一体化，人民币价透明 | 单价偏企业；易被全家桶带偏 |
| 私有化、中大型方案成熟 | 自动化/生态仍不及 Jira |

### PingCode 国内

| 优点 | 缺点 |
|------|------|
| 中文开箱快；25 人免费利于对标与获客 | UI 非你们主视觉（壳仍跟 ONES） |
| 工时绑工作项；钉钉飞书企微深 | 复杂自动化、插件生态弱于 Jira |
| Jira 迁移、信创/私有化叙事完整 | 全模块叠加后成本上升快 |

### Jira（仅参照）

| 优点 | 缺点（故国内不主选） |
|------|----------------------|
| Issue/工作流语义标准 | 国内延迟、涨价、插件账、合规私有化贵 |
| 生态最强 | 工时不原生 |

---

## 七、谁更值得抄（国内主、Jira 辅）

| 能力 | 国内首选 | 参照 | 优先级 |
|------|----------|------|--------|
| 项目壳 / 模块 Tab | **ONES 国内** | — | P0 |
| 工时填报 / 绑工作项 / 获客免费层 | **PingCode 国内** | — | P0 |
| 工时日历 / 计划 vs 实际 | **ONES 国内** | Tempo | P0 |
| Issue / Sprint 语义 | — | **Jira** | P0 术语 |
| 钉钉飞书企微 | **PingCode 国内** | ONES | P2 |
| Flow / Agents | PingCode（可看，别早做） | — | P2+ |
| 深度工作流 / Marketplace | — | Jira | **不做** |

---

## 八、迭代路线

```
阶段 0   权限壳 + 项目/任务 + 工时
         ← 壳：ONES 国内｜语义：Jira 简化
阶段 1   计划vs实际、周审批、多维导出
         ← 工时：ONES 国内 + Tempo 形态｜闭环：PingCode 国内
阶段 2   需求/缺陷、规划、负荷、催填
阶段 3   SSO（钉钉/飞书/企微）、效能基础
商业化   免费人数帽 + 席位年费 + 模块加购（学 PingCode 国内）
```

**原则**：选型与试用走 **国内中文站**；Jira/国际站只补语义与工时表灵感；不做插件市场；原生工时做差异点。

---

## 九、资料索引（国内优先）

| 主题 | 链接 |
|------|------|
| ONES 国内官网 / 定价 | https://ones.cn/ · https://ones.cn/pricing |
| ONES Project | https://ones.cn/products/project |
| ONES 工时（手册） | https://guides-ones.gitbook.io/guides/usage-guide/ones-project/gong-shi-guan-li |
| PingCode 中文站 / 定价 | https://pingcode.com/zh/ · https://pingcode.com/pricing |
| PingCode 注册 | https://www.pingcode.com/signup |
| PingCode 客户端 | https://pingcode.com/client |
| PingCode 技术架构分享 | https://juejin.cn/post/7046997728961921055 |
| Jira / Tempo（参照） | https://www.atlassian.com/software/jira · https://www.tempo.io/ |
| ONES 国际许可/USD（附录） | https://docs.ones.com/zh-Hans/licensing/product-offering |

---

## 十、一句话结论

| 角色 | 用哪一版 | 学什么 |
|------|----------|--------|
| 交互母版 | **ONES 国内（ones.cn）** | 项目壳、工作项、工时日历；人民币订阅套餐 |
| 落地与商业 | **PingCode 国内（pingcode.com/zh）** | 开箱闭环、25 人免费、模块年费、办公集成 |
| 语义参照 | Jira（非国内主选） | Issue/Sprint；工时看 Tempo 形态即可 |

TeamChron：**国内选型对标 ONES + PingCode；壳学 ONES，工时与收费学 PingCode；Jira 只借术语，不走采购主路径。**
