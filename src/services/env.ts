import { ref } from 'vue'

const getHost = window.location.hostname
const environment = ref<any>({})
const productionHosts = ref<any>({})
const isProduction = ref(false)

for (const key of Object.keys(import.meta.env)) {
  if (key.includes('VITE_PRODUCTION_HOST')) {
    if (!productionHosts.value.hasOwnProperty(import.meta.env[key])) {
      productionHosts.value[import.meta.env[key]] = true
    }
  }
}

if (Object.keys(productionHosts.value).length == 0) {
  console.error(`No Production Hosts Declared`)
}

if (productionHosts.value.hasOwnProperty(getHost)) {
  isProduction.value = true
}

for (const key of Object.keys(import.meta.env)) {
    if (!key.includes('VITE_')) {
        continue
    }

    if (key.includes('VITE_PRODUCTION_HOST')) {
        continue
    }

    if (key.toLowerCase().includes('_dev')) {
        continue
    }

    if (key.includes('APP_VERSION')) {
        environment.value[key] = import.meta.env[key]
    } else {
        // not app version
        if (isProduction.value == true) {
        environment.value[key] = import.meta.env[key]
        } else {
        const newkey = `${key}_DEV`
        const value = import.meta.env[newkey]

        if (value) {
            environment.value[key] = value
        } else {
            environment.value[key] = undefined
            console.error(`Missing Development Value for ${key}`)
        }
        }
    }
}

const showEnvironment = () => {
  console.info('=========================================================')
  console.log('IS_PRODUCTION => ', isProduction.value)
  for (const key of Object.keys(environment.value)) {
    if (!key.includes('VITE_')) {
      continue
    }
    console.info(key, ' => ', environment.value[key])
  }
  console.info('=========================================================')
}


const env = environment.value
export { isProduction, env, showEnvironment }