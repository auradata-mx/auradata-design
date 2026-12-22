import { buttonVariants } from '@/components/ui/button';
import { Do, DoDont, Dont } from './DoDont';

/** One message, written twice. The buttons are drawn: there is nothing to delete here. */
export function VoiceExample() {
  return (
    <DoDont>
      <Do>
        <div className="grid gap-2 rounded-xl bg-background p-5">
          <p className="font-medium">¿Eliminar «Ventas 2026»?</p>
          <p className="text-sm text-muted-foreground">Se borran sus gráficas y filtros. No se puede deshacer.</p>
          <p className="mt-2 flex justify-end gap-2">
            <span className={buttonVariants({ variant: 'outline' })}>Cancelar</span>
            <span className={buttonVariants({ variant: 'destructive' })}>Eliminar</span>
          </p>
        </div>
      </Do>
      <Dont>
        <div className="grid gap-2 rounded-xl bg-background p-5">
          <p className="font-medium">¡Atención!</p>
          <p className="text-sm text-muted-foreground">¿Está seguro de que desea continuar con esta acción?</p>
          <p className="mt-2 flex justify-end gap-2">
            <span className={buttonVariants({ variant: 'outline' })}>No</span>
            <span className={buttonVariants({ variant: 'default' })}>OK</span>
          </p>
        </div>
      </Dont>
    </DoDont>
  );
}
