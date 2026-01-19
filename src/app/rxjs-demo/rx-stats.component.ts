import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RxStateService } from '../services/rx-state.service';

@Component({
  selector: 'app-rx-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-purple-50 p-6 rounded-lg shadow-md border border-purple-100">
      <h2 class="text-xl font-bold text-purple-800 mb-4">Component B: Global Stats</h2>
      <p class="text-sm text-gray-600 mb-4">
        Ini adalah component terpisah yang subscribe ke Service yang sama. 
        Perhatikan angka di bawah ini akan berubah otomatis saat Anda mengubah data di Component A.
      </p>
      
      <div class="grid grid-cols-2 gap-4">
        <div class="bg-white p-3 rounded shadow-sm text-center">
          <div class="text-sm text-gray-500">Total Tasks</div>
          <div class="text-2xl font-bold text-purple-600">
            <!-- AsyncPipe otomatis mengambil data terbaru -->
            {{ (tasks$ | async)?.length }}
          </div>
        </div>
        
        <div class="bg-white p-3 rounded shadow-sm text-center">
          <div class="text-sm text-gray-500">Completed</div>
          <div class="text-2xl font-bold text-green-600">
            {{ completedCount$ | async }}
          </div>
        </div>
      </div>
    </div>
  `
})
export class RxStatsComponent {
  private rxStateService = inject(RxStateService);

  // Mengambil data dari 'source of truth' yang sama (RxStateService)
  tasks$ = this.rxStateService.tasks$;
  completedCount$ = this.rxStateService.completedCount$;
}
