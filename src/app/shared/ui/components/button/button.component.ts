import { Component, computed, input } from '@angular/core';
import { BUTTON_TYPES, BUTTON_VARIANTS, ButtonType, ButtonVariant } from '../../types/button.type';
import { IconComponent } from '../icon/icon.component';
import { ICON_NAMES } from '../icon/icons.constant';
import { BUTTON_BASE_CLASS, BUTTON_VARIANT_CLASSES } from './button.constant';

@Component({
  imports: [IconComponent],
  selector: 'app-button',
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  readonly type = input<ButtonType>(BUTTON_TYPES.BUTTON);
  readonly variant = input<ButtonVariant>(BUTTON_VARIANTS.PRIMARY);
  readonly disabled = input<boolean>(false);
  readonly isLoading = input<boolean>(false);
  readonly loadingText = input<string>();
  readonly fullWidth = input<boolean>(false);

  protected readonly iconNames = ICON_NAMES;
  protected readonly isDisabled = computed(() => this.disabled() || this.isLoading());

  protected readonly buttonClasses = computed(() => {
    const widthClass = this.fullWidth() ? 'w-full' : 'w-auto';
    return `${BUTTON_BASE_CLASS} ${widthClass} ${BUTTON_VARIANT_CLASSES[this.variant()]}`;
  });
}
