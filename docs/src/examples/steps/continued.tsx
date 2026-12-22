'use client';
import { Step, Steps } from '@/components/ui/steps';

export default function StepsContinued() {
  return (
    <Steps start={4} className="w-full max-w-xl">
      <Step title="Comparte el informe" />
      <Step title="Avisa a tu equipo" />
    </Steps>
  );
}
