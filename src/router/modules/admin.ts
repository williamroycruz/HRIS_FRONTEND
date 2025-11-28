import ContentNavigation from "@/components/ContentNavigation.vue"

import DashboardManagement from "@/components/admin/DashboardManagement.vue"
import SuccesionManagement from "@/components/rsp/SuccessionManagement.vue"
import Units from "@/components/rsp/Units.vue"
import SubUnits from "@/components/rsp/SubUnits.vue"

import {
    icon1,
    iconDB
} from '@/images'

const admin = [{
    path:'admin',
    name: 'Admin',
    component: ContentNavigation,
    children:[
        {
            module_id: 153,
            path: 'dashboard_management',
            name: 'Dashboard Management',
            module_icon: icon1,
            component: DashboardManagement
        },
        {
            module_id: 146,
            path: 'succession_management',
            name: 'Sucession Management',
            module_icon: icon1,
            component: SuccesionManagement,
        },
        {
            module_id: 147,
            path: 'units',
            name: 'Units',
            module_icon: icon1,
            component: Units,
        },
        {
            module_id: 148,
            path: 'sub_units',
            name: 'Sub Units',
            module_icon: icon1,
            component: SubUnits,
        }
    ]

}]

export default admin