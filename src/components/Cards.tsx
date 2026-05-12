import { ReactNode } from 'react'

interface CardDarkProps {
  children: ReactNode
  className?: string
}

export function CardDark({ children, className = '' }: CardDarkProps) {
  return (
    <div className={`card-dark p-8 ${className}`}>
      {children}
    </div>
  )
}

export function CardNetwork({ 
  number, 
  title, 
  description 
}: { 
  number: string
  title: string
  description: string
}) {
  return (
    <CardDark className="group cursor-pointer">
      <div className="label text-white/30 mb-6 group-hover:text-white/50 transition-colors">
        {number}
      </div>
      <h3 className="heading-serif text-2xl lg:text-3xl mb-4 text-white group-hover:glow-text transition-all">
        {title}
      </h3>
      <p className="text-sm text-white/40 leading-relaxed">
        {description}
      </p>
    </CardDark>
  )
}

export function CardOperatorDossier({ 
  operatorId
}: { 
  operatorId: '01' | '02' | '03' 
}) {
  const content = {
    '01': {
      label: 'OPERATOR 01 // GLOBAL SAAS',
      lines: [
        'Engaged for full systems overhaul.',
        'Lead acquisition restructured end-to-end.',
        'Market position: dominant.',
      ]
    },
    '02': {
      label: 'OPERATOR 02 // FINTECH FIRM',
      lines: [
        'Strategic infrastructure deployed.',
        'Operational drag eliminated.',
        'Growth trajectory: compounding.',
      ]
    },
    '03': {
      label: 'OPERATOR 03 // PRIVATE EQUITY',
      lines: [
        'Communications infrastructure secured.',
        'Deal flow: qualified and consistent.',
        'Overhead: invisible.',
      ]
    }
  }

  const data = content[operatorId]

  return (
    <div className="card-dark p-6 group">
      <div className="label text-white/40 mb-6 tracking-[0.15em]">{data.label}</div>
      <div className="space-y-3">
        {data.lines.map((line, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="w-1.5 h-1.5 bg-white/20 rounded-full mt-2 flex-shrink-0" />
            <span className="font-serif text-white/60 text-sm leading-relaxed">{line}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-white/5">
        <div className="label text-white/20">STATUS: CLASSIFIED</div>
      </div>
    </div>
  )
}

export function CardInfrastructure({ 
  title, 
  description, 
  tags 
}: { 
  title: string
  description: string
  tags: string[]
}) {
  return (
    <CardDark className="group cursor-pointer">
      <h3 className="heading-serif text-xl mb-3 text-white">
        {title}
      </h3>
      <p className="text-sm text-white/40 leading-relaxed mb-6">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span 
            key={tag}
            className="label text-white/30 border border-white/10 px-3 py-1 group-hover:border-white/20 transition-colors"
          >
            {tag}
          </span>
        ))}
      </div>
    </CardDark>
  )
}

export function CardService({ 
  number, 
  title, 
  description, 
  specs 
}: { 
  number: string
  title: string
  description: string
  specs: string[]
}) {
  return (
    <CardDark className="group cursor-pointer">
      <div className="label text-white/30 mb-8 group-hover:text-white/50 transition-colors">
        {number}
      </div>
      <h3 className="heading-serif text-2xl lg:text-3xl mb-4 text-white">
        {title}
      </h3>
      <p className="text-sm text-white/50 leading-relaxed mb-8">
        {description}
      </p>
      <div className="space-y-2">
        {specs.map((spec, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span className="label text-white/40">{spec}</span>
          </div>
        ))}
      </div>
    </CardDark>
  )
}
