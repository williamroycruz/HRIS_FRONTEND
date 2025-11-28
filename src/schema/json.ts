/*
|---------->
| RSP
|---------->
*/
export const positionGeneration_Object = {
    positionOption: null,
    departmentOption: null,
    parentheticalOption: null,
    salary: 0,
    sg: 0,
    step: 1, //Plantilla always starts with Step 1
    hasTemplate: false,
    previewTemplate: {
        packages: { key:'packages', label: 'Package:', list: [] },
        qualifications: { key: 'qualifications', label: 'Qualifications:', list: [] },
        descriptions: { key:'descriptions', label: 'Job Description:', list: [] },
        competencies: { key:'competencies', label: 'Competencies:', list: [] },
    },
    selected_item_numbers: [],
}

export const documentScorecard_Object = { //true represents a point of value 2.5
    types: [
        {
            type: 1,
            description: 'Education (5 pts)',
            scores: {
                exceeds: false,
                meets: false,
            },
            maxScore: 25,
            finalScore: null,
        },
        {
            type: 2,
            description: 'Experience (5 pts)',
            scores: {
                exceeds: false,
                meets: false,
            },
            maxScore: 25,
            finalScore: null,
        },
        {
            type: 3,
            description: 'Trainings/Seminars (5 pts)',
            scores: {
                exceeds: false,
                meets: false,
            },
            maxScore: 25,
            finalScore: null,
        },
        {
            type: 4,
            description: 'Eligibility (10 pts)',
            scores: {
                exceeds: false,
                meets: false,
            },
            included: false,
            maxScore: 10,
            finalScore: null,
        },
    ],
    totalScore: 75,
}