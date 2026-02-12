import { Brain, Calculator, Cpu, Ghost, Globe, Palette, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { CATEGORIES, type Category, type CategoryIcon } from "../constant/category";
import { CONFIG } from "../constant/config";

const ICONS: Record<CategoryIcon, typeof Brain> = {
  brain: Brain,
  cpu: Cpu,
  globe: Globe,
  calculator: Calculator,
  palette: Palette,
  ghost: Ghost,
};

const CategoryList = () => {
  const navigate = useNavigate();
  const onSelectCategory = (category: Category) => {
    navigate("/quiz", { state: { category } });
  };
  return (
    <div className="flex-1 p-6 max-w-5xl mx-auto w-full">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">
        Pilih Kategori Kuis
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat)}
            className={`group p-6 rounded-2xl border-2 hover:-translate-y-1 hover:shadow-lg transition-all bg-white text-left ${cat.color} hover:border-blue-400`}
          >
            <div className="flex justify-between mb-4">
              <div className="p-3 bg-white rounded-xl shadow-sm">
                {(() => {
                  const Icon = ICONS[cat.icon];
                  return <Icon className={`w-8 h-8 ${cat.iconClass}`} />;
                })()}
              </div>
              <Play className="w-5 h-5 text-slate-300 group-hover:text-blue-500 transition-colors" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">{cat.name}</h3>
            <p className="text-sm text-slate-500 mt-1">
              {CONFIG.QUESTION_AMOUNT} Soal • {CONFIG.TIMER_SECONDS} Detik
            </p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
