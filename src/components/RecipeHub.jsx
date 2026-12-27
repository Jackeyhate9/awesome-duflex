import React, { useMemo, useState } from 'react';
import { Filter, Plus } from 'lucide-react';
import RecipeCard from './RecipeCard.jsx';

const CATEGORIES = ['全部', '内容创作', '效率办公', '游戏娱乐', '生活陪伴'];

export default function RecipeHub({ recipes, onSelectRecipe, onOpenSubmit }) {
  const [activeCategory, setActiveCategory] = useState('全部');

  const categoryCounts = useMemo(() => {
    const counts = { 全部: recipes.length };
    for (const cat of CATEGORIES.slice(1)) {
      counts[cat] = recipes.filter((r) => r.category === cat).length;
    }
    return counts;
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    if (activeCategory === '全部') return recipes;
    return recipes.filter((item) => item.category === activeCategory);
  }, [recipes, activeCategory]);

  return (
    <section id="recipes" className="scroll-mt-24 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <div className="mx-auto max-w-[1250px] px-4 sm:px-8">
        {/* Section Heading (matches openbmb.cn "OpenBMB 开源数据看板" / "最新动态" layout) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="bmb-section-title text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-[54px]">
              DuFlex 场景配方库
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#757F9C] sm:text-[15px]">
              每一份配方清晰界定全双工模型的<span className="font-medium text-[#20293D]">「静默态」</span>、
              <span className="font-medium text-[#2F57C9]">「触发态」</span>与
              <span className="font-medium text-[#0E7490]">「后台动作」</span>。点击卡片即可预览 15 秒演示与一键复制配置。
            </p>
          </div>

          {/* OpenBMB 90px Capsule Filter Tabs */}
          <div
            role="tablist"
            aria-label="场景配方分类筛选"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                    isActive
                      ? 'bmb-btn-primary text-white'
                      : 'border border-[#E5EAF4] bg-white text-[#464C5E] hover:border-[#B2C9F2] hover:bg-[#F7F9FD] hover:text-[#0C0D15]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 font-display text-[11px] ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#F4F5F7] text-[#858B9C]'
                    }`}
                  >
                    {categoryCounts[category] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onSelect={onSelectRecipe}
              />
            ))}

            {/* Co-creation Invitation Slot Card */}
            <button
              type="button"
              onClick={onOpenSubmit}
              className="group flex min-h-[340px] flex-col items-center justify-center rounded-[28px] border-[1.5px] border-dashed border-[#C5D5F2] bg-gradient-to-b from-white/80 to-[#EFF4FC]/70 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#3A5CE4] hover:bg-white hover:shadow-bmb-card"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF3FE] text-[#315EFE] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#315EFE] group-hover:text-white">
                <Plus className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#20293D]">
                贡献你的下一个“眼力见”配方
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-6 text-[#757F9C]">
                无论是厨房备菜免动手大厨、自习室专注陪伴还是硬件改装，提交 PR 或飞书表单即可点亮展厅席位。
              </p>
              <span className="mt-5 inline-flex items-center rounded-full border border-[#3A5CE4] bg-white px-5 py-2 text-xs font-medium text-[#2F57C9] transition-colors group-hover:bg-[#315EFE] group-hover:text-white">
                提交我的配方 →
              </span>
            </button>
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-[28px] bg-white py-16 text-center shadow-bmb-card">
            <Filter className="h-8 w-8 text-[#858B9C]" />
            <p className="mt-3 text-sm text-[#757F9C]">
              当前分类暂无配方，期待你的首发贡献！
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
