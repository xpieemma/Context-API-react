import { useEffect, useReducer, useState, type Reducer } from "react";


export function useLocalStorageState<T> (key: string, initialValue: T){
    const [value, setValue] = useState<T>(() => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));

    }, [key,value]);

    return [value, setValue] as const;
}

export function useLocalStorageReducer<S, A> (key: string, reducer: Reducer<S, A>, initialState: S) {
    const [state, dispatch] = useReducer (reducer, initialState, (init) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : init;
    });

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(state));
    }, [key, state]);

    return [state, dispatch] as const;
}