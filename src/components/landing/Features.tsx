import { Shield, Lock, Zap } from 'lucide-react'
import { FeatureCard } from './FeatureCard'

const features = [
  {
    icon: <Shield className="w-7 h-7 text-blue-500" />,
    title: 'Patient Ownership',
    description:
      'Store and control your medical records as immutable assets on Sui Blockchain. Your data belongs to you.',
  },
  {
    icon: <Lock className="w-7 h-7 text-cyan-500" />,
    title: 'Absolute Privacy',
    description:
      'Process data in secure TEE environments – no one, not even developers, can access it without permission.',
  },
  {
    icon: <Zap className="w-7 h-7 text-purple-500" />,
    title: 'Instant Automation',
    description:
      'Settle insurance claims in seconds with zero-knowledge proofs and atomic payments. No more waiting.',
  },
]

export function Features() {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose{' '}
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              MedNG
            </span>
            ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience the future of healthcare data management with cutting-edge blockchain technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}