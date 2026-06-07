# Yunmu English Lab

**Private English Interview Lab** — engineered for **Senior / Staff Engineer** interviews at North American and global tech companies.

> 目标不是考试英语，而是在英文技术专家面试中 **清晰、有结构、有说服力** 地表达复杂技术判断。

## Who this is for

| 背景 | 说明 |
|------|------|
| 角色 | 高级研发 / 技术专家 / Staff-track IC |
| 英语 | ~CET-6，有外企经历，需系统恢复 **口语输出** |
| 场景 | Technical Deep Dive · System Design · Behavioral · Design Review |

**不是：** 四六级/雅思托福 · 日常会议英语 · 营销 landing page。

---

## Quick start

```bash
npm install
npm run dev          # 训练工作台 → http://localhost:5173
```

Markdown 训练在仓库目录中完成；前端仅作 **进度与今日任务 dashboard**（mock 数据，可后续接本地 JSON）。

---

## 每周节奏（12 周）

| 频次 | 内容 |
|------|------|
| **3–4 次 / 周** | 见 [`curriculum/12-week-interview-plan.md`](curriculum/12-week-interview-plan.md) |
| 每次 45–75 min | 1 个主模块 + 短语沉淀 + 5 min 复盘 |

**单次 session 建议流程：**

1. 打开 [`sessions/week-XX/`](sessions/) 当日任务  
2. 用 [`templates/`](templates/) 对应模板 **英文口述 / 书写**  
3. 对照 [`rubrics/`](rubrics/) 自评  
4. 新表达写入 [`phrase-bank/`](phrase-bank/)  
5. 周末用 [`templates/weekly-review-template.md`](templates/weekly-review-template.md) 汇总到 [`reviews/weekly/`](reviews/weekly/)

---

## 目录结构

```text
yunmu-english-lab/
├── README.md
├── curriculum/           # 12 周计划
├── templates/            # 训练模板
├── sessions/             # 按周存放训练记录
├── interview-bank/         # 题库 + 追问
├── phrase-bank/          # 可复用英文表达
├── rubrics/              # 评分标准
├── reviews/weekly/       # 周复盘
└── src/                  # 轻量训练工作台（Vite + React）
```

---

## 五大训练模块

| 模块 | 目录 | 目标 |
|------|------|------|
| Technical Deep Dive | `interview-bank/technical-deep-dive.md` | 讲清真实项目、难点、tradeoff、追问 |
| System Design | `interview-bank/system-design-prompts.md` | Staff 级需求澄清 → 架构 → 扩展/可靠 |
| Behavioral / Leadership | `interview-bank/behavioral-questions.md` | STAR，影响力与冲突 |
| Design Review | `phrase-bank/pushback-phrases.md` + sessions | alignment、risk、pushback |
| Interview Fluency | `phrase-bank/` | 专业、简洁、少中式英语 |

---

## 隐私提醒

- 本 repo 建议 **Private**。  
- `sessions/` 中可写真实项目，**勿提交** 公司名、未公开指标、客户数据、内部架构图。  
- 公开分享前用 `[COMPANY]`、`[METRIC]` 占位；敏感草稿放 `sessions/**/private/`（已 gitignore）。

---

## 与 web3-career 的关系（可选）

若同时维护区块链学习库，可将 **System Design / Deep Dive** 案例扩展为 Web3 方向；本 lab 默认 **通用 Senior IC** 面试标准，不绑定单一赛道。

---

## Scripts

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地工作台 |
| `npm run build` | 静态构建 |
| `npm run preview` | 预览 build |

---

**Start here:** Week 1 → [`sessions/week-01/README.md`](sessions/week-01/README.md) · Plan → [`curriculum/12-week-interview-plan.md`](curriculum/12-week-interview-plan.md)
