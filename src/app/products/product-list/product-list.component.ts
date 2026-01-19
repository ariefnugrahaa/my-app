import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent {
  // 1. State Management using Signals
  searchQuery = signal('');

  // Mock data
  products = signal<Product[]>([
    { id: 1, name: 'Laptop Gaming', price: 15000000, category: 'Electronics', stock: 5 },
    { id: 2, name: 'Mouse Wireless', price: 250000, category: 'Accessories', stock: 12 },
    { id: 3, name: 'Keyboard Mechanical', price: 850000, category: 'Accessories', stock: 8 },
    { id: 4, name: 'Monitor 24 inch', price: 2000000, category: 'Electronics', stock: 0 },
  ]);

  // 2. Computed Signal (derived state)
  // Automatically updates when searchQuery or products change
  filteredProducts = computed(() => {
    const query = this.searchQuery().toLowerCase();
    return this.products().filter(
      (p) => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query),
    );
  });

  // Computed: Count total available stock of filtered items
  totalStock = computed(() => {
    return this.filteredProducts().reduce((acc, curr) => acc + curr.stock, 0);
  });

  // 3. Regular Methods (Event Handlers)

  // Example: Function to handle search input
  onSearchChange(query: string) {
    this.searchQuery.set(query);
  }

  // Example: Function to add to cart (updates local stock for demo)
  addToCart(product: Product) {
    if (product.stock > 0) {
      this.products.update((currentProducts) =>
        currentProducts.map((p) => (p.id === product.id ? { ...p, stock: p.stock - 1 } : p)),
      );
      console.log(`${product.name} added to cart!`);
    } else {
      alert('Stok habis!');
    }
  }

  // Example: Function to format price (Helper)
  formatPrice(price: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(price);
  }
}
