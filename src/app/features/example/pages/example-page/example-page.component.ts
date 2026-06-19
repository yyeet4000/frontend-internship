import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { ExampleApiService } from '../../services';
import { GetExampleResponseApiModel } from '../../services/example-api/models';

/**
 * Пример страницы для практикантов.
 *
 * Порядок работы:
 * форма -> метод компонента -> API-сервис -> backend -> отображение ответа.
 *
 * Проект работает без Zone.js, поэтому состояние страницы хранится в signal.
 */
@Component({
  selector: 'example-page',
  imports: [ReactiveFormsModule],
  templateUrl: './example-page.component.html',
})
export class ExamplePageComponent {
  public readonly form = new FormGroup({
    value: new FormControl('example', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  public readonly response = signal<GetExampleResponseApiModel | null>(null);
  public readonly isLoading = signal(false);
  public readonly error = signal('');

  public constructor(private readonly exampleApiService: ExampleApiService) {}

  public sendRequest(): void {
    if (this.form.invalid || this.isLoading()) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.controls.value.value.trim();

    if (!value) {
      return;
    }

    this.isLoading.set(true);
    this.error.set('');
    this.response.set(null);

    this.exampleApiService.get(value).subscribe({
      next: (response) => {
        this.response.set(response);
        this.isLoading.set(false);
      },
      error: () => {
        this.error.set('Не удалось получить ответ от backend.');
        this.isLoading.set(false);
      },
    });
  }
}
