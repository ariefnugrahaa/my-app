import { RxStateService, Task } from './rx-state.service';
import { firstValueFrom } from 'rxjs';

describe('RxStateService', () => {
    let service: RxStateService;

    beforeEach(() => {
        // Create fresh instance manually to avoid singleton issues
        service = new RxStateService();
    });

    describe('Initial State', () => {
        it('should be created', () => {
            expect(service).toBeTruthy();
        });

        it('should have empty tasks initially', async () => {
            const tasks = await firstValueFrom(service.tasks$);
            expect(tasks).toEqual([]);
        });

        it('should have loading as false initially', async () => {
            const loading = await firstValueFrom(service.loading$);
            expect(loading).toBe(false);
        });

        it('should have zero completed count initially', async () => {
            const count = await firstValueFrom(service.completedCount$);
            expect(count).toBe(0);
        });
    });

    describe('addTask', () => {
        it('should add a new task to the list', async () => {
            service.addTask('Test Task 1');

            const tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(1);
            expect(tasks[0].title).toBe('Test Task 1');
            expect(tasks[0].isCompleted).toBe(false);
        });

        it('should add multiple tasks', async () => {
            service.addTask('Task 1');
            service.addTask('Task 2');
            service.addTask('Task 3');

            const tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(3);
            expect(tasks.map(t => t.title)).toEqual(['Task 1', 'Task 2', 'Task 3']);
        });

        it('should generate unique IDs for each task', async () => {
            service.addTask('Task 1');
            // Small delay to ensure different timestamp
            await new Promise(resolve => setTimeout(resolve, 5));
            service.addTask('Task 2');

            const tasks = await firstValueFrom(service.tasks$);
            expect(tasks[0].id).not.toBe(tasks[1].id);
        });
    });

    describe('toggleTask', () => {
        it('should toggle task completion status to true', async () => {
            service.addTask('Toggle Test');

            let tasks = await firstValueFrom(service.tasks$);
            const taskId = tasks[0].id;

            service.toggleTask(taskId);

            tasks = await firstValueFrom(service.tasks$);
            expect(tasks[0].isCompleted).toBe(true);
        });

        it('should toggle task completion status back to false', async () => {
            service.addTask('Toggle Test');

            let tasks = await firstValueFrom(service.tasks$);
            const taskId = tasks[0].id;

            // Toggle on
            service.toggleTask(taskId);
            // Toggle off
            service.toggleTask(taskId);

            tasks = await firstValueFrom(service.tasks$);
            expect(tasks[0].isCompleted).toBe(false);
        });

        it('should only toggle the specified task', async () => {
            service.addTask('Task 1');
            await new Promise(resolve => setTimeout(resolve, 2));
            service.addTask('Task 2');

            let tasks = await firstValueFrom(service.tasks$);
            const task1Id = tasks[0].id;

            service.toggleTask(task1Id);

            tasks = await firstValueFrom(service.tasks$);
            expect(tasks[0].isCompleted).toBe(true);
            expect(tasks[1].isCompleted).toBe(false);
        });
    });

    describe('removeTask', () => {
        it('should remove a task from the list', async () => {
            service.addTask('Task to Remove');

            let tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(1);

            const taskId = tasks[0].id;
            service.removeTask(taskId);

            tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(0);
        });

        it('should only remove the specified task', async () => {
            service.addTask('Task 1');
            await new Promise(resolve => setTimeout(resolve, 2));
            service.addTask('Task 2');
            await new Promise(resolve => setTimeout(resolve, 2));
            service.addTask('Task 3');

            let tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(3);

            const task2Id = tasks[1].id;

            service.removeTask(task2Id);

            tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(2);
            expect(tasks.map(t => t.title)).toEqual(['Task 1', 'Task 3']);
        });

        it('should not affect other tasks when removing non-existent task', async () => {
            service.addTask('Task 1');

            let tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(1);

            service.removeTask('non-existent-id');

            tasks = await firstValueFrom(service.tasks$);
            expect(tasks.length).toBe(1);
        });
    });

    describe('completedCount$', () => {
        it('should update when tasks are completed', async () => {
            service.addTask('Task 1');
            await new Promise(resolve => setTimeout(resolve, 2));
            service.addTask('Task 2');
            await new Promise(resolve => setTimeout(resolve, 2));
            service.addTask('Task 3');

            let tasks = await firstValueFrom(service.tasks$);

            // Complete first two tasks
            service.toggleTask(tasks[0].id);
            service.toggleTask(tasks[1].id);

            const count = await firstValueFrom(service.completedCount$);
            expect(count).toBe(2);
        });

        it('should decrease when completed tasks are toggled back', async () => {
            service.addTask('Task 1');

            let tasks = await firstValueFrom(service.tasks$);
            const taskId = tasks[0].id;

            service.toggleTask(taskId);
            let count = await firstValueFrom(service.completedCount$);
            expect(count).toBe(1);

            service.toggleTask(taskId);
            count = await firstValueFrom(service.completedCount$);
            expect(count).toBe(0);
        });

        it('should decrease when completed tasks are removed', async () => {
            service.addTask('Task 1');
            await new Promise(resolve => setTimeout(resolve, 2));
            service.addTask('Task 2');

            let tasks = await firstValueFrom(service.tasks$);

            // Complete both tasks
            service.toggleTask(tasks[0].id);
            service.toggleTask(tasks[1].id);

            let count = await firstValueFrom(service.completedCount$);
            expect(count).toBe(2);

            // Remove one completed task
            service.removeTask(tasks[0].id);

            count = await firstValueFrom(service.completedCount$);
            expect(count).toBe(1);
        });
    });
});
