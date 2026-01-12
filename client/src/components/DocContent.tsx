import { useEffect } from 'react';
import { Streamdown } from 'streamdown';
import { DocPage } from '@/lib/docs-data';

interface DocContentProps {
  page: DocPage;
}

export function DocContent({ page }: DocContentProps) {
  useEffect(() => {
    // 滚动到顶部
    window.scrollTo(0, 0);
  }, [page.id]);

  return (
    <article className="prose prose-sm dark:prose-invert max-w-none">
      <Streamdown>{page.content}</Streamdown>

      {/* Navigation */}
      <div className="mt-12 flex items-center justify-between border-t border-border pt-8">
        <div className="text-sm text-muted-foreground">
          <p>最后更新：{new Date().toLocaleDateString('zh-CN')}</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-md text-sm font-medium bg-accent text-accent-foreground hover:bg-accent/80 transition-colors">
            编辑此页
          </button>
        </div>
      </div>
    </article>
  );
}
