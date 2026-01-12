import { useParams } from 'wouter';
import { DocsLayout } from '@/components/DocsLayout';
import { DocContent } from '@/components/DocContent';
import { getDocPageBySlug, getAllDocPages } from '@/lib/docs-data';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function DocsPage() {
  const params = useParams<{ '*': string }>();
  const slug = params['*'] || 'overview/introduction';
  
  const currentPage = getDocPageBySlug(slug);
  const allPages = getAllDocPages();
  const currentIndex = allPages.findIndex((p) => p.slug === slug);
  const previousPage = currentIndex > 0 ? allPages[currentIndex - 1] : null;
  const nextPage = currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;

  if (!currentPage) {
    return (
      <DocsLayout>
        <div className="text-center py-12">
          <h1 className="text-3xl font-bold mb-4">页面未找到</h1>
          <p className="text-muted-foreground mb-6">
            抱歉，我们找不到您要查找的文档页面。
          </p>
          <Button asChild>
            <a href="/docs/overview">返回首页</a>
          </Button>
        </div>
      </DocsLayout>
    );
  }

  return (
    <DocsLayout currentSlug={slug}>
      <div className="space-y-8">
        {/* Breadcrumb */}
        <div className="text-sm text-muted-foreground">
          <span className="capitalize">{currentPage.category}</span>
          {' / '}
          <span className="font-medium text-foreground">{currentPage.title}</span>
        </div>

        {/* Content */}
        <DocContent page={currentPage} />

        {/* Navigation */}
        <div className="grid grid-cols-2 gap-4 mt-12 pt-8 border-t border-border">
          {previousPage ? (
            <a
              href={`/docs/${previousPage.slug}`}
              className="group flex items-center gap-2 p-4 rounded-lg border border-border hover:border-primary hover:bg-accent transition-colors"
            >
              <ChevronLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <div className="text-left">
                <div className="text-xs text-muted-foreground">上一页</div>
                <div className="font-medium">{previousPage.title}</div>
              </div>
            </a>
          ) : (
            <div />
          )}

          {nextPage ? (
            <a
              href={`/docs/${nextPage.slug}`}
              className="group flex items-center justify-end gap-2 p-4 rounded-lg border border-border hover:border-primary hover:bg-accent transition-colors"
            >
              <div className="text-right">
                <div className="text-xs text-muted-foreground">下一页</div>
                <div className="font-medium">{nextPage.title}</div>
              </div>
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          ) : (
            <div />
          )}
        </div>
      </div>
    </DocsLayout>
  );
}
