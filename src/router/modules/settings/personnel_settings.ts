import ContentNavigation from "@/components/ContentNavigation.vue";

import { 
    iconAppType33,
    iconModuleSetting
} from "@/images"

const personnel_settings = [{
    path: 'personnel_settings',
    name: 'Personnel Settings',
    module_icon: iconModuleSetting,
    component: ContentNavigation,
    children:[
        {
            path: 'positions',
            name: 'Positions',
            module_icon: iconModuleSetting,
        },
        {
            path: 'department',
            name: 'Department',
            module_icon: iconModuleSetting,
        },
        {
            path: 'division',
            name: 'Division',
            module_icon: iconModuleSetting,
        },
        {
            path: 'religion',
            name: 'Religion',
            module_icon: iconModuleSetting,
        }
    ]
}]

export default personnel_settings