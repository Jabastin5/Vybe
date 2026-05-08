import { Clock, IndianRupee, CheckCircle2, ArrowRight, LucideIcon } from 'lucide-react';
import { Link } from 'react-router';

export interface ServiceAttribute {
  name: string;
  description: string;
  eta: string;
  priceRange: string;
  requirements?: string[];
  deliverables?: string[];
  executionPartnerRole?: string;
  enabled: boolean;
}

export interface ServiceCardProps {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  badge?: string;
  attributes: ServiceAttribute[];
  onClick?: () => void;
  isSelected?: boolean;
  featured?: boolean;
  categoryName?: string;
}

export function ServiceCard({
  id,
  name,
  description,
  icon: Icon,
  color,
  badge,
  attributes,
  onClick,
  isSelected = false,
  featured = false,
  categoryName,
}: ServiceCardProps) {
  const hasMultipleOptions = attributes.length > 1;
  const primaryAttribute = attributes[0];

  return (
    <div
      onClick={onClick}
      className={`
        relative bg-white/90 dark:bg-[#111111]/90 backdrop-blur-[40px] rounded-[20px] md:rounded-[24px] p-5 md:p-6 lg:p-8 cursor-pointer
        shadow-[0_2px_4px_rgba(0,0,0,0.02),0_20px_40px_-5px_rgba(0,0,0,0.05)]
        transition-all duration-300 overflow-hidden group
        ${isSelected
          ? 'border-2 border-emerald-500 shadow-[0_8px_32px_rgba(16,185,129,0.25)]'
          : 'border border-white/60 dark:border-white/10 hover:shadow-[0_2px_4px_rgba(0,0,0,0.02),0_20px_60px_-5px_rgba(0,0,0,0.1)] hover:-translate-y-1'
        }
      `}
    >
      {/* Top subtle highlight */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/80 dark:via-white/20 to-transparent" />
      
      {/* Badge */}
      {badge && (
        <div className="absolute top-4 md:top-5 lg:top-6 right-4 md:right-5 lg:right-6">
          <div className="px-2.5 md:px-3 py-1 md:py-1.5 bg-[#FFC700]/20 rounded-[4px] border border-[#FFC700]/30">
            <span className="text-[9px] md:text-[10px] font-bold tracking-[0.05em] uppercase text-[#FFC700]">
              {badge}
            </span>
          </div>
        </div>
      )}

      {/* Selected Indicator */}
      {isSelected && (
        <div className="absolute top-4 md:top-5 lg:top-6 right-4 md:right-5 lg:right-6">
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_4px_12px_rgba(16,185,129,0.3)]">
            <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-white" strokeWidth={2.5} />
          </div>
        </div>
      )}

      <div className="flex items-start gap-4 md:gap-5 lg:gap-6 mb-5 md:mb-6">
        {/* Icon */}
        <div className={`
          w-14 h-14 md:w-15 md:h-15 lg:w-16 lg:h-16 rounded-[14px] md:rounded-[15px] lg:rounded-[16px] flex items-center justify-center flex-shrink-0
          bg-gradient-to-br ${color}
          shadow-[0_8px_24px_rgba(0,0,0,0.15)]
          group-hover:scale-110
          transition-transform duration-300
        `}>
          <Icon className="w-7 h-7 md:w-7.5 md:h-7.5 lg:w-8 lg:h-8 text-white" strokeWidth={1.5} />
        </div>

        {/* Content */}
        <div className="flex-1">
          {categoryName && (
            <div className="text-[9px] md:text-[10px] font-bold tracking-[0.05em] uppercase text-black/40 dark:text-white/50 mb-1">
              {categoryName}
            </div>
          )}
          <h3 className="text-[16px] md:text-[17px] lg:text-[18px] tracking-[-0.01em] text-black dark:text-white/95 mb-1.5 md:mb-2 font-medium">
            {name}
          </h3>
          <p className="text-[13px] md:text-[14px] text-black/60 dark:text-white/60 leading-relaxed">
            {description}
          </p>
        </div>
      </div>

      {/* Primary Service Attributes */}
      {primaryAttribute && (
        <div className="space-y-3 md:space-y-4 mb-5 md:mb-6">
          {/* ETA and Price Range */}
          <div className="flex items-center gap-2 md:gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1.5 bg-blue-500/10 dark:bg-blue-500/20 rounded-[10px] md:rounded-[12px] border border-blue-500/20">
              <Clock className="w-3 h-3 md:w-3.5 md:h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="text-[10px] md:text-[11px] font-bold tracking-[0.05em] uppercase text-blue-700 dark:text-blue-400">
                {primaryAttribute.eta}
              </span>
            </div>
            <div className="flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1.5 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-[10px] md:rounded-[12px] border border-emerald-500/20">
              <IndianRupee className="w-3 h-3 md:w-3.5 md:h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="text-[10px] md:text-[11px] font-bold tracking-[0.05em] uppercase text-emerald-700 dark:text-emerald-400">
                {primaryAttribute.priceRange}
              </span>
            </div>
          </div>

          {/* Deliverables */}
          {primaryAttribute.deliverables && primaryAttribute.deliverables.length > 0 && (
            <div className="space-y-1.5 md:space-y-2">
              {primaryAttribute.deliverables.slice(0, 3).map((deliverable, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-1 h-1 rounded-full bg-emerald-500 mt-1.5 md:mt-2 flex-shrink-0" />
                  <span className="text-[12px] md:text-[13px] text-black/70 dark:text-white/70 leading-relaxed">
                    {deliverable}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Multiple Options Indicator */}
      {hasMultipleOptions && (
        <div className="mb-5 md:mb-6 px-3 md:px-4 py-2 md:py-2.5 bg-black/[0.02] dark:bg-white/[0.02] rounded-[10px] md:rounded-[12px] border border-black/5 dark:border-white/5">
          <div className="text-[11px] md:text-[12px] text-black/60 dark:text-white/60">
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{attributes.length}</span> service options available
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="pt-4 md:pt-5 lg:pt-6 border-t border-black/5 dark:border-white/10">
        <div className="flex items-center justify-between gap-3 md:gap-4">
          <Link
            to={`/service/${id}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1.5 md:gap-2 text-[12px] md:text-[13px] font-bold text-emerald-500 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors tracking-tight"
          >
            View Details
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
          </Link>
          <div className="text-[10px] md:text-[11px] text-black/40 dark:text-white/40 hidden sm:block">
            Click to request
          </div>
        </div>
      </div>
    </div>
  );
}
