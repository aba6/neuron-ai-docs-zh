/**
 * Neuron AI 中文文档数据结构
 * 包含所有文档页面的元数据和内容
 */

export interface DocPage {
  id: string;
  title: string;
  description: string;
  slug: string;
  category: 'overview' | 'basics' | 'rag' | 'workflow' | 'resources';
  order: number;
  content: string;
  children?: DocPage[];
}

// 完整的中文文档数据
export const docsData: DocPage[] = [
  {
    id: 'overview',
    title: '概览',
    description: '了解 Neuron 框架的基本概念',
    slug: 'overview',
    category: 'overview',
    order: 0,
    content: `# Neuron AI 框架概览

Neuron 是一个用于创建和编排 AI 代理的 PHP 框架。它允许您在现有的 PHP 应用程序中集成 AI 实体，具有强大而灵活的架构。

## 什么是 Neuron？

我们为整个代理应用程序开发生命周期提供工具，从 LLM 接口、数据加载、多代理编排到监控和调试。此外，我们还提供教程和其他教育内容，帮助您开始在项目中使用 AI 代理。

Neuron 是您最喜欢的框架的完美 AI 分支。

## 核心特性

- **强类型系统**：框架充分利用 PHP 8 的成熟类型系统
- **IDE 友好**：提供准确的自动完成和详细的 PHPDoc 注释
- **精心设计的架构**：无缝集成到 Laravel、Symfony、WordPress 等框架
- **社区驱动**：统一的生态系统，支持所有 PHP 社区
- **生产就绪**：内置监控、调试和错误处理机制
- **多提供商支持**：支持 Anthropic、OpenAI、Ollama、Gemini 等多个 LLM 提供商`,
    children: [
      {
        id: 'intro',
        title: '介绍',
        description: '快速了解 Neuron 框架',
        slug: 'overview/introduction',
        category: 'overview',
        order: 1,
        content: `# 介绍

Neuron 是一个 PHP 框架，用于创建和编排 AI 代理。`,
      },
      {
        id: 'upgrade-v2',
        title: '从 v1 升级到 v2',
        description: '升级指南和破坏性变更',
        slug: 'overview/upgrade-v2',
        category: 'overview',
        order: 2,
        content: `# 从 v1 升级到 v2

## 更新依赖

在您的应用程序的 composer.json 文件中更新以下依赖：

\`\`\`json
{
  "require": {
    "neuron-core/neuron-ai": "^2.0"
  }
}
\`\`\`

## 重大变更

### Workflow 组件重新架构

Workflow 组件已完全重新架构。Edge 类已完全删除，现在编排系统是事件驱动的，仅依赖于节点定义。

它还支持实时流式传输。`,
      },
    ],
  },
  {
    id: 'basics',
    title: '基础',
    description: 'Neuron 框架的基本概念和用法',
    slug: 'the-basics',
    category: 'basics',
    order: 1,
    content: `# 基础概念

学习 Neuron 框架的核心概念和基本用法。`,
    children: [
      {
        id: 'installation',
        title: '安装',
        description: '如何安装 Neuron 框架',
        slug: 'the-basics/installation',
        category: 'basics',
        order: 1,
        content: `# 安装

## 要求

- PHP: ^8.1

## 安装步骤

运行以下 composer 命令来安装最新版本：

\`\`\`bash
composer require neuron-core/neuron-ai
\`\`\`

## 创建您的第一个代理

您可以使用以下命令轻松创建您的第一个代理：

\`\`\`bash
php vendor/bin/neuron make:agent App\\Neuron\\MyAgent
\`\`\`

这将生成一个基本的代理类，您可以根据需要进行自定义。`,
      },
      {
        id: 'agent',
        title: '代理',
        description: '了解 AI 代理的概念和实现',
        slug: 'the-basics/agent',
        category: 'basics',
        order: 2,
        content: `# AI 代理

## 什么是 AI 代理？

AI 代理是一个软件组件，其输出由人工智能生成。这些组件可以理解人类语言并根据它们拥有的上下文和您提供给它们的集成工具执行任务。

## 代理与 LLM 的区别

与原始 LLM（主要提供信息并在对话中做出回应）相比，AI 代理可以：

- 跨多个知识库研究信息并为您编译
- 通过回复简单消息来管理您的电子邮件
- 从您的数据库读取数据，并在发生重要事情时通过电子邮件提醒您

关键特征是代理能够以不完整的信息运行并适应不断变化的需求。`,
      },
      {
        id: 'ai-provider',
        title: 'AI 提供商',
        description: '支持的 LLM 提供商和配置',
        slug: 'the-basics/ai-provider',
        category: 'basics',
        order: 3,
        content: `# AI 提供商

Neuron 支持多个 AI 提供商，允许您轻松切换 LLM。

## 支持的提供商

- **Anthropic** - Claude 模型
- **OpenAI** - GPT 系列模型
- **Ollama** - 本地 LLM
- **Google Gemini** - Gemini 模型
- **Mistral** - Mistral 模型
- **HuggingFace** - HuggingFace 模型
- **Deepseek** - Deepseek 模型
- **Grok** - Grok 模型
- **AWS Bedrock** - AWS Bedrock 运行时`,
      },
      {
        id: 'tools',
        title: '工具和工具包',
        description: '为代理添加功能的工具系统',
        slug: 'the-basics/tools',
        category: 'basics',
        order: 4,
        content: `# 工具和工具包

## 什么是工具？

工具允许您的代理执行具体的任务，例如从数据库读取、发送电子邮件或调用 API。

## 工具包

工具包是相关工具的集合，可以轻松添加到代理中。

### 内置工具包

- MySQL 工具包 - 数据库查询
- Web 搜索工具包 - 互联网搜索
- 视觉工具包 - 图像处理`,
      },
    ],
  },
  {
    id: 'rag',
    title: 'RAG',
    description: '检索增强生成系统',
    slug: 'rag',
    category: 'rag',
    order: 2,
    content: `# RAG（检索增强生成）

RAG 系统允许您的代理从自定义数据源检索信息，增强其知识库。`,
    children: [
      {
        id: 'rag-intro',
        title: '入门',
        description: 'RAG 系统介绍',
        slug: 'rag/getting-started',
        category: 'rag',
        order: 1,
        content: `# RAG 入门

## 什么是 RAG？

检索增强生成（RAG）是一种技术，允许 AI 模型从外部数据源检索相关信息，然后使用这些信息生成更准确和有根据的响应。`,
      },
      {
        id: 'data-loader',
        title: '数据加载器',
        description: '加载和处理数据源',
        slug: 'rag/data-loader',
        category: 'rag',
        order: 2,
        content: `# 数据加载器

数据加载器负责从各种来源加载和处理数据。`,
      },
      {
        id: 'embeddings',
        title: '嵌入提供商',
        description: '文本嵌入和向量化',
        slug: 'rag/embeddings-provider',
        category: 'rag',
        order: 3,
        content: `# 嵌入提供商

嵌入提供商将文本转换为向量表示，用于相似性搜索。`,
      },
      {
        id: 'vector-store',
        title: '向量存储',
        description: '存储和检索向量',
        slug: 'rag/vector-store',
        category: 'rag',
        order: 4,
        content: `# 向量存储

向量存储用于高效存储和检索向量嵌入。`,
      },
    ],
  },
  {
    id: 'workflow',
    title: '工作流',
    description: '多步骤代理编排',
    slug: 'workflow',
    category: 'workflow',
    order: 3,
    content: `# 工作流

Neuron 工作流允许您创建复杂的多步骤代理编排。`,
    children: [
      {
        id: 'workflow-intro',
        title: '入门',
        description: '工作流基础',
        slug: 'workflow/getting-started',
        category: 'workflow',
        order: 1,
        content: `# 工作流入门

## 什么是工作流？

工作流是一系列连接的节点，代表代理执行的步骤。`,
      },
      {
        id: 'single-step',
        title: '单步工作流',
        description: '简单的单步工作流',
        slug: 'workflow/single-step',
        category: 'workflow',
        order: 2,
        content: `# 单步工作流

最简单的工作流类型是单步工作流。`,
      },
      {
        id: 'multi-step',
        title: '多步工作流',
        description: '复杂的多步工作流',
        slug: 'workflow/multi-step',
        category: 'workflow',
        order: 3,
        content: `# 多步工作流

多步工作流允许您链接多个步骤。`,
      },
    ],
  },
  {
    id: 'resources',
    title: '资源',
    description: '额外的学习资源和社区',
    slug: 'resources',
    category: 'resources',
    order: 4,
    content: `# 额外资源

## 官方资源

- [GitHub 仓库](https://github.com/neuron-core/neuron-ai)
- [NeuronHub](https://neuronhub.dev)
- [Inspector.dev](https://inspector.dev)

## 学习资源

- E-Book: "在 PHP 中开始使用 AI 代理"
- 视频教程
- 社区论坛

## 支持

- [GitHub Discussions](https://github.com/neuron-core/neuron-ai/discussions)
- [Newsletter](https://neuron-ai.dev)`,
  },
];

/**
 * 获取所有文档页面的平面列表
 */
export function getAllDocPages(): DocPage[] {
  const pages: DocPage[] = [];

  function traverse(items: DocPage[]) {
    items.forEach((item) => {
      pages.push(item);
      if (item.children) {
        traverse(item.children);
      }
    });
  }

  traverse(docsData);
  return pages;
}

/**
 * 根据 slug 获取文档页面
 */
export function getDocPageBySlug(slug: string): DocPage | undefined {
  const pages = getAllDocPages();
  return pages.find((page) => page.slug === slug);
}

/**
 * 根据分类获取文档页面
 */
export function getDocPagesByCategory(
  category: DocPage['category']
): DocPage[] {
  const pages = getAllDocPages();
  return pages.filter((page) => page.category === category);
}

/**
 * 获取导航树结构
 */
export function getNavTree(): DocPage[] {
  return docsData;
}
