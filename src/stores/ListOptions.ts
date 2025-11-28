import { ref } from 'vue'
import { defineStore } from 'pinia'
import axios from '@/services/axios'
import { PDS_API } from '@/api_config'

export const useListOptionsStore = defineStore('ListOptions', ()=>{
    const listOptions = ref<any>({
        sex:[
            {description: "Male", value: 1},
            {description: "Female", value: 2}
        ],
        civil_status: [
            { description: "Single", value: "single" },
            { description: "Married", value: "married" },
            { description: "Divorced", value: "divorced" },
            { description: "Widowed", value: "widowed" },
            { description: "Others", value: "others" },
        ],
        blood_type: [
            { description: "A Positive", value: "a+" },
            { description: "A Negative", value: "a-" },
            { description: "A Unknown", value: "a unknown" },
            { description: "B Positive", value: "b+" },
            { description: "B Negative", value: "b-" },
            { description: "B Unknown", value: "b unknown" },
            { description: "AB Positive", value: "ab+" },
            { description: "AB Negative",  value: "ab-" },
            { description: "AB Unknown",  value: "ab unknown" },
            { description: "O Positive", value: "o+" },
            { description: "O Negative", value: "o-" },
            { description: "O Unknown", value: "o unknown" },
        ],
        citizenship: [
            { description: "Filipino", value: 1 },
            { description: "Dual Citizenship", value: 2 },
        ],
        citizen_mean: [
            { description: "By Birth", value: 1 },
            { description: "By Naturalization", value: 2 },
        ],
        ldtype:[
            {description:'Technical', value: 'Technical'}, 
            {description:'Supervisory', value:'Supervisory'},
            {description:'Managerial', value: 'Managerial'},
            {description:'N/A', value: 'N/A'}
        ],
        religion: [
            { description: "Roman Catholic", value: "catholic" },
            { description: "Muslim", value: "muslim" },
            { description: "Iglesia ni Cristo", value: "iglesia ni cristo" },
            { description: "Born Again", value: "born again" },
            { description: "Baptist", value: "baptist" },
            { description: "Jehovah's Witness", value: "jehovah's witness" },
            { description: "Protestant", value: "protestant" },
            { description: "Methodist", value: "methodist" },
            { description: "Atheist", value: "atheist" },
            { description: "Agnostic", value: "agnostic" },
            { description: "Others", value: "others" },
        ],
        yes_no: [
            {description:'Yes', value:'Y'},
            {description:'No', value:'N'}
        ],
        character_reference_types:[],
        country:[],
        subdivisionsVillages:[],
        provinces:[],
        citiesMunicipalities: [],
        barangay:[],
        zipcodes:[],
    
        filteredResidentialMunicipalities: [],
        filteredResidentialBarangay:[],
        filteredResidentialZipcodes: [],
        
        filteredPermanentMunicipalities: [],
        filteredPermanentBarangay:[],
        filteredPermanentZipcodes: [],
    })

    //In Job Portal, API Paths are dependent whether user has logged in. Here in HRIS, constant PDS_API
    const getCountries = async() =>{
        try{
            const countries_response = await axios.post(PDS_API, {method: 'get_country'})
            listOptions.value.country = countries_response.data.output
        }catch(e: any){ console.error('getCountries axios error', e) }
    }

    const getProvinces = async()=>{
        try{
            const provinces_response = await axios.post(PDS_API, {method:'get_province'})
            listOptions.value.provinces = provinces_response.data.output
        }catch(e:any){ console.error('getProvinces axios error', e) }
    }

    const getCityMunicipalities = async()=>{
        try{
            const municipalities_response = await axios.post(PDS_API, {method:'get_muni'})
            listOptions.value.citiesMunicipalities = municipalities_response.data.output
        }catch(e:any){ console.error('getCityMunicipalites axios error', e) }
    }

    const getBarangay = async() =>{
        try{
            const barangay_response = await axios.post(PDS_API, {method:'get_brg'})
            listOptions.value.barangay = barangay_response.data.output
        }catch(e:any){ console.error('getBarangay axios error', e) }
    }

    const getZipCodes = async() =>{
        try{
            const zipcodes_response = await axios.post(PDS_API, {method:'get_zip'})
            listOptions.value.zipcodes = zipcodes_response.data.output
        }catch(e:any){ console.error('getZipCodes axios error', e) }
    }

    const getCharacterReferenceTypes = async() =>{
        try{
            const character_reference_types_response = await axios.post(PDS_API, {method:'get_character_reference_types'})
            listOptions.value.character_reference_types = character_reference_types_response.data.output
        }catch(e:any){ console.error('getCharacterReferenceTypes axios error', e) }
    }

    return{
        listOptions,
        getCountries,
        getProvinces,
        getCityMunicipalities,
        getBarangay,
        getZipCodes,
        getCharacterReferenceTypes
    }
})