import ContentNavigation from "@/components/ContentNavigation.vue";
import Modules from "@/components/settings/Modules.vue";
import ModulesAccess from '@/components/settings/ModulesAccess.vue'
import ModulesAccessPt2 from '@/components/settings/ModulesAccessPt2.vue'

import rsp_settings from "@/router/modules/settings/rsp_settings"
import personnel_settings from "@/router/modules/settings/personnel_settings";

import { icon1 } from "@/images";


const settings = [{
    path: 'settings',
    name: 'settings',
    component: ContentNavigation,
    children:[
        {
            module_id: 95,
            path:'modules_access',
            name:'Modules Access',
            module_icon: icon1,
            component: ModulesAccess
        },
        {
            module_id: 160,
            path:'modules_access_pt2',
            name:'Modules Access Pt.2',
            module_icon: icon1,
            component: ModulesAccessPt2
        },
        ...rsp_settings,
        ...personnel_settings
    ]
}]

export default settings