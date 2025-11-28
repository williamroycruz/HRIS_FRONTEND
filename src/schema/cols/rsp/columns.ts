import axios from "@/services/axios";
import {
  REGULARS_API,
  APPOINTMENT_CREATION_API,
  PSIPOP_API,
  DUTY_API,
  LIST_OF_APPOINTED_API,
  POSITION_PROFILE_API,
} from "@/api_config";
import { FilterMatchMode } from "@primevue/core/api";

import { is_LoadingDuty } from "@/components/personnel/DutySettings.vue";
import { is_LoadingLeaveType } from "@/components/personnel/LeaveSettings.vue";
import { compare, filter } from "@primeuix/utils";

/*
|--------------------------------------------------------------------------
| Messaging.vue
|--------------------------------------------------------------------------
*/
export const messaging_templates_cols = [
  {
    field: "title",
    header: "Title",
    filter: {
      type: "text",
    },
  },
  {
    field: "",
    header: "Actions",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-eye",
        label: "View",
        click: (obj: any, event: any) => {
          return {
            viewSelectedTemplate: {
              data: {
                obj: obj,
                event: event,
              },
            },
          };
        },
      },
      {
        type: "button",
        severity: "secondary",
        prependicon: "pi pi-pencil",
        label: "Update",
        click: (obj: any, event: any) => {
          return {
            updateSelectedTemplate: {
              data: {
                obj: obj,
                event: event,
              },
            },
          };
        },
      },
      {
        type: "button",
        prependicon: "pi pi-check-circle",
        label: "Use",
        click: (obj: any) => {
          return { useSelectedTemplate: obj };
        },
      },
      {
        type: "button",
        severity: "danger",
        prependicon: "pi pi-times",
        label: "Delete",
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| CharacterInvestigation.vue
|--------------------------------------------------------------------------
*/
export const ci_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const ci_positions_cols = [
  {
    field: "position",
    header: "Position",
  },
  {
    field: "parenthetical",
    header: "Parenthetical",
  },
  {
    field: "department",
    header: "Department",
  },
  {
    field: "posting_batch",
    header: "Batch",
  },

  {
    field: "number_of_passed_applicants",
    header: "Passed Applicants",
  },
  {
    field: "number_of_applicants",
    header: "Total Number of Applicants",
  },
  {
    field: "",
    header: "",
    actions: [
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-search",
        label: "View",
        click: (obj: any) => {
          return { viewCIApplicants: obj };
        },
      },
    ],
  },
];

export const ci_applicants_cols = [
  {
    field: "full_name",
    header: "Name of Applicant",
  },
  {
    field: "email",
    header: "Email",
  },
  {
    field: "mobno",
    header: "Mobile Number",
  },
  {
    field: "",
    header: "Actions",
    actions: [
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-download",
        label: "View PDS",
        class: "w-full",
        click: (obj: any) => {
          return { viewPDS: obj };
        },
      },
      {
        type: "button",
        prependicon: "pi pi-pencil",
        label: "Encode",
        class: "w-full",
        click: (obj: any) => {
          return { encodeDetails: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| SuccessionManagement.vue
|--------------------------------------------------------------------------
*/

export const employee_management_cols = [
  {
    field: "payrollid",
    header: "Payroll ID Number",
  },
  {
    field: "employee_name",
    header: "Employee Name",
  },
  {
    field: "position",
    header: "Position",
  },
  {
    field: "department",
    header: "Department",
  },
  {
    field: "accesslabel",
    header: "Access",
  },
  {
    field: "accessupdated",
    header: "Date Updated",
  },
  {
    field: "employeeclassification",
    header: "Employee Classification",
    actions: [
      {
        type: "toggle_button",
        model: "employeeclassification",
        onLabel: "Frontline employee",
        onIcon: "pi pi-star-fill",
        offLabel: "Support employee",
        offIcon: "pi pi-star",
        class: "w-full",
        click: (obj: any) => {
          return { toggleEmployeeClassification: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Update Access",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-pencil",
        label: "Update Access",
        class: "w-full",
        click: (obj: any) => {
          return { updateEmployeeAccess: obj };
        },
      },
    ],
  },
];

export const multiple_employees_preview_cols = [
  {
    field: "employee_name",
    header: "Employee name",
  },
  {
    field: "department",
    header: "Department",
  },
];

/*
|--------------------------------------------------------------------------
| Units.vue
|--------------------------------------------------------------------------
*/
export const units_cols = [
  {
    field: "name",
    header: "Unit Name",
  },
  {
    field: "unit_head",
    header: "Unit Head",
  },
  {
    field: "department",
    header: "Department",
  },
  {
    field: "",
    header: "Actions",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-pencil",
        label: "Edit Access",
        click: (obj: any) => {
          return { toggleEdit: obj };
        },
      },
      {
        type: "button",
        severity: "danger",
        prependicon: "pi pi-trash",
        label: "Delete",
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| SubUnits.vue
|--------------------------------------------------------------------------
*/
export const sub_units_cols = [
  {
    field: "name",
    header: "Subunit Name",
  },
  {
    field: "unit_name",
    header: "Unit",
  },
  {
    field: "sub_unit_head",
    header: "Subunit Head",
  },
  {
    field: "department",
    header: "Department",
  },
  {
    field: "",
    header: "Actions",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-pencil",
        label: "Edit Access",
        click: (obj: any) => {
          return { toggleEdit: obj };
        },
      },
      {
        type: "button",
        severity: "danger",
        prependicon: "pi pi-trash",
        label: "Delete",
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| ItemNumbers.vue
|--------------------------------------------------------------------------
*/
export const vacant_item_number_cols = [
  {
    field: "itemnumber",
    header: "Item Number",
  },
];

export const tagged_item_number_cols = [
  {
    field: "itemnumber",
    header: "Item Number",
  },
];

export const allocated_item_number_cols = [
  {
    field: "itemnumber",
    header: "Item Number",
  },
];

/*
|--------------------------------------------------------------------------
| PSIPOP.vue
|--------------------------------------------------------------------------
*/
const getPositionsPsipop = async () => {
  try {
    const positions_response = await axios.post(PSIPOP_API, {
      method: "get_positions",
    });
    return positions_response.data.output;
  } catch (e: any) {
    console.error("getPositionPsipop axios error", e);
  }
};

const getDepartmentsPsipop = async () => {
  try {
    const departments_response = await axios.post(PSIPOP_API, {
      method: "get_departments",
    });
    return departments_response.data.output;
  } catch (e: any) {
    console.error("getDepartmentsPsipop axios error", e);
  }
};

const getParentheticalsPsipop = async () => {
  try {
    const parentheticals_response = await axios.post(PSIPOP_API, {
      method: "get_parentheticals",
    });
    console.log(
      "🚀 ~ getParentheticalsPsipop ~ parentheticals_response.data.output:",
      parentheticals_response.data.output
    );
    return parentheticals_response.data.output;
  } catch (e: any) {
    console.error("getParentheticalsPsipop axios error", e);
  }
};

export const psipopPlantillaItemsCols = async () => {
  const positions = await getPositionsPsipop();
  const parentheticals = await getParentheticalsPsipop();
  const departments = await getDepartmentsPsipop();
  const listOfLevels = [
    { level_id: 1, level_description: "KEY" },
    { level_id: 2, level_description: "TECHNICAL" },
    { level_id: 3, level_description: "SUPPORT TO TECHNICAL" },
    { level_id: 4, level_description: "ADMIN" },
  ];

  return [
    {
      field: "no",
      header: "No.",
      headerClass: "sticky-col-1 !bg-gray-200",
      bodyClass: "sticky-col-1 !bg-gray-100",
      colClass: "sticky-col-1 min-w-[50px] !bg-gray-100",
    },
    {
      field: "item_number",
      header: "Item Number",
      headerClass: "sticky-col-2 !bg-gray-200",
      bodyClass: "sticky-col-2 !bg-gray-100",
      colClass: "sticky-col-2 min-w-[250px] !bg-gray-100",

      actions: [
        {
          type: "input_text",
          model: "item_number",
          class: "text-xs w-full uppercase",
          size: "small",
          change: (obj: any) => {
            obj.edited = true;
          },
        },
      ],
      filter: {
        type: "text",
      },
    },
    {
      field: "",
      header: "CTI 1",
      headerClass: "sticky-col-3 !bg-gray-200",
      bodyClass: "sticky-col-3 !bg-gray-100",
      colClass: "sticky-col-3 min-w-[100px] !bg-gray-100",
      actions: [
        {
          type: "checkbox",
          model: "cti_1",
          change: (obj: any) => {
            obj.edited = true;
          },
        },
      ],
    },
    {
      field: "position",
      header: "Position Title",
      headerClass: "sticky-col-4 !bg-gray-200",
      bodyClass: "sticky-col-4 !bg-gray-100",
      colClass: "sticky-col-4 max-w-[250px] !bg-gray-100",
      actions: [
        {
          type: "select",
          model: "position",
          options: positions,
          optionLabel: "position_title",
          class: "text-xs w-full truncate",
          filter: true,
          change: (obj: any) => {
            obj.edited = true;
            return { changePosition: obj };
          },
        },
      ],
      filter: {
        type: "text",
      },
    },

    {
      field: "parenthetical",
      header: "Parenthetical",
      actions: [
        {
          type: "select",
          model: "parenthetical",
          options: parentheticals,
          optionLabel: "description",
          class: "text-xs w-full truncate max-w-[190px]",
          filter: true,
          change: (obj: any) => {
            obj.edited = true;
            return { changeParenthetical: obj };
          },
        },
      ],
      filter: {
        type: "text",
      },
    },
    {
      field: "filled",
      header: "Filled",
      actions: [
        {
          type: "checkbox",
          model: "filled",
          disabled: (obj: any) => obj.edited === false,
          change: (obj: any) => {
            obj.edited = true;
            return { updateFilledStatus: obj };
          },
        },
      ],
      filter: {
        type: "select",
        options: [
          { value: true, description: "Filled" },
          { value: false, description: "Unfilled" },
        ],
        optionLabel: "description",
        optionValue: "value",
        placeholder: "Select status",
      },
    },
    {
      field: "level_description", //keep `level` as an object for backend saving
      header: "Level",
      actions: [
        {
          type: "select",
          model: "level_description",
          options: listOfLevels,
          optionLabel: "level_description",
          optionValue: "level_description",
          class: "text-xs w-full",
          filter: true,
          change: (obj: any) => {
            obj.edited = true;
          },
        },
      ],
      filter: {
        type: "select",
        options: [
          { level_id: 1, level_description: "KEY" },
          { level_id: 2, level_description: "TECHNICAL" },
          { level_id: 3, level_description: "SUPPORT TO TECHNICAL" },
          { level_id: 4, level_description: "ADMIN" },
        ],
        optionLabel: "level_description",
        optionValue: "level_description",
        placeholder: "Select level",
      },
    },
    {
      field: "work_time",
      header: "FT/PT",
      actions: [
        {
          type: "select",
          model: "work_time",
          class: "w-full",
          options: [
            { value: "FT", description: "FT" },
            { value: "PT", description: "PT" },
          ],
          optionLabel: "value",
          optionValue: "value",
          placeholder: "Select work time",
          change: (obj: any) => {
            obj.edited = true;
          },
        },
      ],
      filter: {
        type: "text",
        class: "min-w-fit",
      },
    },
    {
      field: "salary_grade",
      header: "SG",
      class: "text-center",
      filter: {
        type: "text",
        class: "min-w-fit",
      },
    },
    {
      field: "step",
      header: "Step",
      actions: [
        {
          type: "input_number",
          model: "step",
          class: "text-xs",
          size: "small",
          showButtons: true,
          change: (obj: any) => {
            return { changeSalary: obj };
          },
        },
      ],
      filter: {
        type: "text",
        class: "min-w-fit",
        placeholder: "Search Step",
      },
    },
    {
      field: "salary",
      header: "Salary",
      headerTooltip: "SSL6 tranche2",
      class: "text-center",
      filter: {
        type: "text",
        class: "min-w-fit",
        placeholder: "Search Salary",
      },
    },
    {
      field: "department",
      header: "Department",
      actions: [
        {
          type: "select",
          model: "department",
          options: departments,
          optionLabel: "department_description",
          class: "text-xs w-full truncate max-w-[200px]",
          filter: true,
          change: (obj: any) => {
            obj.edited = true;
            return { changeDepartment: obj };
          },
        },
      ],
      filter: {
        type: "text",
      },
    },
    {
      field: "division",
      header: "Division",
      class: "text-center",
      filter: {
        type: "text",
      },
    },
    {
      field: "payrollid",
      header: "Payroll ID",
      actions: [
        {
          type: "input_text",
          model: "payrollid",
          class: "text-xs w-full",
          size: "small",
          enter: (obj: any) => {
            obj.edited = true;
            return { reassignIncumbent: obj };
          },
        },
      ],
      filter: {
        type: "text",
      },
    },
    {
      field: "full_name",
      header: "Name of Incumbent",
      filter: {
        type: "text",
      },
    },
    {
      field: "lname",
      header: "Last Name",
      filter: {
        type: "text",
      },
    },
    {
      field: "name",
      header: "First Name",
      filter: {
        type: "text",
      },
    },
    {
      field: "mname",
      header: "Middle Name",
      filter: {
        type: "text",
      },
    },
    {
      field: "suffix",
      header: "Suffix",
      filter: {
        type: "text",
      },
    },
    {
      field: "",
      header: "Action",
      headerClass: "sticky-col-right",
      bodyClass: "sticky-col-right",
      colClass: "sticky-col-right min-w-[100px]",
      actions: [
        {
          label: "Save",
          type: "button",
          prependicon: "pi pi-check-circle",
          class: "w-full",
          // Disable until checkbox (or other edits) are made
          disabled: (obj: any) => !obj.edited,
          click: (obj: any) => {
            return { saveChanges: obj };
          },
        },
      ],
    },
  ];
};

/*
|--------------------------------------------------------------------------
| PositionProfile.vue
|--------------------------------------------------------------------------
*/
export const profile_plantilla_items_cols = [
  {
    //sticky-col-1
    field: "psipop_status",
    header: "Status",
    class: "text-center",
    headerClass: "",
    align: "center",
    bodyClass: "",
    colClass: " min-w-[100px]",
    filter: {
      type: "select",
      options: ["-", "Posted", "Submitted"],
      placeholder: "Select Status",
      class: "min-w-[124px] max-w-[124px]",
    },
  },
  {
    //sticky-col-2
    field: "no",
    header: "No.",
    class: "text-center",
    align: "center",
    headerClass: "",
    bodyClass: "",
    colClass: " min-w-[50px]",
  },

  {
    //sticky-col-3
    field: "item_number",
    header: "Item Number",
    headerClass: "",
    bodyClass: "",
    colClass: " min-w-[250px]",
    filter: {
      type: "text",
    },
  },
  {
    //sticky-col-4
    field: "",
    header: "CTI 1",
    headerClass: "",
    bodyClass: "",
    colClass: "min-w-[100px]",
    actions: [
      {
        type: "checkbox",
        model: "cti_1",
        disabled: true,
      },
    ],
  },
  {
    //sticky-col-5
    field: "position",
    header: "Position Title",
    headerClass: "",
    bodyClass: "",
    colClass: " min-w-[200px]",
    filter: {
      type: "text",
    },
  },
  {
    field: "parenthetical",
    header: "Parenthetical",
    filter: {
      type: "text",
    },
  },
  {
    field: "filled",
    header: "Filled",
    actions: [
      {
        type: "checkbox",
        model: "filled",
        disabled: true,
      },
    ],
    filter: {
      type: "select",
      options: [
        { value: true, description: "Filled" },
        { value: false, description: "Unfilled" },
      ],
      optionLabel: "description",
      optionValue: "value",
      placeholder: "Select status",
    },
  },
  {
    field: "level",
    header: "Level",
    class: "text-center",
    filter: {
      type: "select",
      options: [
        { level_id: 1, level_description: "KEY" },
        { level_id: 2, level_description: "TECHNICAL" },
        { level_id: 3, level_description: "SUPPORT TO TECHNICAL" },
        { level_id: 4, level_description: "ADMIN" },
      ],
      optionLabel: "level_description",
      optionValue: "level_description",
      placeholder: "Select level",
    },
  },
  {
    field: "work_time",
    header: "FT/PT",
    class: "text-center",
    filter: {
      type: "select",
      options: [
        { value: "FT", description: "FT" },
        { value: "PT", description: "PT" },
      ],
      optionLabel: "description",
      optionValue: "value",
      placeholder: "FT/PT",
    },
  },
  {
    field: "salary_grade",
    header: "SG",
    class: "text-center",
    filter: {
      type: "text",
      class: "",
      placeholder: "Search Salary Grade",
    },
  },
  {
    field: "step",
    header: "Step",
    class: "text-center",
    filter: {
      type: "text",
      class: "min-w-fit",
      placeholder: "Search Step",
    },
  },
  {
    field: "salary",
    header: "Salary",
    headerTooltip: "SSL6 tranche2",
    class: "text-center",
    filter: {
      type: "text",
      class: "min-w-fit",
      placeholder: "Search Salary",
    },
  },
  {
    field: "department",
    header: "Department",
    filter: {
      type: "text",
    },
  },
  {
    field: "division",
    header: "Division",
    class: "text-center",
    filter: {
      type: "text",
    },
  },
  {
    field: "payrollid",
    header: "Payroll ID",
    class: "text-center",
    filter: {
      type: "text",
    },
  },
  {
    field: "full_name",
    header: "Name of Incumbent",
    filter: {
      type: "text",
    },
  },
  {
    field: "lname",
    header: "Last Name",
    filter: {
      type: "text",
    },
  },
  {
    field: "name",
    header: "First Name",
    filter: {
      type: "text",
    },
  },
  {
    field: "mname",
    header: "Middle Name",
    filter: {
      type: "text",
    },
  },
  {
    field: "suffix",
    header: "Suffix",
    filter: {
      type: "text",
    },
  },
];

export const item_new_descriptions_cols = [
  {
    field: "description",
    subfield: "description",
    header: "Description",
        class: "text-wrap text-sm break-words whitespace-normal w-[150px] ",
  },
  {
    field: "pwt",
    subfield: "pwt",
    header: "Percentage Work Time",
    actions: [
      {
        type: "input_text",
        model: "pwt",
        class: "w-full",
        size: "small",
        enter: (obj: any) => {
          return { updateDescription: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteJobDescription: obj };
        },
      },
    ],
  },
];

export const item_new_competencies_cols = [
  {
    field: "title",
        header: "Competency Title",
        class: "text-wrap text-sm break-words whitespace-normal w-[150px] ",
  },
  {
    field: "standard_level",
    header: "Standard Level",
    actions: [
      {
        type: "input_text",
        model: "standard_level",
        class: "w-full",
        size: "small",
        enter: (obj: any) => {
          return { updateCompetency: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteCompetency: obj };
        },
      },
    ],
  },
];
//@note
export const item_saved_benefits_cols = [
  {
    field: "description",
        header: "Description",
        class: "text-wrap text-sm break-words whitespace-normal w-[150px] ",
  },
  {
    field: "",
    header: "Amount",
    class: "w-full",
    actions: [
      {
        type: "input_text",
        model: "amount",
        class: "w-full",
        size: "small",
        enter: (obj: any) => {
          return { updateBenefit: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteBenefit: obj };
        },
      },
    ],
  },
];

export const item_saved_qualifications_cols = [
  {
    field: "description",
        header: "Description",
        class: "text-wrap text-sm break-words whitespace-normal w-[300px] ",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteQualification: obj };
        },
      },
    ],
  },
];

export const item_saved_descriptions_cols = [
  {
    field: "description",
    subfield: "description",
    header: "Description",
    class: "text-wrap text-sm break-words whitespace-normal max-w-[150px]",
  },
  {
    field: "pwt",
    subfield: "pwt",
    header: "Percentage Work Time",
    actions: [
      {
        type: "input_text",
        model: "pwt",
        class: "w-full",
        size: "small",
        enter: (obj: any) => {
          return { updateDescription: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-user-edit",
        severity: "info",
        click: (obj: any) => {
          return { editJobDescription: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteJobDescription: obj };
        },
      },
    ],
  },
];

export const item_saved_competencies_cols = [
  {
    field: "title",
        header: "Competency Title",
    class: "text-wrap text-sm break-words whitespace-normal w-[150px] ",
  },
  {
    field: "standard_level",
    header: "Standard Level",
    actions: [
      {
        type: "input_text",
        model: "standard_level",
        class: "w-full",
        size: "small",
        enter: (obj: any) => {
          return { updateCompetency: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-user-edit",
        severity: "info",
        click: (obj: any) => {
          return { editCompetencyBehavioral: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteCompetency: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| PositionTemplate.vue
|--------------------------------------------------------------------------
*/
export const position_template_columns = [
  {
    field: "position",
    header: "Position Name",
  },
  {
    field: "description",
    header: "Parenthetical",
  },
  {
    field: "department",
    header: "Department",
  },
  {
    field: "",
    header: "Edit Template",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-user-edit",
        severity: "info",
        click: (obj: any) => {
          return { editTemplate: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Delete Template",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteTemplate: obj };
        },
      },
    ],
  },
];
/*
|--------------------------------------------------------------------------
| ListOfPackages.vue
|--------------------------------------------------------------------------
*/
export const list_of_packages_cols = [
  {
    field: "",
    header: "Description",
    actions: [
      {
        type: "input_text",
        class: "text-sm w-full",
        model: "description",
      },
    ],
  },
  {
    field: "",
    header: "Action",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-save",
        click: (obj: any) => {
          return { updatePackage: obj };
        },
      },
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deletePackage: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| ListOfQualifications.vue
|--------------------------------------------------------------------------
*/

export const list_of_qualifications_cols = [
  {
    field: "",
    header: "Description",
    actions: [
      {
        type: "input_text",
        class: "text-sm w-full",
        model: "description",
      },
    ],
  },
  {
    field: "",
    header: "Action",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-save",
        click: (obj: any) => {
          return { updateQualification: obj };
        },
      },
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteQualification: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| ListOfJobDescriptions.vue
|--------------------------------------------------------------------------
*/

export const list_of_job_descriptions_cols = [
  {
    field: "",
    header: "Description",
    actions: [
      {
        type: "input_text",
        model: "description",
        class: "text-sm w-full",
      },
    ],
  },
  {
    field: "",
    header: "Action",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-save",
        click: (obj: any) => {
          return { updateJobDescription: obj };
        },
      },
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteJobDescription: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| JobPostingPlantilla.vue
|--------------------------------------------------------------------------
*/
export const job_posting_plantilla_cols = [
  {
    field: "position",
    header: "Position Title",
  },
  {
    field: "parenthetical",
    header: "Parenthetical Title",
  },
  {
    field: "department",
    header: "Department",
  },
  {
    field: "vacancies",
    header: "Number of Vacancies",
    align: "center",
  },
  {
    field: "",
    header: "Job Description",
    actions: [
      {
        type: "button",
        label: "Edit",
        prependicon: "pi pi-pencil",
        class: "w-full",
        severity: "info",
        click: (obj: any) => {
          return { editJobDescription: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Examination Details",
    actions: [
      {
        type: "button",
        label: "Edit",
        class: "w-full",
        prependicon: "pi pi-pencil",
        severity: "info",
        click: (obj: any) => {
          return { editExaminationDetails: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Required Files",
    actions: [
      {
        type: "button",
        tooltip: "Set Files required to submit",
        prependicon: "pi pi-pencil",
        class: "w-full",
        severity: "info",
        click: (obj: any) => {
          return { editRequiredFiles: obj };
        },
      },
    ],
  },
  // {
  //   field: "",
  //   header: "Action",
  //   actions: [
  //     {
  //       type: "button",
  //       prependicon: "pi pi-chevron-circle-left",
  //       severity: "danger",
  //       class: "w-full",

  //       tooltip: "Select Items to Unsubmit",
  //       click: (obj: any) => {
  //         return { selectItemsToUnsubmit: obj };
  //       },
  //     },
  //   ],
  // },
];

export const plantilla_posting_requirement_types = [
  {
    field: "description",
    header: "Description",
  },
];

export const plantilla_for_unsubmitting_itemnumbers = [
  {
    field: "item_number",
    header: "Item Number",
  },
];

export const plantilla_for_posting_itemnumbers = [
  {
    field: "item_number",
    header: "Item Number",
  },
];

export const job_posting_plantilla_job_descriptions = [
  {
    field: "description",
    header: "Description",
  },
  {
    field: "",
    header: "Percentage Working Time",
    actions: [
      {
        type: "input_number",
        model: "pwt",
        class: "w-full !text-sm",
        size: "small",
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteOriginalJobDescription: obj };
        },
      },
    ],
  },
];

export const job_posting_plantilla_modified_job_descriptions = [
  {
    field: "description",
    header: "Description",
  },
  {
    field: "",
    header: "Percentage Working Time",
    actions: [
      {
        type: "input_number",
        model: "pwt",
        class: "w-full !text-sm",
        size: "small",
      },
    ],
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-times",
        severity: "danger",
        click: (obj: any) => {
          return { deleteModifiedJobDescription: obj };
        },
      },
    ],
  },
];

// export const submitted_positions_descriptions_cols = [
//   {
//     field: "description",
//     header: "Job Description",
//     class: "!items-start !justify-start",
//     actions: [
//       {
//         type: "button",
//         text: true,
//         label: (obj: any) => {
//           return obj.description;
//         },
//         click: (obj: any) => {
//           return { toggleCompetencyJobDescription: obj };
//         },
//       },
//     ],
//   },
//   {
//     field: "pwt",
//     header: "Percentage Working Time",
//   },
// ];

// export const submitted_positions_descriptions_competencies_cols = [
//   {
//     field: "competency_type",
//     header: "Competency Type",
//   },
//   {
//     field: "",
//     header: "Competency",
//     class: "!items-start !justify-start",
//     actions: [
//       {
//         type: "button",
//         text: true,
//         label: (obj: any) => {
//           return obj.title;
//         },
//         click: (obj: any) => {
//           return { toggleJobDescriptionCompetencyBehavioralIndicator: obj };
//         },
//       },
//     ],
//   },
//   {
//     field: "standardlevel",
//     header: "Standard Level",
//   },
//   {
//     field: "",
//     header: "Actions",
//     actions: [
//       {
//         type: "button",
//         severity: "danger",
//         prependicon: "pi pi-times",
//         text: true,
//         label: "Remove",
//       },
//     ],
//   },
// ];

// export const submitted_positions_descriptions_competencies_bi_cols = [
//   {
//     field: "description",
//     header: "Behavioral Indicator",
//   },
//   {
//     field: "",
//     header: "Action",
//     actions: [
//       {
//         type: "button",
//         severity: "danger",
//         label: "Remove",
//         prependicon: "pi pi-times",
//       },
//     ],
//   },
// ];

// //No longer using?
// export const submitted_positions_competencies_cols = [
//   {
//     field: "",
//     header: "Competency Type",
//   },
//   {
//     field: "",
//     header: "Competency",
//   },
//   {
//     field: "",
//     header: "Standard Level",
//   },
//   {
//     field: "",
//     header: "Actions",
//     actions: [
//       {
//         type: "button",
//         label: "Tag Behavioral Indicators",
//       },
//       {
//         type: "button",
//         severity: "danger",
//         label: "Remove",
//       },
//     ],
//   },
// ];

export const plantilla_examination_configuration = [
  {
    field: "type",
    header: "",
  },
  {
    field: "",
    header: "Exam Type",
    class: "w-full",
    actions: [
      {
        type: "select",
        class: "w-full text-sm",
        model: "exam_type",
        condition: (obj: any) => {
          return obj.type == "Technical Exam" ? false : true;
        },
        options: [
          { name: "Professional" },
          { name: "Skilled" },
          { name: "TOGRA" },
          { name: "Credentials" },
        ],
        optionLabel: "name",
        optionValue: "name",
      },
    ],
  },
  {
    field: "percentage",
    header: "Percentage",
    class: "w-full",
    actions: [
      {
        type: "input_number",
        class: "w-full",
        model: "percentage",
        max: 100,
      },
    ],
  },
  {
    field: "number_of_items",
    header: "Number of Items",
    actions: [
      {
        type: "input_number",
        class: "w-full text-xs",
        model: "number_of_items",
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| Credentials.vue
|--------------------------------------------------------------------------
*/

export const credential_applicants = [
  {
    field: "",
  },
];

/*
|--------------------------------------------------------------------------
| Regulars.vue
|--------------------------------------------------------------------------
*/
const getListOfPositions_Regulars = async () => {
  try {
    const positions_response = await axios.post(REGULARS_API, {
      method: "getListOfPositions",
    });
    return positions_response.data.output;
  } catch (e: any) {
    console.error("getListOfPositions_Regulars axios error", e);
  }
};

const getListOfDepartments_Regulars = async () => {
  try {
    const departments_response = await axios.post(REGULARS_API, {
      method: "getListOfDepartments",
    });
    return departments_response.data.output;
  } catch (e: any) {
    console.error("getListOfDepartments_Regulars axios error", e);
  }
};

export const getRegularApplicantsColumns = async () => {
  const positions = await getListOfPositions_Regulars();
  const departments = await getListOfDepartments_Regulars();

  return [
    {
      field: "",
      header: "",
      actions: [
        {
          type: "profile",
          model: "profile",
          h_w: "50",
        },
      ],
    },
    {
      field: "applicant",
      header: "Applicant",
      class: "whitespace-nowrap min-w-fit",
      filter: {
        type: "text",
      },
      actions: [
        {
          type: "button",
          label: (obj: any) => obj.applicant,
          text: true,
          disabled: (obj: any) => obj.application_history.length === 0,
          click: (obj: any) => ({ viewApplicationHistory: obj }),
        },
      ],
    },
    {
      field: "complete_position",
      header: "Position Applied",
      filter: {
        type: "text",
      },
    },
    {
      field: "department",
      header: "Department",
      filter: {
        type: "select",
        class: "w-full",
        options: departments, // Use the awaited result
        optionLabel: "department",
        optionValue: "department",
        filterable: true,
      },
    },
    {
      field: "date_applied",
      header: "Date Applied",
    },
    {
      field: "attachments",
      header: "Attachments",
      actions: [
        {
          type: "button",
          class: "whitespace-nowrap",
          prependicon: "pi pi-search",
          label: "View Attachments",
          disabled: (obj: any) => obj.application_status < 1,
          click: (obj: any) => ({ viewAttachments: obj }),
        },
      ],
    },
    {
      field: "",
      header: "Actions",
      actions: [
        {
          type: "button",
          class: "flex justify-start w-full whitespace-nowrap min-w-fit",
          prependicon: "pi pi-file",
          label: "Document Scorecard",
          disabled: (obj: any) => obj.application_status < 1,
          click: (obj: any) => ({ toggleDocumentScorecard: obj }),
        },
        {
          type: "button",
          class: "flex justify-start w-full whitespace-nowrap min-w-fit",
          prependicon: "pi pi-file",
          label: "View files for compliance",
          disabled: (obj: any) => obj.application_status < 2,
          click: (obj: any) => ({ viewAttachments: obj }),
        },
        {
          type: "button",
          class: "flex justify-start w-full whitespace-nowrap min-w-fit",
          prependicon: "pi pi-file",
          label: "Encode exam results",
          disabled: (obj: any) => obj.application_status < 3,
          click: (obj: any) => ({ encodeExamResults: obj }),
        },
        {
          type: "button",
          class: "flex justify-start w-full whitespace-nowrap min-w-fit",
          prependicon: "pi pi-file",
          label: "Encode character investigation",
          disabled: (obj: any) => obj.application_status < 3,
          click: (obj: any) => ({ encodeCharacterInvestigation: obj }),
        },
        // {
        //     type: 'button',
        //     class: 'flex justify-start w-full whitespace-nowrap min-w-fit',
        //     prependicon: 'pi pi-file',
        //     label: 'Set applicant panel interview',
        //     disabled: (obj: any) => obj.application_status < 4
        // }
      ],
    },
    {
      field: "",
      header: "Application Status",
      actions: [
        {
          type: "select",
          class: "text-sm min-w-[230px]",
          model: "application_status",
          options: [
            {
              application_status: 0,
              description: "Initial Application Phase",
              disabled: false,
            },
            {
              application_status: 1,
              description: "For Screening",
              disabled: false,
            },
            {
              application_status: 2,
              description: "For Compliance",
              disabled: false,
            },
            { application_status: 3, description: "For Exam", disabled: false },
            {
              application_status: 4,
              description: "For Interview",
              disabled: false,
            },
          ],
          optionLabel: "description",
          optionValue: "application_status",
          placeholder: "Set application phase",
          change: (obj: any) => ({ toggleApplicationStatus: obj }),
        },
      ],
    },
  ];
};

// export const regular_applicants = [
//     {
//         field: 'applicant',
//         header: 'Applicant',
//         class:'whitespace-nowrap min-w-fit',
//         filter:{
//             type:'text'
//         },
//         actions:[
//             {
//                 type:'button',
//                 label:(obj:any) => { return obj.applicant },
//                 text:true,
//                 disabled:(obj:any) => { return obj.application_history.length == 0 ? true : false  },
//                 click:(obj: any) => { return {'viewApplicationHistory': obj} }
//             }
//         ]
//     },
//     {
//         field: 'position', //parenthetical not shown?
//         header: 'Position Applied',
//         filter:{
//             type:'select',
//             options: await getListOfPositions_Regulars(),
//             optionLabel:'position',
//             optionValue:'position'
//         }
//     },
//     {
//         field: 'department',
//         header: 'Department',
//         filter:{
//             type:'select',
//             options: await getListOfDepartments_Regulars(),
//             optionLabel:'department',
//             optionValue:'department'
//         }
//     },
//     {
//         field: 'date_applied',
//         header: 'Date Applied',
//     },
//     {
//         field: 'application_deadline',
//         header: 'Application Deadline',
//     },
//     {
//         field: 'attachments',
//         header: 'Attachments',
//         actions:[
//             {
//                 type:'button',
//                 class:'whitespace-nowrap',
//                 prependicon: 'pi pi-search',
//                 label: 'View Attachments',
//                 disabled:(obj: any)=>{ return obj.application_status < 1  ? true: false},
//                 click:(obj: any)=>{ return { 'viewAttachments': obj } }
//             }
//         ]
//     },
//     {
//         field: '',
//         header: 'Actions',
//         actions:[
//             {
//                 type:'button',
//                 class:'flex justify-start w-full whitespace-nowrap min-w-fit',
//                 prependicon: 'pi pi-file',
//                 label: 'Document Scorecard',
//                 disabled:(obj: any)=>{ return obj.application_status < 1  ? true: false},
//                 click:(obj: any)=>{ return { 'toggleDocumentScorecard': obj } }

//             },
//             {
//                 type:'button',
//                 class:'flex justify-start w-full whitespace-nowrap min-w-fit',
//                 prependicon: 'pi pi-file',
//                 label: 'View files for compliance',
//                 disabled:(obj: any)=>{ return obj.application_status < 2  ? true: false},
//                 click:(obj:any)=>{ return { 'viewAttachments': obj } }

//             },
//             {
//                 type:'button',
//                 class:'flex justify-start w-full whitespace-nowrap min-w-fit',
//                 prependicon: 'pi pi-file',
//                 label: 'Encode exam results',
//                 disabled:(obj: any)=>{ return obj.application_status < 3  ? true: false},
//                 click:(obj:any)=>{ return { 'encodeExamResults': obj } }

//             },
//             {
//                 type:'button',
//                 class:'flex justify-start w-full whitespace-nowrap min-w-fit',
//                 prependicon: 'pi pi-file',
//                 label: 'Encode character investigation',
//                 disabled:(obj: any)=>{ return obj.application_status < 3  ? true: false},
//                 click:(obj:any)=>{ return { 'encodeCharacterInvestigation': obj  } }

//             },
//             {
//                 type:'button',
//                 class:'flex justify-start w-full whitespace-nowrap min-w-fit',
//                 prependicon: 'pi pi-file',
//                 label: 'Set applicant panel interview',
//                 disabled:(obj: any)=>{ return obj.application_status < 4  ? true: false},

//             }
//         ]
//     },
//     {
//         field: '',
//         header: 'Application Status',
//         actions:[
//             {
//                 type:'select',
//                 class:'text-sm min-w-[230px]',
//                 model:'application_status',
//                 options:[
//                     {application_status: 0, description: 'Initial Application Phase', disabled: false},
//                     {application_status: 1, description: 'For Screening', disabled: false},
//                     {application_status: 2, description: 'For Compliance', disabled: false},
//                     {application_status: 3, description: 'For Exam', disabled: false},
//                     {application_status: 4, description: 'For Interview', disabled: false},
//                 ],
//                 optionLabel:'description',
//                 optionValue:'application_status',
//                 placeholder:'Set application phase',
//                 change:(obj: any)=> { return {'toggleApplicationStatus': obj} }
//             }
//         ]
//     }
// ]

/*
|--------------------------------------------------------------------------
| ExaminationVenue.vue
|--------------------------------------------------------------------------
*/
export const exam_venue_cols = [
  {
    field: "description",
    header: "Venue Description",
  },
  {
    field: "venue_status",
    header: "Status",
  },
  {
    field: "",
    header: "Actions",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "toggle_switch",
        model: "status",
        change: (obj: any) => {
          return { toggleVenueStatus: obj };
        },
      },
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-pencil",
        label: "Edit",
        click: (obj: any) => {
          return { toggleEditVenue: obj };
        },
      },
      {
        type: "button",
        severity: "danger",
        prependicon: "pi pi-times",
        label: "Remove",
        click: (obj: any) => {
          return { removeVenue: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| ExaminationSchedule.vue
|--------------------------------------------------------------------------
*/
export const exam_schedule_cols = [
  {
    field: "description",
    header: "Exam Description",
  },
  {
    field: "publication",
    header: "Availability",
  },
  {
    field: "venue",
    header: "Venue",
  },
  {
    field: "examdatetime",
    header: "Exam Date",
  },
  {
    field: "examtime_val",
    header: "Exam Time",
  },
  {
    field: "confirmed",
    header: "Confirmed",
  },
  {
    field: "",
    header: "Actions",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-pencil",
        label: "Edit",
        click: (obj: any) => {
          return { editExaminationSchedule: obj };
        },
      },
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-clipboard",
        label: "Print Attendance",
        click: (obj: any) => {
          return { printExaminationScheduleAttendance: obj };
        },
      },
      {
        type: "button",
        severity: "danger",
        prependicon: "pi pi-times",
        label: "Remove",
        click: (obj: any) => {
          return { removeSchedule: obj };
        },
      },
    ],
  },
];

export const applicants_attendance_cols = [
  {
    field: "applicant_number",
    header: "Application No.",
  },
  {
    field: "fullname",
    header: "Name",
  },
  {
    field: "position_applied",
    header: "Position Applied",
  },
  {
    field: "contact_number",
    header: "Contact Number",
  },
];

/*
|--------------------------------------------------------------------------
| ExaminationResults.vue
|--------------------------------------------------------------------------
*/
export const exam_results_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const exam_results_positions_cols = [
  {
    field: "type",
    header: "Type of Exam",
  },
  {
    field: "position_applied",
    header: "Position",
  },
  {
    field: "posting_batch",
    header: "Batch",
  },
  {
    field: "number_of_applicants",
    header: "Number of Applicants",
  },
  {
    field: "status",
    header: "Status",
  },
  {
    field: "",
    header: "Actions",
    actions: [
      {
        type: "button",
        class: "w-full",
        prependicon: "pi pi-search",
        label: "View",
        click: (obj: any) => {
          return { viewApplicants: obj };
        },
      },
    ],
  },
];

export const exam_results_applicants_cols = [
  {
    field: "examdatetime",
    header: "Exam Date",
  },
  {
    field: "applicant_number",
    header: "Applicant Number",
  },
  {
    field: "details",
    subfield: "full_name",
    header: "Name",
  },
  {
    field: "details",
    subfield: "email",
    header: "Email",
  },
  {
    field: "details",
    subfield: "mobno",
    header: "Contact Number",
  },
  {
    field: "ga_score",
    header: "GA Score",
  },
  {
    field: "te_score",
    header: "Technical Score",
  },

  {
    field: "transmuted_score",
    header: "Transmuted Score",
  },
  {
    field: "exam_result",
    header: "Result",
  },
  {
    field: "total_score",
    header: "Total Score",
  },
  {
    field: "",
    header: "Actions",
    class: "text-center !flex-row gap-2",
    actions: [
      {
        type: "button",
        prependicon: "pi pi-pencil",
        label: "Encode",
        click: (obj: any) => {
          return { encodeResults: obj };
        },
      },

      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-send",
        label: "Inform",
        disabled: (obj: any) => {
          console.log("Inform", obj);
          if (
            obj.score_posted == 0 &&
            obj.ga_score != null &&
            obj.te_score != null
          ) {
            return false;
          }
          return true;
        },
        click: (obj: any) => {
          return { informApplicant: obj };
        },
      },
      // {
      //     type: 'tag',
      //     name: 'Applicant has been informed.',
      //     condition: (obj)=>{
      //         if(obj.score_posted == 1){
      //             return true
      //         }else{
      //             return false
      //         }
      //     }
      // }
    ],
  },
];

export const exam_results_exam_details = [
  {
    field: "ga_type",
    header: "General Aptitude Type:",
  },
  {
    field: "ga_percentage",
    header: "General Aptitude Percentage",
  },
  {
    field: "ga_items",
    header: "General Aptitude No. of Items",
  },
  {
    field: "te_percentage",
    header: "Technical Exam Percentage",
  },
  {
    field: "te_items",
    header: "Technical Exam No. of Items",
  },
];

export const exam_results_transmutation_applicants = [
  {
    field: "name",
    header: "Applicant name",
  },
  {
    field: "total_score",
    header: "Old Total Score",
  },
  {
    field: "transmuted_score",
    header: "Transmuted Score",
  },
];
/*
|--------------------------------------------------------------------------
| TalentPoolForScreening
|--------------------------------------------------------------------------
*/ //@note
export const talent_pool_for_screening = [
  {
    field: "applicant",
        header: "Applicant name",
                    class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",
            filter: {
            type:"text",

        }
  },
  {
    field: "email",
      header: "Email",
      class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",
      filter: {
            type:"text",

        }
  },
  {
    field: "mobile",
      header: "Mobile Number",
      class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",
      filter: {
            type:"text",

        }
  },
  {
    field: "eligibility",
      header: "Eligibility",
      class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",
      filter: {
            type:"text",

        }
  },
  {
    field: "desiredPosition",
      header: "Desired Position",
      class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",
      filter: {
            type:"text",

        }
  },
  {
    field: "",
      header: "Attachments",
      class: "text-wrap text-sm break-words whitespace-normal w-[200px] ",
      actions: [
      {
        type: "button",
        prependicon: "pi pi-eye",
        severity: "info",
        label: "VIEW ATTACHMENTS",
        click: (obj: any) => {
          return { openModal: obj };
        },
      },
    ],
  },
  {
    field: "statusLabel",
      header: "Status",
      class: "text-wrap text-sm break-words whitespace-normal w-[150px] ",
      filter: {
    type: "select",
          options: [
            { value: "", description: 'Clear' },
            { value: 'Active' , description: 'Active' },
              { value: 'Inactive', description: 'Inactive' },
          ],
            optionLabel: 'description',
            optionValue: 'value',
            class: "text-wrap text-sm break-words whitespace-normal w-[150px] ",

  },
      },
  {
    field: "registrationDate",
      header: "Registration Date",
                    class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",  },
//   {
//     field: "screeningLabel",
//     header: "Screening Remarks",
//     class: "text-wrap text-sm break-words whitespace-normal w-[100px] ",
//   },
];
/*
|--------------------------------------------------------------------------
| TalentPoolPipeline
|--------------------------------------------------------------------------
*/
export const talent_pool_pipeline = [
    {
        field: "applicant",
        header: "Applicant name",
        filter: {
            type:"text",

        }
  },
  {
    field: "email",
      header: "Email",
              filter: {
            type:"text",

        }
  },
  {
    field: "mobile",
      header: "Mobile Number",
              filter: {
            type:"text",

        }
  },
  {
    field: "eligibility",
      header: "Eligibility",
              filter: {
            type:"text",

        },
    class: "text-wrap text-sm break-words whitespace-normal max-w-[200px]",
  },
  {
    field: "desiredPosition",
      header: "Desired Position",
              filter: {
            type:"text",

        }
  },
  {
    field: "screenedPosition",
      header: "Screened Position",
              filter: {
            type:"text",

        },
    class: "text-wrap text-sm break-words whitespace-normal max-w-[200px]",
  },
  {
    field: "screenedDepartment",
      header: "Screened Department",
              filter: {
            type:"text",

        },
    class: "text-wrap text-sm break-words whitespace-normal max-w-[200px]",
  },
  {
    field: "notes",
      header: "Screening Notes",
              filter: {
            type:"text",

        },
    class: "text-wrap text-sm break-words whitespace-normal max-w-[100px]",
  },
  {
    field: "statusLabel",
      header: "Status",
              filter: {
            type:"text",

        },
  },
  {
    field: "registrationDate",
    header: "Registration Date",
  },
  {
    field: "screeningLabel",
      header: "Screening Remarks",
              filter: {
            type:"text",

        },
  },
];
/*
|--------------------------------------------------------------------------
| ExaminationReport.vue
|--------------------------------------------------------------------------
*/
export const exam_report_cols = [
  {
    field: "position",
    header: "Position",
  },
  {
    field: "vacant",
    header: "Vacant",
    align: "center",
  },
  {
    field: "applicants",
    header: "Number of Applicants",
    align: "center",
  },
  {
    field: "no_show",
    header: "No Show",
    align: "center",
  },
  {
    field: "failed",
    header: "Failed",
    align: "center",
  },
  {
    field: "passed",
    header: "Passed",
    align: "center",
  },
  {
    field: "remarks",
    header: "Remarks",
    align: "center",
  },
];

/*
|--------------------------------------------------------------------------
| InterviewVenue.vue
|--------------------------------------------------------------------------
*/
export const interview_venue_cols = [
  {
    field: "description",
    header: "Venue Description",
  },
  {
    field: "venue_status",
    header: "Status",
  },
  {
    field: "",
    header: "Actions",
    class: "!flex-row gap-2",
    actions: [
      {
        type: "toggle_switch",
        model: "status",
        change: (obj: any) => {
          return { toggleVenueStatus: obj };
        },
      },
      {
        type: "button",
        severity: "info",
        prependicon: "pi pi-pencil",
        label: "Edit",
        click: (obj: any) => {
          return { toggleEditVenue: obj };
        },
      },
      {
        type: "button",
        severity: "danger",
        prependicon: "pi pi-times",
        label: "Remove",
        click: (obj: any) => {
          return { removeVenue: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| InterviewSchedule.vue
|--------------------------------------------------------------------------
*/
export const interview_schedule_cols = [
  {
    field: "scheddescription",
    header: "Interview Schedule",
  },
  {
    field: "scheddatetime",
    header: "Date Time",
    dateFormat: "MM d, yy h:m",
  },
  {
    field: "confirmdate",
    header: "Confirmation Date",
    dateFormat: "MM d, yy",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "Update",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-save",
        click: (obj: any) => {
          return { toggleUpdateInterviewSchedule: obj };
        },
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| ScheduleApplicant.vue
|--------------------------------------------------------------------------
*/
export const schedule_applicant_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const schedule_applicant_applicants_cols = [
  {
    field: "applicant_nature",
    subfield: "description",
    header: "Nature of Appointment",
  },
  {
    field: "full_name",
    header: "Applicant name",
  },
  {
    field: "doc_scorecard_percentage",
    header: "Document Scorecard",
    align: "center",
    class: "text-center",
  },
  {
    field: "ipcr_ratings_total",
    header: "IPCR Ratings",
    align: "center",
    class: "text-center",
  },
  {
    field: "exam_result_percentage",
    header: "Examination Result",
    align: "center",
    class: "text-center",
  },
  {
    field: "ci_percentage",
    header: "Character Investigation",
    align: "center",
    class: "text-center",
  },
  {
    field: "interview_datetime",
    header: "Date Time",
    dateFormat: "MM d, yy h:m",
  },
  {
    field: "interview_venue",
    header: "Venue",
  },
  {
    field: "interview_confirmdate",
    header: "Confirmation Date",
    dateFormat: "MM d, yy",
  },
];

export const psb_interview_schedules_applicants_cols = [
  {
    field: "scheddescription",
    header: "Schedule Description",
  },
  {
    field: "scheddatetime",
    header: "Date Time",
    dateFormat: "MM d, yy h:m",
  },
  {
    field: "confirmdate",
    header: "Confirmation Date",
    dateFormat: "MM d, yy",
  },
  {
    field: "description",
    header: "Venue",
  },
];

// export const schedule_applicant_positions_cols = [
//     {
//         field:'position',
//         header:'Position Applied'
//     },
//     {
//         field:'description',
//         header:'Parenthetical'
//     },
//     {
//         field:'department',
//         header:'Department'
//     },
//     {
//         field:'batch',
//         header:'Batch'
//     },
//     {
//         field:'vacant',
//         header:'Vacant'
//     },
//     {
//         field:'start',
//         header:'Start Date'
//     },
//     {
//         field:'end',
//         header:'End Date'
//     },
//     {
//         field:'',
//         header:'Actions',
//         actions:[
//             {
//                 type: 'button',
//                 class:'w-full',
//                 prependicon:'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{return { 'viewApplicants': obj }}
//             }
//         ]
//     }
// ]

// export const schedule_applicant_applicants_cols = [
//     {
//         field:'nature_of_appointment_desc',
//         header:'Nature of Appointment'
//     },
//     {
//         field: 'name',
//         header: 'Name'
//     },
//     {
//         field: 'docscorecard_percentage',
//         header: 'Document Scorecard'
//     },
//     {
//         field: 'ipcr_total',
//         header: 'IPCR Rating'
//     },
//     {
//         field: 'exam_percentage',
//         header: 'Exam Result'
//     },
//     {
//         field: 'ci_total_percent',
//         header: 'Character Investigation'
//     },
//     {
//         field: 'scheddescription',
//         header: 'Schedule'
//     },
//     {
//         field: 'date',
//         header: 'Date'
//     },
//     {
//         field: 'time',
//         header: 'Time'
//     },
//     {
//         field: 'venue',
//         header: 'Venue'
//     },
//     {
//         field: 'deadline',
//         header: 'Confirmation Date'
//     },
// ];

// export const retrieve_psb_schedules_for_applicant_cols = [
//     {
//         field:'scheddescription',
//         header: 'Schedule Description'
//     },
//     {
//         field: 'date',
//         header: 'Date'
//     },
//     {
//         field: 'time',
//         header: 'Time'
//     },
//     {
//         field: 'venue',
//         header: 'Venue'
//     }
// ]

// export const selected_applicants_preview_cols = [
//     {
//         field:'name',
//         header: 'Name'
//     }
// ]

/*
|--------------------------------------------------------------------------
| ScheduleHRMPSB.vue
|--------------------------------------------------------------------------
*/
export const schedule_hrmpsb_posting_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const schedule_hrmpsb_applicants_cols = [
  {
    field: "applicant_nature",
    subfield: "description",
    header: "Nature of Appointment",
  },
  {
    field: "full_name",
    header: "Applicant name",
  },
  {
    field: "doc_scorecard_percentage",
    header: "Document Scorecard",
    align: "center",
    class: "text-center",
  },
  {
    field: "ipcr_ratings_total",
    header: "IPCR Ratings",
    align: "center",
    class: "text-center",
  },
  {
    field: "exam_result_percentage",
    header: "Examination Result",
    align: "center",
    class: "text-center",
  },
  {
    field: "ci_percentage",
    header: "Character Investigation",
    align: "center",
    class: "text-center",
  },
];

// export const schedule_hrmpsb_positions_cols = [
//     {
//         field:'position',
//         header: 'Position Applied'
//     },
//     {
//         field: 'description',
//         header: 'Parenthetical'
//     },
//     {
//         field: 'department',
//         header: 'Department'
//     },
//     {
//         field: 'batch',
//         header: 'Batch'
//     },
//     {
//         field: 'vacant',
//         header: 'Vacant'
//     },
//     {
//         field: 'start',
//         header: 'Start Date'
//     },
//     {
//         field: 'end',
//         header: 'End Date'
//     },
//     {
//         field: '',
//         header: 'Actions',
//         actions:[
//             {
//                 type: 'button',
//                 class: 'w-full',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj:any)=>{ return { 'viewSchedules': obj } }
//             }
//         ]
//     }
// ]

// export const schedule_hrmpsb_schedules_cols = [
//     {
//         field: 'scheddescription',
//         header: 'Description'
//     },
//     {
//         field: 'date',
//         header: 'Date'
//     },
//     {
//         field: 'time',
//         header: 'Time'
//     },
//     {
//         field: 'venue',
//         header: 'Venue'
//     },
//     {
//         field: '',
//         header: 'Actions',
//         actions: [
//             {
//                 type: 'button',
//                 severity:'info',
//                 prependicon:'pi pi-pencil',
//                 label: 'Edit',
//                 click:(obj: any)=>{ return {'toggleEditHRMPSBSchedule': obj} }
//             }
//         ]
//     }
// ]

/*
|--------------------------------------------------------------------------
| PanelGrading.vue
|--------------------------------------------------------------------------
*/
export const panel_grading_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "actions",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const panel_grading_applicants_cols = [
  {
    field: "applicant_nature",
    subfield: "description",
    header: "Nature of Appointment",
  },
  {
    field: "full_name",
    header: "Applicant Name",
  },
  {
    field: "",
    header: "Personal Data Sheet",
    actions: [
      {
        type: "button",
        label: "View",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-search text-sm",
        click: (obj: any) => {
          return { togglePersonalDataSheet: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Documentary Scorecard",
    actions: [
      {
        type: "button",
        label: "View",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-search text-sm",
        click: (obj: any) => {
          return { toggleDocumentScorecard: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Character Investigation Form",
    actions: [
      {
        type: "button",
        label: "View",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-search text-sm",
        click: (obj: any) => {
          return { toggleCharacterInvestigationForm: obj };
        },
      },
    ],
  },
  {
    field: "grading_status",
    header: "Status",
  },
];

// export const positions_for_grading_cols = [
//     {
//         field:'position',
//         header: 'Position'
//     },
//     {
//         field: 'parenthetical',
//         header: 'Parenthetical'
//     },
//     {
//         field: 'department',
//         header: 'Department'
//     },
//     {
//         field: 'date_access',
//         header: 'Access Date'
//     },
//     {
//         field: '',
//         header: 'Actions',
//         actions:[
//             {
//                 type:'button',
//                 severity:'info',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj:any)=>{ return{ 'viewSchedules': obj } }
//             }
//         ]
//     }
// ]

// export const position_schedules_for_grading_cols = [
//     {
//         field: 'scheddescription',
//         header: 'Schedule Description'
//     },
//     {
//         field: 'date',
//         header: 'Date'
//     },
//     {
//         field: 'time',
//         header: 'Time'
//     },
//     {
//         field: '',
//         header: 'Actions',
//         actions:[
//             {
//                 type:'button',
//                 severity:'info',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{return {'viewApplicants': obj}}
//             }
//         ]
//     }
// ]

// export const applicants_for_grading_cols = [
//     {
//         field: 'natureOfAppointmentDesc',
//         header: 'Nature of Appointment'
//     },
//     {
//         field: 'name',
//         header: 'Name',
//         actions:[
//             {
//                 type:'button',
//                 label: (obj: any)=>{ return obj.name },
//                 text: true,
//                 link:true,
//                 click:(obj: any)=>{ return { 'gradeApplicant': obj } }
//             }
//         ]
//     },
//     {
//         field: '',
//         header: 'Personal Data Sheet',
//         actions:[
//             {
//                 type:'button',
//                 severity: 'info',
//                 class:'w-full text-xs',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj:any)=>{ return {'viewPDS': obj}}
//             }
//         ]
//     },
//     {
//         field: '',
//         header: 'Documentary Scorecard',
//         actions:[
//             {
//                 type:'button',
//                 severity: 'info',
//                 class:'w-full',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{ return { 'viewDocumentaryScorecard': obj } }
//             }
//         ]
//     },
//     {
//         field: '',
//         header: 'Character Investigation Form',
//         actions:[
//             {
//                 type:'button',
//                 severity: 'info',
//                 class:'w-full',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{ return { 'viewCI': obj } }

//             }
//         ]
//     },
//     {
//         field: 'scoredStatus',
//         header: 'Status'
//     }
// ]

// export const applicants_for_approval_cols = [
//     {
//         field:'name',
//         header:'Name'
//     },
//     {
//         field:'oldjobknowledge',
//         header:'Job Knowledge (Old)',
//         bodyCell: 'bg-red-100'

//     },
//     {
//         field:'oldrequiredskills',
//         header:'Required Skills (Old)',
//         bodyCell: 'bg-red-100'

//     },
//     {
//         field:'oldattitudepersonality',
//         header:'Attitude Personality (Old)',
//         bodyCell: 'bg-red-100'
//     },
//     {
//         field: 'oldtotal',
//         header: 'Total (Old)',
//         bodyCell: 'bg-red-100'
//     },
//     {
//         field:'newjobknowledge',
//         header:'Job Knowledge (New)',
//         bodyCell: 'bg-green-100'

//     },
//     {
//         field:'newrequiredskills',
//         header:'Required Skills (New)',
//         bodyCell: 'bg-green-100'
//     },
//     {
//         field:'newattitudepersonality',
//         header:'Attitude Personality (New)',
//         bodyCell: 'bg-green-100'

//     },
//     {
//         field:'newtotal',
//         header:'Total (New)',
//         bodyCell: 'bg-green-100'
//     },
// ]

// export const position_description_form_exam_report_cols = [
//     {
//         field: 'totalApplicants',
//         header: 'Applicants',
//         align: 'center'
//     },
//     {
//         field: 'autoExam',
//         header: 'Auto Exam',
//         align: 'center'
//     },
//     {
//         field: 'passed',
//         header: 'Passed',
//         align: 'center'
//     },
//     {
//         field: 'failed',
//         header: 'Failed',
//         align: 'center'
//     },
//     {
//         field: 'noShow',
//         header: 'No Show',
//         align: 'center'
//     }
// ]

// export const position_description_form_job_description_cols = [
//     {
//         field: 'pwt',
//         header: 'Percentage Working Time',
//         align: 'center'

//     },
//     {
//         field: 'description',
//         header: 'Job description'
//     }
// ]

// // export const applicant_grades_cols = [ //Adaptive header works with this condition because we only expect one applicant to be displayed
// //     {
// //         field:'dcscorepercent',
// //         header: (values: any)=>{
// //             for(const val of values){
// //                 let promotion_transfer = 0;

// //                 if(val.nature_of_appointment == 2){
// //                     promotion_transfer++;
// //                 }

// //                 if(promotion_transfer == 1) return 'Documentary Scorecard (20%)';
// //                 else return 'Documentary Scorecard (25%)'
// //             }
// //             return values
// //         }
// //     },
// //     {
// //         field:''
// //     }
// // ]

// export const car_promotional_hrmpsb_cols = [
//     {
//         field: 'rank',
//         header:'#'
//     },
//     {
//         field: 'name',
//         header:'Name of Applicant'
//     },
//     {
//         field: 'position_applied',
//         header:'Position Applied'
//     },
//     {
//         field: 'dcscorepercent',
//         header:'Document Review (20%) (a)'
//     },
//     {
//         field: 'ipcr_total',
//         header: 'IPCR Rating (10%) (b)'
//     },
//     {
//         field: 'exam_score_percent',
//         header:'Qualifying Exam (30%) (c)'
//     },
//     {
//         field: 'ci_total_percent',
//         header:'Character Investigation (15%) (d)'
//     },
//     {
//         field: 'psbScoreTotal',
//         header:'Total Targeted Selection Interview (25%) (e)'
//     },
//     {
//         field: 'grandTotal',
//         header:'GRAND TOTAL (100%) (a+b+c+d+e)'
//     },
// ]

// export const car_entryTransfer_hrmpsb_cols = [ //Transfer also merged here, per rsp
//     {
//         field: 'rank',
//         header:'#'
//     },
//     {
//         field: 'name',
//         header:'Name of Applicant'
//     },
//     {
//         field: 'position_applied',
//         header:'Position Applied'
//     },
//     {
//         field: 'dcscorepercent',
//         header:'Document Review (25%) (a)'
//     },
//     {
//         field: 'exam_score_percent',
//         header:'Qualifying Exam (30%) (b)'
//     },
//     {
//         field: 'ci_total_percent',
//         header:'Character Investigation (15%) (c)'
//     },
//     {
//         field: 'psbScoreTotal',
//         header:'Total Targeted Selection Interview (30%) (d)'
//     },
//     {
//         field: 'grandTotal',
//         header:'GRAND TOTAL (100%) (a+b+c+d)'
//     },
// ]

/*
|--------------------------------------------------------------------------
| Letter.vue
|--------------------------------------------------------------------------
*/
export const letter_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const letter_applicants_cols = [
  {
    field: "applicant_nature",
    subfield: "description",
    header: "Nature of Appointment",
  },
  {
    field: "full_name",
    header: "Applicant Name",
  },
  {
    field: "",
    header: "Personal Data Sheet",
    actions: [
      {
        type: "button",
        label: "View",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-search text-sm",
        click: (obj: any) => {
          return { togglePersonalDataSheet: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Documentary Scorecard",
    actions: [
      {
        type: "button",
        label: "View",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-search text-sm",
        click: (obj: any) => {
          return { toggleDocumentScorecard: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Character Investigation Form",
    actions: [
      {
        type: "button",
        label: "View",
        class: "w-full",
        severity: "info",
        prependicon: "pi pi-search text-sm",
        click: (obj: any) => {
          return { toggleCharacterInvestigationForm: obj };
        },
      },
    ],
  },
  {
    field: "",
    header: "Status",
  },
];
// export const letter_positions_cols = [
//     {
//         field: 'position',
//         header:'Position'
//     },
//     {
//         field:'parenthetical',
//         header:'Parenthetical'
//     },
//     {
//         field:'department',
//         header:'Department'
//     },
//     {
//         field:'batch',
//         header:'Batch'
//     },
//     {
//         field:'start',
//         header:'Start Date'
//     },
//     {
//         field:'end',
//         header:'End Date'
//     },
//     {
//         field: '',
//         header:'Actions',
//         actions:[
//             {
//                 type:'button',
//                 class: 'w-full',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{return {'viewApplicants': obj}}
//             }
//         ]
//     }
// ]

// export const letter_applicants_cols = [
//     {
//         field:'natureOfAppointmentDesc',
//         header: 'Nature of Appointment'
//     },
//     {
//         field:'name',
//         header: 'Name'
//     },
//     {
//         field: 'chairman',
//         header: 'Chairman'
//     },
//     {
//         field: 'hrmo',
//         header: 'HRMO'
//     },
//     {
//         field: 'division',
//         header: 'Division'
//     },
//     {
//         field: 'earepresentative',
//         header: 'EA Representative'
//     },
//     {
//         field: 'total_targeted_selection_interview',
//         header: 'Total'
//     },
//     {
//         field: 'rank',
//         header: 'Rank'
//     }
// ]

/*
|--------------------------------------------------------------------------
| Report.vue
|--------------------------------------------------------------------------
*/
export const report_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

export const report_applicants_cols = [
  {
    field: "applicant_nature",
    subfield: "description",
    header: "Nature of Appointment",
  },
  {
    field: "full_name",
    header: "Applicant name",
  },
  {
    field: "chairman_grade",
    header: "Chairman",
    align: "center",
    class: "text-center",
  },
  {
    field: "hrmo_grade",
    header: "HRMO",
    align: "center",
    class: "text-center",
  },
  {
    field: "division_grade",
    header: "Division",
    align: "center",
    class: "text-center",
  },
  {
    field: "ea_representative_grade",
    header: "EA Representative",
    align: "center",
    class: "text-center",
  },
  {
    field: "total_panel_grade",
    header: "Total",
    align: "center",
    class: "text-center",
  },
  {
    field: "rank",
    header: "Rank",
    align: "center",
    class: "text-center",
  },
];
// export const report_positions_cols = [
//     {
//         field: 'position',
//         header:'Position'
//     },
//     {
//         field:'parenthetical',
//         header:'Parenthetical'
//     },
//     {
//         field:'department',
//         header:'Department'
//     },
//     {
//         field:'batch',
//         header:'Batch'
//     },
//     {
//         field:'start',
//         header:'Start Date'
//     },
//     {
//         field:'end',
//         header:'End Date'
//     },
//     {
//         field: '',
//         header:'Actions',
//         actions:[
//             {
//                 type:'button',
//                 class: 'w-full',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{ return {'viewApplicants': obj} }
//             }
//         ]
//     }
// ]

// export const report_applicants_cols = [
//     {
//         field: 'natureOfAppointmentDesc',
//         header: 'Nature of Appointment'
//     },
//     {
//         field: 'name',
//         header: 'Name'
//     },
//     {
//         field:'chairman',
//         header: 'Chairman'
//     },
//     {
//         field:'hrmo',
//         header:'HRMO'
//     },
//     {
//         field:'division',
//         header:'Division'
//     },
//     {
//         field:'earepresentative',
//         header:'EA Representative'
//     },
//     {
//         field:'total_targeted_selection_interview',
//         header:'Total'
//     },
//     {
//         field:'rank',
//         header:'Rank'
//     },
//     {
//         field:'',
//         header:'Actions',
//         actions:[
//             {
//                 type:'button',
//                 severity:'info',
//                 prependicon: 'pi pi-pencil',
//                 label: 'Edit Score',
//                 click:(obj: any)=>{ return {'editScore': obj} }
//             }
//         ]
//     }
// ]

/*
|--------------------------------------------------------------------------
| AppointmentCreation.vue
|--------------------------------------------------------------------------
*/
export const appointment_creation_postings_cols = [
  {
    field: "publication_name",
    header: "Publication Name Range",
  },
  {
    field: "",
    header: "Action",
    actions: [
      {
        type: "button",
        label: "View",
        prependicon: "pi pi-search",
        class: "w-full",
        click: (obj: any) => {
          return { viewPosting: obj };
        },
      },
    ],
  },
];

const getPlantillaItemNumbers = async (position: any) => {
  try {
    const itemnumbers_response = await axios.post(APPOINTMENT_CREATION_API, {
      method: "get_plantilla_numbers",
      position: position,
    });
    return itemnumbers_response.data.output;
  } catch (e: any) {
    console.error("getPlantillaNumbers axios error", e);
  }
};

const getPSBStatuses = async () => {
  try {
    const status_response = await axios.post(APPOINTMENT_CREATION_API, {
      method: "get_psb_statuses",
    });
    return status_response.data.output;
  } catch (e: any) {
    console.error("getPSBStatuses axios error", e);
  }
};

export const appointmentCreationCols = async (position: any) => {
  const psb_statuses = await getPSBStatuses();
  const item_numbers = await getPlantillaItemNumbers(position);
  try {
    return [
      {
        field: "applicant_nature",
        subfield: "description",
        header: "Nature of Appointment",
      },
      {
        field: "full_name",
        header: "Applicant name",
      },
      {
        field: "document_scorecard_percentage",
        header: "Document Scorecard",
        align: "center",
        class: "text-center",
      },
      {
        field: "ipcr_ratings_total",
        header: "IPCR Ratings",
        align: "center",
        class: "text-center",
      },
      {
        field: "exam_result_percentage",
        header: "Examination Result",
        align: "center",
        class: "text-center",
      },
      {
        field: "ci_percentage",
        header: "Character Investigation",
        align: "center",
        class: "text-center",
      },
      {
        field: "",
        header: "Status",
        actions: [
          {
            type: "select",
            model: "psb_status",
            options: psb_statuses,
            optionValue: "status_id",
            optionLabel: "description",
            change: (obj: any) => {
              if (obj.psb_status != 1) {
                obj.plantilla_no = null;
              }
            },
          },
        ],
      },
      {
        field: "",
        header: "Plantilla No.",
        actions: [
          {
            type: "select",
            model: "plantilla_no",
            options: item_numbers,
            optionValue: "item_id",
            optionLabel: "item_number",
            uniqueOptions: true,
            condition: (obj: any) => {
              return obj.psb_status == 1;
            },
          },
        ],
      },
    ];
  } catch (e) {
    console.error(`appointmentCreation axios error` + e);
  }
};

// export const appointment_creation_positions_cols = [
//     {
//         field:'position',
//         header:'Position'
//     },
//     {
//         field:'parenthetical',
//         header:'Parenthetical'
//     },
//     {
//         field:'department',
//         header:'Department'
//     },
//     {
//         field:'batch',
//         header:'Batch'
//     },
//     {
//         field: '',
//         header:'Actions',
//         actions:[
//             {
//                 type:'button',
//                 severity: 'info',
//                 prependicon: 'pi pi-search',
//                 label: 'View',
//                 click:(obj: any)=>{ return { 'viewApplicants': obj } }
//             }
//         ]
//     }
// ]

// const getPlantillaItemNumbers = async(position: any)=>{
//     try{
//         const itemnumbers_response = await axios.get(APPOINTMENT_CREATION_API, {params:{method:'getPlantillaItemNumbers', position: position}})
//         return itemnumbers_response.data.output
//     }catch(e: any){ console.error('getPlantillaNumbers axios error', e) }
// }

// const getPSBStatuses = async() =>{
//     try{
//         const status_response = await axios.get(APPOINTMENT_CREATION_API, {params:{method:'getPSBStatuses'}})
//         return status_response.data.output
//     }catch(e: any){ console.error('getPSBStatuses axios error', e) }
// }

// export const getAppointmentCreationCols = async(position: any) =>{
//     const psb_statuses = await getPSBStatuses()
//     const item_numbers = await getPlantillaItemNumbers(position)
//     return [
//         {
//             field: 'nature_of_appointment_desc',
//             header: 'Nature of Appointment'
//         },
//         {
//             field:'name',
//             header: 'Name'
//         },
//         {
//             field:'chairman',
//             header: 'Chairman'
//         },
//         {
//             field:'hrmo',
//             header: 'HRMO'
//         },
//         {
//             field:'division',
//             header: 'Division'
//         },
//         {
//             field:'earepresentative',
//             header: 'EA Representative'
//         },
//         {
//             field:'total_targeted_selection_interview',
//             header: 'Total'
//         },
//         {
//             field:'rank',
//             header: 'Rank'
//         },
//         {
//             field:'psbstatus_desc',
//             header: 'Status',
//             actions:[
//                 {
//                     type:'select',
//                     model:'psbstatus',
//                     options: psb_statuses,
//                     optionLabel: 'description',
//                     optionValue:'statusid'

//                 }
//             ]
//         },
//         {
//             field:'itemnumber',
//             header: 'Plantilla No.',
//             actions:[
//                 {
//                     type:'select',
//                     model:'itemnumberid',
//                     options: item_numbers,
//                     uniqueOptions: true,
//                     optionLabel: 'itemnumber',
//                     optionValue: 'itemnumberid',
//                     condition:(obj: any)=>{ if(obj.psbstatus != 1){obj.itemnumberid = null; return false}else{return true}}
//                 }
//             ]
//         }
//     ]
// }

/*
|--------------------------------------------------------------------------
| ListOfAppointed.vue
|--------------------------------------------------------------------------
*/
const getListOfAppointedRemarks = async () => {
  try {
    const appointed_remarks_response = await axios.post(LIST_OF_APPOINTED_API, {
      method: "get_list_of_appointed_remarks",
    });

    console.log(
      "🚀 ~ getListOfAppointedRemarks ~ appointed_remarks_response.data.output:",
      appointed_remarks_response.data.output
    );
    return appointed_remarks_response.data.output;
  } catch (e) {
    console.error(`getListOfAppointedRemarks` + e);
  }
};

const getListOfAppointedStatus = async () => {
  try {
    const appointed_status_response = await axios.post(LIST_OF_APPOINTED_API, {
      method: "get_list_of_appointed_status",
    });
    console.log(
      "🚀 ~ getListOfAppointedStatus ~ appointed_status_response.data.output:",
      appointed_status_response.data.output
    );
    return appointed_status_response.data.output;
  } catch (e) {
    console.error(`getListOfAppointedStatus` + e);
  }
};

export const listOfAppointedCols = async () => {
  try {
    const appointed_remarks = await getListOfAppointedRemarks();
    const appointed_status = await getListOfAppointedStatus();
    return [
      {
        field: "",
        header: "Name of Appointee",
        actions: [
          {
            type: "button",
            text: true,
            class: "w-full justify-start",

            label: (obj: any) => {
              return obj.full_name;
            },
            click: (obj: any) => {
              return { toggleJobOffer: obj };
            },
          },
        ],
      },
      {
        field: "position_applied",
        header: "Position",
      },
      {
        field: "job_offer_status",
        header: "Job Offer:",
      },
      {
        field: "appointed_remarks",
        header: "Action",
        actions: [
          {
            type: "select",
            model: "appointed_remarks",
            class: "w-full",
            options: appointed_remarks,
            optionLabel: "description",
            optionValue: "appremarks_id",
            change: (obj: any) => {
              return { setApplicantAction: obj };
            },
          },
        ],
      },
      {
        field: "appointed_status",
        header: "Status of Appointment",
        actions: [
          {
            type: "select",
            model: "appointed_status",
            class: "w-full",
            options: appointed_status,
            optionLabel: "description",
            optionValue: "appstatus_id",
            change: (obj: any) => {
              return { setApplicantStatus: obj };
            },
          },
        ],
      },
    ];
  } catch (e) {
    console.error(e);
  }
};

// {
//                 field: 'name',
//                 header:'Name of Appointee',
//                 actions:[
//                     {
//                     type:'button',
//                     label:(obj: any)=>{ return obj.name },
//                     text: true,
//                     click:(obj: any)=>{ return { 'viewJobOffer': obj } }
//                     }
//                 ]
//             },
//             {
//                 field: 'position_applied',
//                 header:'Position Applied'
//             },
//             {
//                 field: 'department',
//                 header: 'Department'
//             },
//             {
//                 field: 'itemnumber',
//                 header:'Appointed Item Number'
//             },
//             // {
//             //     field:'status_of_appointment_desc',
//             //     header: 'Status of Appointment'
//             // },
//             // {
//             //     field: 'nature_of_appointment_desc',
//             //     header:'Nature of Appointment'
//             // },
//             {
//                 field: 'appointment_docx',
//                 header: 'Appointment Documents',
//                 class:'w-full',
//                 actions:[
//                     {
//                         type:'select',
//                         class:'w-full text-sm',
//                         model:'appointment_docx',
//                         // condition: (obj: any) =>{ return obj.type == 'Technical Exam' ? false : true },
//                         options: [
//                             { appt_id: 1 , description: 'KSS' },
//                             { appt_id: 2 , description: 'Check List' },
//                             { appt_id: 3 , description: 'Assumption to Duty' },
//                             { appt_id: 4 , description: 'Oath of Office' },
//                         ],
//                         optionLabel: 'description',
//                         optionValue: 'appt_id',
//                         disabled: (obj: any)=> { return !obj.has_joboffer ? true: false },
//                         change:(obj: any)=> { return {'toggleAppointmentPapers': obj} },
//                     }
//                 ]
//             },
//             {
//                 field:'',
//                 header:'List of Appointment Papers',
//                 actions:[
//                     {
//                         type:'button',
//                         class:'w-full',
//                         prependicon:'pi pi-file',
//                         label: 'View KSS',
//                         disabled:(obj: any)=>{ return obj.KSS === null ? true : false},
//                         click:(obj: any)=>{
//                             return {
//                                 'previewApplicantFile': {
//                                     folder: 'kss',
//                                     appid:obj.appid,
//                                     posting_id:obj.postingid
//                                 }
//                             };
//                         }
//                     },
//                     {
//                         type:'button',
//                         class:'w-full',
//                         prependicon:'pi pi-file',
//                         label: 'View Checklist',
//                         disabled:(obj: any)=>{ return obj.checklist === null ? true : false},
//                         click:(obj: any)=>{
//                             return {
//                                 'previewApplicantFile': {
//                                     folder: 'checklist',
//                                     appid:obj.appid,
//                                     posting_id:obj.postingid
//                                 }
//                             };
//                         }
//                     },
//                     {
//                         type:'button',
//                         class:'w-full',
//                         prependicon:'pi pi-file',
//                         label: 'View Assumption',
//                         disabled:(obj: any)=>{ return obj.assumption === null ? true : false},
//                         click:(obj: any)=>{
//                             return {
//                                 'previewApplicantFile': {
//                                     folder: 'assumption',
//                                     appid:obj.appid,
//                                     posting_id:obj.postingid
//                                 }
//                             };
//                         }
//                     },
//                     {
//                         type:'button',
//                         class:'w-full',
//                         prependicon:'pi pi-file',
//                         label: 'View Oath',
//                         disabled:(obj: any)=>{ return obj.oath === null ? true : false},
//                         click:(obj: any)=>{
//                             return {
//                                 'previewApplicantFile': {
//                                     folder: 'oath',
//                                     appid:obj.appid,
//                                     posting_id:obj.postingid
//                                 }
//                             };
//                         }
//                     }
//                 ]
//             },
//             {
//                 field: '',
//                 header: 'Remarks',
//                 class:'w-full',
//                 actions:[
//                     {
//                         type:'select',
//                         class:'w-full text-sm',
//                         model:'appointment_docx',
//                         // condition: (obj: any) =>{ return obj.type == 'Technical Exam' ? false : true },
//                         options: [
//                             { remarks_id: 1 , description: 'Transfer to PIS' },
//                             { remarks_id: 2 , description: 'For Requirements' },
//                             { remarks_id: 3 , description: 'For Renewal' },
//                             { remarks_id: 4 , description: 'Others?' },
//                         ],
//                         optionLabel: 'description',
//                         optionValue: 'remarks_id',
//                         disabled: (obj: any)=> { return !obj.has_joboffer ? true: false },
//                         change:(obj: any)=> { return {'toggleRemarks': obj} },
//                     }
//                 ]
//             },

/*-----------------------------Reusables -------------------------------> */
/*
|--------------------------------------------------------------------------
| CarReport.vue
|--------------------------------------------------------------------------
*/
export const car_promotion_cols = [
  {
    field: "rank",
    header: "#",
  },
  {
    field: "full_name",
    header: "Name of Applicant",
  },
  {
    field: "position_applied",
    header: "Position",
  },
  {
    field: "document_scorecard_percentage",
    header: "Document Review (20%) (a)",
    headerClass: "!whitespace-normal text-center",
    align: "center",
  },
  {
    field: "ipcr_ratings_total",
    header: "Performance Rating (10%) (b)",
    headerClass: "!whitespace-normal text-center",
    align: "center",
  },
  {
    field: "exam_result_percentage",
    header: "Qualifying Exam (30%) (c)",
    headerClass: "!whitespace-normal text-center",
    align: "center",
  },
  {
    field: "ci_percentage",
    header: "Character Investigation (15%) (d)",
    headerClass: "!whitespace-normal text-center",
    align: "center",
  },
  {
    field: "total_targeted_selection_interview",
    header: "Total Targeted Selection Interview (25%) (e)",
    headerClass: "!whitespace-normal text-center",
    align: "center",
  },
  {
    field: "grand_total",
    header: "Grand Total (100%) (a+b+c+d+e)",
    headerClass: "!whitespace-normal text-center",
    align: "center",
  },
];

export const car_entry_transfer_cols = [
  {
    field: "rank",
    header: "#",
  },
  {
    field: "full_name",
    header: "Name of Applicant",
  },
  {
    field: "",
    header: "Position",
  },
  {
    field: "",
    header: "Document Review (25%) (a)",
    headerClass: "!whitespace-normal text-center",
  },
  {
    field: "",
    header: "Qualifying Exam (30%) (b)",
    headerClass: "!whitespace-normal text-center",
  },
  {
    field: "",
    header: "Character Investigation (15%) (c)",
    headerClass: "!whitespace-normal text-center",
  },
  {
    field: "",
    header: "Total Targeted Selection Interview (30%) (d)",
    headerClass: "!whitespace-normal text-center",
  },
  {
    field: "",
    header: "GRAND TOTAL (100%) (a+b+c+d)",
    headerClass: "!whitespace-normal text-center",
  },
];

/*
|--------------------------------------------------------------------------
| DutySettings.vue
|--------------------------------------------------------------------------
*/

export const duties_cols = [
  {
    field: "ScheduleShiftID",
    header: "ID",
  },
  {
    field: "Description",
    header: "Description",
  },
  {
    field: "Active",
    header: "Status",
    actions: [
      {
        type: "toggle_button",
        model: "Active",
        offLabel: "Inactive",
        onLabel: "Active",
        offIcon: "pi pi-times",
        onIcon: "pi pi-check",
        class: "p-button-sm w-32",
        disabled: is_LoadingDuty.value,
        click: (row: any) => {
          return { toggleStatus: row };
        },
        //  click: (row: any) => {
        //     console.log("🚀 ~ row:", row)
        //     return ({
        //     payload: {
        //         schedId: row.schedId,
        //         active: row.active == 1 ? 0 : 1,
        //      }
        //     });
        // }
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| LeaveSettings.vue
|--------------------------------------------------------------------------
*/
//@note
export const leave_cols = [
  {
    field: "leaveId",
    header: "ID",
    filter: {
      type: "text",
    },
  },
  {
    field: "code",
    header: "Code",
    filter: {
      type: "text",
    },
  },
  {
    field: "leaveDesc",
    header: "Description",
    filter: {
      type: "text",
    },
  },
  {
    field: "status",
    header: "Status",
    actions: [
      {
        type: "toggle_button",
        model: "active",
        offLabel: "Inactive",
        onLabel: "Active",
        offIcon: "pi pi-times",
        onIcon: "pi pi-check",
        class: "p-button-sm w-32",
        disabled: is_LoadingLeaveType.value,
        click: (row: any) => {
          return { toggleStatus: row };
        },
        //  click: (row: any) => {
        //     console.log("🚀 ~ row:", row)
        //     return ({
        //     payload: {
        //         schedId: row.schedId,
        //         active: row.active == 1 ? 0 : 1,
        //      }
        //     });
        // }
      },
    ],
  },
];

/*
|--------------------------------------------------------------------------
| PositionDescriptionForm.vue
|--------------------------------------------------------------------------
*/
export const pdf_qualifications_cols = [
  {
    field: "qualification_type",
    header: "Type",
  },
  {
    field: "qualification_description",
    header: "Qualification",
  },
];

export const pdf_descriptions_cols = [
  {
    field: "pwt",
    header: "Percentage Working Time",
  },
  {
    field: "desc_description",
    header: "Description",
  },
];
