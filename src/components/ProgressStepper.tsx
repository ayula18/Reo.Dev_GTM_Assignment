import { Check, Loader2, Circle } from 'lucide-react';
import type { GenerationStep } from '../types';

interface ProgressStepperProps {
  steps: GenerationStep[];
}

export default function ProgressStepper({ steps }: ProgressStepperProps) {
  return (
    <div className="stepper">
      {steps.map((step, i) => (
        <div key={step.id} className={`step-item step-${step.status}`}>
          <div className={`step-icon step-icon-${step.status}`}>
            {step.status === 'completed' && <Check style={{ width: 14, height: 14 }} strokeWidth={3} />}
            {step.status === 'active' && <Loader2 style={{ width: 14, height: 14, animation: 'spin 1s linear infinite' }} />}
            {step.status === 'error' && <span style={{ fontSize: 11, fontWeight: 800 }}>!</span>}
            {step.status === 'pending' && <Circle style={{ width: 10, height: 10 }} />}
          </div>
          <span className="step-label">{step.label}</span>
          <span className="step-count">{i + 1}/{steps.length}</span>
        </div>
      ))}
    </div>
  );
}
