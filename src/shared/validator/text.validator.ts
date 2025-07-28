import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function notOnlyWhiteSpaceValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
        const value = (control.value || '').toString();
        return value.trim() === '' && value !== ''
            ? { noSpace: { value: 'Không được chỉ chứa khoảng trắng' } }
            : null;
    };
}
  