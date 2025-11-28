import { defineStore } from "pinia";
import { ref } from 'vue'

interface breadcrumbInterface {
    label: string,
    route: string,
    icon: string
}

export const useNavigationStore = defineStore('Navigation', ()=>{
    const breadCrumbModel = ref<breadcrumbInterface[]>([]);
    const initializeBreadCrumbs = async(currentRoute: string, items: any[]) =>{
        const path = currentRoute
        const pathSegments = path.split('/').filter(segment => segment.trim() !== '')
        const resultArray = pathSegments.map((segment, index)=>{
            const cleanedLabel = segment.replace(/[^a-zA-Z0-9_]/g, '').replace(/_/g, ' ')
            const cleanedRoute = pathSegments.slice(0, index + 1).join('/')
            return{
                label: cleanedLabel.toUpperCase(),
                route: '/' + cleanedRoute,
                icon: index === 0 ? 'pi pi-home' : 'pi pi-file'
            }
        })
        breadCrumbModel.value = resultArray
    }

    const currentRoute = ref();

    return{
        breadCrumbModel,
        initializeBreadCrumbs,
        currentRoute
    }
})