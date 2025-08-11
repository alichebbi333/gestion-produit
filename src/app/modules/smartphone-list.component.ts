// ...existing code...

// Place this method inside the SmartphoneListComponent class, at the end before the closing }


import { Component, OnInit, Input } from '@angular/core';
import { Smartphone } from '../core/models/smartphone.model';

@Component({
  selector: 'app-smartphone-list',
  templateUrl: './smartphone-list.component.html',
  styleUrls: ['./smartphone-list.component.css']
})
export class SmartphoneListComponent implements OnInit {
  @Input() searchTerm: string = '';
  smartphones: Smartphone[] = [];
  selectedPhone: Smartphone | null = null;
  editingPhone: Smartphone | null = null;

  get filteredSmartphones(): Smartphone[] {
    if (!this.searchTerm) return this.smartphones;
    const term = this.searchTerm.toLowerCase();
    return this.smartphones.filter(phone =>
      phone.brand.toLowerCase().includes(term) ||
      phone.model.toLowerCase().includes(term)
    );
  }

  constructor() {}

  ngOnInit(): void {
    this.smartphones = [
      
    ];
  }


  onEdit(phone: Smartphone): void {
    this.editingPhone = { ...phone } as Smartphone;
  }

  onSaveEdit(): void {
    if (this.editingPhone) {
      const index = this.smartphones.findIndex(p => p.id === this.editingPhone!.id);
      if (index !== -1) {
        this.smartphones[index] = { ...this.editingPhone };
        this.selectedPhone = { ...this.editingPhone };
      }
      this.editingPhone = null;
    }
  }

  onCancelEdit(): void {
    this.editingPhone = null;
  }

  onDelete(id: string): void {
    this.smartphones = this.smartphones.filter(phone => phone.id !== id);
    if (this.selectedPhone && this.selectedPhone.id === id) {
      this.selectedPhone = null;
      this.editingPhone = null;
    }
  }

  onImageSelected(event: Event): void {
    if (!event) {
      return;
    }
    const input = (event.target as HTMLInputElement);
    if (input && input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        if (this.editingPhone) {
          this.editingPhone.imageUrl = e.target.result;
        }
      };
      reader.readAsDataURL(file);
    }
  }

  // Returns a valid image src for both base64 and normal URLs
  getImageSrc(imageUrl: string | undefined | null): string {
    if (!imageUrl) return '';
    // If already a data URL or a normal URL (http/https/assets), return as is
    if (imageUrl.startsWith('data:') || imageUrl.startsWith('http') || imageUrl.startsWith('assets/')) {
      return imageUrl;
    }
    // Otherwise, treat as base64 and add prefix
    return 'data:image/png;base64,' + imageUrl;
  }
}
