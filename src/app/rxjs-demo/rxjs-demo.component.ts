import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RxStateService } from '../services/rx-state.service';
import { FormsModule } from '@angular/forms';
import { RxStatsComponent } from './rx-stats.component';

@Component({
  selector: 'app-rxjs-demo',
  standalone: true,
  imports: [CommonModule, FormsModule, RxStatsComponent],
  template: `
    <div class="container mx-auto p-4 max-w-4xl">
      <h1 class="text-3xl font-bold mb-6 text-gray-800">RxJS State Management Demo</h1>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Component A: Task Manager -->
        <div class="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h2 class="text-xl font-bold text-blue-800 mb-4">Component A: Task Manager</h2>
            <p class="text-sm text-gray-600 mb-4">
                Disini kita mengubah state (menambah/menghapus task).
            </p>

            <!-- Input Section -->
            <div class="flex gap-2 mb-6">
                <input 
                  type="text" 
                  [(ngModel)]="newTaskTitle" 
                  (keyup.enter)="addTask()"
                  placeholder="Tambah task baru..." 
                  class="flex-1 p-2 border rounded shadow-sm focus:outline-none focus:border-blue-500"
                />
                <button 
                  (click)="addTask()"
                  class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
                >
                  Add
                </button>
            </div>

            <!-- Task List -->
            <div class="space-y-2">
                <div 
                  *ngFor="let task of tasks$ | async"
                  class="flex items-center justify-between p-3 bg-gray-50 border rounded shadow-sm hover:shadow-md transition"
                >
                <div class="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      [checked]="task.isCompleted" 
                      (change)="toggleTask(task.id)"
                      class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span [class.line-through]="task.isCompleted" [class.text-gray-400]="task.isCompleted">
                      {{ task.title }}
                    </span>
                </div>
                
                <button 
                    (click)="removeTask(task.id)"
                    class="text-red-500 hover:text-red-700 p-1"
                >
                    Hapus
                </button>
                </div>
                
                <div *ngIf="(tasks$ | async)?.length === 0" class="text-center text-gray-500 py-4">
                  Belum ada task. Tambahkan satu!
                </div>
            </div>
        </div>

        <!-- Component B: Stats -->
        <div>
            <!-- Menampilkan component stats yang terpisah -->
            <app-rx-stats></app-rx-stats>
            
            <div class="mt-6 bg-yellow-50 p-4 rounded border border-yellow-200 text-sm text-yellow-800">
                <strong>Konsep RxJS:</strong>
                <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li>Data disimpan di <code>BehaviorSubject</code> dalam Service.</li>
                    <li>Semua component subscribe ke observable yang sama.</li>
                    <li>Perubahan di satu tempat otomatis update di tempat lain tanpa refresh.</li>
                </ul>
            </div>
        </div>

      <!-- XSS & Security Demo Section -->
      <div class="mt-8 bg-white p-6 rounded-lg shadow-md border border-red-200">
        <h2 class="text-xl font-bold text-red-800 mb-4">Demo Keamanan: XSS & DomSanitizer</h2>
        <p class="text-gray-600 mb-4">
          Angular secara default melakukan <strong>Sanitization</strong> pada binding untuk mencegah XSS.
          Coba masukkan script berbahaya di bawah ini:
        </p>

        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1">Input Unsafe HTML:</label>
          <input 
            type="text" 
            [(ngModel)]="unsafeInput" 
            class="w-full p-2 border rounded font-mono text-sm bg-gray-50 text-red-600"
          />
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- 1. Interpolation (Aman) -->
          <div class="p-4 bg-gray-50 border rounded">
            <h3 class="font-bold text-sm mb-2 text-green-700">1. Interpolation ({{ '{{ }}' }})</h3>
            <div class="text-sm text-gray-500 mb-2">Render sebagai teks biasa (Encoded). Aman.</div>
            <div class="p-2 bg-white border rounded break-all">
              {{ unsafeInput }}
            </div>
          </div>

          <!-- 2. innerHTML (Sanitized) -->
          <div class="p-4 bg-gray-50 border rounded">
            <h3 class="font-bold text-sm mb-2 text-blue-700">2. [innerHTML] (Auto-Sanitized)</h3>
            <div class="text-sm text-gray-500 mb-2">Render HTML tapi script dihapus oleh Angular. Aman.</div>
            <!-- Angular akan menghapus tag <script> atau event handler berbahaya -->
            <div [innerHTML]="unsafeInput" class="p-2 bg-white border rounded break-all"></div>
          </div>

          <!-- 3. Bypas Security (Dangerous) -->
          <div class="p-4 bg-gray-50 border rounded">
            <h3 class="font-bold text-sm mb-2 text-red-700">3. DomSanitizer (Trust HTML)</h3>
            <div class="text-sm text-gray-500 mb-2">Mengizinkan script berjalan. <span class="font-bold text-red-600">BERBAHAYA!</span></div>
            <!-- Menggunakan pipe atau method untuk bypass security -->
             <div [innerHTML]="getTrustedHtml(unsafeInput)" class="p-2 bg-white border rounded break-all"></div>
          </div>
        </div>
      </div>
      </div>
    </div>
  `
})
export class RxjsDemoComponent {
  private rxStateService = inject(RxStateService);
  private sanitizer = inject(DomSanitizer);

  newTaskTitle = '';

  // Demo Data untuk XSS
  unsafeInput = '<img src=x onerror=alert("XSS_Attack_Executed")>';

  // Mengekspos Observable langsung dari Service ke Template
  tasks$ = this.rxStateService.tasks$;

  addTask() {
    if (!this.newTaskTitle.trim()) return;
    this.rxStateService.addTask(this.newTaskTitle);
    this.newTaskTitle = '';
  }

  toggleTask(id: string) {
    this.rxStateService.toggleTask(id);
  }

  removeTask(id: string) {
    this.rxStateService.removeTask(id);
  }

  // Method untuk mendemonstrasikan bypassing security (Hati-hati: INI BERBAHAYA JIKA INPUT DARI USER)
  getTrustedHtml(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }
}
