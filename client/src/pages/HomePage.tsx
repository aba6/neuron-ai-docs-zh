import { Button } from '@/components/ui/button';
import { ArrowRight, Code, Zap, BookOpen, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5">
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex items-center justify-between px-4 py-4 sm:px-6">
          <a href="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white font-bold">
              N
            </div>
            <span>Neuron</span>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="/docs/overview" className="text-sm font-medium hover:text-primary transition-colors">
              文档
            </a>
            <a href="https://github.com/neuron-core/neuron-ai" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary transition-colors">
              GitHub
            </a>
            <a href="https://neuron-ai.dev" target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:text-primary transition-colors">
              官方网站
            </a>
          </nav>
          <Button asChild className="hidden sm:inline-flex">
            <a href="/docs/overview">开始阅读</a>
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 sm:px-6 sm:py-32">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">
            🚀 PHP AI 代理框架
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            在 PHP 中构建 AI 代理
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Neuron 是一个强大的 PHP 框架，用于创建和编排 AI 代理。无需学习新语言，直接在您现有的 PHP 应用中集成 AI 能力。
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Button size="lg" asChild>
              <a href="/docs/overview">
                开始阅读文档
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/neuron-core/neuron-ai" target="_blank" rel="noopener noreferrer">
                查看源码
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            核心特性
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-lg border border-border hover:border-primary transition-colors">
              <Code className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">强类型系统</h3>
              <p className="text-muted-foreground">
                充分利用 PHP 8 的成熟类型系统，提供 IDE 友好的自动完成和详细的文档。
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-lg border border-border hover:border-primary transition-colors">
              <Zap className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">多提供商支持</h3>
              <p className="text-muted-foreground">
                支持 Anthropic、OpenAI、Ollama、Gemini 等多个 LLM 提供商，轻松切换。
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-lg border border-border hover:border-primary transition-colors">
              <BookOpen className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">完整的生命周期</h3>
              <p className="text-muted-foreground">
                从 LLM 接口、数据加载、RAG 系统到多代理编排，一站式解决方案。
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-lg border border-border hover:border-primary transition-colors">
              <Users className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">社区驱动</h3>
              <p className="text-muted-foreground">
                统一的生态系统，支持 Laravel、Symfony、WordPress 等所有 PHP 社区。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Start Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-8">快速开始</h2>

          <div className="space-y-6">
            <div className="p-6 rounded-lg bg-card border border-border">
              <h3 className="font-bold mb-3">1. 安装</h3>
              <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                <code>composer require neuron-core/neuron-ai</code>
              </pre>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border">
              <h3 className="font-bold mb-3">2. 创建代理</h3>
              <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                <code>php vendor/bin/neuron make:agent MyAgent</code>
              </pre>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border">
              <h3 className="font-bold mb-3">3. 配置 LLM</h3>
              <pre className="bg-background p-4 rounded text-sm overflow-x-auto">
                <code>{`// 选择您的 LLM 提供商
return new OpenAI(
  key: 'OPENAI_API_KEY',
  model: 'gpt-4',
);`}</code>
              </pre>
            </div>
          </div>

          <Button asChild className="w-full mt-8">
            <a href="/docs/the-basics/installation">
              查看完整安装指南
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-6 p-8 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20">
          <h2 className="text-3xl sm:text-4xl font-bold">
            准备好开始了吗？
          </h2>
          <p className="text-lg text-muted-foreground">
            阅读我们的完整文档，了解如何在 PHP 中构建强大的 AI 代理。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" asChild>
              <a href="/docs/overview">
                浏览文档
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/neuron-core/neuron-ai" target="_blank" rel="noopener noreferrer">
                Star on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50">
        <div className="container mx-auto px-4 py-12 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold mb-4">Neuron</h3>
              <p className="text-sm text-muted-foreground">
                PHP AI 代理框架，为现代 PHP 开发者而生。
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">文档</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="/docs/overview" className="text-muted-foreground hover:text-foreground transition-colors">概览</a></li>
                <li><a href="/docs/the-basics/installation" className="text-muted-foreground hover:text-foreground transition-colors">安装</a></li>
                <li><a href="/docs/the-basics/agent" className="text-muted-foreground hover:text-foreground transition-colors">代理</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">社区</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://github.com/neuron-core/neuron-ai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">GitHub</a></li>
                <li><a href="https://neuron-ai.dev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">官方网站</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">资源</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://inspector.dev" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">Inspector</a></li>
                <li><a href="https://github.com/neuron-core/neuron-ai/discussions" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">讨论</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Neuron AI. 保留所有权利。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
