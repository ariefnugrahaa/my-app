import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';

export interface Task {
    id: string;
    title: string;
    isCompleted: boolean;
}

export interface AppState {
    tasks: Task[];
    loading: boolean;
}

const initialState: AppState = {
    tasks: [],
    loading: false
};

@Injectable({
    providedIn: 'root'
})
export class RxStateService {
    // 1. BehaviorSubject menyimpan state saat ini (Initial State)
    private _state = new BehaviorSubject<AppState>(initialState);

    // 2. Expose bagian tertentu dari state sebagai Observable
    // Ini menjaga agar Subject tidak dimanipulasi langsung oleh components
    tasks$: Observable<Task[]> = this._state.asObservable().pipe(
        map(state => state.tasks)
    );

    loading$: Observable<boolean> = this._state.asObservable().pipe(
        map(state => state.loading)
    );

    // Contoh Derived State: Menghitung jumlah task yang selesai
    // Nilai ini akan otomatis update jika tasks$ berubah
    completedCount$: Observable<number> = this.tasks$.pipe(
        map(tasks => tasks.filter(t => t.isCompleted).length)
    );

    constructor() { }

    // 3. Method untuk mengubah state
    addTask(title: string) {
        const currentTasks = this._state.value.tasks;
        const newTask: Task = {
            id: Date.now().toString(),
            title,
            isCompleted: false
        };

        // Update state secara immutable (membuat object baru)
        this._state.next({
            ...this._state.value,
            tasks: [...currentTasks, newTask]
        });
    }

    // Method untuk toggle status 'selesai'
    // Logika bisnis manipulasi array dilakukan di service, bukan di component
    toggleTask(taskId: string) {
        const currentTasks = this._state.value.tasks;
        const updatedTasks = currentTasks.map(task =>
            task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
        );

        this._state.next({
            ...this._state.value,
            tasks: updatedTasks
        });
    }

    // Method untuk menghapus task
    removeTask(taskId: string) {
        const currentTasks = this._state.value.tasks;
        const updatedTasks = currentTasks.filter(task => task.id !== taskId);

        this._state.next({
            ...this._state.value,
            tasks: updatedTasks
        });
    }
}
