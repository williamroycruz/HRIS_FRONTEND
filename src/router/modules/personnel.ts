import ContentNavigation from "@/components/ContentNavigation.vue";
import Holidays from "@/components/personnel/Holidays.vue";
import DutySettings from "@/components/personnel/DutySettings.vue";
import LeaveSettings from "@/components/personnel/LeaveSettings.vue";
import SupDivCApproval from "@/components/personnel/SupDivCApproval.vue";



import { 
    icon1 
} from "@/images";

const personnel = [{
    path: 'personnel',
    name: 'Personnel',
    component: ContentNavigation,
    children:[
        {   
            module_id: 156,
            path: 'holidays',
            name: 'Holiday Calendar',
            module_icon: icon1,
            component: Holidays
        },
        {   
            module_id: 157,
            path: 'duty',
            name: 'Duty Settings',
            module_icon: icon1,
            component: DutySettings
        },
        {   
            module_id: 158,
            path: 'leave_type',
            name: 'Leave Type Settings',
            module_icon: icon1,
            component: LeaveSettings
        },
        {   
            module_id: 159,
            path: 'supervisor_and_division_chief_approval_module',
            name: 'SupDivC Approval Module',
            module_icon: icon1,
            component: SupDivCApproval
        },
    ]
}]


export default personnel