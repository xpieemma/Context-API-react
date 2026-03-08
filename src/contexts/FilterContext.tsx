import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";



export type FilterType = 'all' | 'active'  | 'completed';

type FilterContextType = {filter: FilterType; setFilter: (f: FilterType) => void};

const FilterContext = createContext<FilterContextType | null>(null);

export const FilterProvider = ({children} : {children: ReactNode}) => {
    const [filter, setFilter] = useState<FilterType>(() => 
        (localStorage.getItem('filter') as FilterType) || 'all');
    useEffect(() => {
        localStorage.setItem('filter', filter);
    }, [filter]);

    const value = useMemo ( () => ({filter, setFilter}), [filter]);

    return <FilterContext.Provider value ={value}> {children} </FilterContext.Provider>
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFilter = () => useContext(FilterContext)!;