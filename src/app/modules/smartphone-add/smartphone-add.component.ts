import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Smartphone } from '../../core/models/smartphone.model';
import { SmartphoneService } from '../../core/services/smartphone.service';

@Component({
  selector: 'app-smartphone-add',
  templateUrl: './smartphone-add.component.html',
  styleUrls: ['./smartphone-add.component.css']
})
export class SmartphoneAddComponent implements OnInit {
  smartphoneForm!: FormGroup;
  selectedImageUrl: string = '';

  constructor(
    private fb: FormBuilder,
    private router: Router, 
    private smartphoneService: SmartphoneService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  private initializeForm(): void {
    this.smartphoneForm = this.fb.group({
      brand: ['', [Validators.required, Validators.minLength(2)]],
      model: ['', [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(1)]],
      storageGb: ['', [Validators.required]],
      operatingSystem: ['', [Validators.required]],
      ram: ['', [Validators.required]],
      battery: ['', [Validators.required]],
      connectivity: ['', [Validators.required]],
      imageUrl: ['', [Validators.required]]
    });
  }

  onSave(): void {
    console.log('onSave called. Form valid:', this.smartphoneForm.valid, 'Form value:', this.smartphoneForm.value);
    if (1==1) {
      const smartphone: Smartphone = {
        ...this.smartphoneForm.value,
        imageUrl: this.selectedImageUrl
      };
      this.smartphoneService.addSmartphone(smartphone).subscribe({
        next: () => this.router.navigate(['/smartphones']),
        error: (err) => {
          alert('Failed to add smartphone: ' + (err?.error?.message || err.message || 'Unknown error'));
        }
      });
    } else {
      this.markFormGroupTouched();
      alert('Form is invalid. Please fill all required fields.');
    }
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedImageUrl = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.smartphoneForm.controls).forEach(key => {
      const control = this.smartphoneForm.get(key);
      control?.markAsTouched();
    });
  }

  get brand() { return this.smartphoneForm.get('brand'); }
  get model() { return this.smartphoneForm.get('model'); }
  get price() { return this.smartphoneForm.get('price'); }
  get storageGb() { return this.smartphoneForm.get('storageGb'); }
  get operatingSystem() { return this.smartphoneForm.get('operatingSystem'); }
  get ram() { return this.smartphoneForm.get('ram'); }
  get battery() { return this.smartphoneForm.get('battery'); }
  get connectivity() { return this.smartphoneForm.get('connectivity'); }

  hasError(controlName: string): boolean {
    const control = this.smartphoneForm.get(controlName);
    return !!(control && control.errors && control.touched);
  }

  getErrorMessage(controlName: string): string {
    const control = this.smartphoneForm.get(controlName);
    if (control && control.errors && control.touched) {
      if (control.errors['required']) {
        return `${this.getFieldDisplayName(controlName)} is required.`;
      }
      if (control.errors['minlength']) {
        return `${this.getFieldDisplayName(controlName)} must be at least ${control.errors['minlength'].requiredLength} characters.`;
      }
      if (control.errors['min']) {
        return `${this.getFieldDisplayName(controlName)} must be greater than 0.`;
      }
    }
    return '';
  }

  private getFieldDisplayName(controlName: string): string {
    const fieldNames: { [key: string]: string } = {
      'brand': 'Brand',
      'model': 'Model',
      'price': 'Price',
      'storageGb': 'Storage',
      'operatingSystem': 'Operating System',
      'ram': 'RAM',
      'battery': 'Battery',
      'connectivity': 'Connectivity'
    };
    return fieldNames[controlName] || controlName;
  }
}