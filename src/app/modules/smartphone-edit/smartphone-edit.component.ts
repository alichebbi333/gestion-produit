import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SmartphoneService } from '../../core/services/smartphone.service';
import { Smartphone } from '../../core/models/smartphone.model';
 
@Component({
  selector: 'app-smartphone-edit',
  templateUrl: './smartphone-edit.component.html',
  styleUrls: ['./smartphone-edit.component.css']
})
export class SmartphoneEditComponent implements OnInit {
  smartphoneForm!: FormGroup;
  smartphoneId!: string;
  selectedImageUrl: string = '';
  originalSmartphone: Smartphone | undefined;
 
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private smartphoneService: SmartphoneService
  ) {}
 
  ngOnInit(): void {
    this.initializeForm();
    this.smartphoneId = this.route.snapshot.paramMap.get('id') || '';
 
    if (this.smartphoneId) {
      this.smartphoneService.getSmartphonebyId(this.smartphoneId).subscribe({
        next: (response:any) => {
          const smartphone = response.resultat;
          this.originalSmartphone = smartphone;
          this.smartphoneForm.patchValue({
            brand: smartphone.brand,
            model: smartphone.model,
            price: smartphone.price,
            storageGb: smartphone.storageGb,
            operatingSystem: smartphone.operatingSystem,
            ram: smartphone.ram,
            battery: smartphone.battery,
            connectivity: smartphone.connectivity
          });
          this.selectedImageUrl = smartphone.imageUrl || '';
        },
        error: (err) => {
          alert('Failed to load smartphone: ' + (err?.error?.message || err.message || 'Unknown error'));
        }
      });
    }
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
      connectivity: ['', [Validators.required]]
    });
  }
 
  onSave(): void {
    if (this.smartphoneForm.valid && this.originalSmartphone) {
      const smartphoneId = String(this.originalSmartphone.id);
      const imageUrl = this.selectedImageUrl && this.selectedImageUrl.includes(',')
        ? this.selectedImageUrl.split(',')[1]
        : this.selectedImageUrl;
 
      const updatedSmartphone: any = {
        smartphoneId,
        brand: this.smartphoneForm.value.brand,
        model: this.smartphoneForm.value.model,
        price: this.smartphoneForm.value.price,
        storageGb: this.smartphoneForm.value.storageGb,
        operatingSystem: this.smartphoneForm.value.operatingSystem,
        ram: this.smartphoneForm.value.ram,
        battery: this.smartphoneForm.value.battery,
        connectivity: this.smartphoneForm.value.connectivity,
        imageUrl
      };
 
      console.log('Payload to be sent for update:', updatedSmartphone);
 
      this.smartphoneService.updateSmartphone(updatedSmartphone).subscribe({
        next: () => this.router.navigate(['/smartphones']),
        error: (err) => {
          alert('Failed to update smartphone: ' + (err?.error?.message || err.message || 'Unknown error'));
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }
 
  onCancel(): void {
    this.router.navigate(['/smartphones']);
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
 
  onReset(): void {
    if (this.originalSmartphone) {
      this.smartphoneForm.patchValue({
        brand: this.originalSmartphone.brand,
        model: this.originalSmartphone.model,
        price: this.originalSmartphone.price,
        storageGb: this.originalSmartphone.storageGb,
        operatingSystem: this.originalSmartphone.operatingSystem,
        ram: this.originalSmartphone.ram,
        battery: this.originalSmartphone.battery,
        connectivity: this.originalSmartphone.connectivity
      });
      this.selectedImageUrl = this.originalSmartphone.imageUrl || '';
      this.smartphoneForm.markAsUntouched();
    }
  }
 
  get isFormDirty(): boolean {
    return this.smartphoneForm.dirty || this.hasImageChanged();
  }
 
  private hasImageChanged(): boolean {
    const originalImageUrl = this.originalSmartphone?.imageUrl || '';
    return this.selectedImageUrl !== originalImageUrl;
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