import ContentNavigation from "@/components/ContentNavigation.vue";
import CompetencyTypes from "@/components/lnd/CompetencyTypes.vue";
import IDPEmployees from "@/components/lnd/IDPEmployees.vue";
import Competency from "@/components/lnd/Competency.vue";
import Indicators from "@/components/lnd/Indicators.vue";
import EmployeeCompetency from "@/components/lnd/EmployeeCompetency.vue";
import DepartmentCompetency from "@/components/lnd/DepartmentCompetency.vue";
import DepartmentLDO from "@/components/lnd/DepartmentLDO.vue";
import DepartmentSupervisor from "@/components/lnd/DepartmentSupervisor.vue";
import LDNAExam from "@/components/lnd/LDNAExam.vue";
import LDNAViewing from "@/components/lnd/LDNAViewing.vue";
import IDPViewing from "@/components/lnd/IDPViewing.vue";
import LDNAMasterfile from "@/components/lnd/LDNAMasterfile.vue";
import IDPMasterfile from "@/components/lnd/IDPMasterfile.vue";


import {
    icon1
} from '@/images'

const lnd = [{
    path: 'lnd',
    name: 'LND',
    component: ContentNavigation,
    children:[
        {
            module_id: 30,
            module_icon: icon1,
            path:'competency_types',
            name:'Competency Types',
            component: CompetencyTypes
        },
        {
            module_id: 86,
            module_icon: icon1,
            path:'idp_employees',
            name: 'IDP Employees',
            component: IDPEmployees
        },
        {
            module_id: 31,
            module_icon: icon1,
            path:'competency',
            name:'Competency',
            component:Competency
        },
        {
            module_id: 32,
            module_icon: icon1,
            path:'indicators',
            name:'Indicators',
            component:Indicators
        },
        {
            module_id: 33,
            module_icon: icon1,
            path:'employee_competency',
            name:'Employee Competency',
            component: EmployeeCompetency
        },
        {
            module_id: 34,
            module_icon: icon1,
            path:'department_competency',
            name:'Department Competency',
            component: DepartmentCompetency
        },
        {
            module_id: 78,
            module_icon: icon1,
            path:'department_ldo',
            name:'Department LDO',
            component: DepartmentLDO
        },
        {
            module_id: 85,
            module_icon: icon1,
            path:'department_supervisor',
            name:'Department Supervisor',
            component: DepartmentSupervisor
        },
        {
            module_id: 35,
            module_icon: icon1,
            path:'ldna_exam',
            name:'LDNA Exam',
            component:LDNAExam
        },
        {
            module_id: 36,
            module_icon: icon1,
            path:'ldna_viewing',
            name:'LDNA Viewing',
            component:LDNAViewing
        },
        {
            module_id: 77,
            module_icon: icon1,
            path:'idp_viewing',
            name:'IDP Viewing',
            component:IDPViewing
        },
        {
            module_id: 81,
            module_icon: icon1,
            path:'ldna_masterfile',
            name:'LDNA Masterfile',
            component:LDNAMasterfile
        },
        {
            module_id: 82,
            module_icon: icon1,
            path:'idp_masterfile',
            name:'IDP Masterfile',
            component: IDPMasterfile
        }
    ]
}]

export default lnd