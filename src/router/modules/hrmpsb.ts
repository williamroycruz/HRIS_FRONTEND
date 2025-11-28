import ContentNavigation from "@/components/ContentNavigation.vue";
import PanelGrading from "@/components/hrmpsb/PanelGrading.vue";

import {
    icon1,
    iconDB,
    iconHRMPSB
} from '@/images'

const hrmpsb = [{
    path: 'hrmpsb',
    name: 'HRMPSB',
    component: ContentNavigation,
    children:[
        {
            module_id: 141,
            path:'panel_grading',
            name:'Panel Grading',
            module_icon: iconHRMPSB,
            component: PanelGrading
        }
    ]
}]

export default hrmpsb