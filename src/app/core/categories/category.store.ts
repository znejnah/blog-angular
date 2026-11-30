import { inject, Service, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { I18nService } from '../i18n/i18n.service';
import { ToastService } from '../toast/toast.service';
import { CategoryApiService } from './category-api.service';
import { CreateCategoryRequestDto } from './dto/requests/create-category.dto';
import { UdpateCategoryDtoRequestDto } from './dto/requests/update-category.dto';
import { Category } from './models/category.model';

@Service()
export class CategoryStore {
  private readonly api = inject(CategoryApiService);
  private readonly toastService = inject(ToastService);
  private readonly i18nService = inject(I18nService);

  readonly categoriesList = rxResource<Category[], void>({
    stream: () => this.api.getAll(),
  });

  readonly isSaving = signal(false);

  createCategory(createCategoryDto: CreateCategoryRequestDto, onSuccess: () => void) {
    this.isSaving.set(true);

    this.api.createCategory(createCategoryDto).subscribe({
      next: () => {
        this.categoriesList.reload();

        this.isSaving.set(false);
        onSuccess();
      },
      error: (err) => {
        this.isSaving.set(false);
        this.toastService.error(this.i18nService.texts().common.errors.default);
        console.error(err);
      },
    });
  }

  updateCategory(
    categoryId: string,
    updateCategoryDto: UdpateCategoryDtoRequestDto,
    onSuccess: () => void,
  ) {
    this.isSaving.set(true);

    this.api.updateCategory(categoryId, updateCategoryDto).subscribe({
      next: () => {
        this.categoriesList.reload();

        this.isSaving.set(false);
        onSuccess();
      },
      error: (err) => {
        this.isSaving.set(false);
        this.toastService.error(this.i18nService.texts().common.errors.default);
        console.error(err);
      },
    });
  }

  deleteCategory(categoryId: string, onSuccess: () => void) {
    this.api.deleteCategory(categoryId).subscribe({
      next: () => {
        this.categoriesList.reload();
        onSuccess();
      },
      error: (err) => {
        this.toastService.error(this.i18nService.texts().common.errors.default);
        console.error(err);
      },
    });
  }
}
