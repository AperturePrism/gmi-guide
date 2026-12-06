<div align="center">

# GMI · 精神疾病指南

**一个面向公众的中文精神健康知识库**

基于 DSM-5-TR 与 ICD-11 · 覆盖疾病识别、诊断标准、治疗与用药、评估工具与求助路径

[![构建](https://github.com/AperturePrism/gmi-guide/actions/workflows/deploy.yml/badge.svg)](https://github.com/AperturePrism/gmi-guide/actions/workflows/deploy.yml)
[![许可: CC BY-NC-SA 4.0](https://img.shields.io/badge/内容-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh)
[![许可: MIT](https://img.shields.io/badge/代码-MIT-blue.svg)](LICENSE)
[![MkDocs](https://img.shields.io/badge/MkDocs-Material-indigo.svg)](https://squidfunk.github.io/mkdocs-material/)

[在线阅读](https://gmi-guide.vercel.app/) · [贡献指南](CONTRIBUTING.md) · [行为准则](CODE_OF_CONDUCT.md) · [待办事项](TODO.md) · [报告问题](https://github.com/AperturePrism/gmi-guide/issues)

</div>

---

## ⚠️ 重要声明

**本项目是科普知识库，不是医疗服务，也不能替代专业诊断与治疗。**

如有自杀想法或正在经历危机，请立即拨打：

| | |
|---|---|
| **`12356`** | 全国统一心理援助热线（国家卫健委，24 小时） |
| **`120`** | 医疗急救 |
| **`110`** | 警察（有即时危险时） |

详见 [紧急帮助](https://gmi-guide.vercel.app/emergency/)。

---

## 这是什么

精神健康是整体健康的一部分，但污名化让很多人不敢求助——患者不知道怎么开口，家属不知道怎么支持，旁观者不知道该怎么理解。

GMI（Mental Illness Guide）想做的是：**把准确、可读、不吓人的精神健康信息，放到需要它的人手里。**

### 我们坚持的几件事

| 原则 | 具体做法 |
|---|---|
| **标注来源** | 发病率、有效率、剂量等具体数字都能追溯到指南或文献 |
| **区分地区** | 药物明确标注「中国获批 / 美国 FDA 获批 / 仅研究阶段」 |
| **不替代医疗** | 不诊断、不开方，只帮你更好地与医生沟通 |
| **不猎奇** | 不描述自伤方法，不渲染恐怖叙事，不提供强化进食障碍症状的「技巧」 |
| **持续更新** | 跟随 DSM、ICD、中国防治指南与 NMPA 批件的变动 |

### 内容覆盖

<details>
<summary><b>疾病介绍</b></summary>

- **情绪障碍**：抑郁障碍、双相障碍、躁狂发作、双相快速循环
- **精神病性障碍**：精神分裂症
- **焦虑与创伤**：焦虑障碍总览、惊恐障碍、广泛性焦虑、强迫障碍（OCD）、PTSD、社交焦虑、创伤
- **人格与解离**：人格障碍总览、解离性身份障碍（DID）
- **躯体相关**：躯体变形障碍、心身医学、慢性疾病与精神健康
- **神经发育**：ADHD、ASD
- **儿童青少年**：总览、抽动障碍
- **孕产期**：总览
- **老年人**：总览、痴呆症、老年抑郁
- **性别与性少数**：性别焦虑、跨性别支持、LGBTQ+ 总览、出柜、LGBTQ+ 青少年
- **其他**：进食障碍（厌食/贪食/暴食）、物质使用障碍、睡眠障碍

</details>

<details>
<summary><b>治疗、药物与评估</b></summary>

- **治疗与康复**：总览、分疾病治疗方案（抑郁/焦虑/躁狂/双相/精分/DID）
- **药物指南**：分类总览、药理分类与安全监测、分疾病用药
- **诊断与评估**：DSM-5-TR / ICD-11 / ICD-10 / CCMD-3 对照、常用量表
- **资源与支持**：求助与就医路径、医学术语、案例与实用指导、参考来源与更新记录

</details>

---

## 本地运行

### 环境要求

- Python **3.11+**
- pip

### 安装与预览

```bash
git clone https://github.com/AperturePrism/gmi-guide.git
cd GMI

python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate

pip install -r requirements.txt

mkdocs serve
# → http://127.0.0.1:8000/
```

局域网多设备访问：

```bash
mkdocs serve -a 0.0.0.0:8000
# 其他设备访问 http://<你的IPv4地址>:8000/
```

### 常用命令

| 命令 | 说明 |
|---|---|
| `mkdocs serve` | 本地预览（本机） |
| `mkdocs serve -a 0.0.0.0:8000` | 本地预览（局域网） |
| `mkdocs build` | 构建静态站点到 `site/` |
| `mkdocs build --strict` | 严格构建，**警告视为错误**（提交前必跑） |
| `mkdocs gh-deploy --force` | 手动部署到 GitHub Pages |

### 常见问题

| 问题 | 处理 |
|---|---|
| 中文搜索报错 | `pip install --upgrade "lunr[languages]"` |
| 局域网无法访问 | 用 `-a 0.0.0.0:8000`，并在防火墙放行 8000 端口 |
| 日志提示 "no git logs" | 未提交文件的正常提示，不影响构建（已配置时间回退） |
| Google Fonts 加载失败 | 部分网络环境会阻断，属非关键资源，页面正常可用 |
| 构建报 `--strict` 警告 | 检查是否有新页面未加入 `mkdocs.yml` 的 `nav`，或内部链接写错 |

---

## 项目结构

```
GMI/
├── docs/                       # 所有 Markdown 内容
│   ├── index.md                # 首页
│   ├── emergency.md            # 紧急帮助
│   ├── references.md           # 参考来源与更新记录
│   ├── depression.md           # 抑郁障碍
│   ├── bipolar.md              # 双相障碍
│   ├── anxiety.md              # 焦虑障碍总览
│   ├── anxiety/                # OCD / PTSD / 社交焦虑
│   ├── personality-disorders/  # 人格障碍总览
│   ├── dissociative-identity-disorder.md   # DID
│   ├── neurodevelopmental/     # ADHD / ASD
│   ├── children-adolescents/   # 儿童青少年
│   ├── pregnancy-postpartum/   # 孕产期
│   ├── elderly/                # 老年人
│   ├── gender-identity/        # 性别认同
│   ├── lgbtq/                  # LGBTQ+ 精神健康
│   ├── eating-disorders/       # 进食障碍
│   ├── substance-use/          # 物质使用障碍
│   ├── sleep-disorders/        # 睡眠障碍
│   ├── psychosomatic/          # 心身医学
│   ├── treatment-methods/      # 治疗方案
│   ├── medications/            # 药物指南
│   └── assets/                 # logo、favicon、CSS
├── mkdocs.yml                  # 站点配置与导航
├── requirements.txt            # 构建依赖
├── CONTRIBUTING.md             # 贡献指南（写作规范在这里）
├── SECURITY.md                 # 安全政策（内容安全优先）
├── TODO.md                     # 待办与路线图
└── .github/workflows/          # CI：构建校验 + 部署
```

---

## 参与贡献

我们特别需要这些帮助：

- 🔍 **纠错**：事实错误、过时数据、断链
- 📚 **补来源**：为现有条目补上指南/文献依据
- ⚖️ **专业审校**：精神科医师、临床心理师、药师
- 🆕 **新内容**：新疾病页、新主题
- 💻 **工程**：构建、搜索、无障碍

开始之前请读 [CONTRIBUTING.md](CONTRIBUTING.md)，里面有**写作规范**（术语统一、来源标注、不污名化）和提交流程。

待办事项见 [TODO.md](TODO.md)。

---

## 内容时效

本站内容以编写时公开发布的证据为准。医学知识持续更新——**具体临床决策请以最新指南与医生意见为准。**

主要依据版本见 [参考来源与更新记录](https://gmi-guide.vercel.app/references/)。

---

## 许可

本项目采用**双许可**，代码与内容分别适用不同协议：

| 范围 | 许可 | 完整条款 |
|---|---|---|
| **代码与配置**（CI、构建脚本、样式、配置） | [MIT](https://opensource.org/licenses/MIT) | [LICENSE](LICENSE) |
| **文字内容**（`docs/` 下的正文与图表） | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh) | [LICENSE-CONTENT](LICENSE-CONTENT) |

**代码随便用**——包括商业用途，保留版权声明即可。
**文字内容可自由分享与改编**——但须署名、非商业性使用、以相同方式共享。

> 分成两个文件是为了让 GitHub 能正确识别代码部分的 MIT 许可（单文件混合许可会被识别为 "Other"）。
> 详见 [LICENSE-NOTICE.md](LICENSE-NOTICE.md)。

### 第三方内容

`docs/downloads/` 下的量表文件依原量表许可分发，与本项目许可无关：

| 量表 | 许可依据 |
|---|---|
| PHQ-9、GAD-7 | 官方声明无需授权即可复制、翻译、分发 |
| PCL-5 | 美国 VA 官方声明属公有领域，不受版权保护 |

对 [MtF.wiki](https://mtf.wiki/zh-cn/docs) / [FtM.wiki](https://ftm.wiki/zh-cn/)（CC BY-SA 4.0）仅作外链，不摘录正文。
详见 [LICENSE-CONTENT 第五节](LICENSE-CONTENT)。

---


---

## 致谢

- [MkDocs](https://www.mkdocs.org/) 与 [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)
- 所有提供反馈、指出错误与参与审校的读者和专业人员
- 所有开源项目的贡献者

---

<div align="center">
<sub>光圈棱镜团队 · <a href="mailto:gmi@aprism.top">gmi@aprism.top</a></sub>
</div>
