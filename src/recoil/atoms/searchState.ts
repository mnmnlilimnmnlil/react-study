import { atom } from 'recoil'

export const serchState = atom<string>({
    key :"searchState",
    default : "Korea",
})