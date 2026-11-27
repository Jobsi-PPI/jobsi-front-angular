import { Injectable, signal } from '@angular/core';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  /** Pinta el botón de confirmar en rojo (acciones destructivas). */
  danger?: boolean;
}

/** Modal de confirmación global: `if (await confirm.ask({...})) { ... }` */
@Injectable({ providedIn: 'root' })
export class ConfirmService {
  readonly options = signal<ConfirmOptions | null>(null);
  private resolver: ((ok: boolean) => void) | null = null;

  ask(options: ConfirmOptions): Promise<boolean> {
    this.resolver?.(false);
    this.options.set(options);
    return new Promise<boolean>((resolve) => (this.resolver = resolve));
  }

  resolve(ok: boolean): void {
    this.options.set(null);
    this.resolver?.(ok);
    this.resolver = null;
  }
}
