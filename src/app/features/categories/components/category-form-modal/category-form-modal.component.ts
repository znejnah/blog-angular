import { Component, computed, inject, input, linkedSignal, output, signal } from '@angular/core';
import { form, required } from '@angular/forms/signals';
import { CategoryStore } from '../../../../core/categories/category.store';
import { CreateCategoryRequestDto } from '../../../../core/categories/dto/requests/create-category.dto';
import { Category } from '../../../../core/categories/models/category.model';
import { I18nService } from '../../../../core/i18n/i18n.service';
import { TranslationDict } from '../../../../core/i18n/translation.type';
import { ToastService } from '../../../../core/toast/toast.service';
import { FormInputComponent } from '../../../../shared/ui/components/form-input/form-input.component';
import { ModalComponent } from '../../../../shared/ui/components/modal/modal.component';

@Component({
  imports: [ModalComponent, FormInputComponent],
  selector: 'app-category-form-modal',
  templateUrl: './category-form-modal.component.html',
})
export class CategoryFormModalComponent {
  readonly toastService = inject(ToastService);
  protected readonly categoryStore = inject(CategoryStore);
  protected readonly i18nService = inject(I18nService);

  readonly texts = input.required<TranslationDict>();
  readonly category = input<Category | null>(null);

  readonly close = output<void>();

  readonly apiError = signal<string | null>(null);

  protected readonly isEditMode = computed(() => this.category() !== null);

  protected readonly modalTitle = computed(() =>
    this.isEditMode()
      ? this.i18nService.texts().categories.update.title
      : this.i18nService.texts().categories.create.title,
  );

  protected readonly formModel = linkedSignal<CreateCategoryRequestDto>(() => {
    const cat = this.category();
    return {
      title: cat?.title ?? '',
      description: cat?.description ?? '',
    };
  });

  protected readonly categoryForm = form(this.formModel, (schemaPath) => {
    required(schemaPath.title);
    required(schemaPath.description);
  });

  onSubmit() {
    if (this.categoryForm().invalid()) return;

    const model = this.formModel();
    const payload: CreateCategoryRequestDto = {
      title: model.title.trim(),
      description: model.description.trim(),
    };

    const currentCategory = this.category();

    if (currentCategory) {
      this.categoryStore.updateCategory(currentCategory.id, payload, () => {
        this.close.emit();
      });
    } else {
      this.categoryStore.createCategory(payload, () => {
        this.close.emit();
      });
    }
  }
}
