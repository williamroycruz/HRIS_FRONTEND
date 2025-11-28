export const PROTOCOL =     "http://"
export const SERVER_HOST =  "192.163.10.240"
export const SERVER_PORT =  "81"
export const PATH =         "/payroll3"

export const SERVER = `${PROTOCOL}${SERVER_HOST}` + (SERVER_PORT ? `:${SERVER_PORT}` : "")
export const API_PATH = `${SERVER}${PATH}/api`