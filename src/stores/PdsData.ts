import { defineStore, storeToRefs } from 'pinia'
import { ref } from 'vue'
import axios from '@/services/axios'
import {PDS_API} from '@/api_config'
import { deepUpdate } from '@/reusables/functions';

export const createPdsDataStore = (id: string) => defineStore(id, () =>{
    let pdsData: any = ref<any>({
        information:{
            first_name: {invalid: false, input: null},
            middle_name: {invalid: false, input: null},
            last_name: {invalid: false, input: null},
            extension: {invalid: false, input: null},
            extension_not_applicable: null,
            date_of_birth: {invalid: false, input: null},
            place_of_birth: {invalid:false, input: null},
            sex: {invalid: false, input: null},
            civil_status: {invalid: false, input: null},
            height: {invalid: false, input: null},
            weight: {invalid: false, input: null},
            blood_type: {invalid: false, input: null},
            gsis_number: {invalid: false, input: null},
            pagibig_number: {invalid: false, input: null},
            philhealth_number: {invalid: false, input: null},
            sss_number: {invalid: false, input: null},
            sss_number_not_applicable: null,
            tin_number: {invalid: false, input: null},
            agency_employee_number: {invalid: false, input:null},
            citizenship: {invalid: false, input:null},
            citizen_mean: {invalid: false, input:null},
            citizen_mean_not_applicable: null,
            country: {invalid: false, input:null},
            country_not_applicable: null,
            telephone_number: {invalid: false, input:null},
            telephone_number_not_applicable: null,
            mobile_number: {invalid: false, input:null},
            mobile_number_not_applicable: null,
            email_address: {invalid: false, input:null},
            religion: {invalid: false, input:null},
            emergency_contact_person: {invalid: false, input:null},
            emergency_contact_number: {invalid: false, input:null}
        },
        address:{
            residential_house_blk_lot_number: {invalid: false, input:null},
            residential_street: {invalid: false, input:null},
            residential_subdivision_village: {invalid: false, input:null},
            residential_province: {invalid: false, input:null},
            residential_city_municipality: {invalid: false, input:null},
            residential_barangay: {invalid: false, input:null},
            residential_zipcode: {invalid: false, input:null},
            permanent_house_blk_lot_number: {invalid: false, input:null},
            permanent_street: {invalid: false, input:null},
            permanent_subdivision_village: {invalid: false, input:null},
            permanent_province: {invalid: false, input:null},
            permanent_city_municipality: {invalid: false, input:null},
            permanent_barangay: {invalid: false, input:null},
            permanent_zipcode: {invalid: false, input:null}
        },
        family:{
            spouse_not_applicable: null,
            spouse_surname: {invalid: false, input:null},
            spouse_firstname: {invalid: false, input:null},
            spouse_middlename: {invalid: false, input:null},
            spouse_extension: {invalid: false, input:null},
            spouse_extension_not_applicable: null,
            spouse_occupation: {invalid: false, input:null},
            spouse_occupation_not_applicable: null,
            spouse_employer: {invalid: false, input:null},
            spouse_employer_not_applicable: null,
            spouse_business_address: {invalid: false, input:null},
            spouse_business_address_not_applicable: null,
            spouse_business_number: {invalid: false, input:null},
            spouse_business_number_not_applicable: null,
    
            child_info: {
                not_applicable: false,
                details:[]
            },
    
            father_surname: {invalid: false, input:null},
            father_firstname: {invalid: false, input:null},
            father_middlename: {invalid: false, input:null},
            father_extension:{invalid: false, input:null},
            father_extension_not_applicable: null,
    
            mother_maidenname:{invalid: false, input:null},
            mother_firstname: {invalid: false, input:null},
            mother_middlename:{invalid: false, input:null}
        },
        education:{
            elementary: {
                not_applicable: null,
                details:[]
            },
            secondary: {
                not_applicable: null,
                details:[]
            },
            vocational: {
                not_applicable: null,
                details: []
            },
            college: {
                not_applicable: null,
                details:[]
            },
            graduate_studies: {
                not_applicable: null,
                details: []
            }
        },
        eligibility:{
          not_applicable: null,
          details:[]
        },
        work:{
            work_experience:{
                not_applicable: null,
                details: []
            }
        },
        voluntary:{
            voluntary_work:{
                not_applicable: null,
                details:[]
            }
        },
        development:{
            learning_development:{
                not_applicable: null,
                details:[]
            }
        },
        other:{
            skills_hobbies: {
                not_applicable: null,
                details:[]
            },
            distinctions_recognitions: {
                not_applicable: null,
                details:[]
            },
            association_organizations: {
                not_applicable: null,
                details:[]
            }
        },
        questions:{
            q34_third_degree: {invalid: false, input: null},
            q34_fourth_degree: {invalid: false, input: null},
            q34_fourth_degree_details: {invalid: false, input: null},
    
            q35_administrative_offense: {invalid: false, input: null},
            q35_administrative_offense_details:{invalid: false, input: null},
            q35_criminally_charged:{invalid: false, input: null},
            q35_criminally_charged_details:{invalid: false, input: null},
            q35_criminally_charged_date_filed: {invalid: false, input: null},
            q35_criminally_charged_status: {invalid: false, input: null},

            q36_conviction_court: {invalid: false, input: null},
            q36_conviction_court_details: {invalid: false, input: null},
    
            q37_service_separation: {invalid: false, input: null},
            q37_service_separation_details:{invalid: false, input: null},

            q38_resignation_due_to_election: {invalid: false, input: null},
            q38_resignation_due_to_election_details: {invalid: false, input: null},
            q38_resignation_promote_campaign: {invalid: false, input: null},
            q38_resignation_promote_campaign_details: {invalid: false, input: null},

            q39_immigrant: {invalid: false, input: null},
            q39_immigrant_details: {invalid: false, input: null},

            q40_indigenous_group: {invalid: false, input: null},
            q40_indigenous_group_details: {invalid: false, input: null},
            q40_pwd: {invalid: false, input: null},
            q40_pwd_details: {invalid: false, input: null},
            q40_solo_parent: {invalid: false, input: null},
            q40_solo_parent_details: {invalid: false, input: null},
        },
        references:{
            character_references:[]
        }
    })

    let retrievalLoading = ref(true)
    const pdsValidationErrors = ref<any>([])

    type AnyValue = any;
    interface Field {
        input: AnyValue;
        invalid?: boolean;
    }
    type FormObject = { [k: string]: Field | FormObject | FormObject[] | undefined };
    interface SpecialRule {
        main_primary_key: string; // e.g. "questions" or "references"
        key_to_check: string;     // property name to check in that main object
        object_to_check?: string; // for arrays: property inside each array item to check (e.g. "type")
        input_value: AnyValue | AnyValue[]; // value(s) that trigger the condition
        conditionals: string[];   // keys that become required when trigger matches
    }

    const validatePdsData = () => {
        const errors: string[] = [];

        const specialRules: SpecialRule[] = [
        {
            main_primary_key: "questions",
            key_to_check: "q35_criminally_charged",
            input_value: "Y",
            conditionals: [
            "q35_criminally_charged_details",
            "q35_criminally_charged_date_filed",
            "q35_criminally_charged_status",
            ],
        },
        {
            main_primary_key: "references",
            key_to_check: "character_references",
            object_to_check: "type",
            input_value: 4,
            conditionals: ["others_remarks"],
        },
        ];

        // helper: label
        const toLabel = (k: string) => k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

        // group rules by the "main primary key" for faster lookup
        const rulesByMain = new Map<string, SpecialRule[]>();
        for (const r of specialRules) {
            const arr = rulesByMain.get(r.main_primary_key) ?? [];
            arr.push(r);
            rulesByMain.set(r.main_primary_key, arr);
        }

        const isField = (v: any): v is Field =>
            v && typeof v === "object" && !Array.isArray(v) && "input" in v;

        function isRuleActive(
            parentObj: FormObject,
            rule: SpecialRule,
            arrayIndex?: number
        ): boolean {
            // If rule refers to an array property inside the parent object
            const maybeTarget = parentObj[rule.key_to_check];
            if (Array.isArray(maybeTarget)) {
            const arr = maybeTarget as FormObject[];
            const item = arr[arrayIndex ?? 0];
            if (!item || !rule.object_to_check) return false;
            const triggerField = item[rule.object_to_check] as Field | undefined;
            if (!triggerField) return false;
            if (Array.isArray(rule.input_value)) {
                return (rule.input_value as any[]).includes(triggerField.input);
            } else {
                return triggerField.input === rule.input_value;
            }
            } else {
            // non-array trigger located directly on parentObj
            const triggerField = parentObj[rule.key_to_check] as Field | undefined;
            if (!triggerField) return false;
            if (Array.isArray(rule.input_value)) {
                return (rule.input_value as any[]).includes(triggerField.input);
            } else {
                return triggerField.input === rule.input_value;
            }
            }
        }

        // Traverse: currentObj = object being traversed; path = labels; contextKey = "main_primary_key" for this object
        function traverse(currentObj: FormObject, path: string[] = [], contextKey?: string) {
            for (const [key, rawValue] of Object.entries(currentObj)) {
            // 1) Arrays (property on the current object)
            if (Array.isArray(rawValue)) {
                const arr = rawValue as FormObject[];
                // rules that target this array (we look up rules for the surrounding group via contextKey)
                const groupRules = rulesByMain.get(contextKey ?? "") ?? [];
                const rulesForThisArray = groupRules.filter((r) => r.key_to_check === key);

                arr.forEach((item, idx) => {
                // apply array-level conditional rules (these require checking the parent object context)
                for (const rule of rulesForThisArray) {
                    if (isRuleActive(currentObj, rule, idx)) {
                    for (const depKey of rule.conditionals) {
                        const depField = item[depKey] as Field | undefined;
                        if (depField && (depField.input == null || depField.input === "")) {
                        depField.invalid = true;
                        errors.push(
                            `${path.concat([toLabel(key), `#${idx + 1}`, toLabel(depKey)]).join(" > ")} is required.`
                        );
                        }
                    }
                    }
                }
                // recurse into the item but KEEP the same contextKey (rules belong to the parent group)
                traverse(item, path.concat([toLabel(key), `#${idx + 1}`]), contextKey);
                });

                continue;
            }

            // 2) Field
            if (isField(rawValue)) {
                const field = rawValue as Field;

                // 🔹 reset invalid flag on every run
                field.invalid = false;

                // handle direct-key special rules (where the trigger and the conditionals live in the same object)
                const groupRules = rulesByMain.get(contextKey ?? "") ?? [];
                const directRules = groupRules.filter((r) => r.key_to_check === key && !r.object_to_check);
                for (const rule of directRules) {
                if (isRuleActive(currentObj, rule)) {
                    for (const depKey of rule.conditionals) {
                    const depField = currentObj[depKey] as Field | undefined;
                    if (depField && (depField.input == null || depField.input === "")) {
                        depField.invalid = true;
                        errors.push(`${path.concat([toLabel(depKey)]).join(" > ")} is required.`);
                    }
                    }
                }
                }

                // generic skip logic: if this field is a conditional dependent for some rule and that rule isn't active
                let skipGeneric = false;
                for (const rule of groupRules) {
                if (rule.conditionals.includes(key) && !isRuleActive(currentObj, rule)) {
                    skipGeneric = true;
                    break;
                }
                }

                // special `_details` shortcut: if parent is not "Y" then skip validating details
                if (!skipGeneric && key.endsWith("_details")) {
                const parentKey = key.replace(/_details$/, "");
                const parentField = currentObj[parentKey] as Field | undefined;
                if (parentField && parentField.input !== "Y") skipGeneric = true;
                }

                // actual empty check: consider null/undefined/"" as empty. (0/false are valid)
                if (!skipGeneric && (field.input == null || field.input === "")) {
                field.invalid = true;
                errors.push(`${path.concat([toLabel(key)]).join(" > ")} is required.`);
                }

                continue;
            }

            // 3) Nested object (not a Field and not an Array)
            if (rawValue && typeof rawValue === "object") {
                // 🔹 Special case: objects with { not_applicable, details }
                const hasNotApplicable = "not_applicable" in (rawValue as any);
                const hasDetails = "details" in (rawValue as any);

                if (hasNotApplicable && hasDetails) {
                    const na = (rawValue as any).not_applicable;
                    const details = (rawValue as any).details;

                    if ((na === null || na === false) && Array.isArray(details) && details.length === 0) {
                    errors.push(
                        `${path.concat([toLabel(key)]).join(" > ")} requires at least one row of data.`
                    );
                    }
                }

                // when we descend into a nested object, the nested object's "contextKey" becomes this property name
                traverse(rawValue as FormObject, path.concat([toLabel(key)]), key);
                continue;
            }
            }
        }

        traverse(pdsData.value, [], undefined);
        pdsValidationErrors.value = errors
    }

    const importCredentials = ref<any>({
        username: null,
        password: null,
        account_type: 'payroll',
        payrollid: null
    })

    // const validateImportCredentials = async() =>{
    //     try{
    //         const validate_response = await axios.post(ACCOUNT_API, {method:'validate_import_credentials', credentials: importCredentials.value})
    //         return validate_response.data.data
    //     }catch(e){console.error(e)}
    // }

    // const importPdsPis = async() =>{
    //     //For registration and no account logged in yet
    //     const bypass = 'xx';
    
    //     const valid_credentials = await validateImportCredentials();

    //     if(valid_credentials != null || importCredentials.value.password == bypass){
    //         const user_id = valid_credentials['user_id']
    //         importCredentials.value.payrollid = user_id
    //         const import_pds_response = await axios.post(ACCOUNT_API, {method:'import_pds_pis', user_id: user_id, account_type: importCredentials.value.account_type})
    //         pdsData.value = import_pds_response.data.data
    //         return true
    //     }else{
    //         return false
    //     }
    // }

    const latestPreview = ref('payroll')
    const referencedUser = ref<any>({
        user_id: null,
        id_type: null,
        account_type: null
    })

    const retrievePdsUser = async(user_id: any, id_type: 'payrollid' | 'appid', account_type: 'payroll' | 'jobportal') => {
        try{
            retrievalLoading.value = true
            const pds_details_response = await axios.post(PDS_API, {method:'retrieve_pds_user', user_id: user_id, id_type: id_type, account_type: account_type})
            retrievalLoading.value = false

            deepUpdate(pdsData.value, pds_details_response.data.output)
            referencedUser.value.user_id = user_id
            referencedUser.value.id_type = id_type
            referencedUser.value.account_type = account_type
        }catch(e){console.error(`retrievePdsUser axios`)}
    }

    const convertFromPortalUserToPayrollUser = async() =>{
        //Not used in jobportal
        //pass params if you want to make this reusable somewhere else; for now just on pds
        console.log('pdsdata iserod' + referencedUser.value)
        const converted_portal_user: any = await axios.post(PDS_API, {method:'convert_pu_to_jpu', referenced_user: referencedUser.value})
        console.log(converted_portal_user)
        if(converted_portal_user != null){
            await retrievePdsUser(converted_portal_user.data.output.user_id, converted_portal_user.data.output.id_type, converted_portal_user.data.output.account_type)
        }

    }



    return {
        pdsData,
        retrievalLoading,
        pdsValidationErrors,
        validatePdsData,
        importCredentials,
        latestPreview,
        referencedUser,
        retrievePdsUser,
        convertFromPortalUserToPayrollUser
    }
})