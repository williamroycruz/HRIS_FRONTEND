import ContentNavigation from "@/components/ContentNavigation.vue"

import ApplicationType from "@/components/rsp/ApplicationType.vue"

import { 
    iconAppType33,
    iconModuleSetting
} from "@/images"

const rsp_settings = [{
    path: 'rsp_settings',
    name: 'RSP Settings',
    module_icon: iconModuleSetting,
    component: ContentNavigation,
    children:[
        {
            path: 'application_type',
            name: 'Application Type',
            module_icon: iconAppType33,
            component: ApplicationType
        }
    ]

}]

export default rsp_settings