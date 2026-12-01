import { Component, input, output } from '@angular/core';
import { BUTTON_VARIANTS, ButtonVariant } from '../../types/button.type';
import { ButtonComponent } from '../button/button.component';
import { ModalComponent } from '../modal/modal.component';

@Component({
  imports: [ModalComponent, ButtonComponent],
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
})
export class ConfirmModalComponent {
  readonly title = input.required<string>();
  readonly message = input.required<string>();
  readonly confirmLabel = input.required<string>();
  readonly cancelLabel = input.required<string>();

  protected readonly buttonVariants = BUTTON_VARIANTS;

  readonly variant = input<ButtonVariant>(BUTTON_VARIANTS.DANGER);
  readonly isLoading = input<boolean>(false);

  readonly confirm = output<void>();
  readonly cancel = output<void>();
}
