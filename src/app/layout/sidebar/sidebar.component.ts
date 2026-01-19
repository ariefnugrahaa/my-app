import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

interface MenuItem {
    label: string;
    route: string;
    icon: string;
    roles?: string[]; // If undefined, visible to all
}

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive],
    templateUrl: './sidebar.component.html',
    styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
    private authService = inject(AuthService);
    userRoles: string[] = [];

    menuItems: MenuItem[] = [
        { label: 'Home', route: '/', icon: 'fas fa-home' },
        { label: 'Users', route: '/users', icon: 'fas fa-users', roles: ['ROLE_SUPERADMIN', 'ROLE_ADMIN'] },
        // Add more simulated items for demonstration
        { label: 'Analytics', route: '/analytics', icon: 'fas fa-chart-line', roles: ['admin', 'manager'] },
        { label: 'Settings', route: '/settings', icon: 'fas fa-cog' },
    ];

    filteredMenuItems: MenuItem[] = [];

    ngOnInit(): void {
        const user = this.authService.getUser();
        this.userRoles = user?.roles || [];
        this.filterMenu();
    }

    filterMenu(): void {
        this.filteredMenuItems = this.menuItems.filter(item => {
            if (!item.roles) return true;
            return item.roles.some(role => this.userRoles.includes(role));
        });
    }
}
