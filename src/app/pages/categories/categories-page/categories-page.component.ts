import { Component, computed, effect, inject, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { CategoryStore } from '../../../core/categories/category.store';
import { Category } from '../../../core/categories/models/category.model';
import { I18nService } from '../../../core/i18n/i18n.service';
import { LayoutStateService } from '../../../core/layout/layout-state.service';
import { CategoryCardComponent } from '../../../features/categories/components/category-card/category-card.component';
import { CategoryFormModalComponent } from '../../../features/categories/components/category-form-modal/category-form-modal.component';
import { ConfirmModalComponent } from '../../../shared/ui/components/confirm-modal/confirm-modal.component';
import { IconButtonComponent } from '../../../shared/ui/components/icon-button/icon-button.component';
import { IconComponent } from '../../../shared/ui/components/icon/icon.component';
import { ICON_NAMES } from '../../../shared/ui/components/icon/icons.constant';

@Component({
  imports: [
    IconComponent,
    IconButtonComponent,
    ConfirmModalComponent,
    CategoryCardComponent,
    CategoryFormModalComponent,
  ],
  selector: 'app-categories-page',
  templateUrl: './categories-page.component.html',
})
export class CategoriesPageComponent {
  protected readonly layoutStateService = inject(LayoutStateService);
  protected i18nService = inject(I18nService);
  protected readonly categoryStore = inject(CategoryStore);

  readonly iconNames = ICON_NAMES;

  readonly isSaving = signal(false);

  protected readonly isModalOpen = signal(false);
  protected readonly selectedCategory = signal<Category | null>(null);
  // protected readonly selectedCategoryTitle = signal<string>('');
  protected readonly categoryToDelete = signal<Category | null>(null);
  protected readonly searchData = signal({ search: '' });

  protected readonly searchForm = form(this.searchData);

  protected readonly filteredCategories = computed(() => {
    const allCategories = this.categoryStore.categoriesList.value() ?? [];

    const search = (this.searchForm.search().value() || '').trim().toLowerCase();

    if (!search) return allCategories;

    return allCategories.filter((category) => category.title.toLowerCase().includes(search));
  });

  constructor() {
    effect(() => {
      this.layoutStateService.setTitle(
        this.i18nService.texts().categories.title,
        this.i18nService.texts().categories.subtitle,
      );
    });
  }

  openCreateModal() {
    this.selectedCategory.set(null);
    this.isModalOpen.set(true);
  }

  openEditModal(category: Category) {
    this.selectedCategory.set(category);
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
    this.selectedCategory.set(null);
  }

  openDeleteModal(category: Category) {
    this.categoryToDelete.set(category);
  }

  closeDeleteModal() {
    this.categoryToDelete.set(null);
  }

  confirmDelete() {
    const category = this.categoryToDelete();
    if (!category) return;

    this.categoryStore.deleteCategory(category.id, () => {
      this.categoryToDelete.set(null);
    });
  }
}
