import { loadRemoteModule } from '@angular-architects/native-federation';
import { AfterViewInit, Component, ViewChild, ViewContainerRef, EnvironmentInjector, inject, Type } from '@angular/core';
import { setUser, increment as inc } from '@shared/state';
import { RouterModule } from '@angular/router';
import { CardMenu } from '../../components/card-menu/card-menu';

@Component({
    selector: 'app-body',
    standalone: true,
    imports: [RouterModule, CardMenu],
    templateUrl: './body.html',
    styleUrl: './body.scss',
})
export class BodyComponent implements AfterViewInit {
    @ViewChild('bodyHost', { read: ViewContainerRef }) bodyHost!: ViewContainerRef;
    @ViewChild('bodyHost1', { read: ViewContainerRef }) bodyHost1!: ViewContainerRef;

    private readonly env = inject(EnvironmentInjector);
    cardItems = [
        {
            title: 'Gestión de canales',
            description: 'Creá, visualizá y modificá los canales, sus niveles y opciones.',
            icon: 'assets/icons/hub.svg',
            link: '/home',
            active: true,
        },
         {
            title: 'Administración de usuarios',
            description: 'Asigná los canales y PDV a los usuarios.',
            icon: 'assets/icons/profile-user-menu.svg',
            link: '/mfe-user',
            active: false,
        },
          {
            title: 'Gestión de formularios',
            description: 'Creá, visualizá y modificá.',
            icon: 'assets/icons/configuration-countable.svg',
            link: '/mfe1',
            active: false,
        },
          {
            title: 'Edición masiva',
            description: 'Editá los campos parametrizables del formulario de originación.',
            icon: 'assets/icons/edit.svg',
            link: '/mfe-user',
            active: false,
        }
    ];
    async ngAfterViewInit() {
        /*setUser({ id: 'host', name: 'Ñao' });
        inc();

        // Cargar MFE1
        const remoteModule = await loadRemoteModule('mfe1', './HelloComponent');
        const component = remoteModule?.HelloComponent as Type<unknown> | undefined;

        if (!component || !(component as any).ɵcmp) {
            console.error('HelloComponent no encontrado o no es un componente Angular:', Object.keys(remoteModule || {}));
            return;
        }

        this.bodyHost.createComponent(component, { environmentInjector: this.env });

        // Cargar mfe-user solo si existe y expone './Component'
        try {
            const remoteUser = await loadRemoteModule('mfe-user', './UserAdministrationComponent');
            const userCmp = remoteUser?.UserAdministrationComponent as Type<unknown> | undefined; // usar App
            if (userCmp && (userCmp as any).ɵcmp) {
                this.bodyHost1.createComponent(userCmp, { environmentInjector: this.env });
            } else {
                console.warn('mfe-user ./Component no es un componente o no existe:', Object.keys(remoteUser || {}));
            }
        } catch (e) {
            console.warn('mfe-user no disponible:', e);
        }
            */
    }


    onCardClick(card: any) {
       console.log('Card clicked:', card);

    
    }
    
}