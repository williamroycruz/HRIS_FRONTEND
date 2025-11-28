import { createRouter, createWebHistory, Router, RouteRecordRaw } from 'vue-router'
import { getCookie, removeCookie } from '@/reusables/functions'
import { useUserAccountStore } from '@/stores/UserAccount';
import { useNavigationStore } from '@/stores/Navigation';
import { storeToRefs } from 'pinia';
import axios from '@/services/axios.ts'
import Dashboard from '@/components/Dashboard.vue'
import Login from '@/components/Login.vue'
import rsp from '@/router/modules/rsp'
import hrmpsb from '@/router/modules/hrmpsb'
import payroll from '@/router/modules/payroll'
import lnd from '@/router/modules/lnd'
import settings from '@/router/modules/settings'
import personnel from '@/router/modules/personnel'
import pm from '@/router/modules/pm'
import admin from '@/router/modules/admin'

const routes: Array<RouteRecordRaw> = [
    {
        path: '/hris/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/hris',
        name: 'Dashboard',
        component: Dashboard,
        children:[
            ...rsp,
            ...hrmpsb,
            ...payroll,
            ...lnd,
            ...settings,
            ...personnel,
            ...pm,
            ...admin
        ]
    },
   
]

const router: Router = createRouter({
    history: createWebHistory(),
    routes
})

let routesFetchComplete: boolean = false
let authenticatedOnce: boolean = false //When atleast authenticateAccount has ran atleast once, problem with laravel eating 200ms every route navigation
router.beforeEach(async (to, from) => {

    console.log("running before each");

    const useraccountstore = useUserAccountStore()
    const { initializedToken } = storeToRefs(useraccountstore)

    let isAuthenticated: boolean = false
    if(!authenticatedOnce){
        isAuthenticated = await authenticateAccount();
    }

    // If not authenticated and not going to login, redirect to login
    if (!isAuthenticated && !authenticatedOnce && to.name !== 'Login') {
        return { name: 'Login' };
    }

    // If authenticated
    if (isAuthenticated || authenticatedOnce) {
        authenticatedOnce = true

        let CurrentUserToken = getCookie('hris_user') //Any sort of tampering has had happened with the token
        if(CurrentUserToken != initializedToken.value){
            removeCookie('hris_user')
            initializedToken.value = ''
            authenticatedOnce = false
        }

        const matchedRoute = to.matched.find(item => item.name === to.name)

        console.log("Match route: ", to);

        const usenavigationstore = useNavigationStore();
        const { breadCrumbModel, currentRoute } = storeToRefs(usenavigationstore);
        const  { initializeBreadCrumbs } = usenavigationstore
        await initializeBreadCrumbs(matchedRoute!.path, breadCrumbModel.value)

        currentRoute.value = matchedRoute

        if (!routesFetchComplete) {

            routesFetchComplete = true;
 
            // If going to dashboard, stay there (optional based on your requirements)
            if (to.name === 'Login' && isAuthenticated) {
                return { name: 'Dashboard' }; // Redirect back to dashboard if setting back login manually by url
            }
        }
    }
});

const authenticateAccount = async() =>{
    let authenticated = false
    let user = getCookie('hris_user')
    if(user){
        try{
            // await axios.get('authenticateAccount')
            const authentication_response = await axios.get('/profile.php') //Change to authenticateAccount.php later on test server

            console.log("Authentication response: ", authentication_response);

            if(authentication_response){
                const useraccountstore = useUserAccountStore()
                const { userAccount, userModules, initializedToken } = storeToRefs(useraccountstore)

                if(typeof(authentication_response.data) === 'string' && authentication_response.data.includes('Invalid token')){
                    removeCookie('hris_user')
                    initializedToken.value = ''
                    authenticatedOnce = false
                }

                userAccount.value = authentication_response.data.user_info
                userModules.value = authentication_response.data.output
                initializedToken.value = user
    
                authenticated = true
            }
        }catch(e: any){
            console.error('Unauthenticated and not allowed to use api.', e)
            authenticated = false
        }
    }

    return authenticated
}

export default router