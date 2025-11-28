import ContentNavigation from "@/components/ContentNavigation.vue";
import IpcrTargets from "@/components/pm/IpcrTargets.vue";
import IpcrAccomplishmentsReports from "@/components/pm/IpcrAccomplishmentsReports.vue";
import EmployeesforIpcr from "@/components/pm/EmployeesforIpcr.vue";
import IpcrSupervisors from "@/components/pm/IpcrSupervisors.vue";
import InterimsAllowables from "@/components/pm/InterimsAllowables.vue";

import { icon1, PM_LOGO } from '@/images'

const pm = [{
    path: 'pm',
    name: 'PM',
    component: ContentNavigation,
    children:[
        {
            module_id: 156,
            path:'ipcr_targets',
            name: 'IPCR Targets',
            component: IpcrTargets,
            module_icon: PM_LOGO
        },
        {
            module_id: 157,
            path:'ipcr_accomplishments_reports',
            name:'IPCR Accomplishments Reports',
            component: IpcrAccomplishmentsReports,
            module_icon: PM_LOGO
        },
        {
            module_id: 158,
            path:'employees_for_ipcr',
            name:'Employees for IPCR',
            component: EmployeesforIpcr,
            module_icon: PM_LOGO
        },
        {
            module_id: 159,
            path:'ipcr_supervisors',
            name:'IPCR Supervisors',
            component: IpcrSupervisors,
            module_icon:PM_LOGO
        },
        {
            module_id: 160,
            path:'interims_allowables',
            name:'Interims Allowables',
            component: InterimsAllowables,
            module_icon:PM_LOGO
        }
    ]
}]

export default pm