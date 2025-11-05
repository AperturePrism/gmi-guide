# GMI - 精神疾病指南

GMI (Mental Illness Guide) 是一个基于 MkDocs 构建的开源项目，旨在为公众提供一个全面、可靠且易于理解的精神疾病信息平台。我们希望通过系统化的知识整理和分享，提高公众对精神健康的认知，消除误解与偏见，并为有需要的人提供初步的指引和支持。

## ✨ 功能特点

- **📚 详尽的疾病信息**：覆盖抑郁症、焦虑症、双向情感障碍、精神分裂症等多种常见精神疾病，详细介绍其定义、病因、症状和诊断标准。
- **💊 多维度的治疗方案**：系统整理各类疾病的药物治疗、物理治疗和心理治疗方法，并提供相关资源链接。
- **📝 丰富的学习资源**：提供专业的医学术语解释、评估工具介绍和真实的临床案例分析，帮助用户更深入地理解精神疾病。
- **🌐 现代化的用户体验**：采用 `mkdocs-material` 主题，提供响应式设计、暗黑模式和强大的全文搜索功能。

## 🚀 快速开始

### 环境要求

- Python 3.8+
- Pip (Python 包管理器)

### 本地部署

1. **克隆仓库**

   ```bash
   git clone https://github.com/your-username/GMI.git
   cd GMI
   ```

2. **安装依赖**

   ```bash
   pip install -r requirements.txt
   ```

3. **启动本地服务器**

   ```bash
   mkdocs serve
   ```

   服务器启动后，在浏览器中访问 `http://127.0.0.1:8000` 即可查看网站。

## 📂 项目结构

```
GMI/
├── .github/                # GitHub Actions 工作流配置
│   └── workflows/
│       └── deploy.yml      # 自动化部署脚本
├── docs/                   # 网站所有 Markdown 文档
│   ├── index.md            # 网站首页
│   ├── medications/        # 各类疾病的药物治疗
│   ├── treatment-methods/  # 各类疾病的治疗方法
│   └── ...                 # 其他疾病和资源页面
├── mkdocs.yml              # MkDocs 配置文件
├── requirements.txt        # Python 依赖项
└── README.md               # 项目说明
```

## 🤝 贡献指南

我们欢迎任何形式的贡献！无论是修正错别字、补充内容，还是提交代码改进，都对我们意义重大。

### 提交问题 (Issue)

- 如果您发现了内容错误、功能缺陷或有任何改进建议，请通过 [Issues](https://github.com/your-username/GMI/issues) 提交。
- 请提供清晰的标题和详细的描述，并附上截图（如果适用）。

### 提交拉取请求 (Pull Request)

1. **Fork 本仓库**
2. **创建新的分支** (`git checkout -b feature/your-feature`)
3. **进行修改并提交** (`git commit -m 'Add some feature'`)
4. **推送到您的分支** (`git push origin feature/your-feature`)
5. **创建 Pull Request**

我们会在收到后尽快审查您的贡献。

## ⚠️ 免责声明

本指南所有内容仅供教育和信息参考，不能替代专业的医疗建议、诊断或治疗。如果您或您关心的人正面临心理健康问题，请务必咨询合格的医疗专业人员。

### 紧急联系

若您或他人面临紧急心理健康危机，请立即拨打以下热线：

- **中国**：
  - **北京危机干预热线**：400-161-9995
  - **全国卫生热线**：12320
- **紧急情况**：
  - **医疗急救**：120

## 📄 许可证

本项目采用 [MIT License](LICENSE) 开源。您可以自由地使用、修改和分发，但请务必保留原始的版权声明。
