import { meta } from '@/services/zod_parser'
import * as z from 'zod'

// just a placeholder para hindi mag undefined yung tw
// tw is used to provide intellisense to tailwind classes in ts when using
// template literals
const tw = (x) => x

export const Semester = {
  'annual': 'Annual',
  '1st_semester': 'First Semester',
  '2nd_semester': 'Second Semester',
}
export const SemesterEnum = z.enum(Object.keys(Semester) as [keyof typeof Semester, ...(keyof typeof Semester)[]])
export const PmIpcrTargetsRatingsSchema = z.object({
    t_rating_id: z.number(),
    details_id: z.number().optional(),
    indicator_id: z.number(),
    scaling_type: z.number(),
    category: z.number().nullable(),
    scale: z.number().describe(meta({
        inputType: 'textarea',
        name: "Scaling",
        parentDivClass: 'w-full',
        disabled: 'disableMe',
        display_only: true, 
        
    })),
    description: z.string().describe(meta({
        inputType: 'textarea',
        name: "Rating",
        parentDivClass: 'w-full',
        disabled: 'disableMe',
        display_only: true, 
    })),
    selected: z.string().nullable(),

    // pm_notes: z.string().describe(meta({
    //         inputType: 'textarea',
    //         name: "PM Notes",
    //         parentDivClass: 'w-full'

    // })).optional(),
    // pm_notes_id: z.number().optional().nullable(),

    
})

export const PmIpcrTargetsSuccessIndicatorsSchema = z.object({
    indicator_id: z.number(),
    details_id: z.number().optional(),
    category: z.number().describe(meta({
        dontRender: true
        // inputType: "textarea",
        // name: "Category",
        // parentDivClass: 'w-full',
        // disabled: 'disableMe',
        // display_only: true, 
    })),
    value: z.string().optional(), 
    indicator: z.string().describe(meta({
        inputType: "textarea",
        name: "Indicator",
        parentDivClass: 'w-full',
        disabled: 'disableMe',
        display_only: true, 
    })),
    scaling: z.number().describe(meta({
        inputType: "select",
        name: "Scaling",
        parentDivClass: "w-full",
        disabled: 'disableMe',
        options: 'ratings_types',
        display_only: true
    })),
    pm_notes: z.string().describe(meta({
            inputType: 'textarea',
            name: "PM Notes",
            parentDivClass: 'w-full'

    })).optional(),
    pm_notes_id: z.number().optional().nullable(),
    ratings: z.array(PmIpcrTargetsRatingsSchema).describe(meta({
        inputType: 'list-of-key-value',
        name: "Ratings",
        keyKeyCallback: 'ratingsKey',
        valueKey: 'description',
        display_only: true,
        disabled: true,
        parentDivClass: 'w-full',
    })),
})

export const PmIpcrTargetsOutputDetailsSchema = z.object({
    details_id: z.number(),
    target_id: z.number(),
    function: z.number(),
    output_percentage: z.number().describe(meta({
        inputType:  'number',
        name: "Output Percentage",
        disabled: 'disableMe',
        display_only: true, 
    })),
    major_final_output: z.string().describe(meta({
        inputType: 'textarea',
        name: "Major final output",
        parentDivClass: 'w-full',
        disabled: 'disableMe',
        display_only: true, 
    })),
    mode_of_verification: z.string().describe(meta({
        inputType: 'textarea',
        name: "Mode of Verification",
        parentDivClass: 'w-full',
        class: `bg`,
        disabled: 'disableMe',
        display_only: true, 
    })),
    remarks: z.string().describe(meta({
        inputType: 'textarea',
        name: "Remarks",
        parentDivClass: 'w-full',
        disabled: 'disableMe',
        display_only: true, 
    })).optional(),
    pm_notes: z.string().describe(meta({
            inputType: 'textarea',
            name: "PM Notes",
            parentDivClass: 'w-full'

    })).optional(),
   pm_notes_id: z.number().optional().nullable(),
    success_indicators: z.array(PmIpcrTargetsSuccessIndicatorsSchema).describe(meta({
        inputType: 'tabs',
        name: "Success Indicators",
        tabValueKey: 'successIndicators',  
        tabValueName: 'getPmIpcrTargetsSuccessIndicatorsNames',
        tabPanelSchema: 'PmIpcrTargetsSuccessIndicatorsSchema',
        parentDivClass: 'w-full'
    }))
})


