import { useEffect, useRef } from "react";
//used to handle when someone clicks outside the navbar to close it 
export function useOutsideClick<T extends HTMLElement>(callback:()=>void){
    const ref = useRef<T>(null);

    useEffect(()=>{
        const handleClickedOutside=(e:MouseEvent)=>{
            if(ref.current && !ref.current.contains(e.target as Node)){
                callback();
            }
        }
        document.addEventListener('mousedown', handleClickedOutside);
        return()=>{
            document.removeEventListener('mousedown', handleClickedOutside);
        }
    },[callback]);
    return ref;
}