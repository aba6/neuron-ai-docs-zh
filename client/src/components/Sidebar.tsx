import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getNavTree, DocPage } from '@/lib/docs-data';
import { cn } from '@/lib/utils';
import { useLocation } from 'wouter';

interface SidebarProps {
  currentSlug?: string;
  onNavigate?: () => void;
}

export function Sidebar({ currentSlug, onNavigate }: SidebarProps) {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(['overview', 'basics', 'rag', 'workflow'])
  );
  const [, navigate] = useLocation();

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const handleNavigate = (slug: string) => {
    navigate(`/docs/${slug}`);
    onNavigate?.();
  };

  const renderNavItem = (item: DocPage, level: number = 0) => {
    const isExpanded = expandedItems.has(item.id);
    const hasChildren = item.children && item.children.length > 0;
    const isActive = currentSlug === item.slug;

    return (
      <div key={item.id}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleExpanded(item.id);
            } else {
              handleNavigate(item.slug);
            }
          }}
          className={cn(
            'w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors',
            'hover:bg-accent hover:text-accent-foreground',
            isActive && 'bg-primary text-primary-foreground',
            level > 0 && 'ml-2'
          )}
        >
          <div className="flex items-center justify-between">
            <span>{item.title}</span>
            {hasChildren && (
              <ChevronDown
                className={cn(
                  'h-4 w-4 transition-transform',
                  isExpanded && 'rotate-180'
                )}
              />
            )}
          </div>
        </button>

        {hasChildren && isExpanded && item.children && (
          <div className="ml-2 border-l border-border pl-2">
            {item.children.map((child) => renderNavItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const navTree = getNavTree();

  return (
    <nav className="h-full overflow-y-auto px-4 py-6">
      <div className="space-y-1">
        {navTree.map((item) => renderNavItem(item))}
      </div>

      {/* Footer */}
      <div className="mt-8 border-t border-border pt-6 text-xs text-muted-foreground">
        <p className="mb-4">
          <strong>Neuron AI</strong>
          <br />
          PHP AI 代理框架
        </p>
        <div className="space-y-2">
          <a
            href="https://github.com/neuron-core/neuron-ai"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://neuron-ai.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-foreground transition-colors"
          >
            官方网站
          </a>
        </div>
      </div>
    </nav>
  );
}