export const PmIpcrTargetsDistributionSchema = z.object({
    dist_id: z.number(),
    target_id: z.number(),
    function: z.number(),
    function_percentage_distribution: z.number().describe(meta({
    inputType: 'text',
    name: "Percentage Distribution",
    disabled: 'disableMe',
    display_only: true, 

    })),
    use_output_distribution: z.number(),
    pm_notes: z.string().describe(meta({
            inputType: 'textarea',
            name: "PM Notes",
            parentDivClass: 'w-full'

    })).optional(),
    pm_notes_id: z.number().optional().nullable(),
    outputs: z.array(PmIpcrTargetsOutputDetailsSchema).describe(meta({
        inputType: 'tabs',
        name: "Outputs",
        tabValueKey: 'outputs',  
        tabValueName: 'getPmIpcrTargetsOutputDetailsNames',
        tabPanelSchema: 'PmIpcrTargetsOutputDetailsSchema',
        parentDivClass: 'w-full'
    }))
})


export const PmIpcrTargetsSchema = z.object({
   target_id: z.number().describe(meta({
    dontRender: true
   })),
   purpose: z.number().describe(meta({
    inputType: 'select' ,
    options: 'purposes',
    name: 'Purpose',
    class: tw`bg-red`,
    disabled: 'disableMe',
    display_only: true,

   })),
   payrollid: z.number().describe(meta({
    dontRender: true
   })),
   phase: z.number().describe(meta({
    dontRender: true
   })),
   fiscal_year: z.number().describe(meta({
    inputType: 'text',
    name: "Fiscal Year",
    disabled: 'disableMe',
    display_only: true,
   })),
   is_posted: z.number(),
   posted_date: z.number(),
   semester: SemesterEnum,
   duration: z.array(z.date()).max(2).describe(meta({
    inputType: 'dateRange',
    name: 'Duration',
    disabled: 'disableMe',
    display_only: true,
   })),
   immediate_supervisor: z.number().describe(meta({
    inputType: 'select',
    options: 'employees',
    name: "Immediate Supervisor",
    primeVueSelectProps: {
        virtualScrollerOptions: {
            itemSize: 30
        }
    },
    parentDivClass: 'w-6/12',
    disabled: 'disableMe',
    display_only: true,
   })),
   next_higher_supervisor: z.number().describe(meta({
    inputType: 'select',
    options: 'employees',
    name: "Immediate Supervisor",
    primeVueSelectProps: {
        virtualScrollerOptions: {
            itemSize: 30
        }
    },
    parentDivClass: 'w-5/12',
    disabled: 'disableMe',
    display_only: true,
   })),

   pm_notes: z.string().describe(meta({
        inputType: 'textarea',
        name: "PM Notes",
        parentDivClass: 'w-full'

   })).optional(),

   pm_notes_by: z.number().describe(meta({
    inputType: 'select',
    options: 'employees',
    name: 'PM note by',
    primeVueSelectProps: {
        virtualScrollerOptions: {
            itemSize: 30
        }
    },
    parentDivClass: 'w-5/12',
    disabled: 'disableMe',
    display_only: true,
   })),
   pm_notes_id: z.number().optional().nullable(),

   current_phase: z.number(),
   phase_date: z.date(),
   phase_payroll_id: z.number(),

   functions: z.array(PmIpcrTargetsDistributionSchema).describe(meta({
    inputType: 'tabs',
    name: "Strategic Functions",
    tabValueKey: 'function',  
    tabPanelSchema: 'PmIpcrTargetsDistributionSchema',
    parentDivClass: 'w-full',
  })
)

})




export const EmployeeBasicDetailsSchema = z.object({
    payroll_id: z.number().describe(meta({
        dontRender: true,

    })),
    lname: z.string().describe(meta({
        name: "Last Name",
        inputType: 'text',
        disabled: 'disableMe'
    })),
    name: z.string().describe(meta({
        name: "First Name",
        inputType: "text",
        disabled: 'disableMe'
    })),
    mname: z.string().describe(meta({
        name: "Middle Name",
        inputType: "text",
        disabled: 'disableMe'
    })).optional(),
    department: z.number().describe(meta({
        name: "Department",
        inputType: "select",
        options: "departments",
        parentDivClass: "w-6/12",
        class: 'w-full',
        disabled: 'disableMe'

    })),
    division: z.number().describe(meta({
        name: "Division",
        inputType: "select",
        options: "divisions",
        parentDivClass: "w-5/12",
        disabled: 'disableMe',
    }))
})


export const GenericListObjSchema = z.object({
    id: z.number().or(z.string()),
    name: z.string(),
    order: z.number().optional(),
    inactive: z.boolean().optional()
})